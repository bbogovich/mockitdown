---
id: TC-2
title: The xerox-alto pack's running applications and mimics, automated
verifies: [C6, C7, C10, C11]
---

Built by #145:

1. `python/tests/test_retro_xerox_alto.py` (`XeroxAltoPackTests`): the pack's own examples are, in index order, those C9 and
   C10 name, each with `packs: ["xerox-alto"]`, device `desktop`, chrome `none` and its title, holding the parts C10
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `xerox-alto` in its built and
   running packs (R-PACK-008.TC-2) (C10).
2. `typescript/tests/browser/retro-xerox-alto.spec.mjs` (test "TC-2: xerox-alto …"), light and dark: each example fills the
   606 × 808 screen and paints only black and white; `xerox-alto-running` shows the command and status lines at the top and two Bravo windows, each under a black name bar, the first holding a bold heading and three paragraphs; `xerox-alto-executive` shows the `>` prompt and the `*.run` listing inside the top 16 lines with nothing below; `xerox-alto-smalltalk` shows the browser's four panes over the code pane, one item inverted in each (the browser is the active window), the code pane opening with the chosen message's name, over a workspace window, and the pop-up menu open with `compile` inverted; with another window put after the browser, the chosen items are shaded behind black text and not inverted; every icon is a pack glyph or its words
   (C6, C7, C10, C11).
