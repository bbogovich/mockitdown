---
id: TC-1
title: The three forms, automated
verifies: [C1, C2, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C22, C23, C24, C25, C26, C27, C28, C29, C30, C33, C34, C35, C36, C37, C38, C39]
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
`typescript/tests/browser/forms-watch.spec.mjs` (TC-1.4: platters, capsule, toggle, wheel and type size on black in light
and dark; vertical pages beside the Digital Crown). Conformance cases `device-swiftui-watch`,
`chrome-swiftui-watch-tabs`, `chrome-swiftui-watch-face`, `chrome-watchos`, `diag-unknown-device-pack`,
`present-tabview-verticalpage`.

The watch closer to watchOS 26 (#184): `typescript/tests/browser/forms-watch.spec.mjs` (TC-1.4, one test each: the prominent
Button, C24; the back button and the toolbar's circles, C25; the container background, C26; the page indicator, C27; the
collapsed split view, C28; gauges in complications and the two faces, C29; a long title, C2, in two runs, the second in a Linux reader's wider
letters: one too long ends in an ellipsis in the whole row without a back button and in the rest of it beside one, and
titles cut by their measured width show that the same title can be whole in the first and cut in the second, and a
shorter one whole beside the button) and the markup in both variants' unit tests (`test_the_title_and_background_of_the_page_shown`, `test_gauges_and_hands_only_at_watch`).
Conformance cases `chrome-swiftui-watch-split`, `chrome-swiftui-watch-selected-tab`, `chrome-swiftui-watch-gauges`.

C25's pinned item (#252): `python/tests/test_swiftui_leftovers.py` `WatchToolbar` (of two `.automatic` items, of bare items and of
`.primaryAction` items only the first, beneath the navigation bar; the corner placements stay in the corners; no pinned item on the
other forms) and the conformance case `control-toolbar-watch-pinned`; `typescript/tests/browser/swiftui-leftovers.spec.mjs`, in both
letters and both appearances: one button, below the time and the title, inside the screen and above the list's rows, its badge inside it.

visionOS (#169): `python/tests/test_swiftui_forms.py` (`VisionElements`: Ornament and VolumeView with their samples in
every form, step 3; `VisionForm`: the room before the screen and the window bar after it, `.bottomOrnament` in the
bottom toolbar (C15), the vision frame dark in both appearances (C12)) and `typescript/tests/unit/forms.test.ts` (the
same in the TypeScript variant); step 4 for visionOS in `typescript/tests/browser/forms-vision.spec.mjs` (TC-1.4: the glass
window and white text in light and dark, a Button raised glass, a TextField and a list's rows recessed glass, the
tab bar ornament outside the leading edge, the bottom ornament overlapping the bottom edge and not clipped, the
split view's sidebar darker than its detail). Conformance cases `device-swiftui-vision`,
`chrome-swiftui-vision-split`, `chrome-swiftui-vision-home`, `chrome-swiftui-vision-ornaments`.

tvOS (#170): `python/tests/test_swiftui_forms.py` (`TvElements`: Shelf, PosterCard and TopShelf with their samples in
every form and PosterCard's variants, step 3, C23; `TvForm`: no chrome markup at `tv`, `.focused()` marking exactly
its view as state `focused` at `tv` and on a phone (C17), the TV following the appearance (C19), the tv styles) and
`typescript/tests/unit/forms.test.ts` (the same in the TypeScript variant, the safe-area padding of the `tvos`
chrome); step 4 for the TV in `typescript/tests/browser/forms-tv.spec.mjs` (TC-1.4: in light and dark the TV's ground,
Body 29 and the title in Title 3, a list's rows separate rounded rows on a fill without separators, the Toggle
reading On without a switch (C18); three posters and three buttons with `.focused()` on the second of each, the
focused poster's artwork and the focused button a tenth larger, shadowed, the button white with dark text, the
others flat; the tab bar 68 points tall, 46 points from the top, centred, a symbol beside a tab's title only where the source gives one, and every text inside the safe
area, exactly at its inset at the corners). Conformance cases `device-swiftui-tv`, `chrome-swiftui-tv-shelf`,
`chrome-swiftui-tv-home`, `chrome-tvos`.

The TV against Apple's pictures (#191): `typescript/tests/browser/forms-tv.spec.mjs` (TC-1.4, one test each: an app's wide
artwork, its ground from edge to edge and its glyph whole, C22; the wallpaper, the top row and the focused app's name in
both appearances, the name at 4.5:1 or more on every part of the wallpaper, C30; the light on the focused poster and app
alone, and none on a phone, with every poster's title shown, C23, C30; a Toggle's words, C18) and
`python/tests/test_swiftui_forms.py` (`test_tv_styles`).

The watch's controls and presentations (#196): `typescript/tests/browser/swiftui-watch.spec.mjs` (TC-1.4, at `watch` and at `fit`
with `platform="watchos"`: the slider, the stepper and the wheels of a date, C33, C34; a sheet's buttons and the wheels in it, C36;
a `.columns` form and a watch face, C38, C39; every sample of the watchOS entry, text fields, alerts and progress views among them,
within the display, C35 to C37), the sheet at `fit` in `geometry.mjs`, and the markup in `python/tests/test_swiftui_watch.py`.
Conformance cases `swiftui-watch-controls` and `swiftui-watch-screens`.
