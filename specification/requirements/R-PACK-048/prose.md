**Requirement.** SwiftUI by platform (F-3.C23, F-18.C16, SRC-32).

**Rationale.** The pack held the controls of five systems behind one entry under Mobile. Each platform now has an entry that
shows what it offers and nothing it does not (C2), and macOS and watchOS gain the components they lacked (C3, C4).

**Why the shared examples stop at iOS and macOS (C6).** A kanban board or an admin console does not fit a watch, and on a TV
or a headset it would show a layout nobody builds there.

**The Mac look without `platform` (C8, C11).** At `desktop` and `wide` the pack drew some controls as iOS does: a blue label for a
plain button, a switch for a toggle, a bottom sheet and a floating tab bar. No Mac app looks like that, so the Mac's look holds
there with or without `platform`, and mockups drawn at these forms changed with #195.

**The rest of the Mac's controls (C8, C11, C16, C17).** As built (#212). Dates, inline pickers, alerts and a few smaller
controls still looked like an iPhone's. They were compared with what SwiftUI and AppKit themselves draw off screen on macOS
27.2.1, one release after the macOS 26 the pack imitates, in windows that are not active (2026-12-16):

| Element | Drawn until #212 | What the Mac draws |
|---|---|---|
| `DatePicker` | grey capsules; a month as wide as a phone's | a field and a separate small stepper; a month about 140 points wide, with a clock |
| `Picker`, `.inline` and `.radioGroup` in a form | rows with a check mark | radio buttons, the label beside the first |
| `Toggle`, `.switch` in a `.columns` form | a check box | the switch in the controls column, its label in the other |
| `Alert`, `ConfirmationDialog` | a centred glass card | 260 points wide, icon and text leading, a filled default button |
| `Stepper`, `ColorPicker`, `DisclosureGroup`, `HelpLink` | − and +, a disc, a trailing chevron, a link | arrows, a capsule, a leading chevron, a round "?" button |

Mockups at `desktop` and `wide` that hold one of these controls changed, in `swiftui` and, through the
Mac idiom, in `catalyst` (R-PACK-041.C2). Phones and tablets changed only in a `.columns` form, whose button had stood among
the labels.

**Boxes, labels and measures of the Mac (C18).** As built (#215), compared in the same way with real controls of macOS 27.2.1
(2026-12-16). Until then a `.grouped` form and a `GroupBox` stood on the iPhone's grey, the label of a `GroupBox` was inside its
box, labels stood above or at the far edge from their controls, some with a colon, and gauges, progress bars, tags, tips and
calendars had a phone's size. The graphical `DatePicker` now has the Mac's clock, drawn by the date style `monthAndClock`.
Mockups at `desktop` and `wide` that hold one of these changed again, in `swiftui` and in `catalyst`'s Mac idiom.

Found right, or without a counterpart to compare: a Mac's `Gauge` is a thick bar; a `NavigationLink` in a `.grouped` form has a
chevron; a window's `TabView` is a capsule in its title bar; the `.page` style and `Toast` do not exist on a Mac; "Save As:" and
"Tags:" in a file panel are AppKit's own labels and keep their colons. Push buttons stay the capsules of macOS 26.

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

**Smaller faults on a Mac (#216).** Compared with SwiftUI on macOS 27.2: a `ControlGroup` in a window's content is one grey box
24 points tall, the icon buttons without titles, not a glass capsule; the core `Accordion` has a `DisclosureGroup`'s chevron before its
label (C16); the selected row of a `List` that is not a sidebar is an accent rounded rectangle with white text, where it was the grey of
a list without focus; a `NavigationLink` in a `.grouped` form was 10 points shorter than the switches beside it and its separator ran
from another inset; and a `Button` in a `GroupBox` was stretched across the box, where the Mac keeps its width and centres it (C18).
