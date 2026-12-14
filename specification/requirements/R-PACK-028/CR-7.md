---
id: R-PACK-028.CR-7
target: R-PACK-028
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 53e559fc5a26
to: 1eb9c69aadca
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `WincePackTests`): `wince`'s `pack.json` has
+1. `python/tests/test_retro_wince.py` (`WincePackTests`): `wince`'s `pack.json` has
    the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (480 × 640
@@ -28,3 +28,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: wince shows the Today screen, the Start menu, the
+3. `typescript/tests/browser/retro-wince.spec.mjs` (test "TC-1: wince shows the Today screen, the Start menu, the
    navigation and command bars …") renders the pack's gallery examples and its element samples and asserts,
@@ -46,3 +46,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`WincePackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_wince.py` (`WincePackTests`): the pack's own examples are, in index order,
    `wince-desktop`, `wince-running` and `wince-calendar`, each with `packs: ["wince"]`, device `phone`, chrome
@@ -55,3 +55,3 @@
    `wince` drawing a logo (R-PACK-008.TC-3) (C11–C13).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: wince shows applications running …"): Pocket
+7. `typescript/tests/browser/retro-wince.spec.mjs` (test "TC-1: wince shows applications running …"): Pocket
    Word's white document area lies between the navigation bar and the input panel, the panel 160 points tall
```
