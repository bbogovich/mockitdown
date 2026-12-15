---
id: R-LANG-001.CR-1
target: R-LANG-001
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: cbe8b18acc6b
to: eb39f308e38d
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
+title: Lexer by the syntax tests
+verifies: [C1, C2, C4, C5, C6, C8]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C2, C4, C5, C6, C8: `python/tests/test_syntax.py` `SyntaxTests` (`comments_and_semicolons`, `errors_are_located`, `closure_params_and_interpolation`), `typescript/tests/unit/syntax.test.ts` ("tokens: numbers keep int and float apart, keywords, punctuation", "columns count code points, as Python does", "syntax errors are located and worded as in the Python variant"); conformance `lang-unicode`, `lang-escape`, `diag-syntax-error`.
```
