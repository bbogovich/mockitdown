---
id: TC-1
title: The three forms, automated
verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14]
---

1. Python and TypeScript unit tests: `swiftui` resolves `watch`, `vision` and `tv` to the sizes of C1 and the chrome kinds
   `watchos`, `visionos` and `tvos`; a pack without them warns as R-DEV-002.C2 says; the existing conformance cases are
   unchanged except as C9 allows (C1, C9).
2. Every place of C11 offers the three forms for `swiftui` and not for `mui` (C11).
3. Each element of C8 is listed with a sample that renders without a diagnostic in every device form (C8).
4. Browser test, light and dark: one `NavigationStack` with a `List`, a `Button`, a `Toggle` and a `Picker` has C5's
   platters and capsule at `watch`, C6's glass at `vision` and C7's large type at `tv`; with three cards and
   `.focused()` on the second, the second alone is enlarged and shadowed; content at `tv` lies inside the safe
   area; a toolbar ornament overlaps the window's bottom edge and is not clipped (C4, C5, C6, C7).

The watch (#168): `python/tests/test_swiftui_forms.py` (steps 1 to 3 for every form, and the watch's chrome
markup, the labelled wheel and the dark watch rule of C12 to C14) and `typescript/tests/unit/forms.test.ts` (steps
1 to 3 in the TypeScript variant, the designer's choices for `swiftui` and `mui`); step 4 for the watch in
`typescript/tests/browser/forms.spec.mjs` (TC-1.4: platters, capsule, toggle, wheel and type size on black in light
and dark; vertical pages beside the Digital Crown). Conformance cases `device-swiftui-watch`,
`chrome-swiftui-watch-tabs`, `chrome-swiftui-watch-face`, `chrome-watchos`, `diag-unknown-device-pack`,
`present-tabview-verticalpage`.
