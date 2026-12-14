---
requirement: R-WEB-008
title: Designer demo and help pages
status: implemented
version: 0.23.11
date: 2026-12-14
issue: 138
---

# R-WEB-008 — Designer demo and help pages

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.23.11 | 2026-12-14 | implemented | #138 | The demo's templates-href (C12); the help page explains the Add button and the templates, with a screenshot (C6) | [The designer demo](../narrative/architecture/designer-demo.md) |
| 0.19.2 | 2026-11-29 | implemented | #131 | C9, C10 (#131): scripts/assemble-gallery.mjs --designer (assembleDesigner) publishes pages/, dist/, shared/reference and shared/patterns at /designer/, index.html redirecting to pages/designer-demo.html; pages.yml on both branches assembles it after npm run build; published.spec.mjs opens /designer/, waits for rendered, fails on a failed or outside request, an error diagnostic or a help page that does not load (TC-3) | [Testing](../narrative/testing.md) |
| 0.18.0 | 2026-11-29 | implemented | #130 | C6, C7, C11: pages/designer-help.html, fifteen topic sections with ids (parts … saving), the command table (one tr[data-command] per session.commands entry, label and shortcut as the session gives it), screenshots in pages/help/; C8: only chrome.css and pages/help/*.png requested; TC-2 in designer-demo.spec.mjs | [The designer demo](../narrative/architecture/designer-demo.md), [Testing](../narrative/testing.md) |
| 0.17.0 | 2026-11-28 | partial | #129 | C1-C5, C8: pages/designer-demo.html, a full-window mockitdown-designer (height calc(100dvh - var(--bar))) below a chrome.css bar with Open (file field .mkdesign,.json, reason in role=alert), Save (design.mkdesign) and Reset (confirm, sample, key removed); the visitor's work in localStorage mockitdown.designer-demo 300 ms after each change, at once after Open and on pagehide, every access guarded; the sample pages/designer-demo.mkdesign (Trailhead: two sections, four mockups in swiftui, mui and base, StatTile used three times, a ForEach, a form); help-href designer-help.html; IT-79 designer-demo.spec.mjs. Help page (C6, C7) is #130, publishing (C9, C10) #131 | [The designer demo](../narrative/architecture/designer-demo.md), [Testing](../narrative/testing.md) |
