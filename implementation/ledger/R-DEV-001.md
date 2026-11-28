---
requirement: R-DEV-001
title: Device forms and sizes
status: implemented
version: 0.16.0
date: 2026-11-28
issue: 105
---

# R-DEV-001 — Device forms and sizes

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.16.0 | 2026-11-28 | implemented | #105 | C4: chrome-none frames draw their border as an outline outside the device size — base default 1px outline, bezels of amiga, gsos, nls, phosphor, hologram, macos9, nextstep, xerox-star, lisa dialog and the mac-1bit partial as outlines with spread shadows; verified by devices.spec.mjs R-DEV-001 TC-2 (#105) | [Styles and assets](../narrative/architecture/styles-assets.md), [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
| 0.12.9 | 2026-11-27 | implemented | #58 | C1-C3 implemented (options.py DEVICES, packs sizes, render _resolve_device); verified by test_devices.py DeviceFormTests (TC-1); no code change (#58). | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
