---
id: A-EVAL-1
title: Evaluator
status: active
version: 0.19.16
rev: 1
page: ARCH.1
slot: elements
order: 6
level: module
hash: 7aa8100f6da2
refs: [A-DIAG-1, A-PACK-1, A-SYN-2]
---

P1: provides: `Evaluator.evaluate(module)` → `Screen`; the modifier vocabulary (`RENDERED`, `IGNORED`, `NEUTRAL_MODULES`); the import cache (`mockitdown.evaluate`, `mockitdown.vocabulary`)
P2: provides (TypeScript): `Evaluator`, `Env`, `formatValue`, `truthy`, `MAX_DEPTH`, `MAX_ITERATIONS`, `ImportContext` from `core/evaluate.ts`, which re-exports the scope and limits of `core/env.ts` and uses `core/component-loader.ts` (loading imported component files), `core/struct-cycles.ts` (self-embedding) and `core/operators.ts` (pure value operators); none of these imports `core/evaluate.ts`
U1: uses A-PACK-1 — select the pack and look up elements and modifier maps
U2: uses A-SYN-2 — parse imported component files
U3: uses A-DIAG-1 — report semantic problems
K1: The evaluator MUST always complete and MUST NOT produce HTML.
K2: The evaluator MUST NOT know any framework; framework knowledge lives in packs.
