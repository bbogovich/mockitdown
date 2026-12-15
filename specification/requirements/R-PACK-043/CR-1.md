---
id: R-PACK-043.CR-1
target: R-PACK-043
kind: revision
version: 0.25.18
date: 2026-12-15
issue: 176
summary: "as built (#176): TC-1 names its tests, the icon checks, the Material example and both conformance cases"
from: a8b3c11039ac
to: b4dd4db6baeb
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,5 +6,6 @@
 
-1. `IonicPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
-   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
-   WCAG 2.2 AA in light and dark where a clause asks it.
+1. `python/tests/test_ionic.py` `IonicPackTests` and `IonicIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
+   and samples, and the notice its clauses name; text on each surface has the contrast of
+   WCAG 2.2 AA in light and dark where a clause asks it, Ionic's own shortfalls named and still short; the Ionicons are the
+   package's files byte for byte (SHA-256), outline in the iOS mode and sharp in the Material mode, with their licence.
 2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
@@ -12,4 +13,6 @@
    example site has its page, and the roadmap page no longer lists it.
-3. Browser test, light and dark: `ionic-tabs-ios` shows the parts its clause names, in the pack's tokens, requests nothing from
-   the network and does not overflow; the conformance case `ionic-tabs-ios` exists and both variants match it.
+3. Browser test `typescript/tests/browser/ionic.spec.mjs`, light and dark: `ionic-tabs-ios` shows the parts its clause names, in the pack's tokens, requests nothing from
+   the network and does not overflow, and so does `ionic-tabs-md` in the Material mode; the text of the elements and of
+   both examples keeps its contrast; the conformance cases `ionic-tabs-ios` and `ionic-tabs-md` exist and both variants
+   match them.
 4. Browser test: one source at `phone` and `phone-android` draws the differences C9 names, and `.mode(_:)` overrides the
```
