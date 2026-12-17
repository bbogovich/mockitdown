---
requirement: R-PACK-048
title: SwiftUI by platform
status: implemented
version: 0.27.1
date: 2026-12-16
issue: 216
---

# R-PACK-048 — SwiftUI by platform

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.27.1 | 2026-12-16 | implemented | #216 | C16, C18: Accordion as DisclosureGroup; ControlGroup in a window's content, a list's selection, grouped-form plain rows, a GroupBox's button (swiftui-mac-controls.css); IT-113 (#216) | [Packs: SwiftUI, AppKit and Catalyst](../narrative/architecture/packs-apple.md), [Testing](../narrative/testing.md) |
| 0.26.23 | 2026-12-16 | implemented | #215 | C8, C16, C18: at desktop and wide the ground and boxes of grouped forms and GroupBox, the graphical DatePicker as a month with a clock (monthAndClock), labels beside their controls without a colon, level bars, progress, NavigationLink, SignInWithAppleButton and the small parts, in _partials/swiftui-mac-controls.css; platforms.macos.samples for the entry; IT-109 (#215) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.26.20 | 2026-12-16 | implemented | #212 | C5, C8, C11, C16, C17: at desktop and wide the date field with its stepper, the small month, radio buttons, the switch and every label of a .columns form, the alert and the confirmation dialog, Stepper, ColorPicker, DisclosureGroup, HelpLink and loose text fields, in _partials/swiftui-mac-windows.css, with swiftui-core, -containers and -controls leaving the Mac's forms out; samples of MenuBar and MenuBarClock in a Desktop; IT-104 (#212) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.26.16 | 2026-12-15 | implemented | #197 | C7: the User guide's page per platform in its group (packs/swiftui-macos.md, -watchos, -visionos, -tvos; packs/swiftui.md is the iOS and iPadOS page); the ids of the seven sections that moved stay on swiftui.md, on links to their new places; the settings window, the document app and the watch's list, notification and Now Playing on their pages; IT-106 (#197) | [Packs](../narrative/architecture/packs.md), [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
| 0.26.16 | 2026-12-15 | partial | #196 | C4, C13 to C15 and the watchOS part of C5, C6 and C8: TextFieldLink, NowPlayingView, WKNotificationScene and the list styles .carousel and .elliptical in swiftui/pack.json; _partials/swiftui-watch-controls.css; render/roles/watch in both packages (the two whole screens, the date wheels); a sample of a watch's size for the entry's elements and what it omits (114 elements, the Tabs strip among those left out); the examples swiftui-watch-list, -notification and -now-playing; C7 is #197's; IT-105 (#196) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [The pack gallery](../narrative/architecture/gallery.md), [Testing](../narrative/testing.md) |
| 0.26.15 | 2026-12-15 | partial | #195 | The macOS part of C3, C5, C6 and C8, and C9 to C12 and V1: Settings, UtilityWindow, OpenPanel, SavePanel, DisclosureTableRow and three button styles in swiftui/pack.json; _partials/swiftui-mac-windows.css; render/roles/windows in both packages (file panels, the Settings title); the Table's sortOrder and disclosure rows in containers; the examples swiftui-mac-settings and swiftui-mac-documents; C4 and the watch's part of C5 and C6 are #196's, C7 #197's; IT-104 (#195) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [The pack gallery](../narrative/architecture/gallery.md), [Testing](../narrative/testing.md) |
| 0.26.0 | 2026-12-15 | partial | #194 | C6, the shared examples: sharedExamples false on watchos, visionos and tvos, so the gallery offers them for iOS and macOS only; C3 to C5, C7 and the new examples of C6 are #195 to #197's (#194) | [Packs](../narrative/architecture/packs.md), [The pack gallery](../narrative/architecture/gallery.md) |
| 0.26.0 | 2026-12-15 | partial | #193 | C1, C2 and C8: the five platforms of swiftui and the availability of its present elements and variants from Apple's documentation; C3 to C7 are #194 to #197's; IT-102 (#193) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
