---
id: R-PACK-026.CR-7
target: R-PACK-026
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 167597b08e42
to: 12fbe263e140
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `NewtonPackTests`): `newton`'s `pack.json`
+1. `python/tests/test_retro_newton.py` (`NewtonPackTests`): `newton`'s `pack.json`
    has the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (320 × 480
@@ -22,3 +22,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: newton shows the MessagePad's screen, the button
+3. `typescript/tests/browser/retro-newton.spec.mjs` (test "TC-1: newton shows the MessagePad's screen, the button
    bar, the Extras drawer and its slips …") renders the pack's gallery examples and its element samples and
@@ -38,3 +38,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`NewtonPackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_newton.py` (`NewtonPackTests`): the pack's own examples are, in index order,
    `newton-desktop`, `newton-running` and `newton-dates`, each with `packs: ["newton"]`, device `phone`, chrome
@@ -47,3 +47,3 @@
    drawing a logo (R-PACK-008.TC-3) (C11–C13).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: newton shows applications running …"): the
+7. `typescript/tests/browser/retro-newton.spec.mjs` (test "TC-1: newton shows applications running …"): the
    Notepad fills the 320 × 480 screen above the button bar with the folder tab at the top right, at least two
```
