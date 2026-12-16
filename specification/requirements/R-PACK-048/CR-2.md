---
id: R-PACK-048.CR-2
target: R-PACK-048
kind: correction
version: 0.26.16
date: 2026-12-15
issue: "#196"
summary: "as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform"
from: 6db1f2c46287
to: c6e4f741874b
---

## Clauses

@ C4 edit
~ For watchOS the pack MUST add the elements and variants a watch app needs and the pack lacks, at least: [-`TextFieldLink`,-]{+`TextFieldLink` (a button that asks for text),+} the `List` styles `.carousel` and `.elliptical`, [-`NowPlayingView`,-]{+`NowPlayingView` (WatchKit's),+} a [-notification-]{+notification, `WKNotificationScene`,+} in its [-short-]{+long+} and [-long-]{+its short+} look, and the app's [-`Stepper`, `Slider`-]{+controls+} and [-`DatePicker`-]{+presentations+} in the watch's own form at [-`watch`;-]{+`watch` (R-DEV-011.C33 to C39);+} each drawn as watchOS 26 draws [-it.-]{+it, the elements and list styles available on watchOS alone.+}
@ C6 edit
~ The macOS entry MUST show at least five examples of its own, the desktop, running applications, a split-view app with its menu bar, a settings window (`swiftui-mac-settings`) and a document app with a table (`swiftui-mac-documents`) among them; the watchOS entry at least [-four,-]{+five,+} a watch [-face,-]{+face (`swiftui-watch-face`),+} a [-workout,-]{+workout (`swiftui-watch-workout`),+} a list app [-and-]{+(`swiftui-watch-list`),+} a notification [-or-]{+(`swiftui-watch-notification`)+} [-now-playing-]{+and the Now Playing+} screen{+ (`swiftui-watch-now-playing`)+} among them. The shared examples MUST be offered for iOS and macOS and MUST NOT be offered for watchOS, visionOS and tvOS.
@ C13 insert after C12
+ `NowPlayingView` MUST show the title (its first value; "Not Playing" without one), the `artist:`, the keys back, play and forward, the middle one largest with the `progress:` (0 to 1) as a ring around it and showing pause while `isPlaying:`, and beneath them the keys for the output and for more; each key MUST carry its name for a screen reader.
@ C14 insert after C13
+ `WKNotificationScene` MUST show in its long look (`.longLook`, the default) a platter with the app's round icon (`systemImage:`) over its top edge, the time it came (`date:`, default now), the title and the `body:` or `message:`, beneath it the buttons in its braces and, last, the system's Dismiss, each a capsule as wide as the platter's text; in its short look (`.shortLook`) the icon large in the middle over the title and the text, without buttons.
@ C15 insert after C14
+ A `NowPlayingView` and a `WKNotificationScene` MUST be a watch's whole display: 208 × 248 points at `fit`, the display's content area filled at `watch`, black in both appearances.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The platforms of swiftui, automated
-verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12]
+verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12, C13, C14, C15]
 ---
@@ -20 +20,9 @@
    new examples with every window and text whole (C6).
+8. `python/tests/test_swiftui_watch.py` and the conformance cases `swiftui-watch-controls`, `swiftui-watch-screens`,
+   `control-list-carousel` and `control-list-elliptical`, which the TypeScript renderer reproduces: the parts, defaults and
+   names of `NowPlayingView` and of both looks of a notification, their texts escaped (C13, C14); the wheels of a date and of a
+   time; the watch's markup at the `watch` form alone (C8); every sample of the watchOS entry the watch's own (C5).
+9. `typescript/tests/browser/swiftui-watch.spec.mjs`, at `device="watch"` and at `fit` with `platform="watchos"`, light and
+   dark: the five examples whole within the display and every sample within its width, also in wider letters (C5, C6); the
+   slider, the stepper and the date wheels; the size, the parts and the keys of `NowPlayingView` and of both looks (C13 to C15);
+   the rows of the list styles, a `.columns` form and a watch face; a sheet's buttons and wheels (C4).
--- a/prose.md
+++ b/prose.md
@@ -14 +14,13 @@
 them open.
+
+**The watch (C4, C13 to C15).** As built (#196), checked against Apple's documentation and the pictures of the Human Interface
+Guidelines on 2026-12-15. Apple's names decide: a notification is `WKNotificationScene`, the scene SwiftUI documents, and
+`NowPlayingView` is a view of WatchKit, not of SwiftUI. Sizes and places of the notification, the slider, the date wheels, the
+alert, the action sheet and the progress indicators are measured on the pictures. Apple shows no picture of `NowPlayingView`,
+`TextFieldLink`, `.carousel`, a watch's text field or stepper; those follow Apple's text and the watch's other controls. The
+guidelines' page on steppers says they are not supported in watchOS, while SwiftUI's `Stepper` lists watchOS 9 and later: the
+pack goes by the API (C2) and draws it as the slider's platter with the value in the middle.
+
+**What the entry leaves out.** Inherited elements that no watch app shows, such as a strip of tabs, an app bar, a banner or the
+elaborate charts, are left out of the entry (C2), not refused: used in a `watch` mockup they render as before (R-PACK-047.C3).
+Most inherited elements have a sample in the watch's size and subject (C5), because the pack's own were written for a phone.
```
