---
id: R-PACK-045.CR-1
target: R-PACK-045
kind: correction
version: 0.25.22
date: 2026-12-15
issue: 180
summary: "as built (#180): TC-1 names its tests, Mantine's own contrast shortfalls, the palettes, radii, sizes and the error state it checks, and V1"
from: 9a49491e3e70
to: 64fcd5dde226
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
 
-1. `MantinePackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
-   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
-   WCAG 2.2 AA in light and dark where a clause asks it.
+1. `python/tests/test_mantine.py` `MantinePackTests` and `MantineIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
+   and samples its clauses name, and no notice; each of the fourteen palettes' ten shades and its rule, `color` as an argument and a
+   modifier, `.radius(_:)` from `xs` to `xl`; text on each surface has the contrast of WCAG 2.2 AA in light and dark, Mantine's own
+   shortfalls named and still short; an error's message and colour; the Tabler icons are the package's files byte for byte (SHA-256), with their licence.
 2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
@@ -12,3 +13,5 @@
    example site has its page, and the roadmap page no longer lists it.
-3. Browser test, light and dark: `mantine-app-shell` shows the parts its clause names, in the pack's tokens, requests nothing from
-   the network and does not overflow; the conformance case `mantine-app-shell` exists and both variants match it.
+3. Browser test `typescript/tests/browser/mantine.spec.mjs`, light and dark: `mantine-app-shell` shows the parts its clause names, in the pack's tokens, requests nothing from
+   the network and does not overflow; the text of the elements and of the app shell keeps its contrast but for pairs of ink and
+   ground among the kit's shortfalls; V1, the other button variants and the radii; the sizes `xs` to `xl` of a button, an input, an avatar, a
+   switch and a check box; a field in error; the conformance case `mantine-app-shell` exists and both variants match it.
```
