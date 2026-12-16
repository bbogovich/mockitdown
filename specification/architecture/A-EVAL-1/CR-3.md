---
id: A-EVAL-1.CR-3
target: A-EVAL-1
kind: correction
version: 0.26.12
date: 2026-12-15
issue: "#205"
summary: "as built (#205): the TypeScript evaluator's built-in value methods and members moved to core/builtins.ts"
from: e47ac4058041
to: b6dfbfa02329
---

## Clauses

@ P2 edit
~ provides (TypeScript): `Evaluator`, `Env`, `formatValue`, `truthy`, `MAX_DEPTH`, `MAX_ITERATIONS`, `ImportContext` from `core/evaluate.ts`, which re-exports the scope and limits of `core/env.ts` and uses `core/component-loader.ts` (loading imported component files), `core/struct-cycles.ts` (self-embedding) and `core/operators.ts` (pure value [-operators);-]{+operators) and `core/builtins.ts` (the built-in methods and members of strings, sequences, dictionaries, tuples and enum cases);+} none of these imports `core/evaluate.ts`
@ P3 edit
~ provides (Python): `Evaluator`, `Env`, `ImportContext`, `ImportCache`, `StructKey`, `format_value`, `truthy`, `MAX_DEPTH`, `MAX_ITERATIONS` from `mockitdown.evaluate`, which re-exports the scope and limits of `env.py` and uses `component_loader.py` (loading imported component files, the import cache), `struct_cycles.py` (self-embedding) and `operators.py` (pure value operators), one for one with the modules of [-P2;-]{+P2 but `core/builtins.ts`, whose methods and members `evaluate.py` keeps in its own `_call_value` and `_member_value`;+} none of these imports `evaluate.py`

## Files

(none)
