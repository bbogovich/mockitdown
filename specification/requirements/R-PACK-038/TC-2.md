---
id: TC-2
title: The visi-on pack's running applications and mimics, automated
verifies: [C9, C11]
---

Built by #149:

1. `python/tests/test_retro_visi_on.py` (`VisiOnPackTests`): the pack's own examples are, in index order, those C8 and
   C9 name, each with `packs: ["visi-on"]`, device `desktop`, chrome `none` and its title, holding the parts C9
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `visi-on` in its built and
   running packs (R-PACK-008.TC-2) (C9).
2. `typescript/tests/browser/retro-visi-on.spec.mjs` (test "TC-2: visi-on …"), light and dark: each example fills the
   640 × 400 screen and paints only black and white; `visi-on-running` shows Word, Graph (three series and a legend) and Services overlapping with Services active and drawn last, Calc closed in the upper right; `visi-on-word` shows a document with its status fields and ruler filling the screen above the global command line; `visi-on-calc` shows a budget with one cell selected and its formula on the entry line; in each, every window lies inside the screen above the global command line; every icon is a pack glyph or its words
   (C9, C11).
