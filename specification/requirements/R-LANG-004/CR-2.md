---
id: R-LANG-004.CR-2
target: R-LANG-004
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 6635d6616b5a
to: 4b1fa4215172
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
+title: Struct declarations by the syntax tests
+verifies: [C1, C3, C5, C7, C8, C9]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C3, C5, C7, C8, C9: `python/tests/test_syntax.py` `SyntaxTests.imports_directive_struct_statements` and `errors_are_located`, `OptionalViewPropertyTests`; `python/tests/test_evaluate.py` `BlockContentTests`; `typescript/tests/unit/syntax.test.ts` ("modules: imports, directives, structs, statements and #Preview", "optional view properties…"); conformance `import-inline-struct`, `import-component`.
```
