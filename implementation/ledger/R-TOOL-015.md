---
requirement: R-TOOL-015
title: New mockups from templates
status: implemented
version: 0.26.21
date: 2026-12-16
issue: 214
---

# R-TOOL-015 — New mockups from templates

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.21 | 2026-12-16 | implemented | #214 | C6: pickerTemplates (design/templates.ts) gives a shared entry the device the gallery draws it with on the active mockup's platform, and newMockupOptions writes platform where two platforms have the device; IT-107 (#214) | [New mockups from templates](../narrative/architecture/templates.md), [Testing](../narrative/testing.md) |
| 0.26.17 | 2026-12-16 | implemented | #198 | C6: a template without a device joins the active mockup's platform (#198) | [New mockups from templates](../narrative/architecture/templates.md) |
| 0.23.11 | 2026-12-14 | implemented | #138 | The template picker: the rules in design/templates.ts (templatesFor, pickerTemplates, newMockupOptions, templatePack), DesignerTemplates in designer-templates.ts, templates-href and templates, run("newMockup"); pages/patterns.js re-exports the rules; IT-85 | [New mockups from templates](../narrative/architecture/templates.md), [Testing](../narrative/testing.md) |
