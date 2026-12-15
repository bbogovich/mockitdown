---
id: R-EVAL-007.CR-1
target: R-EVAL-007
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 1ceba07d0426
to: e770f7b1b061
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
+title: Values by the unit tests
+verifies: [C2, C4]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2, C4: `python/tests/test_expressions.py` `ExpressionTests.precedence_and_associativity`, `python/tests/test_evaluate.py` `ValueTests`, `typescript/tests/unit/evaluate.test.ts` ("arithmetic keeps…", "collections, tuples, dicts…"); conformance `lang-let-if`, `lang-expressions`.
```
