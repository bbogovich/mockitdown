---
requirement: R-DEV-011
title: watchOS, visionOS and tvOS forms
status: implemented
version: 0.25.12
date: 2026-12-14
issue: 170
---

# R-DEV-011 — watchOS, visionOS and tvOS forms

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.25.12 | 2026-12-14 | implemented | #170 | The tvOS form of swiftui (C4, C7, C8 and C10 for tv; C17–C23): the tvos chrome as base pack.css rules only (the full screen, the bezel as a box-shadow outside, the 60/80-point safe area as --mkd-safe-y/--mkd-safe-x padding the screen); the focused modifier (state focused) and the tv-* tokens in swiftui/pack.json; the tvOS block of swiftui/pack.css (tvOS type styles, focus a tenth larger with its shadow and white controls, the top tab bar, capsules, separate rows, the Toggle reading On or Off, shelves running past the trailing edge); Shelf, PosterCard (poster, landscape), TopShelf and the Apple TV Home Screen in _partials/apple-system.css; the two tvOS examples, the example site's Apple TV section, the roadmap without the forms' row; IT-92 | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.25.10 | 2026-12-14 | partial | #169 | The visionOS form of swiftui (C3, C6, C8 and C10 for vision, C12, C15, C16): the visionos chrome (the room before the screen, the close button and window bar after it) in render/chrome; the glass window, the room's place and the window bar in base pack.css; vision in darkForms; .bottomOrnament mapped to the bottom toolbar in roles/navigation and render/html.ts; the visionOS block of swiftui/pack.css (clear panes, raised and recessed glass, visionOS type sizes, the root TabView's tab bar and the bottom toolbar as ornaments, static containers so the window does not clip them, the sidebar on darker glass, symbol-only toolbar buttons); the room drawn as SVG, Ornament, VolumeView and the Home View in _partials/apple-system.css; the two visionOS examples, the example site's Apple Vision Pro section; IT-92. tv: sizes and chrome kind only (#170) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.25.0 | 2026-12-14 | partial | #168 | The watch form of swiftui (C1 for all three forms' sizes and chrome kinds; C2, C5, C8, C10 for the watch; C9, C11, C12–C14): Pack.forms() and form_variant/formVariant, darkForms in token_css/tokenCss, the watchos chrome (status corner, case and crown) in render/chrome, the labelled wheel in roles/controls, the watchOS block of swiftui/pack.css, WatchFace, Complication and SmartStack in _partials/apple-system.css, the forms in --device's help, packs --json, the Reference pages and JSON, the gallery's facts and the inspector; the two watch examples; IT-92. vision and tv: sizes and chrome kinds only (#169, #170) | [Packs](../narrative/architecture/packs.md), [Command line](../narrative/architecture/cli.md), [The inspector element](../narrative/architecture/inspector.md), [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
