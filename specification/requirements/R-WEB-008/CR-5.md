---
id: R-WEB-008.CR-5
target: R-WEB-008
kind: correction
version: 0.23.11
date: 2026-12-14
issue: 138
summary: "as built (#138): TC-1 verifies the demo's templates (C12)"
from: ad9b4caed030
to: 26961a08fbb4
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The demo page on the development server
-verifies: [C1, C2, C3, C4, C5, C8]
+verifies: [C1, C2, C3, C4, C5, C8, C12]
 ---
@@ -22 +22,3 @@
 6. The designer's `help-href` is `designer-help.html` (C5).
+7. New Mockup offers Blank and the twelve shared patterns of `shared/patterns/index.json`, read from the
+   served folder (C12; `typescript/tests/browser/templates.spec.mjs`, "TC-1 step 2").
--- a/prose.md
+++ b/prose.md
@@ -6,4 +6,4 @@
 cannot fall behind the commands. It is written for someone who has never used the tools, opens
-with an annotated screenshot of the designer's parts, and shows the Commands menu, its inline prompt and a
-gallery drag as screenshots of the demo. The Pages workflow assembles both pages at `/designer/` exactly as it
+with an annotated screenshot of the designer's parts, and shows the Commands menu, its inline prompt, the template
+picker and a gallery drag as screenshots of the demo. The Pages workflow assembles both pages at `/designer/` exactly as it
 assembles the gallery at `/gallery/`.
```
