---
requirement: R-PACK-009
title: The core vocabulary
status: implemented
version: 0.30.5
date: 2026-12-18
issue: 233
---

# R-PACK-009 — The core vocabulary

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.30.5 | 2026-12-18 | implemented | #233 | C2: pickerStyle names the role select in base/pack.json, so on a container it styles the pickers inside and the container keeps its style; IT-122 (#233) | [Packs: SwiftUI, AppKit and Catalyst](../narrative/architecture/packs-apple.md), [Testing](../narrative/testing.md) |
| 0.30.4 | 2026-12-18 | implemented | #235 | C6: base's badge at -8px over the top right corner with a 2px ring of the background, static badges (text icon, primer, riscos) without it; C7: off fit, the sidebar and three-column content column shrink and the detail column keeps min(200px, 40%); TC-2 in gallery-render.spec.mjs, list-detail on each pack's own device in shared-examples.spec.mjs (#235) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.27.1 | 2026-12-16 | implemented | #216 | C2: datePickerStyle carries roles [datepicker] in base's pack.json; inherit.apply_style / applyStyle sets it on the date pickers inside a container that have none, a leaf of another role keeps it; IT-113 (#216) | [Evaluation](../narrative/architecture/evaluate.md), [Testing](../narrative/testing.md) |
| 0.26.22 | 2026-12-16 | implemented | #200 | C4, C5: TableColumn(minDevice:) drops a column on smaller devices; an adaptive column is never wider than its grid (#200) | [Packs](../narrative/architecture/packs.md), [The pack gallery](../narrative/architecture/gallery.md), [Testing](../narrative/testing.md) |
| 0.12.10 | 2026-11-27 | implemented | #59 | C1-C3 implemented (packs/base/pack.json); verified by test_pack_registry.py CoreVocabularyTests (TC-1); V1 134 elements as built; no code change (#59). | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
