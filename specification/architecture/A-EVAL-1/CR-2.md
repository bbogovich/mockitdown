---
id: A-EVAL-1.CR-2
target: A-EVAL-1
kind: revision
version: 0.23.2
date: 2026-12-14
issue: 153
summary: "as built (#153): the Python evaluator split into env.py, component_loader.py, struct_cycles.py and operators.py behind evaluate.py, parallel to the TypeScript modules"
from: 7aa8100f6da2
to: e47ac4058041
---

## Clauses

@ P3 insert after P2
+ provides (Python): `Evaluator`, `Env`, `ImportContext`, `ImportCache`, `StructKey`, `format_value`, `truthy`, `MAX_DEPTH`, `MAX_ITERATIONS` from `mockitdown.evaluate`, which re-exports the scope and limits of `env.py` and uses `component_loader.py` (loading imported component files, the import cache), `struct_cycles.py` (self-embedding) and `operators.py` (pure value operators), one for one with the modules of P2; none of these imports `evaluate.py`

## Files

(none)
