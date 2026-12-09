# 中文 Zhongwen for Google Docs (zhongwen-gdocs)

## About This Fork

This is a fork of [Zhongwen](https://github.com/cschiller/zhongwen) by
Christian Schiller. Its goal is to make the Zhongwen pop-up dictionary work in
**Google Docs**.

Since 2021, Google Docs draws the text of a document on a canvas instead of
as normal web page text. Extensions cannot read that text, so the official
Zhongwen no longer shows its pop-up in Google Docs (see upstream issues
[#61](https://github.com/cschiller/zhongwen/issues/61),
[#83](https://github.com/cschiller/zhongwen/issues/83),
[#86](https://github.com/cschiller/zhongwen/issues/86) and
[#109](https://github.com/cschiller/zhongwen/issues/109)). This fork reads the
text from an invisible accessibility layer that Google Docs can provide, so
you can hover over Chinese words in your documents just as on any other page.
See [Google Docs](#google-docs) below for how it works and its limits.

Everything else works as in the official extension. This fork is not published on the Chrome Web Store: install it
from source (see [Installation](#installation)). It supports Chrome and other
Chromium-based browsers (version 111 or later) only.

## A Chinese Pop-Up Dictionary and Learning Tool

This browser extension allows you to translate Chinese characters and words
by simply hovering over them with the mouse.  
It also contains useful features for learners of the Chinese language.


## Highlights
- Supports both traditional and simplified characters.
- Includes a recent version of the widely used 
  [CEDICT](https://cc-cedict.org/wiki) Chinese English dictionary.
- Displays Hanyu Pinyin along both the simplified and traditional characters,
  however only showing either simplified or traditional characters
  can be configured as an option.
- As a learning aid it uses different colors for displaying the Pinyin
  syllables, depending on the tone of the Chinese character.
- Can be turned on and off with a single mouse-click.
- Highlights the characters whose translation is displayed in the pop-up
  window.
- Also supports keyboard navigation for translating the next character, the
  next word, or the previous character.
- Allows you to add words to a built-in word list. Words from this list can be
  exported to a text file for further processing, such as importing the words
  into [Anki](https://apps.ankiweb.net).
- Includes links to grammar and usage notes on the 
  [Chinese Grammar Wiki](https://resources.allsetlearning.com/chinese/grammar).
- Supports exporting words to the [Skritter](https://skritter.com) vocabulary 
  queue.


## Installation

### This fork (with Google Docs support)
1. Download this repository: `git clone https://github.com/CreaTikaa/zhongwen-gdocs`,
   or use "Code" → "Download ZIP" on GitHub and unzip it.
2. Open `chrome://extensions` and turn on "Developer mode" (top right).
3. Click "Load unpacked" and select the downloaded folder.
4. If the official Zhongwen is also installed, turn it off, so that the two
   pop-ups do not appear together.
5. Reload any Google Docs that are already open (Ctrl+Shift+R).

To update, download the new version (`git pull`) and click the reload button of
the extension on `chrome://extensions`.

### Official version (without Google Docs support)

#### Chrome
The Zhongwen Chrome extension is available via the Chrome Web Store:  
https://chrome.google.com/extensions/detail/kkmlkkjojmombglmlpbpapmhcaljjkde

Simply click on the "Add to Chrome" button to start the installation.


#### Firefox
The Zhongwen Firefox extension is available via the Firefox Add-Ons site:  
https://addons.mozilla.org/en-US/firefox/addon/zhongwen

Simply click on the "Add to Firefox" button to start the installation.


## How Does It Work?
Once Zhongwen is installed on your computer you'll see a little icon showing
the Zhongwen logo near the upper right-hand corner of your browser. By
clicking on this icon you can turn the extension on and off. Click on it and
wait until you see the word "On" displayed in red and white on top of the icon.
This tells you that the dictionary is active. If you want to turn it off again,
just click on the icon again and the red "On" label disappears. So with a
single mouse-click you can activate or deactivate the dictionary.

Once Zhongwen has been turned on, showing the red "On" label on the icon, you
can go to a web page in Chinese and point your mouse at some Chinese characters.
A pop-up window opens up automatically showing you the translation of the word
you were pointing at.

Zhongwen can translate both simplified characters as well as traditional
characters.


## Google Docs
Google Docs draws the text of a document on a canvas instead of as normal web
page text, which hides it from extensions. This version of Zhongwen asks Google
Docs for its "annotated canvas" layer, an invisible copy of the text that Docs
provides to a few allow-listed extensions, and looks words up from it. Point at
Chinese text in a document as on any other page.

- After installing or updating the extension, reload the open documents
  (Ctrl+Shift+R): the layer can only be requested before Docs starts.
- The word under the pop-up is highlighted with a blue box rather than selected.
- This relies on an undocumented Google mechanism (`js/docs-annotate.js`), which
  Google may change at any time. If pop-ups stop appearing in Docs, check in the
  developer console that
  `document.querySelectorAll('.kix-canvas-tile-content svg rect[aria-label]').length`
  is greater than 0; if it is 0, the extension ID in `js/docs-annotate.js` is
  no longer accepted.


## What Information Does It Show?
By default, the pop-up window shows the following pieces of information:

- The Chinese characters forming the word you're pointing at with your mouse. If
  the simplified and the traditional forms differ, then both forms are shown.
- The corresponding Pinyin. The individual Pinyin syllables are shown in 
  different colors (see below).
- The English translation. Sometimes, Zhongwen finds more than one matching 
  entry in its dictionary. In this case it shows you all of the matching 
  entries.


## Zhuyin
If you want to see Zhuyin, a.k.a. 
[Bopomofo](https://en.wikipedia.org/wiki/Bopomofo), you can enable it via the 
[options page](#more-options).


## Chinese Grammar Wiki
Zhongwen also allows you to learn more about Chinese grammar and usage. If
Zhongwen knows that there's an entry at the Chinese Grammar Wiki for the entry
you're just looking at, it will show you the following text at the bottom
of the pop-up window: 'Press "g" for grammar and usage notes.' If you then
press <kbd>G</kbd> on your keyboard, a new tab will open in your browser and it 
will take you directly to the corresponding page in the Chinese Grammar Wiki.


## Why Is Pinyin Shown in Different Colors?
If you're learning Chinese, Zhongwen helps you remember the tone of each
character by displaying it in a different color. By default it uses the 
following color scheme for showing Pinyin syllables:

- First tone syllables are shown in red.
- Second tone syllables are shown in orange.
- Third tone syllables are shown in green.
- Forth tone syllables are shown in blue.


## Keyboard Navigation
Some users don't use Zhongwen to look up individual words, they want to read
an entire paragraph or article. In this case, rather than having to trace all
the words with the mouse, you can use Zhongwen's built-in keyboard navigation
support: You can move from character to character or from word to word by
pressing keys on your keyboard:

- Pressing <kbd>N</kbd> on the keyboard takes you to the next word.
- Pressing <kbd>B</kbd> takes you back one character.
- Pressing <kbd>M</kbd> moves to the next character. (This is different from 
  pressing <kbd>N</kbd> if you're currently over a word that consists of two or 
  more characters.)
- Sometimes the pop-up window is hiding the text you're looking at. You can move
  it out of the way using <kbd>X</kbd> and <kbd>Y</kbd> on the keyboard (this 
  moves the pop-up window up or down), or hit <kbd>A</kbd> once or twice to move
  it to an altogether different location.


## Built-in Word List
So now that you can look up all those words when reading Chinese web sites, wouldn't
it be nice to add the new words you want to remember to some list that you can use for
studying? Zhongwen let's you do that, too! It has a built- in word list feature. You just
need to press <kbd>R</kbd> (short for "remember") on your keyboard and the entries you're looking
at in the currently opened pop-up window will be added to the built-in word list. How
do you get to see this list? It's easy, you need to use press the <kbd>Alt</kbd> and the <kbd>W</kbd> key
on your keyboard (<kbd>Alt</kbd> + <kbd>W</kbd>). The word list will then open in a new tab.


## Can I export the dictionary entries into a spreadsheet or import them into Anki?
Yes, if you want to copy the current dictionary entry, including the Chinese characters,
Pinyin, and the English translation, to the clipboard, just hit <kbd>C</kbd> on the keyboard to
copy to the clipboard. (Note: This is different from using <kbd>Ctrl</kbd> + <kbd>C</kbd> on a PC or
<kbd>⌘ Command</kbd> + <kbd>C</kbd> on a Mac, which only copies the Chinese characters without the translation.)
When you paste the clipboard into Excel or an OpenOffice spreadsheet, the individual
components of the entry are nicely put in different columns and rows. From there you can
also import them into Anki. (See the Anki manual for further details.)


## Skritter Support
If you're studying Chinese characters using Skritter you can easily add Chinese words
to your vocabulary queue: just hit <kbd>S</kbd> on the keyboard. This opens up a new tab that
takes you to the Skritter web site. If you're not logged into Skritter you'll see the
login page. After you're logged in, the word is automatically added to your study queue.


## Context Menu Items
When Zhongwen is enabled, you can right-click on a page to open the browser's
context menu. There will be a menu item for Zhongwen which you can use to access
a new tab showing a helpful summary of all the keyboard shortcuts. Another
menu item can be used for opening the word list as an alternative to the
<kbd>Alt</kbd> + <kbd>W</kbd> keyboard shortcut.


## What Built-In Dictionary Does It Use?
Zhongwen comes with a recent release of the CC-CEDICT dictionary. This dictionary is
constantly updated, and each Zhongwen release will include an updated version of the
dictionary.


## Support for Online Dictionaries
Sometimes, in addition to looking at the translation in the pop-up window, you might
want to look up a word in one of the freely available online dictionaries. Zhongwen
lets you quickly do that by some simple keyboard shortcuts.

* <kbd>Alt</kbd> + <kbd>1</kbd> looks up the selected word using [LINE Dict](https://dict.naver.com/linedict/zhendict).
* <kbd>Alt</kbd> + <kbd>2</kbd> lets you look up the pronunciation on [Forvo](https://forvo.com).
* <kbd>Alt</kbd> + <kbd>3</kbd> takes you to [Dict.cn](https://dict.cn).
* <kbd>Alt</kbd> + <kbd>4</kbd> uses [iCIBA](https://www.iciba.com).
* <kbd>Alt</kbd> + <kbd>5</kbd> looks up the word in the [MDBG dictionary](https://mdbg.net).
* <kbd>Alt</kbd> + <kbd>6</kbd> takes you to [Reverso](https://reverso.net).
* <kbd>Alt</kbd> + <kbd>7</kbd> takes you to [MoeDict](https://moedict.tw).
* <kbd>T</kbd> is for looking up example sentences at [Tatoeba](https://tatoeba.org).

Your browser will open a new tab and the word that was shown in the pop-up window
will be looked up in the corresponding online dictionary listed above.


## More Options
Zhongwen also has an options page which allows you to configure certain aspects
of its behavior. In order to get there just right-click on the Zhongwen logo
in the upper right-hand corner of the browser and choose "Options". A new tab
will open showing you all the available options with a brief explanation of
each one.


## Legal
This program is free software; you can redistribute it and/or
modify it under the terms of the GNU General Public License
as published by the Free Software Foundation; either version 2
of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program; if not, write to the Free Software
Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA  02110-1301, USA.

---

*Copyright (C) 2026 Christian Schiller*
