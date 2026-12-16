---
id: R-REPO-003
title: The Python variant after the move
status: active
version: 0.26.28
rev: 14
page: REPO.1
slot: reqs
order: 3
hash: 41db0ea4f01c
source: [SRC-8]
realizes: [F-16]
requires: [R-REPO-002]
constrained_by: [ADR-17]
refs: [R-PACK-008, R-PACK-047, R-REPO-002, R-WEB-004]
pins: [specification@0.24.6]
---

C1: The Python package built from `python/` MUST keep its PyPI name `mockitdown`, its import name, its public API, its command line and its Markdown extension and fence names.
C2: The Python wheel and sdist MUST contain the shared assets the package needs (C5 of R-REPO-002).
C3: `python -m pip install -e python[markdown]` MUST give a working development install, and the test suite MUST pass when run from `python/`.
C4: The release workflow MUST build and publish the Python package from `python/`, and the Pages workflow MUST build the example site from `python/examples/site/`.
C5: `tools/gen_reference.py` MUST keep generating the example site's Reference section and MUST also write `shared/reference/<pack>.json` (R-WEB-004).
C6: Each `shared/reference/<pack>.json` MUST be an object with `id`, `name`, `framework`, `version`, `modules`, `device`, `chrome`, `group` (its Reference menu group), `trademarks` (the pack's notice, R-PACK-008.C11, or null) and `elements`, the elements in Reference page order (own elements, then inherited core elements, each by name); for a pack with platforms (R-PACK-047) also `platforms`, a list of `{"id", "name", "group", "devices"}`, the default first, with `"version"` on one that names its own and `"shared_examples": false` on one the shared examples are not offered for.
C7: Each element entry in `shared/reference/<pack>.json` MUST be an object with `name`, `role`, `params`, `defaults` (attribute → value), `variants`, `doc`, `own`, `sample` (a source that renders without a diagnostic) and `variants_sample` (a source showing each variant, or null); in a pack with platforms also, each only where it says something, `platforms` (the ids of the platforms the element is available on; absent: all), `variant_platforms` (variant → platform ids, for the variants not on all the element's platforms) and `platform_samples` (platform id → the `sample` and `variants_sample` that differ there from the element's own, which are those of the first platform that has it).
C8: `tools/gen_reference.py` MUST write `shared/reference/index.json` as `{"groups": [{"title", "packs": [id, …], "entries": [{"pack"} or {"pack", "platform", "name"}, …]}, …]}`, in the order of the Reference menu, `packs` naming each pack once and `entries` what the menu lists; the `packs` of a group only platforms name is empty.
C9: `tools/gen_reference.py --check` MUST fail when a Reference page or a `shared/reference/` file is missing or out of date.
C10: The Python wheel and sdist MUST contain the repository's `LICENSE`.
C11: The Python package's version MUST be written only as `version` in `python/pyproject.toml`, and `mockitdown.__version__` and `mockitdown --version` MUST report it whether the package is installed from a wheel or an sdist, installed editable, or imported from `python/src/` without being installed.
V1: The Python test suite, including the Zensical example-site build, passes from `python/`, and a wheel built from `python/` installs and renders a mockup in a fresh virtual environment.
