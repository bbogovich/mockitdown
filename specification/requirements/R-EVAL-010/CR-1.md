---
id: R-EVAL-010.CR-1
target: R-EVAL-010
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 1c39a1e8b318
to: d808a110c36b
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
+title: Screen metadata by the corpus
+verifies: [C2, C3]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2: conformance `option-screen-meta`, `appearance-screen-dark`, `chrome-screen`, `device-screen`, `diag-unknown-appearance`.
+
+2. C3: `python/tests/test_syntax.py` `SyntaxTests.imports_directive_struct_statements` and `python/tests/test_imports.py` `FileImportTests.directives_are_ignored`; `typescript/tests/unit/syntax.test.ts` ("modules: imports, directives, structs, statements and #Preview").
```
