---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12]
---

1. `AppKitClassicPackTests` (`python/tests/test_appkit_classic.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it; `import AppKit`, `Cocoa` and `AppKitClassic` select the
   pack; the desktop's rules come from `mac-desktop.css`, imported by `swiftui` too.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Desktop group directly after `fluent` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test (`typescript/tests/browser/appkit-classic.spec.mjs`, also in a Linux reader's wider letters), light and dark: `appkit-desktop` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `appkit-desktop` exists and both variants match it.
