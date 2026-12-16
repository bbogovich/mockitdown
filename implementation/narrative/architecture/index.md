---
title: Architecture overview
impl_version: 0.3.205
status: draft
updated: 2026-12-16
page_id: IMPL.ARCH
---

# Architecture overview

mockitdown is a pipeline of pure functions over plain data: **source → tokens → module → screen →
HTML**, with CSS assembled separately per page. Every stage reports problems to one `Diagnostics`
collector instead of raising (A-DIAG-1); only a syntax error stops the pipeline.

## Package layout

The package is `python/src/mockitdown/`. Files marked *(copy)* are written at build time from
`shared/` (R-REPO-002) and are not tracked under `python/`; see
[Repository layout and shared assets](../repository.md).

```text
python/src/mockitdown/
  __init__.py      public API re-exports, makeExtension            A-API-1
  api.py           render, check, evaluate, stylesheet, error box  A-API-1
  options.py       RenderOptions, DEVICES, FENCE_OPTIONS            A-OPT-1
  diagnostics.py   Severity, Location, Diagnostic, Diagnostics     A-DIAG-1
  syntax/
    lexer.py       tokens, strings, interpolation                  A-SYN-1
    parser.py      recursive descent → Module                      A-SYN-2
    ast.py         syntax-tree node types                           A-SYN-2
  evaluate.py      Evaluator: packs, structs, views, values        A-EVAL-1
  env.py           Env, ImportContext, limits, value text          A-EVAL-1
  component_loader.py  imported component files, ImportCache       A-EVAL-1
  struct_cycles.py self-embedding structs                          A-EVAL-1
  operators.py     binary operators, dotted names                  A-EVAL-1
  imports.py       where an import finds its file; the import map  A-EVAL-1
  libraries.py     libraries of components, qualified names        A-EVAL-1
  slots.py         the content slots of a component                A-EVAL-1
  roles.py         the labels each render role reads (roles.json)  A-EVAL-1
  vocabulary.py    RENDERED / IGNORED modifiers, neutral modules   A-EVAL-1
  vocabulary.json  (copy) shared/language/vocabulary.json          A-REPO-1
  roles.json       (copy) shared/language/roles.json, read only by the TypeScript design tools ([Role rules](roles.md))
  model.py         View, Modifier, Screen, value types             (M-VIEW-*)
  packs/
    __init__.py    PackRegistry, Pack, ElementDef                  A-PACK-1
    <id>/pack.json, pack.css  (copy) shared/packs/<id>/            A-PACK-2
  render/
    __init__.py    render_screen: figure, frames, Elements table   A-REND-2
    chrome.py      device chrome markup                            A-REND-2
    html.py        Renderer: dispatch, root tag, slots, overlays   A-REND-1
    _util.py       esc, text_html, value coercion (shared)         A-REND-1
    roles/         one mixin of r_<role> methods per role family   A-REND-1
                   (annotations, components, containers, content, controls, layout, navigation,
                   watch: the watch's screens, windows: the Mac's panels)
    charts.py      charts as inline SVG                            A-REND-1
    menubar.py     the macOS menu bar and its open menu            A-REND-1
    period.py      the period rules of an operating-system pack    A-REND-1
    style.py       StyleBuilder: modifiers → CSS, colours, fonts   A-REND-3
  styles.py        stylesheet assembly, px scaling, token rules    A-STYLE-1
  page.css         (copy) shared/css/page.css: figure, frame unit   A-STYLE-1
  assets.py        AssetResolver                                    A-ASSET-1
  icons.py         resolution, SVG; loads icons.json               A-ASSET-2
  icons.json       (copy) shared/icons/icons.json: glyphs, aliases  A-REPO-1
  extension.py     Python-Markdown extension, CSS postprocessor    A-MDX-1
  fence.py         superfences format/validate                      A-MDX-2
  cli.py           argparse CLI                                     A-CLI-1
```

The TypeScript variant (`typescript/src/core/`, A-WEB-1) mirrors this layout module for module and is
held to the same output by the conformance corpus; see [TypeScript core](typescript.md).

## Data flow of one block

