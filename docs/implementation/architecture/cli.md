---
title: Command line
impl_version: 0.3.161
status: draft
updated: 2026-12-14
page_id: IMPL.CLI
---

# Command line

Realizes **A-CLI-1**; requirements R-CLI-001 – R-CLI-006.

`cli.py` builds an `argparse` parser with five subcommands, each a `cmd_<name>(args) -> int`:

| Function | Command | Notes |
|---|---|---|
| `cmd_render` | `render FILE` | `_read` (file or stdin) → `_options` → `api.render`; `--standalone` wraps the fragment in a page with `api.stylesheet(result.packs or ["base"])` |
| `cmd_check` | `check FILE…` | renders each file; text summary or `--json` report |
| `cmd_css` | `css` | `api.stylesheet(--pack… or all, minify=not --pretty)`; creates the output directory |
| `cmd_packs` | `packs` | registry listing, text or JSON (each row's `devices`: `Pack.forms()`, R-DEV-011.C11; `platforms`: id, name, group and devices of each, in the text their ids, R-PACK-047.C5); hidden packs (R-PACK-010.C1) only with the undocumented `--all` |
| `cmd_elements` | `elements PACK` | element table; `--markdown` generates the specification's pack catalogues; `--own` leaves inherited elements out |

`_common` adds the rendering options shared by `render` and `check` (`--windowed` is a flag whose
absence leaves `windowed` to `@Screen`, R-DEV-010.C4; a bare `--menubar` is `"true"`, the bar with no
menu open, and `--app` names the application, R-DEV-009); `_options` maps them onto
`RenderOptions`, setting `source_path` from the file so relative imports and assets work.
`_import_map` turns the repeatable `-I/--import` values into the import map: `KEY=TARGET` adds
`TARGET` to `KEY`'s list, a bare `TARGET` to the empty key's, in order (R-CLI-002.C3); `--import-path`
is gone and a usage error.
`main(argv)` returns the exit code; `MockitdownError` and `OSError` become `mockitdown: <message>`
with exit 1; argparse usage errors exit 2. `_print_diags` looks up `sys.stderr` when it prints, not
when the module is imported, so a caller (or a test) that redirects standard error receives the
diagnostics.

Tests: IT-32 (`tests/test_cli.py`).

The console script is declared in `pyproject.toml` (`[project.scripts] mockitdown =
"mockitdown.cli:main"`).


## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Page written |
| 0.3.14 | 2026-11-25 | `--windowed` (#13) |
| 0.3.26 | 2026-11-27 | `--menubar`, `--app`, `--own`, `--all` described; diagnostics to the current standard error; IT-32 (#57) |
| 0.3.161 | 2026-12-14 | `--device`'s help lists the default forms, `fit` and each pack's own; `--chrome`'s the chrome kinds; `packs --json` gives `devices` (R-DEV-011.C11, #168) |
| 0.3.191 | 2026-12-15 | `--platform`; `packs` names a pack's platforms, in text and JSON (R-PACK-047.C4, C5, #193) |
