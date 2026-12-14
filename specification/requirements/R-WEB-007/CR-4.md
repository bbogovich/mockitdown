---
id: R-WEB-007.CR-4
target: R-WEB-007
kind: correction
version: 0.23.3
date: 2026-12-14
issue: 63
summary: "as built (#63): TC-1 steps 3 and 4 run at the first TypeScript release, with the README's release procedure"
from: 73c1301bc270
to: 123b116a4988
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,4 +6,4 @@
 
-Run by the issue that adds the workflow, after merging, with the release flow of the project's
-instructions:
+Steps 1 and 2 run in `npm test`. Steps 3 and 4 run at the first TypeScript release, with the release
+procedure of `typescript/README.md`:
 
```
