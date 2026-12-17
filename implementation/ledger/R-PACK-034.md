---
requirement: R-PACK-034
title: Salesforce Lightning Design System 2 pack
status: implemented
version: 0.27.4
date: 2026-12-16
issue: 222
---

# R-PACK-034 — Salesforce Lightning Design System 2 pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.27.4 | 2026-12-16 | implemented | #222 | as built (#222): C1, C11, TC-1: the pack in the Web group where its label sorts, ignoring case; IT-97, IT-98 | [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
| 0.24.1 | 2026-12-14 | implemented | #154 | C3, C10: colours and shadows computed by python/tools/pack_colours.py from thirteen base hues and one lightness ladder, in place of the published values; tile and star tokens, accent text in the link's colour; contrast checked by token pairs (own_colours.py) and as rendered (contrast-helpers.mjs); IT-86 | [Salesforce Lightning — `shared/packs/slds/`](../narrative/architecture/slds.md), [Testing](../narrative/testing.md), [Repository layout and shared assets](../narrative/repository.md) |
| 0.23.13 | 2026-12-14 | implemented | #141 | C10 complete: slds-list-view and slds-home with their index entries, the list view on the site page, every shared example looked at in light and dark: ink-* tokens for named text colours and stars, picture placeholder, stepper, pagination, slider thumb and breadcrumb; IT-86 | [Salesforce Lightning — `shared/packs/slds/`](../narrative/architecture/slds.md), [Testing](../narrative/testing.md) |
| 0.23.12 | 2026-12-14 | partial | #140 | The slds pack: pack.json, pack.css, 177 unmodified SLDS icons drawn as masks through the generated _partials/slds-icons.css, the logo and notice, slds-record-page, its site and reference pages; IT-86. C10's slds-list-view and slds-home follow in #141 | [Salesforce Lightning — `shared/packs/slds/`](../narrative/architecture/slds.md), [Testing](../narrative/testing.md) |
