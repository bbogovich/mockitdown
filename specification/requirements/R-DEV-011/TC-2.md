---
id: TC-2
title: Chrome and examples of the three forms
verifies: [C2, C3, C10]
---

1. Browser test: each chrome of C2 and C3 draws its parts; the content box has exactly the form's size, the case, the
   window bar and the room lie outside it, and nothing is requested from the network (C2, C3).
2. The gallery's `swiftui` Examples tab lists the six examples of C10 after the present ones, each rendering without a
   diagnostic and without overflow in light and dark; the example site's page shows one of each form; the
   conformance corpus holds one case per form (C10).

The watch (#168): `typescript/tests/browser/forms.spec.mjs` (TC-2.1: the time and the title under it, the
208 × 248 content box, the case and crown outside it, no request; TC-2.2: the two watch examples after the present
ones, without a diagnostic, overflow or view outside the screen in light and dark) and
`python/tests/test_swiftui_forms.py` (the example site's Apple Watch section; the corpus's watch cases).
