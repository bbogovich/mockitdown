---
id: A-EVAL-1
title: Evaluator
status: active
version: 0.26.12
rev: 3
page: ARCH.1
slot: elements
order: 6
level: module
hash: b6dfbfa02329
refs: [A-DIAG-1, A-PACK-1, A-SYN-2]
---

P1: provides: `Evaluator.evaluate(module)` → `Screen`; the modifier vocabulary (`RENDERED`, `IGNORED`, `NEUTRAL_MODULES`); the import cache (`mockitdown.evaluate`, `mockitdown.vocabulary`)
P2: provides (TypeScript): `Evaluator`, `Env`, `formatValue`, `truthy`, `MAX_DEPTH`, `MAX_ITERATIONS`, `ImportContext` from `core/evaluate.ts`, which re-exports the scope and limits of `core/env.ts` and uses `core/component-loader.ts` (loading imported component files), `core/struct-cycles.ts` (self-embedding) and `core/operators.ts` (pure value operators) and `core/builtins.ts` (the built-in methods and members of strings, sequences, dictionaries, tuples and enum cases); none of these imports `core/evaluate.ts`
P3: provides (Python): `Evaluator`, `Env`, `ImportContext`, `ImportCache`, `StructKey`, `format_value`, `truthy`, `MAX_DEPTH`, `MAX_ITERATIONS` from `mockitdown.evaluate`, which re-exports the scope and limits of `env.py` and uses `component_loader.py` (loading imported component files, the import cache), `struct_cycles.py` (self-embedding) and `operators.py` (pure value operators), one for one with the modules of P2 but `core/builtins.ts`, whose methods and members `evaluate.py` keeps in its own `_call_value` and `_member_value`; none of these imports `evaluate.py`
U1: uses A-PACK-1 — select the pack and look up elements and modifier maps
U2: uses A-SYN-2 — parse imported component files
U3: uses A-DIAG-1 — report semantic problems
K1: The evaluator MUST always complete and MUST NOT produce HTML.
K2: The evaluator MUST NOT know any framework; framework knowledge lives in packs.
