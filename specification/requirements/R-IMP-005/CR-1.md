---
id: R-IMP-005.CR-1
target: R-IMP-005
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: a4e3df6e8549
to: a76d5ced96f9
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
+title: Component files by the corpus
+verifies: [C1]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1: conformance `diag-import-missing`, `python/tests/test_imports.py` `FileImportTests`, `typescript/tests/unit/evaluate.test.ts` ("a syntax error in an imported file is reported with the file as its source").
```
