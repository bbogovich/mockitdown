---
id: R-PACK-048
title: SwiftUI by platform
status: active
version: 0.26.16
rev: 2
page: PACK.5
slot: reqs
order: 22
hash: c6e4f741874b
source: [SRC-32]
realizes: [F-3, F-18]
constrained_by: [A-PACK-2]
decisions: [ADR-16]
requires: [R-PACK-047, R-PACK-014, R-DEV-010, R-DEV-011]
pins: [specification@0.26.7]
refs: [R-DEV-011]
---

C1: The `swiftui` pack MUST name five platforms: `ios`, "SwiftUI for iOS and iPadOS", in the Mobile group (its default; `phone`, `tablet` and their variants); `macos`, "SwiftUI for macOS", in the Desktop group (`desktop`, `wide`); and `watchos`, "SwiftUI for watchOS" (`watch`), `visionos`, "SwiftUI for visionOS" (`vision`), and `tvos`, "SwiftUI for tvOS" (`tv`), in the group "Watch, TV and headset", listed after Mobile.
C2: The availability of its elements and variants MUST follow the platforms Apple's documentation lists for the SwiftUI view or style each one draws; an element that draws a part of a system (the Dock, the menu bar, the Home Screen, a watch face) MUST be available on the platforms that have it. An inherited core element with no counterpart on a platform MUST be left out there.
C3: For macOS the pack MUST add the elements and variants a Mac app needs and the pack lacks, at least: `Settings` (the settings window with its toolbar of panes), `UtilityWindow`, `OpenPanel` and `SavePanel` (names of the pack's own for AppKit's `NSOpenPanel` and `NSSavePanel`, which `.fileImporter` and `.fileExporter` present on a Mac), `DisclosureTableRow`, a `Table` whose column headers show the sort order, and the button styles `.link`, `.accessoryBar` and `.accessoryBarAction`; each drawn as macOS 26 draws it and available on macOS, and on another platform only where Apple documents it: `DisclosureTableRow` also on iOS, iPadOS and visionOS, the others on macOS alone.
C4: For watchOS the pack MUST add the elements and variants a watch app needs and the pack lacks, at least: `TextFieldLink` (a button that asks for text), the `List` styles `.carousel` and `.elliptical`, `NowPlayingView` (WatchKit's), a notification, `WKNotificationScene`, in its long and its short look, and the app's controls and presentations in the watch's own form at `watch` (R-DEV-011.C33 to C39); each drawn as watchOS 26 draws it, the elements and list styles available on watchOS alone.
C5: Every element presented by a platform's entry MUST have a sample that shows it as that platform uses it; where one sample cannot serve them all, an element MAY have a sample per platform.
C6: The macOS entry MUST show at least five examples of its own, the desktop, running applications, a split-view app with its menu bar, a settings window (`swiftui-mac-settings`) and a document app with a table (`swiftui-mac-documents`) among them; the watchOS entry at least five, a watch face (`swiftui-watch-face`), a workout (`swiftui-watch-workout`), a list app (`swiftui-watch-list`), a notification (`swiftui-watch-notification`) and the Now Playing screen (`swiftui-watch-now-playing`) among them. The shared examples MUST be offered for iOS and macOS and MUST NOT be offered for watchOS, visionOS and tvOS.
C7: The example site's User guide MUST have one page per platform in the platform's group, the macOS page starting with the Mac; `packs/swiftui.md` stays the iOS and iPadOS page and keeps the anchors it had for the sections that move, each pointing to the new page. The pages MUST say that the platforms share one import and how to choose one.
C8: Figures without the `platform` attribute MUST stay as they were, except where C4 changes a control at `watch`, where C11 gives a control its Mac look at `desktop` and `wide`, and a `Form` with `.formStyle(.columns)` on a phone, which MUST keep within the screen's width.
C9: `Settings` MUST be drawn as a window whose `TabView` is a toolbar of panes, an icon over its name each, the open one on a grey ground, and whose title is the open pane's name unless it gives one of its own; the minimise and zoom buttons of it, and the minimise button of a `UtilityWindow`, whose title bar is lower and its title centred, MUST be dimmed.
C10: `OpenPanel` MUST show the folder it opens on (its first value, default Documents), its `message:`, a sidebar of favourite folders, its content as the list of files, its `accessoryView:`, and Cancel beside a default button named by `prompt:` (Open); `SavePanel` MUST show the file's name (its first value, default Untitled) selected in its field, the tags, and Cancel beside Save: without content the compact panel with its `location:` in a pop-up button, with content the expanded one with the sidebar, the files and a New Folder button.
C11: On the forms `desktop` and `wide`, with and without chrome and `platform`, a `Button`, `PhotosPicker` or `Menu` with no style, outside a bar, a list or a menu, MUST be a push button (grey capsule, 24 points tall, 13-point label); a `Toggle` outside a `.grouped` form MUST be a check box before its label unless it is `.switch`; a `Sheet`, as an element or a modifier, MUST be a card in front of its dimmed window, as large as its content, without a grabber, its buttons at the bottom right; a `TabView` MUST be a segmented control at the top, in the title bar's row when it is a window's root; and in a `Form` a `Link`, `Menu` or `NavigationLink` MUST stand with the controls, as wide as its title (a `NavigationLink` in a `.grouped` form keeps its row and chevron), a button wider than its title centring it.
C12: A `Table` MUST mark the column named by `sortColumn:` with a chevron, pointing down and announced as descending with `sortOrder: .reverse`, up otherwise; a `DisclosureTableRow(cells:, isExpanded:)` in it MUST show a disclosure triangle before its first cell and, only while expanded, the rows in its braces beneath it, indented by level.
C13: `NowPlayingView` MUST show the title (its first value; "Not Playing" without one), the `artist:`, the keys back, play and forward, the middle one largest with the `progress:` (0 to 1) as a ring around it and showing pause while `isPlaying:`, and beneath them the keys for the output and for more; each key MUST carry its name for a screen reader.
C14: `WKNotificationScene` MUST show in its long look (`.longLook`, the default) a platter with the app's round icon (`systemImage:`) over its top edge, the time it came (`date:`, default now), the title and the `body:` or `message:`, beneath it the buttons in its braces and, last, the system's Dismiss, each a capsule as wide as the platter's text; in its short look (`.shortLook`) the icon large in the middle over the title and the text, without buttons.
C15: A `NowPlayingView` and a `WKNotificationScene` MUST be a watch's whole display: 208 × 248 points at `fit`, the display's content area filled at `watch`, black in both appearances.
V1: The Desktop group lists SwiftUI for macOS, and its Toggle, Picker and Button cards show the Mac's check box, pop-up button and push button.
