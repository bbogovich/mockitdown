---
id: R-REPO-001.CR-4
target: R-REPO-001
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 79e1aad474c6
to: 69e1ca093729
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
+title: Repository layout by the layout test
+verifies: [C2, C3, C4, C5, C6]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2, C3, C4, C5, C6: `python/tests/test_layout.py`, `typescript/tests/unit/package.test.ts`.
```
