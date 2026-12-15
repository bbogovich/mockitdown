---
id: R-PACK-012.CR-8
target: R-PACK-012
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: f1022d0b3a7e
to: e93bcb1ebc42
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,11 @@
+---
+id: TC-2
+title: Reference section by the generator and its tests
+verifies: [C1, C2, C3, C4, C5, C7]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C2, C3, C4: `python/tools/gen_reference.py --check` (the Reference pages and `shared/reference/*.json` are current), `python/tests/test_examples.py`, `typescript/tests/unit/reference.test.ts` and `test_packs.py` (every sample renders without a diagnostic).
+
+2. C5, C7: `python/tests/test_site_nav.py` (the navigation groups and the order of the packs read from `python/tools/pack_groups.py`) and `typescript/tests/browser/published.spec.mjs`, `gallery-home.spec.mjs`.
```
