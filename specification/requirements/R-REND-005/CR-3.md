---
id: R-REND-005.CR-3
target: R-REND-005
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: bb5ffb30b073
to: 1bb8a9af8ffc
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
+title: A line feed in text
+verifies: [C3]
+---
+
+Automated by the conformance case `lang-text-linefeed` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_line_feed_in_text_is_a_br`: `Text("first\nsecond")` renders `first<br>second`.
```
