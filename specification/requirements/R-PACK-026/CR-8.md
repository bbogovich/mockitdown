---
id: R-PACK-026.CR-8
target: R-PACK-026
kind: correction
version: 0.27.4
date: 2026-12-16
issue: "#222"
summary: "as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10)"
from: 12fbe263e140
to: 46683b44cf99
---

## Clauses

@ C1 edit
~ The pack `newton` MUST imitate Newton OS 2.1 on the MessagePad 2000/2100 (1997), with `framework` naming it, `version` "Newton OS 2.1", and the import modules `Newton`, `NewtonOS` and `NewtonScript`, [-listed-]{+first+} in the {+Retro +}Mobile group [-after-]{+(R-PACK-008.C9,+} [-`android` (R-PACK-008.C9).-]{+R-PACK-012.C10).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -17,4 +17,4 @@
    sample is open with the chosen item selected; `Keyboard()` draws at least 40 keys among them q, p, a, l, z,
-   m, return, shift, space and del; the stylesheet holds the parts of C3 to C7; the pack is placed after
-   `android` in the Mobile group (C1–C8).
+   m, return, shift, space and del; the stylesheet holds the parts of C3 to C7; the pack is placed
+   first in the Retro Mobile group (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
```
