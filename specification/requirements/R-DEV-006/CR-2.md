---
id: R-DEV-006.CR-2
target: R-DEV-006
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): the isolation test leaves out the line break, which the corpus now holds (a linefeed in text) and which draws no box"
from: a3a543c4c367
to: 7d71a121288b
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -9,3 +9,3 @@
 shadow for every HTML element the renderer writes inside a frame (the conformance corpus, SVG drawing
-elements and table columns aside), boxes are `border-box` and tables collapse (C1); `.mkd-frame` is
+elements, table columns and line breaks aside), boxes are `border-box` and tables collapse (C1); `.mkd-frame` is
 `isolation: isolate`, `overflow: hidden` and `position: relative` (C2); every selector of `page.css` and
```
