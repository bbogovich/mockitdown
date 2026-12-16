---
id: R-REND-004.CR-2
target: R-REND-004
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: 580e4e700992
to: 29dd17d110dc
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
+title: Colours that are not accepted; background content
+verifies: [C7, C9]
+---
+
+Automated by the conformance cases `lang-colour-not-accepted` (C7: `"red;background:url(x)"` and `"zzz"` emit no style, `#336699` does) and `overlay-background-content` (C9: `.background { … }` content stands in `mkd-overlay-host__under`, before `__base`), both variants, and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_colour_that_is_not_accepted_emits_no_style` and `test_background_content_stands_under_the_base`.
```
