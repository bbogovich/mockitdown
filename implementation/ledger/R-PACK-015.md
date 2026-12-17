---
requirement: R-PACK-015
title: SwiftUI presentations and navigation
status: implemented
version: 0.27.1
date: 2026-12-16
issue: 216
---

# R-PACK-015 — SwiftUI presentations and navigation

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.27.1 | 2026-12-16 | implemented | #216 | C6: .tabViewStyle(.page) dots under the pages on every device and over the bottom of the pages at fit (swiftui-containers.css); IT-113 (#216) | [Packs: SwiftUI, AppKit and Catalyst](../narrative/architecture/packs-apple.md), [Testing](../narrative/testing.md) |
| 0.26.25 | 2026-12-16 | implemented | #213 | an alert's text fields are fields with leading text and leave its buttons side by side (#213) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.20 | 2026-12-16 | implemented | #212 | C1, C2: the Mac's alert and confirmation dialog at desktop and wide, with or without chrome, in _partials/swiftui-mac-windows.css; the iOS rules of swiftui-containers.css leave these forms out; IT-104 (#212) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.8.9 | 2026-11-25 | implemented | #13 | the split view collapses to its sidebar on a phone; floating sidebars with macOS and iPadOS chrome (R-DEV-010) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md) |
| 0.8.7 | 2026-11-25 | implemented | #12 | SwiftUI presentations and navigation: swiftui pack.css draws the iOS 26 alert (glass card, 34-point corners, capsule actions side by side or stacked), the phone action sheet with a separate cancel capsule and the alert style with iPadOS/macOS chrome, the glass popover with arrow, the sheet with its bar of glass capsule actions and grouped content, the lone tab capsule, TabView with the bar in flow at fit, page dots and a sidebarAdaptable sidebar, the split view with hairline columns, titles, 320/220-point sidebar, prominentDetail floating sidebar and a 640 x 360 minimum at fit; renderers (both variants) take Button children as alert/confirmation actions, draw the popover anchor and arrows, the split view's column titles and unlabelled columns, and the lone Tab bar | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
