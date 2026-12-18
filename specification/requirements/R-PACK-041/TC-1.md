---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C7, C8]
---

1. `CatalystPackTests` (`python/tests/test_catalyst.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Desktop group directly after `appkit-classic` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test (`typescript/tests/browser/catalyst.spec.mjs`), light and dark, also in wider letters: `catalyst-mac-idiom` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `catalyst-mac-idiom` exists and both variants match it.
4. Browser test: one screen in both idioms has C3's sizes and controls, and C5's toolbar placement with and without
   `NSToolbar`.
5. Browser test, light and dark: `UIDatePicker` `.wheels` and `.compact` are the date field (22 points high, 13-point
   text) in the Mac idiom; in the iPad idiom the first is the wheels and the second the date and time capsules (C3).
6. Browser test, light and dark: `UIButton` `.gray` and `.tinted` have a grey and a tinted fill, each different from the
   plain and the `.filled` button's, in both idioms (C4).

7. Browser test (`typescript/tests/browser/swiftui-details.spec.mjs`), in both letters: `UIStepper` and `Stepper` are the Mac's 20 × 24
   points of two arrows in the Mac idiom, and minus and plus beside each other in the iPad idiom (C3).

8. `typescript/tests/browser/swiftui-mac-details.spec.mjs`, in both letters: the `UIColorWell` 48 × 24 points, rounded, its rim an inset shadow, and the
   `UIActivityIndicatorView` 16 points in the Mac idiom; 48 × 24 and 20 points on screen in the iPad idiom (C3).
9. `typescript/tests/browser/swiftui-small-faults.spec.mjs`, in both letters: in a centred `VStack` the `UIColorWell`'s centre is within
   1.5 points of the `UIActivityIndicatorView`'s, in the Mac and the iPad idiom (C8); `test_swiftui_small_faults.py` `PackRules` (its rule's `align-self: auto`).
