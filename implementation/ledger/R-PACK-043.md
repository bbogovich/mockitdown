---
requirement: R-PACK-043
title: Ionic pack
status: implemented
version: 0.25.27
date: 2026-12-15
issue: 186
---

# R-PACK-043 — Ionic pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.25.27 | 2026-12-15 | implemented | #186 | the core's fields, pickers, cards and lists share the rules of Ionic's in both modes; ink-* tokens for text in the core's named colours (#186) | [Ionic — `shared/packs/ionic/`](../narrative/architecture/ionic.md), [Testing](../narrative/testing.md) |
| 0.25.19 | 2026-12-15 | implemented | #177 | ionic-split-pane (a mail app at tablet, the menu beside the inbox); every shared example in light, dark and both modes: the core's buttons and controls drawn as Ionic's, the named red and green as danger and success; list headers and notes without a row; the accordion's chevron down when closed; IT-96 TC-2 | [Ionic — `shared/packs/ionic/`](../narrative/architecture/ionic.md), [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.25.0 | 2026-12-15 | partial | #176 | The ionic pack (Ionic Framework 9) in its iOS and Material modes chosen by the device form (formIdioms; phone-android added) and .mode(_:); Ionic's palette and each mode's surfaces from @ionic/core 9.1.0, 64 elements, Ionicons copied unchanged (MIT) through a generated partial, outline in iOS and sharp in Material; the travel app as ionic-tabs-ios and ionic-tabs-md with their conformance cases; IT-96. C7's ionic-split-pane and the shared examples in the kit's style (TC-2) follow | [Ionic — `shared/packs/ionic/`](../narrative/architecture/ionic.md), [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
