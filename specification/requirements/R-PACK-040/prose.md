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

**As built (#172).** `appkit-running` puts TextEdit (its format bar of pop-up buttons with `.labelsHidden()`, a letter in
an `NSTextView` filling the window) in front of Music's library and a Finder window. `appkit-mail` draws the message list
with a struct of its own per row, so a row's `.selected()` now selects it. `appkit-xcode` uses `CodeEditor` for the
editor with its tabs, `NSPathControl` as the jump bar and `NSInspector` for the File inspector. `appkit-settings` needed
System Settings' look for a grouped `Form` and twenty pane icons, drawn anew as coloured rounded squares
(`appkit.settings.wifi`, `.bluetooth`, `.network`, …). Looking at every shared example in both appearances showed
pop-up labels above their controls and check boxes far from their labels, now laid out as macOS does, and some text
too faint to read: macOS's tertiary label (26 % black) and system green as text; the pack draws them darker (C15).
The menu bar clock keeps the two spaces between the date and the time (`white-space: pre` in `mac-desktop.css`).

