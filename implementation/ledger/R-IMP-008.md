---
requirement: R-IMP-008
title: Library blocks on a page
status: implemented
version: 0.12.11
date: 2026-11-29
issue: 78
---

# R-IMP-008 — Library blocks on a page

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.12.11 | 2026-11-29 | implemented | #78 | Library blocks on a page in both variants: the fence's library= blocks (_PageLibraries, reset with Markdown.reset, check_library, library_html, the redefinition warning), import "#name" from the render option libraries only (imports.is_page_library, missing_message, nested_directory; isPageLibrary, missingMessage, nestedDirectory), checkLibrary/libraryHtml, the mockitdown-library element (pageLibraries, mockitdown-library-change) | [Markdown integration](../narrative/architecture/markdown.md), [Evaluation](../narrative/architecture/evaluate.md), [The mockup element](../narrative/architecture/elements.md), [TypeScript core](../narrative/architecture/typescript.md), [Testing](../narrative/testing.md) |
