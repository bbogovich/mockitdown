---
id: R-IMP-005.CR-2
target: R-IMP-005
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: a76d5ced96f9
to: 276413bef02b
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
+title: The import cache follows the file's modification time
+verifies: [C3]
+---
+
+Automated by `python/tests/test_clause_gaps.py` `ImportCacheTests.test_a_changed_file_is_parsed_again_and_an_unchanged_one_is_not`: a component file rendered twice is parsed once; after it is rewritten with a later modification time it is parsed again and the new text renders. The cache is the Python variant's; the TypeScript variant registers its files by name and has none (the clause says MAY).
```
