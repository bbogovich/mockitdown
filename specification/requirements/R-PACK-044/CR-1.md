---
id: R-PACK-044.CR-1
target: R-PACK-044
kind: correction
version: 0.25.20
date: 2026-12-15
issue: 178
summary: "as built (#178): TC-1 names its tests, the shortfalls it names and the checks of palettes, variants and sizes; it verifies V1 too"
from: 0e377bcf99c6
to: 80ee0a05f022
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,8 +3,9 @@
 title: The pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C8, C9]
+verifies: [C1, C2, C3, C4, C5, C6, C8, C9, V1]
 ---
 
-1. `ChakraPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
-   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
-   WCAG 2.2 AA in light and dark where a clause asks it.
+1. `python/tests/test_chakra.py` `ChakraPackTests` and `ChakraIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
+   and samples its clauses name, and no notice; each palette's rule and `colorPalette` as an argument, a modifier and on a
+   container; text on each surface has the contrast of WCAG 2.2 AA in light and dark, Chakra's own shortfalls named and
+   still short; the Lucide icons are the package's files byte for byte (SHA-256), with their licence.
 2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
@@ -12,3 +13,5 @@
    example site has its page, and the roadmap page no longer lists it.
-3. Browser test, light and dark: `chakra-dashboard` shows the parts its clause names, in the pack's tokens, requests nothing from
-   the network and does not overflow; the conformance case `chakra-dashboard` exists and both variants match it.
+3. Browser test `typescript/tests/browser/chakra.spec.mjs`, light and dark: `chakra-dashboard` shows the parts its clause names, in the pack's tokens, requests nothing from
+   the network and does not overflow; the text of the elements and of the dashboard keeps its contrast; V1 and the other
+   button variants on a container's palette; the sizes `2xs` to `2xl` of a button, an input and an avatar; the conformance
+   case `chakra-dashboard` exists and both variants match it.
```
