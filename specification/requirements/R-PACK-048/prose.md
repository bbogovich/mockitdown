**Requirement.** SwiftUI by platform (F-3.C23, F-18.C16, SRC-32).

**Rationale.** The pack held the controls of five systems behind one entry under Mobile. Each platform now has an entry that
shows what it offers and nothing it does not (C2), and macOS and watchOS gain the components they lacked (C3, C4).

**Why the shared examples stop at iOS and macOS (C6).** A kanban board or an admin console does not fit a watch, and on a TV
or a headset it would show a layout nobody builds there.

**The Mac look without `platform` (C8, C11).** At `desktop` and `wide` the pack drew some controls as iOS does: a blue label for a
plain button, a switch for a toggle, a bottom sheet and a floating tab bar. No Mac app looks like that, so the Mac's look holds
there with or without `platform`, and mockups drawn at these forms changed with #195.

**`OpenPanel` and `SavePanel` (C3, C10).** SwiftUI has only the modifiers; the pack names the panels so that a mockup can show
them open.

**The watch (C4, C13 to C15).** As built (#196), checked against Apple's documentation and the pictures of the Human Interface
Guidelines on 2026-12-15. Apple's names decide: a notification is `WKNotificationScene`, the scene SwiftUI documents, and
`NowPlayingView` is a view of WatchKit, not of SwiftUI. Sizes and places of the notification, the slider, the date wheels, the
alert, the action sheet and the progress indicators are measured on the pictures. Apple shows no picture of `NowPlayingView`,
`TextFieldLink`, `.carousel`, a watch's text field or stepper; those follow Apple's text and the watch's other controls. The
guidelines' page on steppers says they are not supported in watchOS, while SwiftUI's `Stepper` lists watchOS 9 and later: the
pack goes by the API (C2) and draws it as the slider's platter with the value in the middle.

**What the entry leaves out.** Inherited elements that no watch app shows, such as a strip of tabs, an app bar, a banner or the
elaborate charts, are left out of the entry (C2), not refused: used in a `watch` mockup they render as before (R-PACK-047.C3).
Most inherited elements have a sample in the watch's size and subject (C5), because the pack's own were written for a phone.
