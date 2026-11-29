---
id: R-API-003.CR-4
target: R-API-003
kind: correction
version: 0.19.15
date: 2026-11-29
issue: 78
summary: "as built (#78): no M-OPT-1 field is pending any more (TC-1)"
from: 8598a778dad1
to: 6bcfaa2bdce8
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 M-OPT-1 with its default and no other — a field a queued issue adds or retires is listed in the test
-with that issue (`edit` #23, `libraries` #78); assigning a
+with that issue (none is pending); assigning a
 field raises `FrozenInstanceError`; `RenderOptions(pack="fluent").with_overrides(device="phone", nope=1)`
```
