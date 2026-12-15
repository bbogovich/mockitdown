---
id: R-LANG-007.CR-3
target: R-LANG-007
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: a4f5c08d47b1
to: 10e2d129ea62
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
+title: Calls and closures by the syntax tests
+verifies: [C1, C2, C6, C7]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C2, C6, C7: `python/tests/test_syntax.py` `SyntaxTests` (`modifier_chain_across_lines`, `trailing_and_labeled_closures`, `closure_params_and_interpolation`, `errors_are_located`) and `DottedCalleeTests`; `typescript/tests/unit/syntax.test.ts`; conformance `lang-modifiers-layout`, `eval-dotted-names`.
```
