---
requirement: R-IMP-002
title: Resolving import paths
status: implemented
version: 0.12.0
date: 2026-11-29
issue: 75
---

# R-IMP-002 — Resolving import paths

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.12.0 | 2026-11-29 | implemented | #75 | python/src/mockitdown/imports.py: the import map (longest key, no fallback, list, exact and empty keys, http(s) through urllib with a 10 s timeout, file: as paths), ./ and ../ beside the importing file only, bare paths beside it then through the map, both forms of every candidate listed when none exists; Evaluator._resolve_import and ImportContext(imports, base_dir) over it; the conformance harness on {"": "."}, cases import-relative-nested and diag-import-relative | [Evaluation](../narrative/architecture/evaluate.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
