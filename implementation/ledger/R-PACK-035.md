---
requirement: R-PACK-035
title: Atlassian Design System pack
status: implemented
version: 0.27.4
date: 2026-12-16
issue: 222
---

# R-PACK-035 — Atlassian Design System pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.27.4 | 2026-12-16 | implemented | #222 | as built (#222): C1, C11, TC-1: the pack in the Web group where its label sorts, ignoring case; IT-97, IT-98 | [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
| 0.24.3 | 2026-12-14 | implemented | #158 | web-packs.spec.mjs: the page and the work item no wider than their screen and cut by no more than the empty padding below them, also in a Linux reader's wider letters (TC-1); no change in the pack | [Atlassian — `shared/packs/atlassian/`](../narrative/architecture/atlassian.md), [Testing](../narrative/testing.md) |
| 0.24.2 | 2026-12-14 | implemented | #155 | C1, C3, C9, C10: colours and shadows computed by python/tools/pack_colours.py from thirteen base hues and one lightness ladder, in place of the documented values; tile and star tokens, accent text in the link's colour, the top search field's outline; the ink rules shared with slds in _partials/own-palette.css; contrast checked by token pairs (own_colours.py) and as rendered (contrast-helpers.mjs); IT-87 | [Atlassian — `shared/packs/atlassian/`](../narrative/architecture/atlassian.md), [Testing](../narrative/testing.md), [Repository layout and shared assets](../narrative/repository.md) |
| 0.23.15 | 2026-12-14 | implemented | #143 | atlassian-page and atlassian-issue after atlassian-board; Comment as ADS's comment and the bordered DynamicTable in pack.css; label icons in the text's colour; the Confluence page on the site page; IT-87 | [Atlassian — `shared/packs/atlassian/`](../narrative/architecture/atlassian.md), [Testing](../narrative/testing.md) |
| 0.23.14 | 2026-12-14 | partial | #142 | The atlassian pack: pack.json with own glyphs, pack.css with the logos drawn anew and the notice, atlassian-board, its site and reference pages; IT-87. C10's atlassian-page and atlassian-issue follow in #143 | [Atlassian — `shared/packs/atlassian/`](../narrative/architecture/atlassian.md), [Testing](../narrative/testing.md) |
