---
id: R-PACK-026.CR-9
target: R-PACK-026
kind: revision
version: 0.30.1
date: 2026-12-17
issue: "#239"
summary: "As built (#239): newton stands in the Retro Mobile group right after psion, which R-PACK-051.C1 puts first (C1, TC-1 step 1)"
from: 46683b44cf99
to: 984e2856eda0
---

## Clauses

@ C1 edit
~ The pack `newton` MUST imitate Newton OS 2.1 on the MessagePad 2000/2100 (1997), with `framework` naming it, `version` "Newton OS 2.1", and the import modules `Newton`, `NewtonOS` and `NewtonScript`, [-first -]in the Retro Mobile group {+after `psion` +}(R-PACK-008.C9, [-R-PACK-012.C10).-]{+R-PACK-012.C10, R-PACK-051.C1).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -18,3 +18,3 @@
    m, return, shift, space and del; the stylesheet holds the parts of C3 to C7; the pack is placed
-   first in the Retro Mobile group (C1–C8).
+   in the Retro Mobile group right after `psion` (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
```
