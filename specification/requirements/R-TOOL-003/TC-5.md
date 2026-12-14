---
id: TC-5
title: The left column's split
verifies: [C2, C3, C23, C24]
---

Browser tests (`typescript/tests/browser/designer-split.spec.mjs`, the four named "TC-5") on `pages/designer.html` in a 1280 × 800 window: the split resizer sits between the
outline and the gallery at half the left column's height, and `layout.left.split` is 0.5. Dragging it
up by 100 CSS pixels shrinks the outline and grows the gallery by 100 pixels and changes
`layout.left.split` accordingly; Down on the focused resizer moves the boundary 16 pixels down; dragging
it to the column's top or bottom stops with 80 pixels left to the outline or the gallery. Setting
`designer.layout = {left: {split: 0.25}}` places the boundary at a quarter of the column, a split of 2
is clamped, and collapsing and expanding the left column keeps the split. The aria values
state the share shown and its limits throughout.

A `layout` without `split`, as saved before it existed, keeps the split; one set while the column is
collapsed or before the designer is in the page is kept, and the panes have 80 pixels once shown. In a
lower designer a split of 0.2 shows the outline at 80 pixels and stays 0.2; without room for 80 pixels
each, the panes are equally high and neither a drag nor a key changes the split; at the first height
again the split asked for is shown. A drag selects no text, follows the pointer back from beyond the
limits without an offset and ends with the press, and the right button drags nothing.