```mermaid
sequenceDiagram
  participant P as Python-Markdown page
  participant F as fence.format
  participant A as api.render
  participant L as syntax.parse
  participant E as Evaluator
  participant R as PackRegistry
  participant S as render_screen / Renderer
  participant X as extension postprocessor
  P->>F: block source + fence attributes
  F->>F: coerce_fence_options, session.options.with_overrides
  F->>A: render(source, options)
  A->>L: tokenize + parse
  L-->>A: Module (or MockitdownSyntaxError → error box)
  A->>E: evaluate(module)
  E->>R: get(pack id), for_module(name)
  E->>L: parse imported .mockitdown files (cached)
  E-->>A: Screen (views, pack, meta)
  A->>S: render_screen(screen, Renderer(pack, diags, AssetResolver))
  S-->>A: figure HTML
  A-->>F: RenderResult(html, diagnostics, packs)
  F->>F: log diagnostics, strict → SuperFencesException
  F-->>P: error box + figure HTML, session.used += packs
  P->>X: converted page
  X-->>P: <style data-mockitdown> + page (css: inline)
```

## Design rules visible in the code

- **No framework knowledge in code.** The evaluator and renderer never branch on a pack id;
  framework differences are `pack.json` data and `pack.css` rules (ADR-4, A-REND-1.K2).
- **One markup contract.** `Renderer.r_<role>` methods are the role catalogue; the pack contract
  test derives the role set from them.
- **Lenient reading, strict writing.** Roles accept many argument names, but everything written to
  HTML is escaped or allow-listed (R-REND-006).
- **Caches keyed by file state.** Imported component files (path + mtime), pack CSS (directory +
  mtime) and registries (`lru_cache` on the extra directories) are cached per process, which keeps
  `zensical serve` rebuilds fast and correct.

## Known debt and deviations

| # | Where | Deviation from the specification | Requirement |
|---|---|---|---|
| 4 | `fence.py` | A fenced block has no `source_path`, so its own imports resolve only through the import map `imports` (a `./` import reports that no importing file is known) and its images through `asset_paths`. This is inherent to Python-Markdown (ADR-3.C3) and documented, not a defect. | R-IMP-002, R-ASSET-002 |

Fixed in 0.1.1 (commit "Fix spec-recorded deviations…" and "Emit the page stylesheet once…" on `main`):
#1 `default_device` now sits below `@Screen(device:)` (R-DEV-002.C1); #2 behaviour-only modifiers'
closures are no longer evaluated (R-EVAL-011.C5); #3 `t.0` parses (R-LANG-006.C8); #5 the inline
stylesheet: Zensical runs nested `convert()` calls (headings) mid-page and reuses the Markdown
instance without `reset()`, so the postprocessor now emits the CSS only in the conversion whose
output holds the figures and consumes the collected packs (R-MDX-004). Each fix has a test.

Fixed in 0.3.25 (#56): `render` and `check` take `source` and `options` positional only
(`def render(source, options=None, /, **overrides)`), so the render option `source` can be given as a
keyword override (`render(src, source=True)` raised `TypeError`; R-API-001.C2, IT-28).

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Page written |
| 0.1.1 | 2026-11-24 | Deviations #1–#3 and #5 fixed |
| 0.3.2 | 2026-11-25 | Package path python/src/mockitdown; copies of shared/ marked (#1) |
| 0.3.4 | 2026-11-25 | Pointer to the TypeScript core (#3) |
| 0.3.20 | 2026-11-27 | `render/_util.py` and `render/roles/` in the module map (#48) |
| 0.3.25 | 2026-11-27 | `render` and `check`: positional-only `source` and `options` (#56) |
| 0.3.44 | 2026-11-28 | `roles.json` in the package layout (#28) |
| 0.3.126 | 2026-12-14 | `env.py`, `component_loader.py`, `struct_cycles.py` and `operators.py` in the package layout (#153) |
| 0.3.205 | 2026-12-16 | Audit: `imports.py`, `libraries.py`, `slots.py`, `roles.py`, `render/charts.py`, `menubar.py`, `period.py` and the role families (`watch`, `windows`) in the package layout |
