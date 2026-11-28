---
id: TC-3
title: Row text keeps its words, crowded rows wrap
verifies: [C6, C7]
---

Automated, new tests written by the fixing issue, expected values by hand:

1. Browser test (`typescript/tests/browser/rows.spec.mjs`, Chromium): render the
   shared `calendar` pattern at its index entry's device in `gsos`, `win1`, `win2`, `win95`, `macos9`,
   `nextstep`, `win31`, `mac-classic`, `lisa` and `base`. The title text "November 24 – 28, 2026" is at
   least as wide as its widest word ("November") and no line of it holds a single character; every child
   of the toolbar row lies inside the frame's content box horizontally; in `base` (the row fits) all the
   row's children share one line and the `Spacer` is wider than 0 (C6, C7).
2. The same test with a 320-point phone frame and an `HStack` of `Button("Today")`, `Text("Quarterly
   planning review")` and `Button("Done")`: the text's width is at least that of "Quarterly" and no child
   leaves the frame (C6, C7).
3. R-REND-013.TC-1 (no overlapping boxes among a row's children, `gallery-packs.spec.mjs` TC-4) still
   passes in every pack (C7).
