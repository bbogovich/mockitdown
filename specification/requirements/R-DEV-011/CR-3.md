---
id: R-DEV-011.CR-3
target: R-DEV-011
kind: revision
version: 0.25.12
date: 2026-12-14
issue: 170
summary: "as built (#170): the tvOS form — C4 and C7 as built (no chrome markup, the bezel outside, the safe area, the tab bar's size and place, capsules, rows, tvOS's type styles, focus a tenth larger and white); C17–C23 discovered: .focused() as state focused, the Toggle reading On or Off, the form following the appearance, the Home Screen's Top Shelf, top row and tiles, PosterCard's variants; TC-1, TC-2"
from: 449c9ce5fe61
to: b4f16b13dcf1
---

## Clauses

@ C4 edit
~ `tvos` chrome MUST draw the full screen without a [-window,-]{+window or status bar,+} its content inset by the safe area of 60 points at the top and bottom and 80 points at the [-sides.-]{+sides (`--mkd-safe-y`, `--mkd-safe-x`); the TV's bezel MUST lie outside the `tv` size (R-DEV-001.C4).+}
@ C7 edit
~ At `tv`, they MUST take tvOS's forms: a `TabView` as the tab bar at the top centre, [-shelves-]{+68 points tall with its top edge 46 points from the screen's, text only; a horizontal `ScrollView` as a shelf+} of cards [-(`ScrollView(.horizontal)`),-]{+running on past the screen's trailing edge; a `Button` as a capsule+} and [-large-]{+a+} [-type;-]{+`List`'s rows as separate rounded rows on a translucent fill; text in tvOS's type styles (Title 1 76, Title 2 57, Title 3 48, Headline 38, Body 29, Caption 1 25 points);+} exactly the element carrying the new modifier `.focused()` MUST be drawn focused, raised and enlarged {+by a tenth, white with dark text where it is a control, +}with its shadow, and an unfocused one flat.
@ C17 insert after C16
+ In `swiftui`, `.focused()` MUST set the view's state to `focused`, as `.state(.focused)` does, in every device form.
@ C18 insert after C17
+ At `tv`, a `Toggle` MUST be drawn without a switch, its row reading On or Off.
@ C19 insert after C18
+ The `tv` form MUST follow the mockup's appearance: `swiftui` does not list it in `darkForms`.
@ C20 insert after C19
+ At `tv`, a `TopShelf` that is a child of a `HomeScreen` or of the screen MUST run to the screen's top, leading and trailing edges.
@ C21 insert after C20
+ At `tv`, a `HomeDock` MUST be drawn as the Home Screen's top row of apps on a glass shelf.
@ C22 insert after C21
+ At `tv`, an `AppIcon` MUST be a 5:3 tile with rounded corners whose name is shown only when it is focused.
@ C23 insert after C22
+ `PosterCard` MUST have the variants `poster` (2:3, the default) and `landscape` (16:9), its artwork drawn from its content over a gradient in its tint colour, its title and subtitle under it.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The three forms, automated
-verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15]
+verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C23]
 ---
@@ -32 +32,13 @@
 `chrome-swiftui-vision-split`, `chrome-swiftui-vision-home`, `chrome-swiftui-vision-ornaments`.
