---
id: R-EVAL-006.CR-1
target: R-EVAL-006
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: b1651b061c24
to: 92fad5efc478
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,11 @@
+---
+id: TC-2
+title: ForEach by the corpus and evaluator tests
+verifies: [C1, C4, C5, C6]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C6: conformance `lang-foreach`, `edit-foreach`; `python/tests/test_evaluate.py`, `typescript/tests/unit/evaluate.test.ts` ("let, if/else and ForEach over lists, counts and dicts").
+
+2. C4, C5: `python/tests/test_diagnostics.py` `CollectorTests.foreach_reports_once` and `CodeTests`; the `foreach` code is among the corpus's listed codes.
```
