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
