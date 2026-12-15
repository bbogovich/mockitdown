---
id: R-LANG-003.CR-2
target: R-LANG-003
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 0c4ed733d1ab
to: 8b64c217aab1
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
+title: Top-level constructs by the syntax tests
+verifies: [C3, C5]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C3, C5: `python/tests/test_syntax.py` `SyntaxTests.errors_are_located` and `FileImportAliasTests`, `typescript/tests/unit/syntax.test.ts` ("syntax errors are located and worded as in the Python variant", "file import aliases: …").
```
