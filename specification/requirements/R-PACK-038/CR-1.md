---
id: R-PACK-038.CR-1
target: R-PACK-038
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: ce51616de1a1
to: 066e0fab420a
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,6 +6,6 @@
 
-Built by #148, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
-`SystemExamplesTests` for R-PACK-008.TC-2):
+Built by #148, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
+`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):
 
-1. `python/tests/test_retro_packs.py` (`VisiOnPackTests`): `visi-on`'s `pack.json` has the `framework`, `version` and import
+1. `python/tests/test_retro_visi_on.py` (`VisiOnPackTests`): `visi-on`'s `pack.json` has the `framework`, `version` and import
    modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
@@ -16,3 +16,3 @@
    Retro group directly after `lisa` (R-PACK-008.TC-1 step 6) (C1, C7).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: visi-on …"), light and dark, through computed styles
+3. `typescript/tests/browser/retro-visi-on.spec.mjs` (test "TC-1: visi-on …"), light and dark, through computed styles
    and element geometry: the `desktop` frame's content is 640 × 400 (R-DEV-001.TC-2); in `visi-on-desktop`,
--- a/TC-2.md
+++ b/TC-2.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (`VisiOnPackTests`): the pack's own examples are, in index order, those C8 and
+1. `python/tests/test_retro_visi_on.py` (`VisiOnPackTests`): the pack's own examples are, in index order, those C8 and
    C9 name, each with `packs: ["visi-on"]`, device `desktop`, chrome `none` and its title, holding the parts C9
@@ -13,3 +13,3 @@
    running packs (R-PACK-008.TC-2) (C9).
-2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: visi-on …"), light and dark: each example fills the
+2. `typescript/tests/browser/retro-visi-on.spec.mjs` (test "TC-2: visi-on …"), light and dark: each example fills the
    640 × 400 screen and paints only black and white; `visi-on-running` shows Word, Graph (three series and a legend) and Services overlapping with Services active and drawn last, Calc closed in the upper right; `visi-on-word` shows a document with its status fields and ruler filling the screen above the global command line; `visi-on-calc` shows a budget with one cell selected and its formula on the entry line; in each, every window lies inside the screen above the global command line; every icon is a pack glyph or its words
```
