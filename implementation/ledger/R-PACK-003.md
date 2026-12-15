---
requirement: R-PACK-003
title: Pack inheritance
status: implemented
version: 0.25.15
date: 2026-12-14
issue: 173
---

# R-PACK-003 — Pack inheritance

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.25.15 | 2026-12-14 | implemented | #173 | A figure carries the class of every pack in its lineage below base (C7), in render/__init__ and render/index | [Packs](../narrative/architecture/packs.md), [Pack authoring guide](../narrative/pack-authoring.md) |
| 0.12.10 | 2026-11-27 | implemented | #59 | C1-C7 implemented (PackRegistry.get merging, Pack.font, Pack.lineage, styles.stylesheet); verified by test_pack_registry.py InheritanceTests (TC-1); C3 attrs as built; no code change (#59). | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
