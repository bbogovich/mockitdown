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
<!-- file: TC-1.md -->
---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10]
---

1. `AppKitClassicPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Desktop group directly after `fluent` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test, light and dark: `appkit-desktop` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `appkit-desktop` exists and both variants match it.
<!-- file: TC-2.md -->
---
id: TC-2
title: The pack's examples
verifies: [C7]
---

The gallery's Examples tab for the pack lists `appkit-desktop`, `appkit-running`, `appkit-mail`, `appkit-xcode` and `appkit-settings` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The pack looks like the original
verifies: [C2, C3, C5, C6, C7]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside screenshots of macOS 14 and the macOS sections of the Human Interface Guidelines, and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).
<!-- file: prose.md -->
**Requirement.** Classic AppKit pack (F-3.C21, SRC-31).

**Rationale.** Many Mac applications still support macOS 13 to 15, and AppKit has controls SwiftUI has no name for:
sortable table views, outline views, source lists, token fields, rule editors, the browser. The `swiftui` pack draws
macOS 26 only.

**Why Sonoma.** It is the middle release of the three; Ventura and Sequoia differ from it in details a mockup seldom
shows.

Built in two issues: the pack with `appkit-desktop`, then `appkit-running`, the mimics and the shared examples.
