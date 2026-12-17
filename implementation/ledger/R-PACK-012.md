---
requirement: R-PACK-012
title: Pack reference gallery and site sections
status: implemented
version: 0.30.0
date: 2026-12-17
issue: 239
---

# R-PACK-012 — Pack reference gallery and site sections

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.30.0 | 2026-12-17 | implemented | #239 | C10: Retro Mobile holds psion first, labelled Psion Series 3a (1993), then newton, palm, wince and blackberry; test_group_order.py, group-order.spec.mjs and designer-platforms.test.ts check it | [Testing](../narrative/testing.md) |
| 0.27.0 | 2026-12-16 | implemented | #227 | C9: the Retro group back in year order, Solaris CDE (1995) before Mac OS 8-9 (1997), in pack_groups.py RETRO, the User guide and Reference menus and index.json; test_group_order.py fails when a Retro or Retro Mobile label's year is earlier than the one above it or the Reference order differs | [Build and publish](../narrative/build-publish.md) |
| 0.27.0 | 2026-12-16 | implemented | #223 | C6: eight header tabs on both sites, History after Gallery (docs site links /demos/history/); test_site_nav.py checks them (TC-1) | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
| 0.27.0 | 2026-12-16 | implemented | #222 | C5, C9-C11, TC-3: one order in python/tools/pack_groups.py (BY_LABEL sorts Web by label_key, Desktop by market share, RETRO_MOBILE after Retro with LABELS' years) feeds gen_reference's Reference block and index.json, the User guide menu, the gallery's panel and the designer's choices; test_group_order.py, group-order.spec.mjs; IT-115 | [Pack authoring guide](../narrative/pack-authoring.md), [The pack gallery](../narrative/architecture/gallery.md), [The inspector element](../narrative/architecture/inspector.md), [Testing](../narrative/testing.md) |
| 0.17.0 | 2026-11-29 | implemented | #79 | C6, C7 (#79): the first tab of both sites is User guide (site.yml, python/examples/site/mkdocs.yml), Designer second; the root still redirects to /demos/; test_site_nav.py and published.spec.mjs TABS read User guide (TC-1); C5 the User guide menu | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
| 0.17.0 | 2026-11-29 | implemented | #131 | C6 (#131): Designer, https://bbogovich.github.io/mockitdown/designer/, second top-level tab of both sites (site.yml, python/examples/site/mkdocs.yml), after Demo and before Gallery; test_site_nav.py and published.spec.mjs check the seven tabs (TC-1) | [Testing](../narrative/testing.md) |
| 0.10.0 | 2026-11-26 | implemented | #19 | C6: Gallery header tab (https://bbogovich.github.io/mockitdown/gallery/) next to Demo in site.yml and python/examples/site/mkdocs.yml, six tabs on both sites; test_site_nav.py (TC-1) and published.spec.mjs step 5 | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
