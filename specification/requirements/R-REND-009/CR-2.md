---
id: R-REND-009.CR-2
target: R-REND-009
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 9a8909d5165d
to: fdc407b7f9d9
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,9 @@
+---
+id: TC-2
+title: Presented views by the corpus
+verifies: [C3]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C3: conformance `present-sheet`, `present-popover`, `present-popover-modifier`, `overlay-sheet`.
```
