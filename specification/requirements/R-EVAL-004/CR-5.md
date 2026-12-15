---
id: R-EVAL-004.CR-5
target: R-EVAL-004
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: a3c56c3c993a
to: bcbad9de4b75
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
+title: Element calls by the corpus and evaluator tests
+verifies: [C1, C2, C3, C4, C5, C6]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C2, C3, C4, C5, C6: `python/tests/test_evaluate.py` (`TrailingClosureTargetTests`, `PastedSwiftUITests.action_closures_are_not_evaluated`), `python/tests/test_roles.py` and `python/tests/test_pack_registry.py` (`params` and `defaults` read in order), `typescript/tests/unit/evaluate.test.ts`; conformance `lang-modifiers-layout`, `lang-stacks-spacing`, `diag-template-slots` and every `role-*` and `pack-*` case, which call elements with positional, labelled and closure arguments.
```
