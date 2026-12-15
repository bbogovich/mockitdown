---
requirement: R-PACK-002
title: pack.json keys
status: implemented
version: 0.25.15
date: 2026-12-15
issue: 176
---

# R-PACK-002 — pack.json keys

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.25.15 | 2026-12-15 | implemented | #176 | formIdioms (a device form's default idiom, inherited and extended) and an idiom mapped to null drawn at the device's own form, in both registries; PackJsonKeyTests.test_form_idioms | [Packs](../narrative/architecture/packs.md), [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
| 0.25.15 | 2026-12-14 | implemented | #173 | pack.json keys idioms, idiom, variantNames and windowToolbar, read and inherited by both registries; a size null drops the parent's form (C1, C9, C12–C14) | [Packs](../narrative/architecture/packs.md), [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
| 0.17.3 | 2026-12-14 | implemented | #168 | The registries (packs/__init__.py, registry.ts) read darkForms (a child without it takes its parent's) and formVariants (merged per form) (C1, #168) | [Packs](../narrative/architecture/packs.md), [Pack authoring guide](../narrative/pack-authoring.md) |
| 0.17.3 | 2026-11-28 | implemented | #107 | at the corrected version 0.17.3 (#107) | [Packs](../narrative/architecture/packs.md) |
| 0.12.10 | 2026-11-28 | implemented | #107 | registries read trademarks, inherited from the parent (C1, C11) (#107) | [Packs](../narrative/architecture/packs.md) |
| 0.12.10 | 2026-11-27 | implemented | #59 | C1-C10 implemented (packs.PackRegistry.get, Pack, ElementDef); verified by test_pack_registry.py PackJsonKeyTests (TC-1); C1 hidden and attrs as built; no code change (#59). | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
