---
id: R-PACK-024.CR-9
target: R-PACK-024
kind: correction
version: 0.26.25
date: 2026-12-16
issue: "#213"
summary: "as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos"
from: 735bdc59f7e3
to: 258ac6385dc9
---

## Clauses

@ C14 insert after C13
+ The badge of a picture button MUST stand beside the picture, inside the button's border, which widens for it, and MUST NOT cover any of the picture.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The riscos pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14]
 ---
@@ -58 +58,4 @@
    every pack with a period (R-PACK-031.TC-1) (C11, C12).
+
+8. `typescript/tests/browser/swiftui-details.spec.mjs`, in both letters: the badge of an `IconButton` and of a `Button` with a
+   picture alone stands right of the picture and within the button (C14).
--- a/prose.md
+++ b/prose.md
@@ -31 +31,3 @@
 
+**As built (#213).** RISC OS has no badges; the shared `admin-console` puts one on its bell. The pack's border is square and its icon
+fills the button, so a badge over the corner, as other packs draw it, covered the icon's edge (C14).
```
