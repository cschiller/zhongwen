/*
 Zhongwen - Google Docs support

 Runs in the page's MAIN world at document_start on docs.google.com.

 Google Docs draws document text on a <canvas>. When this global holds an
 extension ID from Google's allow-list before Docs boots, Docs also adds an
 invisible SVG "annotated canvas" layer (one <rect aria-label="..."> per text
 run), which js/docs.js turns into text Zhongwen can read.

 The value below is Grammarly's extension ID, the allow-listed value most
 projects use. If the layer stops appearing, try Yomichan's instead:
 'ogmnaimimemjmbakcfefmnahgdfhfami'.
 */

'use strict';

const ZHONGWEN_DOCS_ANNOTATE_ID = 'kbfnbcaeplbcioakkpcpgfkobkghlhen';

window._docs_annotate_canvas_by_ext = ZHONGWEN_DOCS_ANNOTATE_ID;
