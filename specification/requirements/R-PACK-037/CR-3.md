---
id: R-PACK-037.CR-3
target: R-PACK-037
kind: correction
version: 0.23.19
date: 2026-12-14
issue: 147
summary: "as built (#147): the window behind is the magnified one, CONFIRM a permanent panel, the font a table of 15 columns; wires drawn by inverting, gates, symbols, the width line, the arrows and the labels"
from: 57eb3c3a6750
to: 1345e7a3c3bc
---

## Clauses

@ C6 edit
~ A window of DP (`PerqWindow`) MUST be a white rectangle in a 10-point border of the 50 % pattern, with the close box (a cross) at its upper left corner, the resize box (a small box within a box) at its upper right, a divided box at its lower left, and the drawing's file name and grid (`grid=3`) in white gaps of the lower border; windows overlap in the order they are written;{+ a window may show its drawing at twice the size, its letters unchanged (`variant: .magnified`);+} the legend of the tablet puck's four buttons (`ButtonLegend`, unframed: four actions joined by lines to a diamond of dots) sits at the bottom left of the screen and the program's status lines (`StatusLine`) along the bottom. A window of any other POS program (`PosWindow`) MUST be a white rectangle with a hairline black frame under a black band with its title in white at the left; an option of the Font Editor (`OptionBox`) and the confirmation (`ConfirmBox`, titled `CONFIRM` by default, with `YES` over `NO`) MUST be such boxes, the choice in force or picked inverted.
@ C7 edit
~ The pack MUST define at least `PerqScreen`, `TitleLine`, `ShellLog`, `ShellLine`, `PopUpMenu`, `MenuItem`, `PosWindow`, `OptionBox`, `ConfirmBox`, `PerqWindow`, `ButtonLegend`, `StatusLine`, `DrawingPackage` (DP's screen: its windows of a drawing, the legend and the status lines) with `CircuitChip` and `PinRow`,{+ `LogicGate` (`.and`, `.nand`, `.or`, `.nor`), `CircuitSymbol` (`.ground`, `.ring`, `.connector`, `.handle`), `SignalName` and `Wire` (one point thick and drawn by inverting, as DP draws, so that the point where two wires cross is white),+} `Pepper` (the Pepper editor: the title line, `PepperStatus` with the mode and the texts held to search for, replace, killed and selected (`PepperField`), and `PepperFile`, the file's name and a black bar on a band of the 50 % pattern over the text beside its margin, `PepperLine`, the mouse's selection inverted) and `FontEditor` (the Font Editor: `FontGrid`, one character enlarged as `FontPixels` on a grid of 8-point squares, {+`FontWidthLine`, the dotted line of its width with a round handle at its foot, +}its option boxes and menu of commands, {+`ArrowPad`, the four arrows that move the character, +}and{+ `FontLabels`, a strip of small labels, over+} `FontTable`, the font's characters (`FontChar`) 15 to a row, the one being edited inverted), and the modifiers `.highlighted()` and `.selected()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
@ C9 edit
~ The gallery MUST show, after `perq-desktop`, `perq-running` (DP, the Drawing Package, with two overlapping windows on {+one drawing, +}a logic circuit — chips as boxes with their pin [-names-]{+names, a gate,+} and the wires between them — the [-front-]{+window behind showing a part of it at twice the size with its letters unchanged, the+} one [-zoomed-]{+in+} [-in,-]{+front the whole, a selected wire's name inverted,+} the button legend at the bottom left and the status lines) and the application mimics `perq-pepper` (a Pascal program open in Pepper, {+one line selected and inverted, held by `Select`, the caret +}a [-selection-]{+black+} [-inverted)-]{+triangle after another)+} and `perq-font-editor` (the Font [-Editor with-]{+Editor:+} a{+ capital+} letter enlarged on its grid {+beside the dotted line of its width, the command panel +}and the [-confirm-]{+option+} [-box-]{+panels+} [-over-]{+at+} [-it)-]{+the right with `CONFIRM` between `FIXED WIDTH` and `FONT HT`, neither answer picked, the letter at its own size under `CHAR`, and below a strip of labels the font's characters 15 to a row from the code 0, the letter being edited inverted)+} (SRC-29#versions); in each, colours come from the pack's tokens; the example site's PERQ page MUST show `perq-desktop` and `perq-running`.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: The perq pack's running applications and mimics, automated
-verifies: [C9, C10]
+verifies: [C6, C7, C9, C10]
 ---
@@ -11,6 +11,16 @@
    names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
-   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `perq` in its built and
+   holds the bodies of the desktop and the running example; both DP windows name one file; the Pascal program fits the text's
+   width and height; the Font Editor's panel lists its thirteen commands in order, and `ORD` is the octal code of the
+   letter `ASC` names, which is its place in the table; `SystemExamplesTests` lists `perq` in its built and
    running packs (R-PACK-008.TC-2) (C9).
 2. `typescript/tests/browser/retro-perq.spec.mjs` (test "TC-2: perq …"), light and dark: each example fills the
-   768 × 1024 screen and paints only black and white; `perq-running` shows two overlapping DP windows on a circuit (chips as boxes with pin names, wires), the front one zoomed in, each with its resize box, the button legend at the bottom left and the status lines; `perq-pepper` shows a Pascal program with an inverted selection and Pepper's status line; `perq-font-editor` shows one letter enlarged on a grid, the font's characters in a row, the command menu and the confirm box over them; every icon is a pack glyph or its words
-   (C9, C10).
+   768 × 1024 screen and paints only black and white; `perq-running` shows two overlapping DP windows on one drawing, the one in front drawn last,
+   the one behind with its pins 24 points apart where the front's are 12 and its chips twice as wide, each with its resize
+   box; the front holds at least five chips with their pin names, a gate and 40 wires one point thick, at least three at
+   every chip, and a selected name inverted; the button legend at the bottom left and the status lines right of it, below
+   the windows; `perq-pepper` shows the title line, the mode, the four held texts and a Pascal program inside the text's
+   area, one line inverted and one with the caret; `perq-font-editor` shows the letter's pixels on whole squares of the
+   8-point grid and the same letter at an eighth of the size under `CHAR`, the panels right of the grid under their black
+   bands, `CONFIRM` between `FIXED WIDTH` and `FONT HT` with nothing picked, the width line as many squares from the
+   grid's left side as `WIDTH` says, and the font 15 characters to a row, 45 points a row, the one `ASC` names inverted;
+   every icon is a pack glyph or its words (C6, C7, C9, C10).
--- a/prose.md
+++ b/prose.md
@@ -17,2 +17,9 @@
 
+**As built (#147).** The pictures corrected C9 too: in DP's picture the window behind, not the one in front, is the
+magnified one (the gallery's "top one" is the upper one on the screen), `CONFIRM` is a panel that is always there, not a
+box over the letter, and the font's characters are a table, not a row. DP's crossings and corners have a white point
+because it draws by inverting, and so does the pack. PERQemu garbles curves, so gates and the rings of inverted pins are
+drawn as their whole shapes, and the strip of labels above the font, unreadable in the picture, is read as characters
+with their octal codes; both are assumptions, like the inverted selection in Pepper.
+
 **Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
```
