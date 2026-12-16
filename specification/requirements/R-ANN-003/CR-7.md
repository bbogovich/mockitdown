---
id: R-ANN-003.CR-7
target: R-ANN-003
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: 34f5a97d9752
to: 8f36026826a4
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
+title: The callout of a component of several views
+verifies: [C1, C2]
+---
+
+Automated by the conformance case `annotate-component-views` and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_callout_on_a_component_of_two_views_is_drawn_once`: the callout is drawn once, anchored to the first view's own element, which carries the `data-deco` mark; the second view carries neither.
```
