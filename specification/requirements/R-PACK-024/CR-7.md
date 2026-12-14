---
id: R-PACK-024.CR-7
target: R-PACK-024
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 8f952d59ab67
to: 2ae69c3c4ed4
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `RiscosPackTests`): `riscos`'s `pack.json` has
+1. `python/tests/test_retro_riscos.py` (`RiscosPackTests`): `riscos`'s `pack.json` has
    the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (640 × 512 for
@@ -22,3 +22,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: riscos shows the RISC OS 3.11 desktop …") renders
+3. `typescript/tests/browser/retro-riscos.spec.mjs` (test "TC-1: riscos shows the RISC OS 3.11 desktop …") renders
    the pack's gallery examples and its element samples and asserts, through computed styles and element geometry:
@@ -42,3 +42,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`RiscosPackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_riscos.py` (`RiscosPackTests`): the pack's own examples are, in index order,
    `riscos-desktop`, `riscos-running` and `riscos-draw`, each with `packs: ["riscos"]`, device `desktop`, chrome
@@ -52,3 +52,3 @@
    logo (R-PACK-008.TC-3) (C11–C13).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: riscos shows applications running …"): Edit's
+7. `typescript/tests/browser/retro-riscos.spec.mjs` (test "TC-1: riscos shows applications running …"): Edit's
    document window has the input focus, its title bar `rgb(238, 238, 187)` over a white work area; its menu's title
```
