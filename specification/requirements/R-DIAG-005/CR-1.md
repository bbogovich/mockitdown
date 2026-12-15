---
id: R-DIAG-005.CR-1
target: R-DIAG-005
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 9ef12b57a306
to: 2bde5944ea0f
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
+title: Errors with the figure
+verifies: [C2]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2: conformance `diag-errors-shown` (errors above the figure with the rest rendered) and `python/tests/test_diagnostics.py` `ErrorBoxTests.box_before_the_figure`.
```
