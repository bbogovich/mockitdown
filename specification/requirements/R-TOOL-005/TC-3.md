---
id: TC-3
title: A drag selects no text
verifies: [C13]
---

Browser test on `pages/designer.html`: the pointer is pressed on a gallery card in the lower left panel
and moved, in steps, across the outline, the toolbar's labels and the canvas onto a container of the
active mockup, then released. During the move and after the drop `document.getSelection()` is collapsed
(its `toString()` is empty) and the root element's computed `user-select` is `none` while the drag runs
and back to its former value after it; the element is inserted as C5 says. The same holds for an outline
row dragged onto another row, and for a drag cancelled with Esc. A press on a card released without
moving still selects the card's add behaviour of R-TOOL-004 (a click), and after the drag a double-click
in the inspector's text field selects its word.
