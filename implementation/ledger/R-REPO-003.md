---
requirement: R-REPO-003
title: The Python variant after the move
status: implemented
version: 0.26.28
date: 2026-12-17
issue: 232
---

# R-REPO-003 — The Python variant after the move

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.28 | 2026-12-17 | implemented | #232 | as built (#232): the Installation page's note and the Python README name no PyPI version and keep the repository install for features not yet released | [Build and publish](../narrative/build-publish.md) |
| 0.26.28 | 2026-12-16 | implemented | #221 | C11: __version__ (and --version) computed from version in python/pyproject.toml: read from the file in a source tree, from the installed metadata otherwise; the 0.1.0 literal removed; tests/test_version.py, IT-112 (#221) | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
| 0.26.15 | 2026-12-16 | implemented | #219 | C4: the release and Pages workflows (and ci.yml, release-ts.yml) use action versions that run on Node 24; project-texts.test.ts keeps them there (IT-111); the READMEs say what is built and python/README.md's install-from-GitHub command names the python subdirectory (#219) | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
| 0.26.15 | 2026-12-15 | implemented | #195 | C6: a platform's version in shared/reference/<pack>.json and in the generated Reference pages and index (gen_reference.py) (#195) | [Packs](../narrative/architecture/packs.md) |
| 0.26.14 | 2026-12-15 | implemented | #194 | C6: shared_examples false on a platform of shared/reference/<pack>.json where the shared examples are not offered (#194) | [The pack gallery](../narrative/architecture/gallery.md), [Packs](../narrative/architecture/packs.md) |
| 0.17.3 | 2026-11-28 | implemented | #107 | at the corrected version 0.17.3 (#107) | [Packs](../narrative/architecture/packs.md) |
| 0.12.12 | 2026-11-28 | implemented | #107 | reference JSON carries trademarks or null (C6) (#107) | [Packs](../narrative/architecture/packs.md) |
| 0.6.1 | 2026-11-25 | implemented | #1 | As built (0.6.1): reference JSON shape (C6–C8), --check covers it (C9), LICENSE in wheel and sdist (C10). | [Repository layout and shared assets](../narrative/repository.md), [Build and publish](../narrative/build-publish.md) |
| 0.6.0 | 2026-11-25 | implemented | #1 | Package unchanged in name, API, CLI and files (wheel compared with 0.3.0); wheel and sdist carry the shared copies and LICENSE; release and Pages workflows build from python/; gen_reference.py also writes shared/reference/<pack>.json and index.json, checked by --check. | [Repository layout and shared assets](../narrative/repository.md), [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
