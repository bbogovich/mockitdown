---
id: R-PACK-037.CR-1
target: R-PACK-037
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 90ec17f48826
to: c2e927b8b29e
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,6 +6,6 @@
 
-Built by #146, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
-`SystemExamplesTests` for R-PACK-008.TC-2):
+Built by #146, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
+`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):
 
-1. `python/tests/test_retro_packs.py` (`PerqPackTests`): `perq`'s `pack.json` has the `framework`, `version` and import
+1. `python/tests/test_retro_perq.py` (`PerqPackTests`): `perq`'s `pack.json` has the `framework`, `version` and import
    modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
@@ -16,3 +16,3 @@
    Retro group directly after `xerox-alto` (R-PACK-008.TC-1 step 6) (C1, C7).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: perq …"), light and dark, through computed styles
+3. `typescript/tests/browser/retro-perq.spec.mjs` (test "TC-1: perq …"), light and dark, through computed styles
    and element geometry: the `desktop` frame's content is 768 × 1024 (R-DEV-001.TC-2); in `perq-desktop`,
--- a/TC-2.md
+++ b/TC-2.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (`PerqPackTests`): the pack's own examples are, in index order, those C8 and
+1. `python/tests/test_retro_perq.py` (`PerqPackTests`): the pack's own examples are, in index order, those C8 and
    C9 name, each with `packs: ["perq"]`, device `desktop`, chrome `none` and its title, holding the parts C9
@@ -13,3 +13,3 @@
    running packs (R-PACK-008.TC-2) (C9).
-2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: perq …"), light and dark: each example fills the
+2. `typescript/tests/browser/retro-perq.spec.mjs` (test "TC-2: perq …"), light and dark: each example fills the
    768 × 1024 screen and paints only black and white; `perq-running` shows two overlapping DP windows on a circuit (chips as boxes with pin names, wires), the front one zoomed in, each with its resize box, the button legend at the bottom left and the status lines; `perq-pepper` shows a Pascal program with an inverted selection and Pepper's status line; `perq-font-editor` shows one letter enlarged on a grid, the font's characters in a row, the command menu and the confirm box over them; every icon is a pack glyph or its words
```
