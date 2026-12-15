---
id: R-REND-014.CR-6
target: R-REND-014
kind: correction
version: 0.25.22
date: 2026-12-15
issue: 180
summary: "as built (#180): C10 and TC-3 speak of the vocabulary's Group; a pack's element of that name for its kit's own component (Mantine's Group, R-PACK-045.C4) lays out its children as that component does"
from: 97b51a2e6048
to: bf8406c3c040
---

## Clauses

@ C10 edit
~ A `Group` in an `HStack`, `VStack` or `ZStack` MUST NOT lay out its children itself: each MUST stand where it would stand as a child of the stack, through a `Group` in a `Group` too, so that in a `ZStack` they lie on one another in its alignment.{+ This is the vocabulary's `Group`: an element of that name a pack defines for its kit's own component (Mantine's `Group`, R-PACK-045.C4) lays out its children as that component does.+}

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -6,2 +6,2 @@
 
-In a browser, in a stack of 200 × 100 points: a `ZStack` (default, top leading, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing), each holding two framed shapes, two texts, a colour and a text, a 4-point line each way, two unframed shapes, a text and a `Spacer` between two texts, and a text filling the width beside a button. Each is drawn with its children in the stack, all in a `Group`, the first outside the `Group`, and in a `Group` in a `Group`; every child has the same box in the stack each time, and the stack the same size. In every shipped pack the same for the two framed shapes and the two texts in the default stacks. Python and TypeScript unit: a `Group` and a `Group` in it are written as elements around the stack's children, and the base stylesheet makes a `Group` `display: contents` and its stack rules reach through a `Group` and a `Group` in a `Group`.
+In a browser, in a stack of 200 × 100 points: a `ZStack` (default, top leading, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing), each holding two framed shapes, two texts, a colour and a text, a 4-point line each way, two unframed shapes, a text and a `Spacer` between two texts, and a text filling the width beside a button. Each is drawn with its children in the stack, all in a `Group`, the first outside the `Group`, and in a `Group` in a `Group`; every child has the same box in the stack each time, and the stack the same size. In every shipped pack whose `Group` is the vocabulary's (all but `mantine`) the same for the two framed shapes and the two texts in the default stacks. Python and TypeScript unit: a `Group` and a `Group` in it are written as elements around the stack's children, and the base stylesheet makes a `Group` `display: contents` and its stack rules reach through a `Group` and a `Group` in a `Group`.
```
