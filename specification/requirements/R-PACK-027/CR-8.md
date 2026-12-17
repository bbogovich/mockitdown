---
id: R-PACK-027.CR-8
target: R-PACK-027
kind: correction
version: 0.27.4
date: 2026-12-16
issue: "#222"
summary: "as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10)"
from: 40ca9d0e87d7
to: 73b36fe3d363
---

## Clauses

@ C1 edit
~ The pack `palm` MUST imitate Palm OS 3.5 on the Palm V (1999, 160 × 160 greyscale), with `framework` naming it, `version` "Palm OS 3.5", and the import modules `PalmOS`, `Palm` and `PalmPilot`, listed in the {+Retro +}Mobile group after `newton` [-(R-PACK-008.C9).-]{+(R-PACK-008.C9, R-PACK-012.C10).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -18,3 +18,3 @@
    and the application glyphs; `Keyboard()` draws at least 40 keys among them q, p, a, l, z, m, tab, cap, shift
-   and space; the stylesheet holds the parts of C3 to C7; the pack is placed after `newton` in the Mobile group
+   and space; the stylesheet holds the parts of C3 to C7; the pack is placed after `newton` in the Retro Mobile group
    (C1–C8).
```
