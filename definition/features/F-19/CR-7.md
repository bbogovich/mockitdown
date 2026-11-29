---
id: F-19.CR-7
target: F-19
kind: additive
version: 0.20.0
date: 2026-11-29
issue: "#136"
summary: "designer drag selection, the left column's split and new mockups from templates (#136, #137, #138; SRC-27)"
from: 4d5304b49847
to: a8f0c771e23a
---

## Clauses

@ C24 insert after AC11
+ Dragging an element from the gallery, the outline or the view never selects text in the page; text can still be selected in fields and in the code view when nothing is being dragged.
@ C25 insert after C24
+ The outline and the gallery share the left column, and the boundary between them can be moved to give either more room; its position is kept with the rest of the designer's layout.
@ AC12 insert after C25
+ Dragging a gallery card across the page onto the canvas inserts the element and leaves no text of the page selected.
@ AC13 insert after AC12
+ Moving the boundary between the outline and the gallery, by pointer or keyboard, resizes both, and the layout the designer reports holds the new position.

## Files

(none)
