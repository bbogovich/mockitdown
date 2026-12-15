---
id: R-REND-014.CR-5
target: R-REND-014
kind: revision
version: 0.25.7
date: 2026-12-14
issue: 161
summary: "as built (#161): the children of a Group stand as the stack's own children, layered in a ZStack (C10, TC-3)"
from: 33d4b9bac46a
to: 97b51a2e6048
---

## Clauses

@ C10 insert after C9
+ A `Group` in an `HStack`, `VStack` or `ZStack` MUST NOT lay out its children itself: each MUST stand where it would stand as a child of the stack, through a `Group` in a `Group` too, so that in a `ZStack` they lie on one another in its alignment.

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,7 @@
+---
+id: TC-3
+title: The children of a Group in a stack
+verifies: [C10]
+---
+
+In a browser, in a stack of 200 × 100 points: a `ZStack` (default, top leading, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing), each holding two framed shapes, two texts, a colour and a text, a 4-point line each way, two unframed shapes, a text and a `Spacer` between two texts, and a text filling the width beside a button. Each is drawn with its children in the stack, all in a `Group`, the first outside the `Group`, and in a `Group` in a `Group`; every child has the same box in the stack each time, and the stack the same size. In every shipped pack the same for the two framed shapes and the two texts in the default stacks. Python and TypeScript unit: a `Group` and a `Group` in it are written as elements around the stack's children, and the base stylesheet makes a `Group` `display: contents` and its stack rules reach through a `Group` and a `Group` in a `Group`.
--- a/prose.md
+++ b/prose.md
@@ -8,2 +8,4 @@
 
+A `Group` has no layout in SwiftUI: its children are the stack's (C10). The renderer writes it as an element of `display: contents`, which hands its children to the stack's layout, but the stylesheet's rules for a stack's children did not reach through it. Before #161 the children of a `Group` in a `ZStack` were laid out one below another instead of on one another, and in an `HStack` or `VStack` a child filling the stack (`maxWidth: .infinity`) or a shape framed on one axis in a `Group` in a `Group` kept its own size. No shipped mockup put a `Group` in a stack, and none is drawn differently now. Rules a pack writes for a stack's children still see only the stack's own children.
+
 **Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.
```
