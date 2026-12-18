---
id: TC-2
title: A button's badge
verifies: [C6]
---

Browser test (`typescript/tests/browser/gallery-render.spec.mjs`, "R-PACK-009 TC-2"): `IconButton("bell").badge(3)` and
`IconButton("bell").badge(12)` in every shipped pack, light and dark. In `base` the badge reaches past the button's top
and right edges, carries a 2-point ring, and the one-figure badge covers at most 16 square points of the icon's box; in
every pack that stands the badge inside the button, it lies inside the button and off the icon.
