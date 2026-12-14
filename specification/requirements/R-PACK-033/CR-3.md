---
id: R-PACK-033.CR-3
target: R-PACK-033
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: ba2803aabdec
to: 878eafd6302f
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,6 +6,6 @@
 
-With the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
-`SystemExamplesTests` for R-PACK-008.TC-2):
+With the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
+`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):
 
-1. `python/tests/test_retro_packs.py` (`IrixPackTests`): `irix`'s `pack.json` has the `framework`, `version` and import modules
+1. `python/tests/test_retro_irix.py` (`IrixPackTests`): `irix`'s `pack.json` has the `framework`, `version` and import modules
    of C1, the default device, sizes and chrome of C2, the light tokens C3 names (the dark ones the same) and
@@ -17,3 +17,3 @@
    Retro group directly after `win31` (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: irix …") renders the pack's examples and element samples and asserts,
+3. `typescript/tests/browser/retro-irix.spec.mjs` (test "TC-1: irix …") renders the pack's examples and element samples and asserts,
    through computed styles and element geometry: the `desktop` frame's content is 1280 × 1024 (R-DEV-001.TC-2);
@@ -30,3 +30,3 @@
    application and two desks in `irix-running`, and the System Manager's chosen category and colours (C7, C8, C9).
-   `retro-packs.spec.mjs` (test "TC-1: irix shows winterm in front of jot …"), light and dark: each example's frame
+   `retro-irix.spec.mjs` (test "TC-1: irix shows winterm in front of jot …"), light and dark: each example's frame
    is 1280 × 1024 on the blue desktop with the Toolchest at its top left; every window lies inside the screen; exactly
```
