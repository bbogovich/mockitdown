---
requirement: R-DEV-008
title: "Fit frames: natural width and presentations"
status: implemented
version: 0.30.4
date: 2026-12-18
issue: 235
---

# R-DEV-008 — Fit frames: natural width and presentations

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.30.4 | 2026-12-18 | implemented | #235 | C11: a dialog's action row wraps in base, carbon keeps one row with buttons flex 0 1 50%; geometry.mjs checks title, message, fields and buttons inside the panel, a three-button Alert at 320 points in every pack (TC-3, #235) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.16 | 2026-12-15 | implemented | #196 | C4, C9: a Sheet at watch covers the display with a round close button; geometry.mjs has a rule for it; IT-105 (#196) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.15 | 2026-12-15 | implemented | #195 | C4, C9: a Sheet at desktop and wide of swiftui and catalyst is a card in front of its dimmed window, without a grabber; geometry.mjs has a rule for it; IT-104 (#195) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.8.1 | 2026-11-25 | implemented | #8 | page.css: fit frame max-content without max-width, cell scrolls with safe centring; base pack.css: at fit a screen with a layer is a one-column grid, layers span all rows (static, scrim sized by the screen), dialogs >= 240x80, sheet 48px band, >= 320x240, bleeding over --mkd-fit-padding, grabber ::before; tooltip anchor + placeholder + arrow (r_tooltip, both variants) laid out in a grid at fit; toast without min-width; open menus/pickers in flow at fit; pack fixes (bootstrap floating field, mui/vuetify temporary drawer, rails and palettes clip, sketch vertical arrows, own tooltip arrows hide the base one); IT-16 | [Rendering](../narrative/architecture/render.md), [The pack gallery](../narrative/architecture/gallery.md), [Testing](../narrative/testing.md), [Pack authoring guide](../narrative/pack-authoring.md) |
