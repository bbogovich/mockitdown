---
id: R-PACK-028.CR-9
target: R-PACK-028
kind: correction
version: 0.27.4
date: 2026-12-16
issue: "#222"
summary: "as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10)"
from: 44f184028382
to: 8fce5b2b9a58
---

## Clauses

@ C1 edit
~ The pack `wince` MUST imitate Pocket PC 2002 on Windows CE 3.0 (2001, 240 × 320 colour), with `framework` naming it, `version` "Pocket PC 2002", and the import modules `WindowsCE`, `PocketPC`, `WinCE` and `WindowsMobile`, listed in the {+Retro +}Mobile group after `palm` [-(R-PACK-008.C9).-]{+(R-PACK-008.C9, R-PACK-012.C10).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -24,3 +24,3 @@
    the scroll bar, document edit, combo box arrow and date picker render; the stylesheet holds the parts of C3
-   to C8; the pack is placed after `palm` in the Mobile group (C1–C8).
+   to C8; the pack is placed after `palm` in the Retro Mobile group (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
```
