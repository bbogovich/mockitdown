---
requirement: R-MDX-003
title: Fence attributes
status: implemented
version: 0.12.10
date: 2026-11-29
issue: 78
---

# R-MDX-003 — Fence attributes

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.12.10 | 2026-11-29 | implemented | #78 | library taken out of the fence attributes before coercion; a name that is not an identifier is the fence error and the block a mockup (C1, C6) | [Markdown integration](../narrative/architecture/markdown.md) |
| 0.12.10 | 2026-11-27 | implemented | #59 | C1-C5 implemented except library (#78) (options.FENCE_OPTIONS, coerce_fence_options, parse_bool, fence.validate/format); verified by test_markdown_ext.py FenceAttributeTests (TC-2); C1 lists window, menubar, app, windowed as built; no code change (#59). | [Markdown integration](../narrative/architecture/markdown.md), [Testing](../narrative/testing.md) |
