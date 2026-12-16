---
id: A-TOOLS-1
title: Generation and check tools
status: active
version: 0.26.11
rev: 3
page: ARCH.3
slot: elements
order: 2
level: module
hash: 5d378fbf203f
refs: [A-API-1, A-PACK-2, A-REPO-1, M-PACK-4, R-PACK-012, R-PACK-018, R-PACK-034, R-PACK-035, R-REPO-002, R-REPO-004]
---

P1: provides: the Python scripts of `python/tools/`, each run from `python/` and each, but `snapshot.py` and `gen_catalogue.py`, with a `--check` that exits 1 when what it writes is out of date: `sync_shared.py` (the package copy of `shared/`, R-REPO-002, R-PACK-018), `gen_reference.py` (the reference pages and `shared/reference/*.json`, R-PACK-012), `gen_conformance.py` (the conformance corpus, R-REPO-004), `gen_role_catalogue.py` (the role catalogue fixture), `gen_slds_icons.py` (the `slds-icons.css` partial, R-PACK-034.C7), `gen_fluent_web_icons.py`, `gen_ionic_icons.py`, `gen_lucide_icons.py` and `gen_tabler_icons.py` (the icon partials of their packs), `pack_colours.py` (the colours of the packs whose colours are their own, R-PACK-034.C3, R-PACK-035.C3), `gen_catalogue.py` (the pack tables of the specification's catalogue page) and `snapshot.py` (a screenshot of a mockup in headless Chrome, not part of the package)
P2: provides: `gen_conformance.py` as the runner (options, rendering harness, writing, `--check`, `--list`) over the package `python/tools/conformance_cases/`, whose modules hold the cases by topic — `components`, `frames` (appearance, chrome, device, option), `language` (diagnostics, edit, evaluation, import, language, template), `model` (`Case`, `OPTION_KEYS`), `packs` (pack, role, screen) and `views` (annotation, chart, control, image, overlay, period and others) — and whose `build_cases()` fixes the order of `index.json`
P3: provides: `pack_colours.py` with `RECIPES` (pack id → ColourRecipe, M-PACK-4), `STEPS`, `shade`, `colour`, `tokens`, `contrast` (the WCAG 2.2 contrast ratio the pack tests use) and `updated`, which rewrites only the computed tokens of a `pack.json`
P4: provides: the shared test support of `python/tests/`, which test discovery does not collect — `helpers.py` (puts `src/` on the path), `retro_helpers.py` (the pack and pattern readers and the checks every retro pack's TC-1 shares, used by one `test_retro_<pack>.py` per retro pack), `web_pack_helpers.py` (`IconPackChecks`, the checks of a web pack's copied icon files, and `WebPackChecks`, its place in the web group, its icon partial and its conformance case, used by the chakra, mantine, fluent-web and ionic test files), `own_colours.py` (the checks of the packs with their own colours, over `pack_colours.py`) and `role_markup.py` (the parts and data attributes of rendered roles)
P5: provides: `pack_groups.py`, a module the tools and the tests import and nothing runs, where each listed pack is named once, at its place in its group (`RETRO`, `DESKTOP`, `WEB`, `MOBILE`, `WIREFRAME`), in `DESKTOP` and `MOBILE` with what it imitates (a toolkit, a modern system or a period system); from the groups it derives `KITS`, `MODERN`, `PERIOD`, `SYSTEM_PACKS` and `LISTED`, which `gen_reference.py` orders the menus by and the pack tests check
P6: provides: `icon_partial.py`, a module the five icon generators import and nothing runs, which holds what they share: `data_uri`, the check of each file against the SHA-256 of `SOURCES.json`, the partial's header and rules, the copy of an unpacked package (`--import`) and the `--check` / write command line; each generator keeps its package record, attribution, name tables and the file naming of a drawing
U1: uses A-REPO-1 — read and write the shared asset tree
U2: uses A-PACK-2 — the built-in packs whose files they write
U3: uses A-API-1 — render the corpus and the gallery
K1: A tool MUST write only inside the repository, MUST read the packs as data, and MUST produce the same bytes on every run.
K2: No module of `mockitdown` MUST import a tool or a test support module.
