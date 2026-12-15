---
id: R-REND-010.CR-1
target: R-REND-010
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 489af3319e39
to: e33f2531f085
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
+title: Source option by the corpus
+verifies: [C2, C3]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2, C3: conformance `option-elements`, `option-source`; `python/tests/test_api.py`, `typescript/tests/unit/render.test.ts`.
```
