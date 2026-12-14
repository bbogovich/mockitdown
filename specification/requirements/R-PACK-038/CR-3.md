---
id: R-PACK-038.CR-3
target: R-PACK-038
kind: correction
version: 0.23.21
date: 2026-12-14
issue: 149
summary: "as built (#149): Archives at the picture's width and place; the running applications, Word and Calc examples as drawn; a line's points under their series' symbol, the value axis; Word wraps at the ruler's R"
from: 421e4fc0e2c7
to: 6d4e1933d2b2
---

## Clauses

@ C6 edit
~ The Services window (`ServicesWindow`) MUST list the installed applications (`ServiceItem`), one per 16-point line, each after the V, then, after a blank line and without the V, `Archives` (`variant: .system`), with the prompt `Services` and the commands `start install remove Printing Drives messages exit`; `Archives` (the file manager) MUST show under its title the path, inverted (`[ARCHIVES]/` by default), and list `[ NEW ]`, folders and documents with their names, kinds and dates in columns (the kind from the 15th character, the date from the 29th), the selected one inverted across the window, with the commands `new-folder copy move rename split discard External quit.`; Visi On Word's window MUST show its status fields (Overtype, Page, Line, Text and Document, each white on a black box in a white line) above a ruler, black on white, of dots, digits and tab stops (`T`) from `L` to `R`, and the text on 22-point lines {+wrapped at the ruler's `R` (65 characters) or the window's edge, +}between two white margins with a mark after each paragraph in the right one, and Visi On Calc's a grid of lettered columns and numbered rows, black on white, the selected cell and its column's and row's headings inverted, {+a label running on over an empty cell to its right, +}over the line that names the cell and its value, white on black.
@ C8 edit
~ As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["visi-on"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "Visi On: " and naming what it shows: `visi-on-desktop` (the striped desktop with the global command line, the Services window, and Archives open on the user's [-documents).-]{+documents, 592 × 234 points at (40, 53) as the GUI Gallery's picture has it, its eight commands readable in full, over the Services window at (10, 122), whose prompt and commands show below it and are cut off at its own edge).+}
@ C9 edit
~ The gallery MUST show, after `visi-on-desktop`, `visi-on-running` (Word with a letter, Graph with a line chart of three series and its legend, and the Services window overlapping, Services active, Calc {+and its worksheet +}closed in the upper right) and the application mimics `visi-on-word` (a [-document-]{+letter+} in Visi On [-Word-]{+Word, `variant: .full`,+} filling the screen above the global command [-line)-]{+line, with bold, italic and underlined text and the caret on the line the status fields name)+} and `visi-on-calc` (a budget in Visi On [-Calc,-]{+Calc whose sums are right,+} one cell selected and its formula on the entry [-line)-]{+line, with the prompt `Calc/Enter` and the commands `value label name edit blank import replicate goto`, Word and Services closed in the upper right)+} (SRC-29#versions); in each, exactly one window is active and drawn last, every window lies inside the screen above the global command line, and colours come from the pack's tokens; the example site's Visi On page MUST show `visi-on-desktop` and `visi-on-running`.
@ C11 edit
~ The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons Visi On drew a counterpart for (the pointer, the help topic's triangle and the arrows) to the pack's own glyphs (`visiLogo`, `pointer`, `triangle`, `arrowRight`, `arrowLeft`, `arrowUp` and `arrowDown`), filled with the current colour; `iconFallback` `"text"`; `imagery` `"dither-1bit"`; charts in white lines and hatching on black, as Visi On Graph drew [-them;-]{+them: an upright value axis with a short tick at each value and no grid, and each point of a line under its series' symbol, an upright cross for the first and a star for the second, which the legend repeats on a piece of the line;+} and every shared example of `shared/patterns/` shown in Visi On's forms with no variant or omission (R-PACK-031.C6): a segmented control as a command line of framed words, each after a small square mark (R-PACK-031.C5), with the chosen command inverted, a switch as a framed field inverted when on, a search field as a white field, a toast as a framed message line in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as white-framed boxes (mine inverted), and an icon-only button whose icon is written as its word as a command.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -20,3 +20,3 @@
    vertical black and white stripes; the global command line along the bottom under its rule, its eight commands black on
-   white at their places; the Services window, inactive, and Archives over it with its frame doubled, each with a white
+   white at their places; the Services window, inactive, and Archives over it with its frame doubled, both at the picture's places, every command of Archives inside its window, each with a white
    title bar without the V, a black interior, and the prompt and command lines black on white below; the applications
--- a/TC-2.md
+++ b/TC-2.md
@@ -10,7 +10,15 @@
    C9 name, each with `packs: ["visi-on"]`, device `desktop`, chrome `none` and its title, holding the parts C9
-   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
-   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `visi-on` in its built and
-   running packs (R-PACK-008.TC-2) (C9).
+   names, every window but the last `.inactive()`, rendering light and dark without a diagnostic and writing no colour;
+   the graph has three named series of as many points as labels; the budget's totals, its last line and the selected
+   cell are the sums the rows and the formula give; the example site's page for the pack holds the bodies of the
+   desktop and the running example; `SystemExamplesTests` lists `visi-on` in its built and running packs
+   (R-PACK-008.TC-2) (C9).
 2. `typescript/tests/browser/retro-visi-on.spec.mjs` (test "TC-2: visi-on …"), light and dark: each example fills the
-   640 × 400 screen and paints only black and white; `visi-on-running` shows Word, Graph (three series and a legend) and Services overlapping with Services active and drawn last, Calc closed in the upper right; `visi-on-word` shows a document with its status fields and ruler filling the screen above the global command line; `visi-on-calc` shows a budget with one cell selected and its formula on the entry line; in each, every window lies inside the screen above the global command line; every icon is a pack glyph or its words
-   (C9, C11).
+   640 × 400 screen and paints only black and white, with every window inside the screen above the global command line
+   and the active one, alone, drawn last; every icon is a pack glyph or its words; `visi-on-running` shows Word, Graph
+   and Services overlapping with Services active, Calc closed in the upper right, three white lines whose points carry
+   their series' own symbol, the same three on the legend's keys, the value axis with its ticks, the lines clear of
+   Services and the legend inside the window; `visi-on-word` shows the status fields, the ruler and the text filling the
+   screen above the global command line, wrapped at 65 characters, the caret on the line the fields name;
+   `visi-on-calc` shows the selected cell, column D and row 6 inverted, the formula on the entry line, no row cut off and
+   every command inside the window, with Word and Services closed beside it (C9, C11).
--- a/prose.md
+++ b/prose.md
@@ -18,2 +18,9 @@
 
+**As built (#149).** Archives is nearly as wide as the screen, as the GUI Gallery's picture has it, so that all its
+commands can be read; the Services window behind it is the one cut off. Cutting at a window's edge stays. Visi On Graph
+marked a line's points with symbols: the pictures show the cross and the star of two series, and the third's slanted
+cross (and those after it) are made up in the same manner. Word wraps at the ruler's `R`, not at the window's right
+margin. Calc's layout follows the brochure of Visi On Calc, with the commands of `Enter`; no picture shows a formula on the
+entry line, so its form, `Value:   D3+D4+D5`, is a reading.
+
 **Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
```
