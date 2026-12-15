---
id: R-REND-014.CR-4
target: R-REND-014
kind: revision
version: 0.25.6
date: 2026-12-14
issue: 160
summary: "as built (#160): a length its frame gives is drawn at that length below the 8-point minimum too (C9, TC-2)"
from: f260b5c98e3b
to: 33d4b9bac46a
---

## Clauses

@ C9 insert after C8
+ A length its frame gives (`width:` or `height:`) MUST be drawn at that length also below the 8 points a shape without one has at least, in a pack element as in a plain shape; only borders a pack draws on the shape (the 2-point pencil stroke of `sketch`) MAY make it thicker.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,5 +3,5 @@
 title: A framed shape in a larger stack
-verifies: [C3, C7, C8]
+verifies: [C3, C7, C8, C9]
 ---
 
-In a browser, in a stack of 200 × 100 points: each of `Circle`, `Ellipse`, `Capsule`, `Rectangle` and `RoundedRectangle`, without a frame, with a width, with a height and with both, in a `ZStack` (default, top leading, top, bottom, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing). On each axis the shape's box has the frame's length at the place the alignment gives, or the stack's whole length; also with `maxWidth: .infinity` and a height, an `.offset` and a callout. In every shipped pack the same for a `Circle` and a `Rectangle` in the default stacks and a bottom trailing `ZStack`. Python and TypeScript unit: a shape framed on one axis has that length and no `flex` inline.
+In a browser, in a stack of 200 × 100 points: each of `Circle`, `Ellipse`, `Capsule`, `Rectangle` and `RoundedRectangle`, without a frame, with a width, with a height and with both, in a `ZStack` (default, top leading, top, bottom, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing). On each axis the shape's box has the frame's length at the place the alignment gives, or the stack's whole length; also with `maxWidth: .infinity` and a height, an `.offset` and a callout. In every shipped pack the same for a `Circle` and a `Rectangle` in the default stacks and a bottom trailing `ZStack`. Python and TypeScript unit: a shape framed on one axis has that length and no `flex` inline. Lines thinner than the minimum (C9): a `Rectangle`, `Capsule`, `Ellipse` and `RoundedRectangle` 1 and 4 points high, 1 and 4 points wide, and 4 × 1, in every stack above, and a `Rectangle` so in the default stacks of every shipped pack (in `sketch`, whose pencil border is 2 points, only the 4-point lines). Python and TypeScript unit: the frame's 1- or 4-point length is written whole, and the base stylesheet lifts the minimum on each axis the frame gives a length for.
--- a/prose.md
+++ b/prose.md
@@ -6,2 +6,4 @@
 
+A shape without a frame is at least 8 × 8 points, so that one with nothing to fill is still seen. Before #160 that minimum held on an axis its frame gave a length for too, so `Rectangle().frame(height: 1)` was drawn 8 points high; the paint pictures of the period packs and the page dots of the SwiftUI iPad home screen were drawn thicker than their code says. Now a length the frame gives is drawn as it is (C9). A largest size below 8 points (`maxHeight: 4`) is not such a length and still draws 8.
+
 **Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.
```
