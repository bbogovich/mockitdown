---
id: R-TOOL-005.CR-7
target: R-TOOL-005
kind: revision
version: 0.20.0
date: 2026-11-29
issue: "#136"
summary: "designer drag selection, the left column's split and new mockups from templates (#136, #137, #138; SRC-27)"
from: 2fcfca24fb3e
to: ca58d2f48fae
---

## Clauses

@ C13 insert after C12
+ While a drag of C7 is armed (pressed, not yet moved 4 CSS pixels) or running, no text of the document MUST become selected: the drag module MUST cancel `selectstart` in the document, MUST clear the document's selection when the drag begins, and MUST set `user-select: none` on the document's root element until the drag ends, restoring its previous value; pressing a drag source MUST still focus it, a press released without moving MUST still act as a click, and outside a drag text fields and the code view MUST select text as before.

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,14 @@
+---
+id: TC-3
+title: A drag selects no text
+verifies: [C13]
+---
+
+Browser test on `pages/designer.html`: the pointer is pressed on a gallery card in the lower left panel
+and moved, in steps, across the outline, the toolbar's labels and the canvas onto a container of the
+active mockup, then released. During the move and after the drop `document.getSelection()` is collapsed
+(its `toString()` is empty) and the root element's computed `user-select` is `none` while the drag runs
+and back to its former value after it; the element is inserted as C5 says. The same holds for an outline
+row dragged onto another row, and for a drag cancelled with Esc. A press on a card released without
+moving still selects the card's add behaviour of R-TOOL-004 (a click), and after the drag a double-click
+in the inspector's text field selects its word.
```
