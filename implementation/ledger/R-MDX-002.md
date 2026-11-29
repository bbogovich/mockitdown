---
requirement: R-MDX-002
title: Extension options
status: implemented
version: 0.12.10
date: 2026-11-29
issue: 75
---

# R-MDX-002 — Extension options

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.12.10 | 2026-11-29 | implemented | #75 | the extension option imports (default {"": "docs"}) validated by normalize_map; import_paths a configuration error naming the equivalent map; python/examples/site/mkdocs.yml and the docs site.yml migrated | [Markdown integration](../narrative/architecture/markdown.md), [Testing](../narrative/testing.md) |
| 0.12.10 | 2026-11-27 | implemented | #59 | C1-C5 implemented except imports (#75) (extension.MockitdownExtension config, extendMarkdown validation, _as_list); verified by test_markdown_ext.py OptionTests (TC-2); C1 lists callout_refs as built; no code change (#59). | [Markdown integration](../narrative/architecture/markdown.md), [Testing](../narrative/testing.md) |
