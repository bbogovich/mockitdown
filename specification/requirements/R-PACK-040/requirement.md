---
id: R-PACK-040
title: Classic AppKit pack
status: active
version: 0.25.0
rev: 0
page: PACK.5
slot: reqs
order: 14
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-DEV-009]
hash: ec7586ffa316
---

C1: The pack `appkit-classic` MUST imitate macOS before Liquid Glass, as macOS 14 Sonoma draws it, with `framework` naming "AppKit · macOS 13 to 15", `version` "macOS 14", and the import modules `AppKit`, `Cocoa` and `AppKitClassic`, listed in the Desktop group (R-PACK-012.C5).
C2: Its default device MUST be `desktop` with chrome `macos`, drawn as macOS 14's window: corners of 10 points, the traffic lights, a unified title bar and toolbar whose items are plain icons without capsules, a hairline below it, and the translucent menu bar (R-DEV-009) when asked for; no Liquid Glass anywhere.
C3: Its tokens MUST give macOS 14's system colours, its control sizes (a 22-point regular control, 13-point body text in the system font) and its materials (sidebar, menu, popover) in light and dark; the accent colour MUST be the system blue, and a control MUST have a filled, inactive-window form (`.inactive()`).
C4: The pack MUST offer AppKit's controls under their class names over existing roles, at least: `NSWindow`, `NSToolbar`, `NSToolbarItem`, `NSSplitView`, `NSSourceList`, `NSOutlineView`, `NSOutlineItem`, `NSTableView`, `NSTableColumn`, `NSTableRow`, `NSBox`, `NSTabView`, `NSTabViewItem`, `NSButton` (push, default, help, disclosure, gradient, bevel), `NSSwitch`, `NSPopUpButton`, `NSPullDownButton`, `NSComboBox`, `NSSegmentedControl`, `NSSearchField`, `NSTokenField`, `NSSecureTextField`, `NSTextField`, `NSTextView`, `NSStepper`, `NSSlider` (linear, with ticks, circular), `NSLevelIndicator`, `NSProgressIndicator`, `NSColorWell`, `NSDatePicker`, `NSPathControl`, `NSRuleEditor`, `NSBrowser`, `NSPopover`, `NSAlert`, `NSSheet`, `NSPanel`, `NSInspector`, `NSMenu`, `NSMenuItem`, `NSStatusItem`, `NSImageView`, `NSVisualEffectView`, `NSScroller`.
C5: `NSTableView` MUST show sortable column headers with the sort indicator on the sorted column, alternating rows when asked for, and the selected rows in the accent colour; `NSOutlineView` MUST show disclosure triangles and indented levels; `NSSourceList` MUST show grey section titles over rows with tinted icons and a rounded selection.
C6: `NSSheet` MUST hang over its dimmed window from below the title bar with the Sonoma sheet's rounded corners, `NSAlert` MUST be the narrow centred alert with the application's icon, and `NSInspector` MUST be a trailing column separated by a hairline.
C7: The pack MUST be an operating-system pack (R-PACK-008.C10, C12): its examples, each a pattern with `"packs": ["appkit-classic"]`, MUST be `appkit-desktop` (the Sonoma desktop: menu bar, drawn wallpaper, Dock, a disk and a Finder window in list view), `appkit-running` (the same desktop with a text editor and a music library window, one active), and the application mimics `appkit-mail` (a three-column mail window with its toolbar), `appkit-xcode` (a code editor with navigator, editor and inspector) and `appkit-settings` (System Settings with its sidebar); application content is invented (ADR-16.C2), and its example-site page MUST show the first two.
C8: Icons of the system and its applications MUST be drawn in the repository (ADR-16.D4, SRC-31#licences), the Apple logo on the Apple menu, and the pack MUST declare a `trademarks` notice naming every mark it draws.
C9: Rules shared with `swiftui`, `aqua` or another pack MUST come from a stylesheet partial (R-PACK-018.C9).
C10: Every element of C4 whose generic sample would show nothing of its job MUST have a `sample`, and the conformance corpus MUST hold the case `appkit-desktop`.
V1: The same mockup in `appkit-classic` and in `swiftui` at `desktop` shows Sonoma's window and controls in the first and macOS 26's in the second.
