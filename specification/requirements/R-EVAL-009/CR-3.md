---
id: R-EVAL-009.CR-3
target: R-EVAL-009
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: 6eb5e24ce4b9
to: 92b4c84107ce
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
+title: Behaviour-only modifiers
+verifies: [C5]
+---
+
+Automated by the conformance case `lang-modifiers-behaviour-only` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_behaviour_only_modifiers_are_ignored_silently`: `Text("Plain").accessibilityHint("x").animation(.easeIn).allowsTightening(true).onTapGesture { }` renders as plain text with no diagnostic.
```
