---
id: R-PACK-029.CR-8
target: R-PACK-029
kind: correction
version: 0.27.4
date: 2026-12-16
issue: "#222"
summary: "as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10)"
from: 41834df562ba
to: b3b9e9860f3c
---

## Clauses

@ C1 edit
~ The pack `blackberry` MUST imitate BlackBerry OS 5.0 on the BlackBerry Bold 9700 (2009) with its default Precision theme, with `framework` naming it, `version` "BlackBerry OS 5.0", and the import modules `BlackBerry`, `BlackBerryOS` and `RIM`, listed in the {+Retro +}Mobile group after `wince` [-(R-PACK-008.C9).-]{+(R-PACK-008.C9, R-PACK-012.C10).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -23,3 +23,3 @@
    To:, `ActivityIndicator()` is circular and `SeparatorField()` a separator; the stylesheet holds the parts of
-   C3 to C7; the pack is placed after `wince`, last in the Mobile group (C1–C8).
+   C3 to C7; the pack is placed after `wince`, last in the Retro Mobile group (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
```
