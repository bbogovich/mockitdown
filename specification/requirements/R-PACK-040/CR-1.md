---
id: R-PACK-040.CR-1
target: R-PACK-040
kind: revision
version: 0.25.13
date: 2026-12-14
issue: 171
summary: "as built (#171): the pack with appkit-desktop — C2, C3, C5, C6, C9, C10 as built (title bar 28 and unified 52 points, the selected toolbar item's fill, the 24-point menu bar, the accent and selection blues, sortColumn:, selectedRows:, .alternatingRows(), the sheet's grabber only at fit, the 260-point alert, the mac-desktop.css partial shared with swiftui); C11 and C12 discovered: the desktop's elements under swiftui's names with Window, WindowToolbar, NSBrowserColumn, NSBrowserCell, and the three imports selecting the pack; TC-1"
from: ec7586ffa316
to: 74e211ec33c9
---

## Clauses

@ C2 edit
~ Its default device MUST be `desktop` with chrome `macos`, drawn as macOS 14's window: corners of 10 points, the traffic lights, a [-unified -]title bar [-and-]{+28+} [-toolbar-]{+points tall with the title centred, unified with a first `NSToolbar` into one 52-point bar+} whose items are plain icons without [-capsules,-]{+capsules (the selected one on a faint rounded fill),+} a hairline below it, and the translucent{+ 24-point+} menu bar (R-DEV-009) when asked for; no Liquid Glass anywhere.
@ C3 edit
~ Its tokens MUST give macOS 14's system colours, its control sizes (a 22-point regular control, 13-point body text in the system font) and its materials (sidebar, menu, popover) in light and dark; the accent colour MUST be the system [-blue,-]{+blue (#007aff light, #0a84ff dark) and the selection blue #0063e1 light, #0059d1 dark,+} and a control MUST have a filled, inactive-window form [-(`.inactive()`).-]{+(`.inactive()`, state `inactive`).+}
@ C5 edit
~ `NSTableView` MUST show sortable column headers with the sort indicator on the [-sorted-]{+column+} [-column,-]{+`sortColumn:` names,+} alternating rows when asked [-for,-]{+for (`.variant(.alternating)` or `.alternatingRows()`),+} and the [-selected-]{+rows+} [-rows-]{+`selectedRows:` names+} in the [-accent-]{+selection+} [-colour;-]{+blue with white text;+} `NSOutlineView` MUST show disclosure triangles and indented levels; `NSSourceList` MUST show grey section titles over rows with tinted icons and a rounded selection.
@ C6 edit
~ `NSSheet` MUST hang over its dimmed window from below the title bar with the Sonoma sheet's [-rounded-]{+10-point+} [-corners,-]{+corners and no grabber (alone at `fit` it keeps one, R-DEV-008.C4),+} `NSAlert` MUST be the narrow centred [-alert-]{+alert, 260 points wide,+} with the application's icon, and `NSInspector` MUST be a trailing column separated by a hairline.
@ C9 edit
~ Rules shared with `swiftui`, `aqua` or another pack MUST come from a stylesheet partial [-(R-PACK-018.C9).-]{+(R-PACK-018.C9); the macOS desktop (its canvas, icons, menu bar, Dock and file icons) MUST come from the partial `mac-desktop.css` that `swiftui` imports too.+}
@ C10 edit
~ Every element of C4{+ and C11+} whose generic sample would show nothing of its job MUST have a `sample`, and the conformance corpus MUST hold the case `appkit-desktop`.
@ C11 insert after C10
+ The pack MUST offer the elements of the macOS desktop under the names `swiftui` gives them: `Desktop`, `DesktopIcon`, `MenuBar`, `AppleMenu`, `AppMenu`, `MenuBarMenu`, `MenuBarExtra`, `MenuBarClock`, `AppleLogo`, `Dock`, `DockItem` (`.running()`), `DockSeparator`, `FileIcon` and `Window`, `WindowToolbar`; and `NSBrowserColumn` and `NSBrowserCell` for the columns of an `NSBrowser`.
@ C12 insert after C11
+ `import AppKit`, `import Cocoa` and `import AppKitClassic` MUST select the pack (the first import that names a pack wins, R-EVAL-011.C3).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,8 +3,9 @@
 title: The pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12]
 ---
 
-1. `AppKitClassicPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
+1. `AppKitClassicPackTests` (`python/tests/test_appkit_classic.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
    and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
-   WCAG 2.2 AA in light and dark where a clause asks it.
+   WCAG 2.2 AA in light and dark where a clause asks it; `import AppKit`, `Cocoa` and `AppKitClassic` select the
+   pack; the desktop's rules come from `mac-desktop.css`, imported by `swiftui` too.
 2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
@@ -12,3 +13,3 @@
    example site has its page, and the roadmap page no longer lists it.
-3. Browser test, light and dark: `appkit-desktop` shows the parts its clause names, in the pack's tokens, requests nothing from
+3. Browser test (`typescript/tests/browser/appkit-classic.spec.mjs`, also in a Linux reader's wider letters), light and dark: `appkit-desktop` shows the parts its clause names, in the pack's tokens, requests nothing from
    the network and does not overflow; the conformance case `appkit-desktop` exists and both variants match it.
--- a/prose.md
+++ b/prose.md
@@ -10 +10,8 @@
 Built in two issues: the pack with `appkit-desktop`, then `appkit-running`, the mimics and the shared examples.
+
+**As built.** The window's title bar is 28 points; a window whose first child is an `NSToolbar` unifies them into one
+52-point bar, the traffic lights over a source list where one leads. The desktop's canvas, menu bar, Dock and file
+icons are one partial, `mac-desktop.css`, that `swiftui` (macOS 26) imports too; each pack's own stylesheet then sets
+what differs between the releases (the menu bar's height and colours, the Dock's corners). The desktop picture is
+drawn as SVG hills, green by day and blue in the evening for dark appearance. `import AppKit` selected no pack
+before; it now selects this one (R-EVAL-011.C3).
```
