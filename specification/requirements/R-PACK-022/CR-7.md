---
id: R-PACK-022.CR-7
target: R-PACK-022
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 85f04476c084
to: f5ece4e4c460
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `GemPackTests`): `gem`'s `pack.json` has the
+1. `python/tests/test_retro_gem.py` (`GemPackTests`): `gem`'s `pack.json` has the
    `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
@@ -18,3 +18,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: gem shows the GEM Desktop …") renders the
+3. `typescript/tests/browser/retro-gem.spec.mjs` (test "TC-1: gem shows the GEM Desktop …") renders the
    pack's gallery examples and its element samples and asserts, through computed styles and element
@@ -32,3 +32,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`GemPackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_gem.py` (`GemPackTests`): the pack's own examples are, in index order,
    `gem-desktop`, `gem-running` and `gem-basic`, each with `packs: ["gem"]`, device `desktop`, chrome `none`
@@ -40,3 +40,3 @@
    longer counts `gem` pending; `TrademarkTests` finds `gem` drawing a logo (R-PACK-008.TC-3) (C11–C13).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: gem shows applications running …"): the
+7. `typescript/tests/browser/retro-gem.spec.mjs` (test "TC-1: gem shows applications running …"): the
    running example's desktop is green, its menu bar holds Desk, File, Block and Style, no drive is shown, the
```
