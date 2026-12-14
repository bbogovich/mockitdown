---
id: R-PACK-036.CR-3
target: R-PACK-036
kind: correction
version: 0.23.17
date: 2026-12-14
issue: 145
summary: "as built (#145): Smalltalk-76 corrected to the reference: white name tabs, a browser of four panes closed by wavy rules, the chosen item shaded grey in an inactive browser; a Bravo window given a height keeps it"
from: ccd602709e9e
to: 2415a4e0b352
---

## Clauses

@ C3 edit
~ Its light tokens MUST paint only black `#000000` and white `#ffffff` (the display was one bit deep, black on white): `desktop`, `bg`, `fg`, `frame`, `title-bg` and `title-fg` (a{+ Bravo+} window's name bar, black with white text), `menu-bg`, `menu-fg`, `hilite-bg` and `hilite-fg` (a selection inverted, white on black), `field-bg`, `field-border`, `button-bg`, `button-fg` and `cursor`, and every colour token base sets; text MUST use the Alto's fonts as read from the reference screenshots (`font` starting with `TimesRoman` and ending in serif fallbacks, `font-mono` starting with `Gacha` and ending in monospace fallbacks; the `fonts` aliases `timesroman`, `helvetica` and `gacha`); its dark tokens MUST repeat the light ones, since the Alto had no dark appearance.
@ C6 edit
~ Bravo (`Bravo`) MUST be drawn as the Bravo editor of the reference: its command line (`READY: Select operand or type command` by default) and status line (the bytes read from the document's file) at the top of the screen, then one or more windows (`BravoWindow`), each opened by its name bar — a black band the screen's width with the document's name in white at its left — over the document's formatted text (headings in bold, paragraphs in `TimesRoman`, the selection underlined by `.selected()` or inverted by `.highlighted()`), the left margin left white as the line-selection [-bar.-]{+bar; the windows sharing the screen equally, save one given a height, which keeps it.+}
@ C7 edit
~ Smalltalk-76 (`SmalltalkScreen`) MUST be drawn as its overlapping windows (`SmalltalkWindow`) on a grey screen (a 50 % dither of black and white), each window a black-framed white rectangle with its name in [-a-]{+bold+} black {+text in a white, black-framed +}tab[- (`title-bg`, white text)-] above its top-left corner, the active window drawn last, and a `SmalltalkBrowser` (the system browser: [-five-]{+four+} panes — {+class +}categories, classes,[- the class or instance switch,-] message categories and messages — above the code pane, {+each pane's list closed at both ends by a short rule of wavy marks, +}the chosen item in each pane [-inverted)-]{+inverted while the browser is the active window and shaded with a 25 % dither behind black text while another window follows it on the screen, the method's name in bold opening the code pane)+} and a `PopUpMenu` (a black-framed white column of {+centred +}commands, the highlighted one inverted) among its parts.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -18,3 +18,3 @@
    and element geometry: the `desktop` frame's content is 606 × 808 (R-DEV-001.TC-2); in `xerox-alto-desktop`,
-   Neptune's Start, Quit, Clear and Type buttons framed in black, two panels with their header lines, the selected files inverted (white on black), nothing but black and white painted; in the element samples, the Executive sample's lines in the top 16 lines of the screen; a `BravoWindow`'s name bar black the full width with white text; a Smalltalk window's name in a black tab above its top-left corner on the 50 % grey screen; the pop-up menu's highlighted item inverted (C4, C5, C6, C7, C9).
+   Neptune's Start, Quit, Clear and Type buttons framed in black, two panels with their header lines, the selected files inverted (white on black), nothing but black and white painted; in the element samples, the Executive sample's lines in the top 16 lines of the screen; a `BravoWindow`'s name bar black the full width with white text; a Smalltalk window's name in bold black in a white, black-framed tab above its top-left corner on the 50 % grey screen; the browser's four panes side by side over the code pane, a wavy rule at both ends of each list, one item inverted in each, the method's name in bold; the pop-up menu's highlighted item inverted (C4, C5, C6, C7, C9).
 4. `XeroxAltoPackTests` checks `xerox-alto-desktop`'s index entry (`packs: ["xerox-alto"]`, device `desktop`, chrome `none`, title
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: The xerox-alto pack's running applications and mimics, automated
-verifies: [C10, C11]
+verifies: [C6, C7, C10, C11]
 ---
@@ -14,3 +14,3 @@
 2. `typescript/tests/browser/retro-xerox-alto.spec.mjs` (test "TC-2: xerox-alto …"), light and dark: each example fills the
-   606 × 808 screen and paints only black and white; `xerox-alto-running` shows the command and status lines at the top and two Bravo windows, each under a black name bar, the first holding a bold heading and three paragraphs; `xerox-alto-executive` shows the `>` prompt and the `*.run` listing inside the top 16 lines with nothing below; `xerox-alto-smalltalk` shows the browser's five panes over the code pane, one item inverted in each, over a workspace window, and the pop-up menu open; every icon is a pack glyph or its words
-   (C10, C11).
+   606 × 808 screen and paints only black and white; `xerox-alto-running` shows the command and status lines at the top and two Bravo windows, each under a black name bar, the first holding a bold heading and three paragraphs; `xerox-alto-executive` shows the `>` prompt and the `*.run` listing inside the top 16 lines with nothing below; `xerox-alto-smalltalk` shows the browser's four panes over the code pane, one item inverted in each (the browser is the active window), the code pane opening with the chosen message's name, over a workspace window, and the pop-up menu open with `compile` inverted; with another window put after the browser, the chosen items are shaded behind black text and not inverted; every icon is a pack glyph or its words
+   (C6, C7, C10, C11).
--- a/prose.md
+++ b/prose.md
@@ -17,5 +17,8 @@
 
-As built (#144): what the reference shows and the clauses do not ask for is recorded on the issue, in particular that
-the Smalltalk-76 window's name tab is white with black text there, and its browser has four panes over the code
-pane, where C7 asks for a black tab and five panes. The rules for the core elements of a black-and-white screen are
-the partial `one-bit`, written for the later 1-bit packs to include.
+As built (#144, #145): the rules for the core elements of a black-and-white screen are the partial `one-bit`, written
+for the later 1-bit packs to include. #144 drew Smalltalk-76 as C7 then asked, with a black name tab and five panes; #145
+corrected C7 to the pictures of Ken Shirriff's article (SRC-29#refs). This applies the developer's standing rule that
+all examples are faithful to the original (SRC-23), as the session running the queue read it; it is not a new
+statement by the developer. The article shows the chosen items in two ways: inverted in the pictures where the
+browser is the active window (its scroll bar or its pop-up menu showing), shaded grey in those where another window
+stands in front of it. C7 asks for both.
```
