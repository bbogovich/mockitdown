---
id: R-REND-014.CR-3
target: R-REND-014
kind: revision
version: 0.24.4
date: 2026-12-14
issue: 157
summary: "as built (#157): a framed shape follows its stack's alignment, centred by default, and fills an axis without a frame (C7, C8, TC-2)"
from: 0793372eb8b8
to: f260b5c98e3b
---

## Clauses

@ C7 insert after C6
+ On an axis its frame gives a length for (`width:` or `height:`), a shape MUST keep that length and, across an `HStack` or `VStack` and on both axes of a `ZStack`, stand where the stack's alignment puts it, centred by default.
@ C8 insert after C7
+ On an axis its frame gives no length for, a shape MUST fill the room its `HStack`, `VStack` or `ZStack` offers it, along the stack as well as across it; a pack element that has a size of its own keeps it.

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,7 @@
+---
+id: TC-2
+title: A framed shape in a larger stack
+verifies: [C3, C7, C8]
+---
+
+In a browser, in a stack of 200 × 100 points: each of `Circle`, `Ellipse`, `Capsule`, `Rectangle` and `RoundedRectangle`, without a frame, with a width, with a height and with both, in a `ZStack` (default, top leading, top, bottom, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing). On each axis the shape's box has the frame's length at the place the alignment gives, or the stack's whole length; also with `maxWidth: .infinity` and a height, an `.offset` and a callout. In every shipped pack the same for a `Circle` and a `Rectangle` in the default stacks and a bottom trailing `ZStack`. Python and TypeScript unit: a shape framed on one axis has that length and no `flex` inline.
--- a/prose.md
+++ b/prose.md
@@ -4,2 +4,4 @@
 
+A shape stands where SwiftUI puts it (C7, C8). Before #157 the base stylesheet stretched every shape across its stack, which for a shape with a length of its own means the start: a framed circle in a taller `ZStack` or `HStack` stood at the top, and one in a wider `VStack` at the leading edge. In a `ZStack` a shape without a width was 8 points wide instead of as wide as the stack, and a shape framed on one axis did not grow along its stack. A largest size (`maxHeight: 40`) is not a length of C7: the shape fills up to it and stands at the start of the rest.
+
 **Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.
```
