---
requirement: R-CLI-002
title: Rendering options on the command line
status: implemented
version: 0.12.8
date: 2026-11-29
issue: 75
---

# R-CLI-002 — Rendering options on the command line

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.12.8 | 2026-11-29 | implemented | #75 | -I/--import KEY=TARGET or bare TARGET (the empty key), repeated keys forming target lists (cli._import_map); --import-path removed; tools/snapshot.py the same | [Command line](../narrative/architecture/cli.md), [Testing](../narrative/testing.md) |
| 0.12.8 | 2026-11-27 | implemented | #57 | C1, C2 implemented (cli.py _common, _options; --menubar and --app recorded in C1 as built); verified by test_cli.py RenderingOptionTests (TC-2); C3 (-I KEY=TARGET) stays with #75 (#57). | [Command line](../narrative/architecture/cli.md), [Testing](../narrative/testing.md) |
| 0.12.0 | 2026-11-27 | implemented | #57 | C1, C2 implemented (cli.py _common, _options; --menubar and --app recorded in C1 as built); verified by test_cli.py RenderingOptionTests (TC-2); C3 (-I KEY=TARGET) stays with #75 (#57). | [Command line](../narrative/architecture/cli.md), [Testing](../narrative/testing.md) |
| 0.8.9 | 2026-11-25 | implemented | #13 | the windowed flag (--windowed) | [Command line](../narrative/architecture/cli.md) |
