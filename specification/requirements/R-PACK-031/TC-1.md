---
id: TC-1
title: Period palette, icons and imagery
verifies: [C1, C2, C3, C4, C5]
---

Automated, written by the issue that builds the mechanism and grown by each pack issue:

1. `python/tests/test_period.py`: every pack of C1 declares `period` with a well-formed `palette`,
   `icons` whose values are icons the pack defines, `iconFallback` and `imagery` (C1). A mockup
   `Label("Find", systemImage: "magnifyingglass")` in a pack whose `period.icons` maps
   `magnifyingglass` renders the pack's icon, and in a pack that does not map it renders the fallback;
   `"text"` renders the word "Find" and no glyph (C2). `Image("photo")` renders per `imagery` for one
   pack of each kind (C3). The same assertions in `typescript/tests/unit/period.test.ts`, with the same
   expected values.
2. `typescript/tests/browser/period.spec.mjs`: for every pack with a list palette, each example its
   Examples tab shows and every element sample, rendered light and dark: every computed `color`,
   `background-color`, `border-*-color` and SVG `fill`/`stroke` of a visible element, with alpha 1, is in
   the palette (C4); no rendered icon is a glyph of the shared icon set (C2); no `img` shows an unprocessed
   photograph unless `imagery` is `photo` (C3). It fails today for the shared patterns in `win1`.
3. The same browser test: in every period pack, a `Picker(.segmented)`, a `Toggle`, a search field and a
   toast render without the base pack's modern look (no pill track, no switch knob, no magnifier glyph,
   no floating toast), each as the control the pack names in its `doc` (C5).
