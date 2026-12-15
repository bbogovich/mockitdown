**Requirement.** Classic AppKit pack (F-3.C21, SRC-31).

**Rationale.** Many Mac applications still support macOS 13 to 15, and AppKit has controls SwiftUI has no name for:
sortable table views, outline views, source lists, token fields, rule editors, the browser. The `swiftui` pack draws
macOS 26 only.

**Why Sonoma.** It is the middle release of the three; Ventura and Sequoia differ from it in details a mockup seldom
shows.

Built in two issues: the pack with `appkit-desktop`, then `appkit-running`, the mimics and the shared examples.

**As built.** The window's title bar is 28 points; a window whose first child is an `NSToolbar` unifies them into one
52-point bar, the traffic lights over a source list where one leads. The desktop's canvas, menu bar, Dock and file
icons are one partial, `mac-desktop.css`, that `swiftui` (macOS 26) imports too; each pack's own stylesheet then sets
what differs between the releases (the menu bar's height and colours, the Dock's corners). The desktop picture is
drawn as SVG hills, green by day and blue in the evening for dark appearance. `import AppKit` selected no pack
before; it now selects this one (R-EVAL-011.C3).
