---
id: R-REND-005.CR-2
target: R-REND-005
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: a71d15d523e0
to: bb5ffb30b073
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,9 @@
+---
+id: TC-2
+title: Text by the corpus
+verifies: [C2, C4]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2, C4: conformance `lang-text-markdown`, `lang-escape`; `python/tests/test_component_roles.py`, `python/tests/test_swiftui_controls.py`.
```
