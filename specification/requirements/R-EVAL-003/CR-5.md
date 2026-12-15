---
id: R-EVAL-003.CR-5
target: R-EVAL-003
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: f6103cdf65df
to: 623803ece916
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-4.md
@@ -0,0 +1,9 @@
+---
+id: TC-4
+title: Views from expressions, by the corpus and evaluator tests
+verifies: [C3, C4, C5, C6, C7, C8]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C3, C4, C5, C6, C7, C8: `python/tests/test_evaluate.py` `CompletionTests.substitutes_unknown_views_and_nil_values`, `PastedSwiftUITests` and `ValueTests`, `typescript/tests/unit/evaluate.test.ts` ("unknown elements, names and modifiers are reported and evaluation completes"); conformance `lang-let-if`, `lang-text-markdown`, `lang-colors`, `eval-dotted-names`, `diag-unknown-element`.
```
