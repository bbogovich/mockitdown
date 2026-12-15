---
id: R-REND-004.CR-1
target: R-REND-004
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: e9398d2a09fc
to: 580e4e700992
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
+title: Modifier styles by the corpus
+verifies: [C4, C5, C6, C8]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C4, C5, C6, C8: conformance `lang-fonts`, `lang-colors`, `lang-modifiers-layout`, `lang-stacks-spacing`, `shape-*`; `python/tests/test_layout.py`; `python/tests/test_pack_registry.py` (font aliases); `python/tests/test_diagnostics.py` (code `modifier`).
```
