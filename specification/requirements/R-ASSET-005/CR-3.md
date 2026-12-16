---
id: R-ASSET-005.CR-3
target: R-ASSET-005
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: de5fb7f44030
to: 1fc54723e7fd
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
+title: Names of a pack's icon set and their aliases
+verifies: [C7]
+---
+
+Automated by the conformance case `image-pack-glyph-alias` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_an_icon_name_of_a_pack_has_aliases`: with `import atlassian`, `Icon("calendar")`, `Icon("event")` and `Icon("calendar.today")` all draw the pack's `atlassian:calendar`.
```
