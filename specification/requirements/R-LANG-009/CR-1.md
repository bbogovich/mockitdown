---
id: R-LANG-009.CR-1
target: R-LANG-009
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: bf2ab7d66295
to: f8e539a76812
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
+title: Diagnostic locations
+verifies: [C2]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2: `python/tests/test_diagnostics.py` `ContentTests.file_name_for_a_problem_in_a_file`; `typescript/tests/unit/diagnostics.test.ts`; `typescript/tests/unit/evaluate.test.ts` ("a syntax error in an imported file is reported with the file as its source").
```
