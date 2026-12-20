---
id: R-PACK-055.CR-2
target: R-PACK-055
kind: correction
version: 0.31.2
date: 2026-12-20
issue: "#255"
summary: "R-PACK-055 as built (#255): shared examples' toasts, segmented controls and search fields drawn after R-PACK-031.C5 as in xerox-star; six short rules the same as xerox-star's"
from: 378000ed488c
to: c8569f0b7a52
---

## Clauses

(none)

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -15,4 +15,7 @@
 pack page shows both. The menu icons in a window's header are the pack's own drawings after the guide's words
-("box with three bars", "box with bar on top"). No rule is shared with `xerox-star` in a partial: only five short rules of the two
+("box with three bars", "box with bar on top"). No rule is shared with `xerox-star` in a partial: only six short rules of the two
 stylesheets are the same, and `xerox-star`'s files are unchanged. Xerox's current terms name Xerox a trademark of
 XRX Brandco LLC and no longer list GlobalView.
+Shared examples' toasts, segmented controls and search fields follow R-PACK-031.C5 as in `xerox-star`: a toast is a
+framed message centred in the screen, not a line in the message area; a segmented control is a row of choice boxes
+to mark, while the pack's own `ChoiceButtons` stay boxes in reverse video; a search field has no magnifier.
```
