---
id: TC-5
title: The left column's split
verifies: [C2, C3, C23]
---

Browser test on `pages/designer.html` in a 1280 × 800 window: the split resizer sits between the
outline and the gallery at half the left column's height, and `layout.left.split` is 0.5. Dragging it
up by 100 CSS pixels shrinks the outline and grows the gallery by 100 pixels and changes
`layout.left.split` accordingly; Down on the focused resizer moves the boundary 16 pixels down; dragging
it to the column's top or bottom stops with 80 pixels left to the outline or the gallery. Setting
`designer.layout = {left: {split: 0.25}}` places the boundary at a quarter of the column, a split of 2
is clamped, and collapsing and expanding the left column keeps the split.
