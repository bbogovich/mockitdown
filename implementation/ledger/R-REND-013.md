---
requirement: R-REND-013
title: Rows without overlap
status: implemented
version: 0.15.2
date: 2026-11-28
issue: 102
---

# R-REND-013 — Rows without overlap

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.15.2 | 2026-11-28 | implemented | #102 | base pack.css: HStacks and toolbars without a frame height flex-wrap: wrap; text, and VStacks without a Spacer or filler inside, are flex: 10000 1 min-content; max-width: max-content (specificity 0,1,0) so a row breaks at their longest word and they reach their natural width before a Spacer grows; the calendar toolbar title no longer collapses to one character per line in the retro packs, and crowded rows wrap inside the window; IT-76 rows.spec.mjs (TC-3) | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.8.1 | 2026-11-25 | implemented | #8 | base pack.css: non-text, non-spacer, non-filler children of HStack/toolbar/labelled rows keep min-width: min-content; text and control labels overflow-wrap: break-word; message bubble wraps, at fit the message is >= 300px so the 75% bubble holds its text; IT-16 row geometry at fit and in a 320-point phone frame, MessageBubble 40-word and one-word | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
