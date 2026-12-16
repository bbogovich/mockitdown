---
id: R-DEV-011.CR-9
target: R-DEV-011
kind: correction
version: 0.26.16
date: 2026-12-15
issue: "#196"
summary: "as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform"
from: 8954eeb12c11
to: 95353c224a69
---

## Clauses

@ C10 edit
~ The gallery MUST show for `swiftui`, each on the entry of its platform (R-PACK-047.C7),{+ at least+} two per form, each a pattern with `"packs": ["swiftui"]` and its device: `swiftui-watch-face` (a watch face with complications) and `swiftui-watch-workout` (a workout app's metrics), `swiftui-vision-browser` (a photo library with a tab ornament and a toolbar ornament) and `swiftui-vision-home` (the Home View's circular app icons in rows), `swiftui-tv-home` (the Home Screen with its top shelf and app rows) and `swiftui-tv-player-library` (a film library of shelves with one poster focused); content is invented (ADR-16.C2), and the example site's SwiftUI page MUST show one of each form.
@ C13 edit
~ A pack's `formVariants` MUST map a device form to elements and, for each, a written variant to the variant drawn at that form; `swiftui` draws a `Picker` of style `.menu` or `.automatic` {+and a `DatePicker` of style `.automatic` +}as `.wheel` at `watch`, and a wheel drawn so carries its label. A child's `formVariants` MUST be merged over its parent's per form.
@ C33 insert after C32
+ At `watch`, a `Slider` MUST be one platter 52 points tall in three parts, parted by the display's black: minus, a thin track in the watch's green without a thumb, and plus; a slider of 2 to 12 steps MUST show them as gaps in its track. A `Stepper` MUST be the same platter with its label and value between the two keys.
@ C34 insert after C33
+ At `watch`, a `DatePicker` MUST be a row of framed wheels, one for each part: month, day and year, or hours, minutes and the seconds or AM and PM, hours, minutes and seconds parted by colons; the middle one of a date and the minutes of a time MUST be focused, framed in green with its name on a tag; a picker of a date and a time MUST show its date with a green Next button under it.
@ C35 insert after C34
+ At `watch`, a text field MUST be a platter at least 50 points tall with its text or prompt.
@ C36 insert after C35
+ At `watch`, an alert, an action sheet or confirmation dialog and a sheet MUST cover the display, the time staying over them: the title and message centred, the buttons full-width capsules at the bottom, one under the other, the primary one first and filled green, a cancelling one last, a destructive one's text red; an action sheet and a sheet MUST have a round close button in the leading corner, unless the sheet's content puts its own there, and no grabber. Of a `Sheet`'s `actions:` the last one without a role is the primary one.
@ C37 insert after C36
+ At `watch`, an indeterminate `ProgressView` MUST be a ring of six dots fading clockwise, a determinate one a white bar or ring on grey.
@ C38 insert after C37
+ At `watch`, a `Form` of style `.columns` MUST be drawn as the watch's other forms are, without columns.
@ C39 insert after C38
+ A `fit` figure drawn as `watch` MUST NOT be wider than its content needs because of a least width made for a larger form, and a `WatchFace` in it MUST be the whole display, 208 × 248 points.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The three forms, automated
-verifies: [C1, C2, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C22, C23, C24, C25, C26, C27, C28, C29, C30]
+verifies: [C1, C2, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C22, C23, C24, C25, C26, C27, C28, C29, C30, C33, C34, C35, C36, C37, C38, C39]
 ---
@@ -58 +58,7 @@
 `python/tests/test_swiftui_forms.py` (`test_tv_styles`).
+
+The watch's controls and presentations (#196): `typescript/tests/browser/swiftui-watch.spec.mjs` (TC-1.4, at `watch` and at `fit`
+with `platform="watchos"`: the slider, the stepper and the wheels of a date, C33, C34; a sheet's buttons and the wheels in it, C36;
+a `.columns` form and a watch face, C38, C39; every sample of the watchOS entry, text fields, alerts and progress views among them,
+within the display, C35 to C37), the sheet at `fit` in `geometry.mjs`, and the markup in `python/tests/test_swiftui_watch.py`.
+Conformance cases `swiftui-watch-controls` and `swiftui-watch-screens`.
--- a/TC-2.md
+++ b/TC-2.md
@@ -8,3 +8,3 @@
    window bar and the room lie outside it, and nothing is requested from the network (C2, C3).
-2. The Examples tab of `swiftui`'s watchOS, visionOS and tvOS entries lists the two examples of C10 for that platform, each rendering without a
+2. The Examples tab of `swiftui`'s watchOS, visionOS and tvOS entries lists the examples of C10 for that platform, each rendering without a
    diagnostic and without overflow in light and dark; the example site's page shows one of each form; the
--- a/prose.md
+++ b/prose.md
@@ -89 +89,8 @@
 broke the grid of a `.columns` form, at the `tv` device too (C32).
+
+As built (#196): the watch's controls and presentations, compared with the pictures of the guidelines' pages on sliders, pickers,
+alerts, action sheets, sheets and progress indicators (checked 2026-12-15). Before, they were the phone's, some wider than the
+display: a thumb on the slider, a compact date button, a bottom sheet with a grabber. No picture shows a watch's stepper or text
+field: the stepper takes the slider's platter, the field a list row's (C33, C35). The pictures of a date and of a time are two
+screens, so a picker of both shows the first with its Next button (C34). A sheet's `actions:` are written as they stand in a
+phone's bar, Cancel first, so the watch takes the last one as the primary (C36).
```
