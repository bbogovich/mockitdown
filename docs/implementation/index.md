---
title: mockitdown Implementation
impl_version: 0.3.228
status: draft
updated: 2026-12-18
page_id: HOME
---

# mockitdown Implementation

How the code on `main` realizes the [specification](../specification/index.md): its modules and
data flow, how it is tested, how packs are authored, and how the package and the documentation are
built and published. Pages cite the architecture elements (`A-…`) and requirements (`R-…`) they
realize.

| Page | Contents |
|---|---|
| [Architecture overview](architecture/index.md) | Package layout, data flow of one block, module map, known debt |
| [TypeScript core](architecture/typescript.md) · [Web development](architecture/web-dev.md) · [The mockup element](architecture/elements.md) · [The pack gallery](architecture/gallery.md) | The TypeScript variant, its development server and tests, the web component, the pack gallery |
| [Salesforce Lightning](architecture/slds.md) · [Atlassian](architecture/atlassian.md) · [Fluent UI React](architecture/fluent-web.md) · [Ionic](architecture/ionic.md) · [Flutter](architecture/flutter.md) · [Chakra UI](architecture/chakra.md) · [Mantine](architecture/mantine.md) | The web and mobile toolkit packs: tokens, icons, examples, tests; the other packs are on the four Packs pages |
| [Conformance corpus](conformance.md) · [Requirements status](requirements-status.md) | The cases both variants must render alike; the implementation ledger per requirement |
| [Syntax](architecture/syntax.md) · [Evaluation](architecture/evaluate.md) · [Packs](architecture/packs.md) (the registry; the packs themselves in [SwiftUI, AppKit and Catalyst](architecture/packs-apple.md), [the system shells](architecture/packs-systems.md), [the period and retro packs](architecture/packs-retro.md) and [the later retro packs](architecture/packs-retro-later.md)) · [Rendering](architecture/render.md) · [Styles and assets](architecture/styles-assets.md) · [Markdown integration](architecture/markdown.md) · [Command line](architecture/cli.md) | One page per module group |
| [Repository layout and shared assets](repository.md) | `python/`, `typescript/`, `shared/`; how the Python build copies the shared assets; the element reference JSON |
| [Testing](testing.md) | Unit tests, pack contract tests, the example site as end-to-end fixture |
| [Pack authoring guide](pack-authoring.md) | Writing or extending a pack |
| [Build and publish](build-publish.md) | Development setup, packaging, the documentation and example sites, GitHub Pages |

## At a glance

| | |
|---|---|
| Language | Python ≥ 3.11, standard library only in the core (ADR-12); TypeScript (Node ≥ 22, no runtime dependencies, ADR-20) |
| Package | `mockitdown` (`python/src/mockitdown/`), MIT; shared assets in `shared/` |
| Optional extra | `mockitdown[markdown]`: Markdown 3.6–3, pymdown-extensions 10–13 |
| Entry points | console script `mockitdown`; Python-Markdown extension `mockitdown`; fence `mockitdown.fence.format` / `validate` |
| Build | `.venv/bin/python -m pip install -e 'python[markdown]'` (from the repository root); TypeScript: `cd typescript && npm ci && npm run build` |
| Test | `cd python && ../.venv/bin/python -m unittest discover -s tests -t .`; TypeScript: `cd typescript && npm test` |
| Pages | GitHub Pages: this site at `/`, the example site at `/demos/`, the pack gallery at `/gallery/` |
| Docs | this site, branch `docs` (worktree `../mockitdown.docs`), built with Zensical |

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Implementation documentation written for the production code |
| 0.3.2 | 2026-11-25 | Package path python/ (#1) |
| 0.3.20 | 2026-11-26 | Audit: pages of the TypeScript variant, conformance and status linked; TypeScript build and test, gallery |
| 0.3.185 | 2026-12-15 | Audit: the toolkit pack pages linked; version and date brought up to date |
| 0.3.205 | 2026-12-16 | Audit: the Packs page split in four; the other packs' pages linked |
| 0.3.228 | 2026-12-18 | Audit: the later retro packs page covers `openstep`, `psion`, `apple2-desktop` and `qnx-photon` |
