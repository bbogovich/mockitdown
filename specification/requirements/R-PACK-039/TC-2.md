---
id: TC-2
title: The news pack's running applications and mimics, automated
verifies: [C8, C10, C11]
---

Built by #151:

1. `python/tests/test_retro_news.py` (`NewsPackTests`): the pack's own examples are, in index order, those C9 and C10
   name, each with `packs: ["news"]`, device `desktop`, chrome `none` and its title, holding the parts C10 names,
   rendering light and dark without a diagnostic and writing no colour but a circle's stroke in the text's; the two
   Backgammon boards are those that listed rolls and moves, each checked against the dice and the other side's points,
   give from the starting position; the `psh` session is balanced, prints what its operators give, and the title, place,
   size and circles of its window are the program's; the sizes `df` prints add up; the board's doc speaks of the score; the
   example site's page for the pack holds
   the bodies of the desktop and the running example; `SystemExamplesTests` lists `news` in its built and running
   packs (R-PACK-008.TC-2) (C10).
2. `typescript/tests/browser/retro-news.spec.mjs` (test "TC-2: news …"), light and dark: each example fills the
   1152 × 900 screen and paints only the palette; `news-running` shows the terminal overlapping Backgammon and drawn
   after it, with the Color Cube, the Console, the load average and the clock, each where the capture has it; it and
   `news-backgammon` show nine capsule buttons in two rows, the message under them inside the 93-point panel, 24 points,
   the bar and 15 pieces a side; a terminal holds 80 characters of 7 points a line, black, from its left edge; `news-terminal` shows the `psh`
   session in the fixed-width font in front of the window it made, whose twelve circles lie inside it and pass through its
   middle; in each, every window lies inside the screen and
   the window in use is drawn last; every icon is a pack glyph or its words (C10, C11).
