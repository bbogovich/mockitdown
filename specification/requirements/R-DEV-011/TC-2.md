---
id: TC-2
title: Chrome and examples of the three forms
verifies: [C2, C3, C4, C10, C16, C20, C21, C22, C23]
---

1. Browser test: each chrome of C2 and C3 draws its parts; the content box has exactly the form's size, the case, the
   window bar and the room lie outside it, and nothing is requested from the network (C2, C3).
2. The gallery's `swiftui` Examples tab lists the six examples of C10 after the present ones, each rendering without a
   diagnostic and without overflow in light and dark; the example site's page shows one of each form; the
   conformance corpus holds one case per form (C10).

The watch (#168): `typescript/tests/browser/forms-watch.spec.mjs` (TC-2.1: the time and the title under it, the
208 × 248 content box, the case and crown outside it, no request; TC-2.2: the two watch examples after the present
ones, without a diagnostic, overflow or view outside the screen in light and dark) and
`python/tests/test_swiftui_forms.py` (the example site's Apple Watch section; the corpus's watch cases).

visionOS (#169): `typescript/tests/browser/forms-vision.spec.mjs` (TC-2.1: the 1280 × 720 content box at full size and
scaled down in a narrow column, the large corner radius, the drawn room around the window on every side and not cut
by the column, the window bar centred below the window with the close button leading it, no request; TC-2.2: the two
visionOS examples after the watch's, without a diagnostic, overflow or view outside the window but for the
ornaments, in light and dark; the Home View without glass or window bar, its icons round in staggered rows, C16) and
`python/tests/test_swiftui_forms.py` (the example site's Apple Vision Pro section; the corpus's vision cases).

tvOS (#170): `typescript/tests/browser/forms-tv.spec.mjs` (TC-2.1 for `tvos` (C4): the 1920 × 1080 content box at full
size and scaled down in a narrow column, the screen filling the frame without a window, corners or chrome markup, the
bezel drawn outside within the column, no request; TC-2.2: the two tvOS examples after the visionOS ones, without
problems, each with one focused view, every view inside the screen in light and dark but for a shelf running on past
the trailing edge (an app's artwork measured by its tile, which crops it); the Home Screen's Top Shelf at the
screen's top, leading and trailing edges (C20), its top row on a glass shelf (C21), 5:3 rounded tiles named only when
focused (C22); the library's posters 2:3 and landscape cards 16:9 (C23)) and `python/tests/test_swiftui_forms.py`
(`TvExamples`: the gallery entries, one `.focused()` each, the example site's Apple TV section, the corpus's tv cases,
the roadmap without the forms' row).
