---
id: R-ANN-001.CR-3
target: R-ANN-001
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: a780b13f7c9f
to: 7131714c5a0c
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
+title: Callout clauses by the conformance corpus
+verifies: [C1, C2, C3, C5]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C2, C3, C5: the conformance cases of `shared/conformance/`, run by `python/tests/test_conformance.py` and `typescript/tests/unit/conformance.test.ts`: `annotate-callout`, `annotate-annotation-alias`, `annotate-callout-label`, `annotate-callout-label-side`, `annotate-callout-color` (C3) and `annotate-free-elements` (the `Callout` element, C5, with `annotate-position-zstack`); the browser test `typescript/tests/browser/annotations.spec.mjs` draws the marks.
```
