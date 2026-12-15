---
id: R-PACK-011.CR-2
target: R-PACK-011
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: ef754c6cc574
to: a2e8d65dc26d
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
+title: Colour names by the corpus
+verifies: [C2]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2: conformance `lang-colors`; `python/tests/test_flutter.py` and conformance `pack-flutter-own-6` (a pack colour by name).
```
