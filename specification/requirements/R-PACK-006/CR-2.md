---
id: R-PACK-006.CR-2
target: R-PACK-006
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 2d7708e9158c
to: b497d8697f97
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
+title: Tokens by the pack tests
+verifies: [C2, C3]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C2, C3: `python/tests/test_pack_registry.py` `CoreVocabularyTests`, `python/tests/test_appearance.py`, and the token tests of the pack suites (for example `python/tests/test_mantine.py`, `python/tests/test_chakra.py`, `python/tests/test_fluent_web.py`): every token present in light and dark with the contrast the suites check.
```
