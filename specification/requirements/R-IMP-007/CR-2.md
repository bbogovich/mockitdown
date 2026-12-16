---
id: R-IMP-007.CR-2
target: R-IMP-007
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: a4b0bd01f16a
to: 631ca8568d22
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,7 @@
+---
+id: TC-2
+title: A file imported again under another library name
+verifies: [C9]
+---
+
+Automated by `python/tests/test_clause_gaps.py` `LibraryJoinTests.test_a_file_imported_again_under_another_name_joins_that_library_without_loading_again` (the file is loaded once, `acme.Card()` and `Co.Card()` both render) and by "R-IMP-007 TC-2" in `typescript/tests/unit/clause-gaps.test.ts` (the same sources, no diagnostic).
```
