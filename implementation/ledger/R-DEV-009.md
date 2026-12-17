---
requirement: R-DEV-009
title: The macOS menu bar
status: implemented
version: 0.27.2
date: 2026-12-16
issue: 216
---

# R-DEV-009 — The macOS menu bar

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.27.2 | 2026-12-16 | implemented | #216 | TC-1: the conformance case renamed swiftui-mac-menu-keys (#216) | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.27.1 | 2026-12-16 | implemented | #216 | A menuitem outside the bar shows its .keyboardShortcut as the menu bar's glyphs (r_menuitem in containers.py / containers.ts); IT-113 (#216) | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.8.11 | 2026-11-25 | implemented | #14 | The macOS menu bar: render/menubar.py and core/render/menubar.ts (standard menus as vocabulary data, .commands merged, one open dropdown with shortcut glyphs, checkmarks, disabled rows, submenus); menubar and app options (fence, CLI, API, @Screen, element attribute); .mkd-window under the bar; base pack.css menubar and window rules and tokens; apple.logo and switch.2 glyphs; CommandMenu and CommandGroup in the swiftui pack; keyboardShortcut and commands rendered (both variants) | [Rendering](../narrative/architecture/render.md), [Packs](../narrative/architecture/packs.md), [TypeScript core](../narrative/architecture/typescript.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
