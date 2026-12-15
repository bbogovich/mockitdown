---
id: R-EVAL-005.CR-5
target: R-EVAL-005
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 3f94106a19ae
to: b6beb88dbf12
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-4.md
@@ -0,0 +1,11 @@
+---
+id: TC-4
+title: Structs by the corpus and evaluator tests
+verifies: [C3, C5, C6, C7, C8]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C3, C5, C6, C8: `python/tests/test_evaluate.py` `BlockContentTests` and `SelfEmbeddingTests`, `typescript/tests/unit/evaluate.test.ts` ("structs: properties, defaults, trailing view content…", "a template: …"); conformance `import-component`, `import-inline-struct`, `diag-template-slots`.
+
+2. C7: `SelfEmbeddingTests.cycle_through_defaults_and_computed_properties` of `python/tests/test_evaluate.py` and the TypeScript twin.
```
