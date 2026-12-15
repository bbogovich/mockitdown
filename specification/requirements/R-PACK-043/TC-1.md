---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9]
---

1. `python/tests/test_ionic.py` `IonicPackTests` and `IonicIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface has the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it, Ionic's own shortfalls named and still short; the Ionicons are the
   package's files byte for byte (SHA-256), outline in the iOS mode and sharp in the Material mode, with their licence.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Mobile group directly after `android` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test `typescript/tests/browser/ionic.spec.mjs`, light and dark: `ionic-tabs-ios` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow, and so does `ionic-tabs-md` in the Material mode; the text of the elements and of
   both examples keeps its contrast; the conformance cases `ionic-tabs-ios` and `ionic-tabs-md` exist and both variants
   match them.
4. Browser test: one source at `phone` and `phone-android` draws the differences C9 names, and `.mode(_:)` overrides the
   form.
