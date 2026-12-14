---
id: TC-2
title: The news pack's running applications and mimics, automated
verifies: [C10, C11]
---

Built by #151:

1. `python/tests/test_retro_packs.py` (`NewsPackTests`): the pack's own examples are, in index order, those C9 and C10
   name, each with `packs: ["news"]`, device `desktop`, chrome `none` and its title, holding the parts C10 names,
   rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack holds
   the bodies of the desktop and the running example; `SystemExamplesTests` lists `news` in its built and running
   packs (R-PACK-008.TC-2) (C10).
2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: news …"), light and dark: each example fills the
   1152 × 900 screen and paints only the palette; `news-running` shows the terminal overlapping Backgammon and drawn
   after it, with the Color Cube, the Console, the load average and the clock; `news-backgammon` shows at least eight
   capsule buttons, 24 points, the bar and the pieces of both sides, at most 15 each; `news-terminal` shows the `psh`
   session in the fixed-width font in front of the window it made; in each, every window lies inside the screen and
   the window in use is drawn last; every icon is a pack glyph or its words (C10, C11).
