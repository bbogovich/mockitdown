**Requirement.** Classic AppKit pack (F-3.C21, SRC-31).

**Rationale.** Many Mac applications still support macOS 13 to 15, and AppKit has controls SwiftUI has no name for:
sortable table views, outline views, source lists, token fields, rule editors, the browser. The `swiftui` pack draws
macOS 26 only.

**Why Sonoma.** It is the middle release of the three; Ventura and Sequoia differ from it in details a mockup seldom
shows.

Built in two issues: the pack with `appkit-desktop`, then `appkit-running`, the mimics and the shared examples.
