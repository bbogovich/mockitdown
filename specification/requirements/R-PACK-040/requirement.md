---
id: R-PACK-040
title: Classic AppKit pack
status: active
version: 0.25.14
rev: 2
page: PACK.5
slot: reqs
order: 14
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-DEV-009]
hash: 2752f0b25205
refs: [ADR-16, R-DEV-008, R-DEV-009, R-EVAL-011, R-PACK-008, R-PACK-012, R-PACK-018]
pins: [specification@0.26.26]
---

C1: The pack `appkit-classic` MUST imitate macOS before Liquid Glass, as macOS 14 Sonoma draws it, with `framework` naming "AppKit · macOS 13 to 15", `version` "macOS 14", and the import modules `AppKit`, `Cocoa` and `AppKitClassic`, listed in the Desktop group (R-PACK-012.C5).
C2: Its default device MUST be `desktop` with chrome `macos`, drawn as macOS 14's window: corners of 10 points, the traffic lights, a title bar 28 points tall with the title centred, unified with a first `NSToolbar` into one 52-point bar whose items are plain icons without capsules (the selected one on a faint rounded fill), a hairline below it, and the translucent 24-point menu bar (R-DEV-009) when asked for; no Liquid Glass anywhere.
C3: Its tokens MUST give macOS 14's system colours, its control sizes (a 22-point regular control, 13-point body text in the system font) and its materials (sidebar, menu, popover) in light and dark; the accent colour MUST be the system blue (#007aff light, #0a84ff dark) and the selection blue #0063e1 light, #0059d1 dark, and a control MUST have a filled, inactive-window form (`.inactive()`, state `inactive`).
C4: The pack MUST offer AppKit's controls under their class names over existing roles, at least: `NSWindow`, `NSToolbar`, `NSToolbarItem`, `NSSplitView`, `NSSourceList`, `NSOutlineView`, `NSOutlineItem`, `NSTableView`, `NSTableColumn`, `NSTableRow`, `NSBox`, `NSTabView`, `NSTabViewItem`, `NSButton` (push, default, help, disclosure, gradient, bevel), `NSSwitch`, `NSPopUpButton`, `NSPullDownButton`, `NSComboBox`, `NSSegmentedControl`, `NSSearchField`, `NSTokenField`, `NSSecureTextField`, `NSTextField`, `NSTextView`, `NSStepper`, `NSSlider` (linear, with ticks, circular), `NSLevelIndicator`, `NSProgressIndicator`, `NSColorWell`, `NSDatePicker`, `NSPathControl`, `NSRuleEditor`, `NSBrowser`, `NSPopover`, `NSAlert`, `NSSheet`, `NSPanel`, `NSInspector`, `NSMenu`, `NSMenuItem`, `NSStatusItem`, `NSImageView`, `NSVisualEffectView`, `NSScroller`.
C5: `NSTableView` MUST show sortable column headers with the sort indicator on the column `sortColumn:` names, alternating rows when asked for (`.variant(.alternating)` or `.alternatingRows()`), and the rows `selectedRows:` names in the selection blue with white text; `NSOutlineView` MUST show disclosure triangles and indented levels; `NSSourceList` MUST show grey section titles over rows with tinted icons and a rounded selection.
C6: `NSSheet` MUST hang over its dimmed window from below the title bar with the Sonoma sheet's 10-point corners and no grabber (alone at `fit` it keeps one, R-DEV-008.C4), `NSAlert` MUST be the narrow centred alert, 260 points wide, with the application's icon, and `NSInspector` MUST be a trailing column separated by a hairline.
C7: The pack MUST be an operating-system pack (R-PACK-008.C10, C12): its examples, each a pattern with `"packs": ["appkit-classic"]`, MUST be `appkit-desktop` (the Sonoma desktop: menu bar, drawn wallpaper, Dock, a disk and a Finder window in list view), `appkit-running` (the same desktop with a text editor and a music library window, one active), and the application mimics `appkit-mail` (a three-column mail window with its toolbar), `appkit-xcode` (a code editor with navigator, editor and inspector) and `appkit-settings` (System Settings with its sidebar); application content is invented (ADR-16.C2), and its example-site page MUST show the first two.
C8: Icons of the system and its applications MUST be drawn in the repository (ADR-16.D4, SRC-31#licences), the Apple logo on the Apple menu, and the pack MUST declare a `trademarks` notice naming every mark it draws.
C9: Rules shared with `swiftui`, `aqua` or another pack MUST come from a stylesheet partial (R-PACK-018.C9); the macOS desktop (its canvas, icons, menu bar, Dock and file icons) MUST come from the partial `mac-desktop.css` that `swiftui` imports too.
C10: Every element of C4 and C11 whose generic sample would show nothing of its job MUST have a `sample`, and the conformance corpus MUST hold the case `appkit-desktop`.
C11: The pack MUST offer the elements of the macOS desktop under the names `swiftui` gives them: `Desktop`, `DesktopIcon`, `MenuBar`, `AppleMenu`, `AppMenu`, `MenuBarMenu`, `MenuBarExtra`, `MenuBarClock`, `AppleLogo`, `Dock`, `DockItem` (`.running()`), `DockSeparator`, `FileIcon` and `Window`, `WindowToolbar`; and `NSBrowserColumn` and `NSBrowserCell` for the columns of an `NSBrowser`.
C12: `import AppKit`, `import Cocoa` and `import AppKitClassic` MUST select the pack (the first import that names a pack wins, R-EVAL-011.C3).
C13: In the pack a `Form` with `.formStyle(.grouped)` MUST be drawn as a System Settings pane: each section a rounded box on the window background under its title, its rows divided by hairlines, each row's label leading and its control (switch, slider, pop-up button, stepper) trailing; a source list's sections without a title MUST stand apart by a gap.
C14: In the pack a labelled pop-up button in a row MUST show its label before it, sized to its choice unless given a width; `.labelsHidden()` MUST hide a pop-up button's, date picker's, text field's or toggle's label; a check box MUST stand beside its label; and a row of a `List` that is a view of its own (a struct) MUST show the selection when `.selected()` is given to it.
C15: Text in the pack's examples MUST keep at least 3:1 contrast against its ground in light and dark, except placeholders, the greyed title and toolbar of a window behind and text the mockup colours itself; to that end the tertiary text is 45 % black (42 % white in dark), a source list's section titles 48 % black, and the success colour light #248a3d (Apple's increased-contrast green).
V1: The same mockup in `appkit-classic` and in `swiftui` at `desktop` shows Sonoma's window and controls in the first and macOS 26's in the second.
