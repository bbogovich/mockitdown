---
id: R-PACK-005.CR-2
target: R-PACK-005
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: e7f94f78fd37
to: 0de6a75bceb8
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
+title: Pack selection by the corpus
+verifies: [C1, C2, C3, C4]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C2, C3, C4: conformance `option-pack-overrides-import`, `option-default-pack`, `import-module`, `import-module-alias`, `diag-module-conflict`, `diag-unknown-module`, `diag-unknown-pack-option`; `python/tests/test_pack_registry.py` `PackJsonKeyTests.modules_select_the_pack`; `python/tests/test_imports.py` `ModuleImportTests`.
```
