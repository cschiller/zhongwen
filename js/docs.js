/*
 Zhongwen - Google Docs support

 Google Docs draws document text on a <canvas>, so there is no DOM text under
 the mouse. js/docs-annotate.js asks Docs for its "annotated canvas" layer: an
 invisible SVG over each tile with one <rect aria-label="text run"> per run.

 This file turns the rects of the hovered paragraph into invisible SVG <text>
 "imposters" that hold real text nodes laid out exactly over the canvas, so
 that content.js can use them like any other text on a web page.
 */

'use strict';

// Used by content.js, which runs in the same content-script scope.
// eslint-disable-next-line no-unused-vars
const ZhongwenDocs = (() => {

    const active = window.location.hostname === 'docs.google.com';

    const RECT_SELECTOR = '.kix-canvas-tile-content svg>g>rect';

    const SVG_NS = 'http://www.w3.org/2000/svg';

    // Only enabled for the length of one elementFromPoint call: makes the
    // annotation rects, and nothing else in the tiles, hit-testable.
    const PROBE_CSS =
        '.kix-canvas-tile-content{pointer-events:none!important}' +
        '.kix-canvas-tile-content svg>g>rect{pointer-events:all!important}';

    let probeStyle = null;

    // The paragraph <g> currently holding imposters, and its rect -> text map.
    let imposterGroup = null;
    let imposters = new Map();

    let highlightBoxes = [];
    let highlightText = '';

    function getProbeStyle() {
        if (!probeStyle || !probeStyle.isConnected) {
            probeStyle = document.createElement('style');
            probeStyle.textContent = PROBE_CSS;
            (document.head || document.documentElement).appendChild(probeStyle);
        }
        return probeStyle;
    }

    // Returns the annotation rect under the point (client coordinates), or null.
    function hitTest(x, y) {
        let style = getProbeStyle();
        style.sheet.disabled = false;
        let elem;
        try {
            elem = document.elementFromPoint(x, y);
        } finally {
            style.sheet.disabled = true;
        }
        if (elem && elem.matches && elem.matches(RECT_SELECTOR) && elem.getAttribute('aria-label')) {
            return elem;
        }
        return null;
    }

    function removeImposters() {
        imposters.forEach(text => text.remove());
        imposters = new Map();
        imposterGroup = null;
    }

    function impostersAreCurrent(group) {
        if (group !== imposterGroup || !group.isConnected) {
            return false;
        }
        let rects = group.querySelectorAll(':scope>rect');
        if (rects.length !== imposters.size) {
            return false;
        }
        for (let rect of rects) {
            let text = imposters.get(rect);
            if (!text || !text.isConnected || text.textContent !== rect.getAttribute('aria-label')) {
                return false;
            }
        }
        return true;
    }

    function makeImposter(rect) {
        let label = rect.getAttribute('aria-label') || '';
        let text = document.createElementNS(SVG_NS, 'text');
        text.setAttribute('class', 'zhongwen-docs-imposter');
        text.setAttribute('aria-hidden', 'true');
        text.setAttribute('x', rect.getAttribute('x') || '0');
        text.setAttribute('y', rect.getAttribute('y') || '0');
        if (rect.hasAttribute('transform')) {
            text.setAttribute('transform', rect.getAttribute('transform'));
        }
        // Stretch the text to the rect's width, so that every glyph sits over
        // the same glyph on the canvas whatever font metrics we end up with.
        let width = parseFloat(rect.getAttribute('width'));
        if (width > 0 && label.length > 0) {
            text.setAttribute('textLength', String(width));
            text.setAttribute('lengthAdjust', 'spacingAndGlyphs');
        }
        let font = rect.getAttribute('data-font-css');
        if (font) {
            text.style.setProperty('font', font, 'important');
        }
        text.style.setProperty('dominant-baseline', 'text-before-edge', 'important');
        text.style.setProperty('white-space', 'pre', 'important');
        text.style.setProperty('opacity', '0', 'important');
        text.style.setProperty('pointer-events', 'none', 'important');
        text.style.setProperty('user-select', 'none', 'important');
        text.appendChild(document.createTextNode(label));
        return text;
    }

    // Makes sure the paragraph of `rect` has imposters; returns the text node
    // standing for `rect`.
    function textNodeFor(rect) {
        let group = rect.parentNode;
        if (!impostersAreCurrent(group)) {
            removeImposters();
            imposterGroup = group;
            for (let r of group.querySelectorAll(':scope>rect')) {
                let text = makeImposter(r);
                r.after(text);
                imposters.set(r, text);
            }
        }
        let text = imposters.get(rect);
        return text ? text.firstChild : null;
    }

    // Index of the character of `textNode` under client x, or -1.
    function offsetAt(textNode, x) {
        let range = document.createRange();
        let length = textNode.data.length;
        for (let i = 0; i < length; i++) {
            range.setStart(textNode, i);
            range.setEnd(textNode, i + 1);
            let box = range.getBoundingClientRect();
            if (box.width > 0 && x >= box.left && x < box.right) {
                return i;
            }
        }
        return -1;
    }

    // Text node and offset of the character under the point, or null.
    function caretFromPoint(x, y) {
        let rect = hitTest(x, y);
        if (!rect) {
            return null;
        }
        let node = textNodeFor(rect);
        if (!node) {
            return null;
        }
        let offset = offsetAt(node, x);
        if (offset < 0) {
            return null;
        }
        return {node: node, offset: offset};
    }

    // Text walks (content.js findNextTextNode etc.) must stop at the end of
    // the hovered paragraph, not run on into the rest of the page.
    function isBoundary(node) {
        return active && imposterGroup !== null && node === imposterGroup.parentNode;
    }

    // Is `node` one of our imposter text nodes?
    function owns(node) {
        let parent = node && node.parentNode;
        return active && !!parent && parent.namespaceURI === SVG_NS &&
            parent.classList.contains('zhongwen-docs-imposter');
    }

    function rectForTextNode(node) {
        for (let [rect, text] of imposters) {
            if (text.firstChild === node) {
                return rect;
            }
        }
        return null;
    }

    function clearHighlight() {
        highlightBoxes.forEach(box => box.remove());
        highlightBoxes = [];
        highlightText = '';
    }

    // Draws boxes over the characters of `range` (which spans imposters),
    // since a real selection of invisible text would not show.
    function highlight(range) {
        clearHighlight();
        highlightText = range.toString();
        for (let text of imposters.values()) {
            let node = text.firstChild;
            if (!node || !range.intersectsNode(node)) {
                continue;
            }
            let start = node === range.startContainer ? range.startOffset : 0;
            let end = node === range.endContainer ? range.endOffset : node.data.length;
            if (end <= start) {
                continue;
            }
            let part = document.createRange();
            part.setStart(node, start);
            part.setEnd(node, end);
            let horizontal = part.getBoundingClientRect();
            let rect = rectForTextNode(node);
            let vertical = rect ? rect.getBoundingClientRect() : horizontal;
            if (horizontal.width <= 0 || vertical.height <= 0) {
                continue;
            }
            let box = document.createElement('div');
            box.className = 'zhongwen-docs-hl';
            box.style.left = horizontal.left + 'px';
            box.style.top = vertical.top + 'px';
            box.style.width = horizontal.width + 'px';
            box.style.height = vertical.height + 'px';
            document.documentElement.appendChild(box);
            highlightBoxes.push(box);
        }
    }

    function getHighlightText() {
        return highlightText;
    }

    function teardown() {
        clearHighlight();
        removeImposters();
        if (probeStyle) {
            probeStyle.remove();
            probeStyle = null;
        }
    }

    return {
        active,
        caretFromPoint,
        isBoundary,
        owns,
        highlight,
        clearHighlight,
        getHighlightText,
        teardown
    };
})();
