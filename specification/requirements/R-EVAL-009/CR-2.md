---
id: R-EVAL-009.CR-2
target: R-EVAL-009
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 9bca08846df3
to: 6eb5e24ce4b9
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
+title: Modifiers by the corpus
+verifies: [C1, C4, C7]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C4, C7: conformance `lang-modifiers-layout`, `lang-fonts`, `lang-colors`, `lang-ids-refs`, `shape-*` and `overlay-overlay`; `python/tests/test_evaluate.py` `PastedSwiftUITests`; `python/tests/test_layout.py`.
+
+2. C1: conformance `lang-modifiers-layout` and `annotate-stacked` (a modifier chain on one view).
```
