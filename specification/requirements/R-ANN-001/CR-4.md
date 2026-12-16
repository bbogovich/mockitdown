---
id: R-ANN-001.CR-4
target: R-ANN-001
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: 7131714c5a0c
to: 7c76aa232fcb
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
+title: A callout on a component of several views
+verifies: [C4]
+---
+
+Automated by the conformance case `annotate-component-views` (`shared/conformance/`, run by both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_callout_on_a_component_of_two_views_is_drawn_once`: `Pair().callout(1)`, where `Pair` has two views, draws the callout once, on the first view's own element (`anchor-name`, `data-deco`), and not on the second.
```
