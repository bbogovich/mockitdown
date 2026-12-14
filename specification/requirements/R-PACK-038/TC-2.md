---
id: TC-2
title: The visi-on pack's running applications and mimics, automated
verifies: [C9, C11]
---

Built by #149:

1. `python/tests/test_retro_visi_on.py` (`VisiOnPackTests`): the pack's own examples are, in index order, those C8 and
   C9 name, each with `packs: ["visi-on"]`, device `desktop`, chrome `none` and its title, holding the parts C9
   names, every window but the last `.inactive()`, rendering light and dark without a diagnostic and writing no colour;
   the graph has three named series of as many points as labels; the budget's totals, its last line and the selected
   cell are the sums the rows and the formula give; the example site's page for the pack holds the bodies of the
   desktop and the running example; `SystemExamplesTests` lists `visi-on` in its built and running packs
   (R-PACK-008.TC-2) (C9).
2. `typescript/tests/browser/retro-visi-on.spec.mjs` (test "TC-2: visi-on …"), light and dark: each example fills the
   640 × 400 screen and paints only black and white, with every window inside the screen above the global command line
   and the active one, alone, drawn last; every icon is a pack glyph or its words; `visi-on-running` shows Word, Graph
   and Services overlapping with Services active, Calc closed in the upper right, three white lines whose points carry
   their series' own symbol, the same three on the legend's keys, the value axis with its ticks, the lines clear of
   Services and the legend inside the window; `visi-on-word` shows the status fields, the ruler and the text filling the
   screen above the global command line, wrapped at 65 characters, the caret on the line the fields name;
   `visi-on-calc` shows the selected cell, column D and row 6 inverted, the formula on the entry line, no row cut off and
   every command inside the window, with Word and Services closed beside it (C9, C11).
