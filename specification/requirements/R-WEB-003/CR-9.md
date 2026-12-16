---
id: R-WEB-003.CR-9
target: R-WEB-003
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: f21a625a95dd
to: 091250cf51c3
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,7 @@
+---
+id: TC-3
+title: The server's content type for .mockitdown and its refusal of other methods
+verifies: [C7, C8]
+---
+
+Recorded by the audit follow-up of issue #210; no test was added for it, because the clauses are tested already. `typescript/tests/unit/serve.test.ts` starts the server on a free port: "pages, modules, pack stylesheets, JSON and .mockitdown with their content types" asserts `text/plain; charset=utf-8` for a `.mockitdown` file (C7), and "methods other than GET and HEAD are 405" asserts the status (C8).
```
