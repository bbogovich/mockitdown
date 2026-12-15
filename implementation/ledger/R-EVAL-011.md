---
requirement: R-EVAL-011
title: Tolerance for pasted SwiftUI
status: implemented
version: 0.25.13
date: 2026-12-14
issue: 171
---

# R-EVAL-011 — Tolerance for pasted SwiftUI

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.25.13 | 2026-12-14 | implemented | #171 | C3 as corrected: AppKit removed from neutral_modules in shared/language/vocabulary.json, so import AppKit selects appkit-classic; test_neutral_modules checks the nine neutral modules and AppKit's pack | [Packs](../narrative/architecture/packs.md) |
| 0.12.9 | 2026-11-27 | implemented | #58 | C1-C5 implemented (parser attributes and modifiers, vocabulary NEUTRAL_MODULES and IGNORED, _element_view action labels); verified by test_evaluate.py PastedSwiftUITests (TC-1); no code change (#58). | [Evaluation](../narrative/architecture/evaluate.md), [Testing](../narrative/testing.md) |
