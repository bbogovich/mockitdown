---
requirement: R-PACK-031
title: Period-faithful examples in system packs
status: implemented
version: 0.19.25
date: 2026-11-29
issue: 119
---

# R-PACK-031 — Period-faithful examples in system packs

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.19.25 | 2026-11-29 | implemented | #119 | macos9 declares its period (#119): truecolor, own icons for the core icons it maps, text fallback, photo; Platinum radio buttons, a check-box switch, a plain search field and a centred alert-box toast; every shared example shown without variant or omission | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.19.25 | 2026-11-29 | implemented | #118 | win95 declares its period: the twenty static colours, own icons, text fallback, dither-palette; period rules in its stylesheet, no variant or omission | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.19.25 | 2026-11-29 | implemented | #117 | win31 declares its period (R-PACK-008.C25, #117): the sixteen VGA colours, own icons, text fallback, dither-palette, the period rules in pack.css | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.19.25 | 2026-11-29 | implemented | #117 | win31 declares its period (R-PACK-008.C25): sixteen VGA colours, own icons, text fallback, dither-palette, period rules in pack.css | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #116 | C10 (#116): a palette of greys only dithers the picture's grey in both renderers (period-d); nextstep passes the period audit | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #115 | amiga declares its period; no longer pending in test_period.py; period.spec.mjs checks it | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #114 | gsos declares its period (R-PACK-021.C16); no shared pattern needs a variant or omission for it | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #113 | win2 declares its period: the sixteen EGA colours, its own glyphs in place of the icon aliases, text fallback, dither-palette; period rules in its stylesheet; the icon role's table lists the labels the text fallback reads | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #74 | blackberry declares its period: truecolor, the core icons mapped to its glyphs, no magnifier, text fallback, photo; admin-console, kanban-board, product-page, dashboard, data-table, chat, mail-client, calendar and list-detail omit blackberry | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #73 | wince declares its period: truecolor, the core icons mapped to its glyphs, no magnifier, text fallback, photo; admin-console, kanban-board, product-page, dashboard, data-table, chat, mail-client, calendar and list-detail omit wince | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #72 | palm declares its period: the four greys and the case in both appearances, the core icons mapped to its glyphs, no magnifier, text fallback, dither-1bit; admin-console, kanban-board, product-page, dashboard, data-table, chat, mail-client, calendar and list-detail omit palm | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #71 | newton declares its period: the LCD's six tones light, the backlit tones and the case dark, the core icons mapped to its glyphs, no magnifier, text fallback, dither-1bit; admin-console, kanban-board, product-page, dashboard, data-table and chat omit newton | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #70 | beos declares its period: truecolor, the core icons mapped to its glyphs, no magnifier, text fallback, photo; every shared example shown in beos without variant or omission | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #69 | riscos declares its period: the sixteen Wimp colours, the core icons, chevrons, arrows, minus and plus mapped to its glyphs, text fallback, dither-palette; every shared example shown in riscos without variant or omission | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #68 | geos declares its period: black, white and the C64 border's light blue in both appearances, the core icons, chevrons and arrows mapped to its glyphs, text fallback, dither-1bit; every shared example shown in geos without variant or omission | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #67 | gem declares its period: light four colours, dark black and white, eight core icons mapped to its glyphs, text fallback, dither-1bit; every shared example shown in gem without variant or omission | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-29 | implemented | #109 | win1: every shared example faithful without a variant or omission (C6, C7); a text-fallback icon in a Kanban card's footer no longer cut to 12 px (base stylesheet, C9) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.17.2 | 2026-11-28 | implemented | #108 | nls declares its period (R-PACK-032.C2) and passes the period audit in both appearances | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.16.0 | 2026-11-28 | implemented | #106 | period and glyphs in pack.json read by both renderers: own glyphs, period icon map, glyph or text fallback, placeholder and dithered pictures (SVG filter per appearance, --mkd-imagery token), figure data-period/data-imagery; win1 declares the EGA palette, eleven glyphs, text fallback, dither-palette, and paints only palette colours with its own controls for C5; variants/omit in pages/patterns.js; tests test_period.py, period.test.ts, period.spec.mjs, gallery-helpers.test.ts; conformance period-win1-* | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [The pack gallery](../narrative/architecture/gallery.md), [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
