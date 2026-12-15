---
id: R-LANG-005.CR-1
target: R-LANG-005
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 58e7d5e517cc
to: 8fefa6cd83b1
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
+title: Statements by the syntax tests
+verifies: [C2, C4, C5, C6]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2, C4, C5, C6: `python/tests/test_syntax.py` `SyntaxTests.if_else_and_ranges`, `comments_and_semicolons`, `preview_block_becomes_statements`, `errors_are_located`; `typescript/tests/unit/syntax.test.ts`; conformance `lang-let-if`.
```
