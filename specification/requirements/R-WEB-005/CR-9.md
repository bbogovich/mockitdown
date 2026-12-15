---
id: R-WEB-005.CR-9
target: R-WEB-005
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: a6f097a40d43
to: acd4b98068a6
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,9 @@
+---
+id: TC-3
+title: Test commands
+verifies: [C4]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C4: `typescript/tests/unit/package.test.ts` (the `npm test` script runs the `chromium` project).
```
