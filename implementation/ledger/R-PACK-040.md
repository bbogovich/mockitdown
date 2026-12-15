---
requirement: R-PACK-040
title: Classic AppKit pack
status: implemented
version: 0.25.14
date: 2026-12-14
issue: 172
---

# R-PACK-040 — Classic AppKit pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.25.14 | 2026-12-14 | implemented | #172 | appkit-running, appkit-mail, appkit-xcode, appkit-settings (C7); grouped Form as System Settings, 20 pane glyphs, labelled pop-ups, .labelsHidden(), check boxes beside labels, struct row selection (C13, C14); fg-3, sidebar-head and success tokens for readable text (C15); the site page shows the desktop and running applications; DESKTOP_ONLY empty; IT-93 | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.25.13 | 2026-12-14 | partial | #171 | The appkit-classic pack with appkit-desktop (C1–C6, C8–C12; C7's appkit-desktop): shared/packs/appkit-classic (pack.json: identity, macOS 14 tokens light and dark, 31 glyphs drawn anew, 61 elements with samples, the trademarks notice; pack.css: the macos chrome's centred title and unified 52-point toolbar, Sonoma's controls, table, outline, source list, sheet, alert, inspector, menus, the 24-point menu bar and the frosted Dock); the macOS desktop moved from _partials/apple-system.css into _partials/mac-desktop.css, imported by swiftui and appkit-classic; AppKit out of neutral_modules; the Desktop group after fluent; the appkit-desktop example and conformance case, the example site page and User guide entry, the roadmap without the row; IT-93. appkit-running, the mimics and the shared examples: #172 | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
