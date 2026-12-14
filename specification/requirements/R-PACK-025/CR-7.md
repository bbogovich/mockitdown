---
id: R-PACK-025.CR-7
target: R-PACK-025
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 3d28d7abeb01
to: 2ae8df179776
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `BeosPackTests`): `beos`'s `pack.json` has
+1. `python/tests/test_retro_beos.py` (`BeosPackTests`): `beos`'s `pack.json` has
    the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (1024 × 768 for
@@ -23,3 +23,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: beos shows the BeOS R5 desktop, the Deskbar and
+3. `typescript/tests/browser/retro-beos.spec.mjs` (test "TC-1: beos shows the BeOS R5 desktop, the Deskbar and
    the yellow tab …", in a viewport 1600 wide) renders the pack's gallery examples and its element samples and
@@ -43,3 +43,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`BeosPackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_beos.py` (`BeosPackTests`): the pack's own examples are, in index order,
    `beos-desktop`, `beos-running` and `beos-mediaplayer`, each with `packs: ["beos"]`, device `desktop`, chrome
@@ -51,3 +51,3 @@
    counts `beos` pending; `TrademarkTests` finds `beos` drawing a logo (R-PACK-008.TC-3) (C11–C13).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: beos shows applications running …"): NetPositive's
+7. `typescript/tests/browser/retro-beos.spec.mjs` (test "TC-1: beos shows applications running …"): NetPositive's
    window has the focus and the yellow tab, StyledEdit's tab is grey; the open Be menu lies left of the Deskbar on
```
