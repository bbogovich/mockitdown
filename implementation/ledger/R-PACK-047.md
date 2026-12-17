---
requirement: R-PACK-047
title: Platforms of a pack
status: implemented
version: 0.27.6
date: 2026-12-16
issue: 234
---

# R-PACK-047 — Platforms of a pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.27.6 | 2026-12-16 | implemented | #234 | The inspector draws the Mockup tab again once the pack index and the packs are both read, in either order (it had stayed with no pack choices when the index came first); test in designer-platforms.spec.mjs | [The inspector element](../narrative/architecture/inspector.md), [Testing](../narrative/testing.md) |
| 0.26.20 | 2026-12-16 | implemented | #212 | C6: imitated() in gen_reference.py writes the framework's name and the platform's own version, no other platform's; IT-104 (#212) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.19 | 2026-12-16 | implemented | #211 | C7: examplesOn (design/templates.ts) gives a shared example the platform's widest form where the platform lacks the device it names and that device is wider than the default form; IT-103 (#211) | [The pack gallery](../narrative/architecture/gallery.md), [New mockups from templates](../narrative/architecture/templates.md), [Testing](../narrative/testing.md) |
| 0.26.17 | 2026-12-16 | implemented | #198 | C9, C11 and C12: the designer's pack field by platform, what a choice writes, the gallery of elements on the mockup's platform (design/platforms.ts, elements/reference.ts); IT-107 (#198) | [The inspector element](../narrative/architecture/inspector.md), [The gallery element](../narrative/architecture/gallery-element.md), [Design documents and the design session](../narrative/architecture/design.md), [Testing](../narrative/testing.md) |
| 0.26.16 | 2026-12-15 | partial | #196 | C1 and C5: a platform's samples (Platform.samples), read by gen_reference.py and written to the reference data; C9 is #198's (#196) | [Packs](../narrative/architecture/packs.md), [Pack authoring guide](../narrative/pack-authoring.md) |
| 0.26.15 | 2026-12-15 | partial | #195 | C1, C5: the platform key version in pack.json, both registries and the reference data; C9 is #198's (#195) | [Packs](../narrative/architecture/packs.md), [Pack authoring guide](../narrative/pack-authoring.md), [The pack gallery](../narrative/architecture/gallery.md) |
| 0.26.14 | 2026-12-15 | partial | #194 | C7 and C8: one pack gallery entry per platform (pages/platforms.js, packs.js, snippet.js), platform in the address, select(), renderAll() and source(); the platform key sharedExamples in pack.json, both registries and the reference data (C1, C5); C9 is #198's; IT-103 (#194) | [The pack gallery](../narrative/architecture/gallery.md), [Packs](../narrative/architecture/packs.md), [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
| 0.26.0 | 2026-12-15 | partial | #193 | C1 to C6 and C10: platforms in pack.json and both registries, availability of elements and variants, the option platform (fence, element, --platform), a fit figure drawn as the platform's form, reference data, menu entry and page per platform; C7 and C8 are #194's, C9 #198's; IT-102 (#193) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [Command line](../narrative/architecture/cli.md), [TypeScript core](../narrative/architecture/typescript.md), [Repository layout and shared assets](../narrative/repository.md), [Pack authoring guide](../narrative/pack-authoring.md), [Conformance corpus](../narrative/conformance.md), [Testing](../narrative/testing.md) |
