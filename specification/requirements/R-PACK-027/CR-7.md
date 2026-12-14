---
id: R-PACK-027.CR-7
target: R-PACK-027
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 73fb7cf5cad1
to: 40ca9d0e87d7
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `PalmPackTests`): `palm`'s `pack.json` has
+1. `python/tests/test_retro_palm.py` (`PalmPackTests`): `palm`'s `pack.json` has
    the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (320 × 440
@@ -23,3 +23,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: palm shows the Palm V's screen, the form title
+3. `typescript/tests/browser/retro-palm.spec.mjs` (test "TC-1: palm shows the Palm V's screen, the form title
    tab, the Launcher and the silkscreen …") renders the pack's gallery examples and its element samples and
@@ -39,3 +39,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`PalmPackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_palm.py` (`PalmPackTests`): the pack's own examples are, in index order,
    `palm-desktop`, `palm-running` and `palm-datebook`, each with `packs: ["palm"]`, device `phone`, chrome
@@ -48,3 +48,3 @@
    `TrademarkTests` finds `palm` drawing a logo (R-PACK-008.TC-3) (C11–C13).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: palm shows applications running …"): Memo Pad
+7. `typescript/tests/browser/retro-palm.spec.mjs` (test "TC-1: palm shows applications running …"): Memo Pad
    fills the 320 × 320 screen; the menu bar sits at the top left of the screen, the open title inverted, the
```
