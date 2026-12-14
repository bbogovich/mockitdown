---
id: R-PACK-020.CR-9
target: R-PACK-020
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 0f0f61fadba2
to: 4f1dd75ac94a
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack, here `Win1PackTests`): `win1`'s `pack.json` has the
+1. `python/tests/test_retro_win1.py` (`Win1PackTests`): `win1`'s `pack.json` has the
    `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
@@ -14,3 +14,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: win1 …") renders the pack's gallery example and its element
+3. `typescript/tests/browser/retro-win1.spec.mjs` (test "TC-1: win1 …") renders the pack's gallery example and its element
    samples and asserts, through computed styles and element geometry: a `MenuBar` background is `rgb(255, 255, 85)`; a window caption background colour is `rgb(85, 85, 255)`; the `VScrollBar` track is `rgb(255, 85, 85)`; the `Desktop` background image alternates `rgb(85, 85, 255)` and `rgb(85, 255, 255)`; the `IconArea` background image alternates `rgb(85, 255, 255)` and `rgb(85, 255, 85)` (C4, C5, C6, C7).
@@ -20,3 +20,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`Win1PackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_win1.py` (`Win1PackTests`): the pack's own examples are, in index order,
    `win1-calendar-cardfile`, `win1-desktop` and `win1-running`, the two new ones with `packs: ["win1"]`,
@@ -27,3 +27,3 @@
    in its built and running packs (R-PACK-008.TC-2) (C11, C12).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: win1 shows the MS-DOS Executive desktop
+7. `typescript/tests/browser/retro-win1.spec.mjs` (test "TC-1: win1 shows the MS-DOS Executive desktop
    …"): in the gallery, the desktop has the one active MS-DOS Executive window across the screen, the
```
