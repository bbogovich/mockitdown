---
requirement: R-EVAL-005
title: Instantiating struct components
status: implemented
version: 0.13.1
date: 2026-11-29
issue: 77
---

# R-EVAL-005 — Instantiating struct components

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.13.1 | 2026-11-29 | implemented | #77 | Self-embedding over (library, name) keys: qualified calls are edges, another library's struct of the same name is not (#77) | [Evaluation](../narrative/architecture/evaluate.md), [TypeScript core](../narrative/architecture/typescript.md), [Conformance corpus](../narrative/conformance.md), [Testing](../narrative/testing.md) |
| 0.13.1 | 2026-11-29 | implemented | #76 | C2: the unlabelled trailing closure fills content, else the first slot without a default, else the first (slots.trailing_slot, trailingSlot) (#76) | [Evaluation](../narrative/architecture/evaluate.md), [Testing](../narrative/testing.md) |
| 0.13.0 | 2026-11-28 | implemented | #84 | Self-embedding structs are found before expansion by a depth-first search over the struct-use graph (body, computed properties, defaults; all branches) and reported once per screen as 'struct S uses itself (S → T → S)', code recursion, with no views; MAX_DEPTH 48 kept as a backstop ('struct S nests too deeply'); Python evaluate.py _cycle/_struct_uses, TypeScript evaluate.ts cycle/structUses | [Evaluation](../narrative/architecture/evaluate.md), [Testing](../narrative/testing.md) |
