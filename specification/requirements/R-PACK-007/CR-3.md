---
id: R-PACK-007.CR-3
target: R-PACK-007
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: 82c966577731
to: e2ef592f6acb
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
+title: No network, no script, lengths in px
+verifies: [C4, C5]
+---
+
+Automated by `python/tests/test_clause_gaps.py` `PackAndWorkflowFileTests`: `test_pack_css_writes_lengths_in_px` (no `rem`, `vw`, `vh`, `vmin`, `vmax` or absolute unit other than `pt` in any `shared/packs/*/pack.css`; `em` is allowed for type relative to the font) and `test_pack_css_imports_nothing_from_the_network_and_needs_no_script` (no `@import` of a URL, no `http(s)://` other than the SVG namespace, no `javascript:`, `<script` or `expression(`; an `@import` of a local partial is not a network import).
```