+
+tvOS (#170): `python/tests/test_swiftui_forms.py` (`TvElements`: Shelf, PosterCard and TopShelf with their samples in
+every form and PosterCard's variants, step 3, C23; `TvForm`: no chrome markup at `tv`, `.focused()` marking exactly
+its view as state `focused` at `tv` and on a phone (C17), the TV following the appearance (C19), the tv styles) and
+`typescript/tests/unit/forms.test.ts` (the same in the TypeScript variant, the safe-area padding of the `tvos`
+chrome); step 4 for the TV in `typescript/tests/browser/forms.spec.mjs` (TC-1.4: in light and dark the TV's ground,
+Body 29 and the title in Title 3, a list's rows separate rounded rows on a fill without separators, the Toggle
+reading On without a switch (C18); three posters and three buttons with `.focused()` on the second of each, the
+focused poster's artwork and the focused button a tenth larger, shadowed, the button white with dark text, the
+others flat; the tab bar 68 points tall, 46 points from the top, centred, text only, and every text inside the safe
+area, exactly at its inset at the corners). Conformance cases `device-swiftui-tv`, `chrome-swiftui-tv-shelf`,
+`chrome-swiftui-tv-home`, `chrome-tvos`.
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: Chrome and examples of the three forms
-verifies: [C2, C3, C10, C16]
+verifies: [C2, C3, C4, C10, C16, C20, C21, C22, C23]
 ---
@@ -23 +23,11 @@
 `python/tests/test_swiftui_forms.py` (the example site's Apple Vision Pro section; the corpus's vision cases).
+
+tvOS (#170): `typescript/tests/browser/forms.spec.mjs` (TC-2.1 for `tvos` (C4): the 1920 × 1080 content box at full
+size and scaled down in a narrow column, the screen filling the frame without a window, corners or chrome markup, the
+bezel drawn outside within the column, no request; TC-2.2: the two tvOS examples after the visionOS ones, without
+problems, each with one focused view, every view inside the screen in light and dark but for a shelf running on past
+the trailing edge (an app's artwork measured by its tile, which crops it); the Home Screen's Top Shelf at the
+screen's top, leading and trailing edges (C20), its top row on a glass shelf (C21), 5:3 rounded tiles named only when
+focused (C22); the library's posters 2:3 and landscape cards 16:9 (C23)) and `python/tests/test_swiftui_forms.py`
+(`TvExamples`: the gallery entries, one `.focused()` each, the example site's Apple TV section, the corpus's tv cases,
+the roadmap without the forms' row).
--- a/prose.md
+++ b/prose.md
@@ -42 +42,19 @@
 written with `HomeScreen` and `HomeGrid`, as the iPhone's and iPad's are.
+
+As built (#170): the tvOS form. `tvos` chrome draws no markup: the frame is the whole screen, without corners or a
+border, the TV's thin bezel a box-shadow outside the tv size, and the screen is padded by the safe area, which the
+chrome sets as `--mkd-safe-y` and `--mkd-safe-x` so that full-bleed parts (the Top Shelf, a shelf's trailing end)
+can reach the screen's edges. The form follows the mockup's appearance, as tvOS does (C19): a light grey ground in
+light, near black in dark, both from the pack's `tv-*` tokens. The tab bar's height and place are the HIG's (68
+points, 46 from the top); its tabs are text only, the selected one opaque. The type sizes are the HIG's tvOS text
+styles (C7); there is no Large Title on tvOS, so `.largeTitle` takes Title 1 and a navigation title is drawn centred
+in Title 3. Every control is focusable, so unfocused ones are drawn on a translucent fill, flat; the one view
+carrying `.focused()` is enlarged by a tenth with its shadow, and a focused control turns white with dark text, as
+the HIG's focus pictures show. `.focused()` is the state `focused` (C17), the same as `.state(.focused)`, so a focused
+text field on a phone shows its caret; its look on the TV comes from the form. tvOS has no switch: a `Toggle` row
+reads On or Off (C18). A `Shelf` is a title over a row of cards that, like a horizontal `ScrollView`, runs on past
+the screen's trailing edge; a `PosterCard`'s artwork is its content (shapes, symbols, text) layered over a gradient in
+its tint colour, never a photograph (C23), and its title moves down with the enlarged artwork when focused. The Home
+Screen is written with `HomeScreen`, a `TopShelf` (full bleed, fading into the wallpaper, C20), a `HomeDock` (the top
+row on its glass shelf, C21) and a `HomeGrid` of five columns; an app's tile is 5:3 and its square artwork is cropped
+to it, and only the focused app is named (C22).
```
