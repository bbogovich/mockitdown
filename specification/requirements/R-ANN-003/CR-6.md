---
id: R-ANN-003.CR-6
target: R-ANN-003
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: c507c0c849f7
to: 34f5a97d9752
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
+title: Mark placement by the corpus and unit tests
+verifies: [C4, C5]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C4: `annotate-position-zstack` (`.position(x:y:)` in a `ZStack`), run by both conformance suites.
+
+2. C5: `typescript/tests/unit/render.test.ts` `sha1Hex` (the SHA-1 of the pack id, a line feed and the source, as UTF-8); the anchor names in the expected HTML of the `annotate-*` cases are the same in both variants.
```
