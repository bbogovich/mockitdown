---
id: R-PACK-039.CR-1
target: R-PACK-039
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 9b3c8895249e
to: 5512dab5c1f1
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,6 +6,6 @@
 
-Built by #150, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
-`SystemExamplesTests` for R-PACK-008.TC-2):
+Built by #150, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
+`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):
 
-1. `python/tests/test_retro_packs.py` (`NewsPackTests`): `news`'s `pack.json` has the `framework`, `version` and import
+1. `python/tests/test_retro_news.py` (`NewsPackTests`): `news`'s `pack.json` has the `framework`, `version` and import
    modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token base sets
@@ -16,3 +16,3 @@
    Retro group directly after `geos` (R-PACK-008.TC-1 step 6) (C1, C8).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: news …"), light and dark, through computed styles and
+3. `typescript/tests/browser/retro-news.spec.mjs` (test "TC-1: news …"), light and dark, through computed styles and
    element geometry: the `desktop` frame's content is 1152 × 900 (R-DEV-001.TC-2) on `#3f9fbf`; a LiteWindow's
--- a/TC-2.md
+++ b/TC-2.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (`NewsPackTests`): the pack's own examples are, in index order, those C9 and C10
+1. `python/tests/test_retro_news.py` (`NewsPackTests`): the pack's own examples are, in index order, those C9 and C10
    name, each with `packs: ["news"]`, device `desktop`, chrome `none` and its title, holding the parts C10 names,
@@ -13,3 +13,3 @@
    packs (R-PACK-008.TC-2) (C10).
-2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: news …"), light and dark: each example fills the
+2. `typescript/tests/browser/retro-news.spec.mjs` (test "TC-2: news …"), light and dark: each example fills the
    1152 × 900 screen and paints only the palette; `news-running` shows the terminal overlapping Backgammon and drawn
```
