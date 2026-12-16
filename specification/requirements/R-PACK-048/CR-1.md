---
id: R-PACK-048.CR-1
target: R-PACK-048
kind: correction
version: 0.26.15
date: 2026-12-15
issue: "#195"
summary: "as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform"
from: 5adfa9f0a7e5
to: 6db1f2c46287
---

## Clauses

@ C3 edit
~ For macOS the pack MUST add the elements and variants a Mac app needs and the pack lacks, at least: `Settings` (the settings window with its toolbar of panes), `UtilityWindow`, `OpenPanel` and `SavePanel` [-(what-]{+(names of the pack's own for AppKit's `NSOpenPanel` and `NSSavePanel`, which+} `.fileImporter` and `.fileExporter` [-present),-]{+present on a Mac),+} `DisclosureTableRow`, a `Table` whose column headers show the sort order, and the button styles `.link`, `.accessoryBar` and `.accessoryBarAction`; each drawn as macOS 26 draws it and available on macOS, and on another platform only where Apple documents [-it.-]{+it: `DisclosureTableRow` also on iOS, iPadOS and visionOS, the others on macOS alone.+}
@ C6 edit
~ The macOS entry MUST show at least five examples of its own, the desktop, running applications, a split-view app with its menu bar, a settings window {+(`swiftui-mac-settings`) +}and a document [-or-]{+app with a+} table [-app-]{+(`swiftui-mac-documents`)+} among them; the watchOS entry at least four, a watch face, a workout, a list app and a notification or now-playing screen among them. The shared examples MUST be offered for iOS and macOS and MUST NOT be offered for watchOS, visionOS and tvOS.
@ C8 edit
~ Figures without the `platform` attribute MUST stay as they were, except where C4 changes a control at [-`watch`.-]{+`watch`, where C11 gives a control its Mac look at `desktop` and `wide`, and a `Form` with `.formStyle(.columns)` on a phone, which MUST keep within the screen's width.+}
@ C9 insert after C8
+ `Settings` MUST be drawn as a window whose `TabView` is a toolbar of panes, an icon over its name each, the open one on a grey ground, and whose title is the open pane's name unless it gives one of its own; the minimise and zoom buttons of it, and the minimise button of a `UtilityWindow`, whose title bar is lower and its title centred, MUST be dimmed.
@ C10 insert after C9
+ `OpenPanel` MUST show the folder it opens on (its first value, default Documents), its `message:`, a sidebar of favourite folders, its content as the list of files, its `accessoryView:`, and Cancel beside a default button named by `prompt:` (Open); `SavePanel` MUST show the file's name (its first value, default Untitled) selected in its field, the tags, and Cancel beside Save: without content the compact panel with its `location:` in a pop-up button, with content the expanded one with the sidebar, the files and a New Folder button.
@ C11 insert after C10
+ On the forms `desktop` and `wide`, with and without chrome and `platform`, a `Button`, `PhotosPicker` or `Menu` with no style, outside a bar, a list or a menu, MUST be a push button (grey capsule, 24 points tall, 13-point label); a `Toggle` outside a `.grouped` form MUST be a check box before its label unless it is `.switch`; a `Sheet`, as an element or a modifier, MUST be a card in front of its dimmed window, as large as its content, without a grabber, its buttons at the bottom right; a `TabView` MUST be a segmented control at the top, in the title bar's row when it is a window's root; and in a `Form` a `Link`, `Menu` or `NavigationLink` MUST stand with the controls, as wide as its title (a `NavigationLink` in a `.grouped` form keeps its row and chevron), a button wider than its title centring it.
@ C12 insert after C11
+ A `Table` MUST mark the column named by `sortColumn:` with a chevron, pointing down and announced as descending with `sortOrder: .reverse`, up otherwise; a `DisclosureTableRow(cells:, isExpanded:)` in it MUST show a disclosure triangle before its first cell and, only while expanded, the rows in its braces beneath it, indented by level.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The platforms of swiftui, automated
-verifies: [C1, C2, C3, C4, C5, C6, C8]
+verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12]
 ---
@@ -12 +12,9 @@
 5. The markup of every existing swiftui and catalyst conformance case without `platform` is unchanged, but for C4's controls.
+6. `python/tests/test_swiftui_mac.py` and the conformance cases `swiftui-mac-settings`, `swiftui-mac-panels`, `swiftui-mac-table`
+   and `swiftui-mac-documents`, which the TypeScript renderer reproduces: the title, panes and dimmed buttons of `Settings` and
+   `UtilityWindow` (C9); the parts and defaults of both file panels, compact and expanded, their texts escaped (C10); the sort
+   mark in both directions and the rows of an open, a closed and a nested disclosure row (C12).
+7. `typescript/tests/browser/swiftui-mac.spec.mjs`, in the letters as they are and in a Linux reader's wider ones: at `desktop`,
+   `wide` and `platform="macos"` of `swiftui` and at `desktop` of `catalyst`, the sheet, the tabs, the check box and the push
+   button; the links, menus and buttons of a form in both styles; a phone's `.columns` form within the screen (C8, C11); the two
+   new examples with every window and text whole (C6).
--- a/prose.md
+++ b/prose.md
@@ -7 +7,8 @@
 or a headset it would show a layout nobody builds there.
+
+**The Mac look without `platform` (C8, C11).** At `desktop` and `wide` the pack drew some controls as iOS does: a blue label for a
+plain button, a switch for a toggle, a bottom sheet and a floating tab bar. No Mac app looks like that, so the Mac's look holds
+there with or without `platform`, and mockups drawn at these forms changed with #195.
+
+**`OpenPanel` and `SavePanel` (C3, C10).** SwiftUI has only the modifiers; the pack names the panels so that a mockup can show
+them open.
```
