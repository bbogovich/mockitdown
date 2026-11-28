---
id: R-PACK-002.CR-3
target: R-PACK-002
kind: correction
version: 0.17.3
date: 2026-11-28
issue: 107
summary: "as built (#107): C1 lists glyphs, period and trademarks; C11 a pack without a notice takes its parent's; TC-1 the trademarks tests"
from: 8117cb137724
to: 5fed905a3f2a
---

## Clauses

@ C1 edit
~ The pack registry MUST read these `pack.json` keys, all optional except as stated: `id` (default: the directory name), `name` (default: the id), `framework`, `version`, `extends`, `modules`, `device`, `chrome`, `tokens`, `elements`, `modifiers`, `fonts`, `sizes`, `icons`, `hidden` (R-PACK-010), `attrs` [-(R-PACK-011);-]{+(R-PACK-011), `glyphs` and `period` (R-PACK-031), `trademarks` (R-PACK-008.C11);+} other keys MUST be ignored.
@ C11 insert after C1
+ A pack that declares no `trademarks` notice MUST take its parent's, and a root pack without one MUST have none.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: pack.json keys
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11]
 ---
@@ -13 +13,4 @@
 sizes (V1).
+`TrademarkTests.test_the_key_is_read_and_inherited` (and `typescript/tests/unit/packs.test.ts`, "the trademarks
+notice is read …"): a pack's own `trademarks` is read, a child declaring none takes its parent's, a child declaring
+one keeps its own, and `base` has none (C1, C11).
```
