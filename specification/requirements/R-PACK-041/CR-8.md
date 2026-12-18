---
id: R-PACK-041.CR-8
target: R-PACK-041
kind: correction
version: 0.30.5
date: 2026-12-18
issue: "#233"
summary: "as built (#233): pickerStyle on a container styles its Pickers, the container keeps its style (R-PACK-009.C2); a Button labelled only by symbols is icon-only (R-PACK-014.C21); swiftui's button badge after its content or over a drawn box's corner, covering neither symbol nor words (C22); the Mac alert's generic app icon (R-PACK-048.C17) and no destination text for a form's NavigationLink (C18); catalyst's UIColorWell takes its stack's alignment (R-PACK-041.C8); riscos's bell without the alarm's red marks (R-PACK-024.C12)"
from: d283eabae6bc
to: 65e9e6e924ea
---

## Clauses

@ C8 insert after C7
+ A `UIColorWell` MUST take its stack's alignment as any control does, so that in a centred stack it stands in the middle as a `UIActivityIndicatorView` does, in both idioms.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The pack, automated
-verifies: [C1, C2, C3, C4, C5, C7]
+verifies: [C1, C2, C3, C4, C5, C7, C8]
 ---
@@ -26 +26,3 @@
    `UIActivityIndicatorView` 16 points in the Mac idiom; 48 × 24 and 20 points on screen in the iPad idiom (C3).
+9. `typescript/tests/browser/swiftui-small-faults.spec.mjs`, in both letters: in a centred `VStack` the `UIColorWell`'s centre is within
+   1.5 points of the `UIActivityIndicatorView`'s, in the Mac and the iPad idiom (C8); `test_swiftui_small_faults.py` `PackRules` (its rule's `align-self: auto`).
```
