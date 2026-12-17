---
requirement: R-PACK-050
title: OPENSTEP pack
status: implemented
version: 0.29.2
date: 2026-12-17
issue: 237
---

# R-PACK-050 — OPENSTEP pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.29.2 | 2026-12-17 | implemented | #237 | C1 as built: pack.json lists one module, OpenStep; imports match in any case, so import OPENSTEP selects the pack too (test_packs.py rejects two names that differ only in case) | [Testing](../narrative/testing.md) |
| 0.29.1 | 2026-12-17 | implemented | #237 | The openstep pack, OPENSTEP 4.2 (1997) for Mach on a colour display: pack.json with the nextstep greys, the NSColor named colours, the workspace #555577 and the Dock tile shading measured in colour screenshots, colour glyphs of its own for every nextstep icon but six black button glyphs, the NeXT logo in colour and the notice, sizes 640 x 480 and the 1120 x 832 screen; the Application Kit rules moved from nextstep/pack.css into the partial _partials/next-appkit.css that both packs import (nextstep's 456 sample and example renders identical pixel for pixel before and after); import OPENSTEP and OpenStep moved from nextstep; Retro place after cde; examples openstep-desktop, openstep-running and openstep-project-builder, the admin-console variant; pack page with every colour and its source, Reference page, openstep-screen and pack-openstep conformance cases; nextstep's framework and page now name the greyscale NeXTSTEP 3.x and link to it; the History's timeline row and the section OPENSTEP and the purchase of NeXT with an openstep mockup (check_history_links.py 92 of 92); test_retro_openstep.py and retro-openstep.spec.mjs (TC-1); TC-M1 done by hand | [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
