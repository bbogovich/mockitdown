---
id: R-PACK-029.CR-7
target: R-PACK-029
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 765119501e0f
to: 41834df562ba
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `BlackberryPackTests`): `blackberry`'s
+1. `python/tests/test_retro_blackberry.py` (`BlackberryPackTests`): `blackberry`'s
    `pack.json` has the `framework`, `version` and import modules of C1, the default device, sizes and chrome of
@@ -27,3 +27,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: blackberry shows the Home screen, the banner,
+3. `typescript/tests/browser/retro-blackberry.spec.mjs` (test "TC-1: blackberry shows the Home screen, the banner,
    lists, the menu and dialogs …") renders the pack's gallery examples and its element samples and asserts,
@@ -46,3 +46,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`BlackberryPackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_blackberry.py` (`BlackberryPackTests`): the pack's own examples are, in index order,
    `blackberry-desktop`, `blackberry-running`, `blackberry-messenger` and `blackberry-calendar`, each with
@@ -56,3 +56,3 @@
    `TrademarkTests` finds `blackberry` drawing a logo with its notice (R-PACK-008.TC-3) (C11–C13).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: blackberry shows applications running …"):
+7. `typescript/tests/browser/retro-blackberry.spec.mjs` (test "TC-1: blackberry shows applications running …"):
    BlackBerry Messenger's title bar lies directly under the banner, its five conversation lines below it, each
```
