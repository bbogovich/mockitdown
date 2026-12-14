---
id: R-PACK-023.CR-7
target: R-PACK-023
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: d1653ae31159
to: 9d074836baef
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `GeosPackTests`): `geos`'s `pack.json` has the
+1. `python/tests/test_retro_geos.py` (`GeosPackTests`): `geos`'s `pack.json` has the
    `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
@@ -19,3 +19,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: geos shows the GEOS 64 deskTop …") renders the
+3. `typescript/tests/browser/retro-geos.spec.mjs` (test "TC-1: geos shows the GEOS 64 deskTop …") renders the
    pack's gallery examples and its element samples and asserts, through computed styles and element geometry:
@@ -35,3 +35,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`GeosPackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_geos.py` (`GeosPackTests`): the pack's own examples are, in index order,
    `geos-desktop`, `geos-running` and `geos-paint`, each with `packs: ["geos"]`, device `desktop`, chrome `none`
@@ -44,3 +44,3 @@
    longer counts `geos` pending; `TrademarkTests` finds `geos` drawing a logo (R-PACK-008.TC-3) (C11–C13).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: geos shows applications running …"): geoWrite's
+7. `typescript/tests/browser/retro-geos.spec.mjs` (test "TC-1: geos shows applications running …"): geoWrite's
    screen is white, its menu bar holds geos, file, edit, font and style, the document's title stands at the top
```
