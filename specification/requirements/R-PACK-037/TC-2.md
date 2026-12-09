---
id: TC-2
title: The perq pack's running applications and mimics, automated
verifies: [C9, C10]
---

Built by #147:

1. `python/tests/test_retro_packs.py` (`PerqPackTests`): the pack's own examples are, in index order, those C8 and
   C9 name, each with `packs: ["perq"]`, device `desktop`, chrome `none` and its title, holding the parts C9
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `perq` in its built and
   running packs (R-PACK-008.TC-2) (C9).
2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: perq …"), light and dark: each example fills the
   768 × 1024 screen and paints only black and white; `perq-running` shows two overlapping DP windows on a circuit (chips as boxes with pin names, wires), the front one zoomed in, each with its resize box, the button legend at the bottom left and the status lines; `perq-pepper` shows a Pascal program with an inverted selection and Pepper's status line; `perq-font-editor` shows one letter enlarged on a grid, the font's characters in a row, the command menu and the confirm box over them; every icon is a pack glyph or its words
   (C9, C10).
