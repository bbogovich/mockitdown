---
id: TC-2
title: The perq pack's running applications and mimics, automated
verifies: [C6, C7, C9, C10]
---

Built by #147:

1. `python/tests/test_retro_perq.py` (`PerqPackTests`): the pack's own examples are, in index order, those C8 and
   C9 name, each with `packs: ["perq"]`, device `desktop`, chrome `none` and its title, holding the parts C9
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; both DP windows name one file; the Pascal program fits the text's
   width and height; the Font Editor's panel lists its thirteen commands in order, and `ORD` is the octal code of the
   letter `ASC` names, which is its place in the table; `SystemExamplesTests` lists `perq` in its built and
   running packs (R-PACK-008.TC-2) (C9).
2. `typescript/tests/browser/retro-perq.spec.mjs` (test "TC-2: perq …"), light and dark: each example fills the
   768 × 1024 screen and paints only black and white; `perq-running` shows two overlapping DP windows on one drawing, the one in front drawn last,
   the one behind with its pins 24 points apart where the front's are 12 and its chips twice as wide, each with its resize
   box; the front holds at least five chips with their pin names, a gate and 40 wires one point thick, at least three at
   every chip, and a selected name inverted; the button legend at the bottom left and the status lines right of it, below
   the windows; `perq-pepper` shows the title line, the mode, the four held texts and a Pascal program inside the text's
   area, one line inverted and one with the caret; `perq-font-editor` shows the letter's pixels on whole squares of the
   8-point grid and the same letter at an eighth of the size under `CHAR`, the panels right of the grid under their black
   bands, `CONFIRM` between `FIXED WIDTH` and `FONT HT` with nothing picked, the width line as many squares from the
   grid's left side as `WIDTH` says, and the font 15 characters to a row, 45 points a row, the one `ASC` names inverted;
   every icon is a pack glyph or its words (C6, C7, C9, C10).
