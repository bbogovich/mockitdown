---
id: R-PACK-036.CR-1
target: R-PACK-036
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 30bcceba4926
to: 473f422a062b
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,6 +6,6 @@
 
-Built by #144, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
-`SystemExamplesTests` for R-PACK-008.TC-2):
+Built by #144, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
+`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):
 
-1. `python/tests/test_retro_packs.py` (`XeroxAltoPackTests`): `xerox-alto`'s `pack.json` has the `framework`, `version` and import
+1. `python/tests/test_retro_xerox_alto.py` (`XeroxAltoPackTests`): `xerox-alto`'s `pack.json` has the `framework`, `version` and import
    modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
@@ -16,3 +16,3 @@
    Retro group directly after `nls` (R-PACK-008.TC-1 step 6) (C1, C8).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: xerox-alto …"), light and dark, through computed styles
+3. `typescript/tests/browser/retro-xerox-alto.spec.mjs` (test "TC-1: xerox-alto …"), light and dark, through computed styles
    and element geometry: the `desktop` frame's content is 606 × 808 (R-DEV-001.TC-2); in `xerox-alto-desktop`,
--- a/TC-2.md
+++ b/TC-2.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (`XeroxAltoPackTests`): the pack's own examples are, in index order, those C9 and
+1. `python/tests/test_retro_xerox_alto.py` (`XeroxAltoPackTests`): the pack's own examples are, in index order, those C9 and
    C10 name, each with `packs: ["xerox-alto"]`, device `desktop`, chrome `none` and its title, holding the parts C10
@@ -13,3 +13,3 @@
    running packs (R-PACK-008.TC-2) (C10).
-2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: xerox-alto …"), light and dark: each example fills the
+2. `typescript/tests/browser/retro-xerox-alto.spec.mjs` (test "TC-2: xerox-alto …"), light and dark: each example fills the
    606 × 808 screen and paints only black and white; `xerox-alto-running` shows the command and status lines at the top and two Bravo windows, each under a black name bar, the first holding a bold heading and three paragraphs; `xerox-alto-executive` shows the `>` prompt and the `*.run` listing inside the top 16 lines with nothing below; `xerox-alto-smalltalk` shows the browser's five panes over the code pane, one item inverted in each, over a workspace window, and the pop-up menu open; every icon is a pack glyph or its words
```
