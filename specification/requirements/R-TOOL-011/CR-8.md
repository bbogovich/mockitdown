---
id: R-TOOL-011.CR-8
target: R-TOOL-011
kind: revision
version: 0.26.4
date: 2026-12-15
issue: "#190"
summary: "as built (#190): a fit made while a frame waits to be measured is made again on the measured box, unless the view changed since (C16 new; TC-1: two tests; prose)"
from: da0a91d396fd
to: 13dceafb42cf
---

## Clauses

@ C16 insert after C15
+ A fit (C4, C5) made while a frame waits to be measured, or while the canvas is hidden, MUST be made again once the frames are measured, on the box the fitted frames or element have then, unless the view was set, panned or zoomed since the fit or a pointer drag or pinch is under way on the canvas.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Zoom and pan
-verifies: [C1, C2, C3, C4, C5, C6, C7, C9, C10, C11, C12, C13, C15]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C9, C10, C11, C12, C13, C15, C16]
 ---
@@ -29,2 +29,12 @@
 
+A fourth and a fifth test (C16, #190) run a code change and a fit in one task, so the fit always comes
+while the measuring is pending, whatever the machine's speed; the fourth checks this by the frame's box,
+still the one from before the change. The new code's texts are many times as wide as the old ones in any
+font. Fourth: `reveal` of the active and of an inactive mockup, `fit()`, `fitSelection()` with nothing
+selected, a second measuring (the canvas's `appearance` changed) and a rename after the fit, each leave
+the settled view fitted to the measured boxes; `fitSelection()` on a button not rendered yet ends centred
+on the button; `reveal` while Code mode hides the canvas is fitted once Design mode shows it. Fifth: a
+view set after the fit, also to the same values, the fitted mockup deleted, or the middle button held
+keep the view as it was; without a fit a measuring does not change the view.
+
 `node:test` (`canvas.test.ts`, IT-69): `clampZoom`, `stepZoom` up and down through every step,
--- a/prose.md
+++ b/prose.md
@@ -34 +34,7 @@
 widths and puts it back before the next rendering step.
+
+As built (#190): a fit is made at once on the boxes the frames have, so the view answers the key or the
+call without a wait, and is made again when the frames are measured if a measuring was pending: after a
+change of code a frame keeps its old width until its new content is rendered, and the view stayed fitted
+to that. The second fit dispatches its own `mockitdown-view`, and only when the view differs. A person
+who moved the view in between keeps it.
```
