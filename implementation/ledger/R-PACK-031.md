---
requirement: R-PACK-031
title: Period-faithful examples in system packs
status: implemented
version: 0.17.2
date: 2026-11-28
issue: 108
---

# R-PACK-031 — Period-faithful examples in system packs

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.17.2 | 2026-11-28 | implemented | #108 | nls declares its period (R-PACK-032.C2) and passes the period audit in both appearances | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.16.0 | 2026-11-28 | implemented | #106 | period and glyphs in pack.json read by both renderers: own glyphs, period icon map, glyph or text fallback, placeholder and dithered pictures (SVG filter per appearance, --mkd-imagery token), figure data-period/data-imagery; win1 declares the EGA palette, eleven glyphs, text fallback, dither-palette, and paints only palette colours with its own controls for C5; variants/omit in pages/patterns.js; tests test_period.py, period.test.ts, period.spec.mjs, gallery-helpers.test.ts; conformance period-win1-* | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [The pack gallery](../narrative/architecture/gallery.md), [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
