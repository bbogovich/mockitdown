---
id: A-EVAL-1.CR-1
target: A-EVAL-1
kind: revision
version: 0.19.16
date: 2026-11-29
issue: 101
summary: "as built (#101): the TypeScript evaluator split into core/env.ts, core/component-loader.ts, core/struct-cycles.ts and core/operators.ts behind core/evaluate.ts"
from: d75956d9de9f
to: 7aa8100f6da2
---

## Clauses

@ P2 insert after P1
+ provides (TypeScript): `Evaluator`, `Env`, `formatValue`, `truthy`, `MAX_DEPTH`, `MAX_ITERATIONS`, `ImportContext` from `core/evaluate.ts`, which re-exports the scope and limits of `core/env.ts` and uses `core/component-loader.ts` (loading imported component files), `core/struct-cycles.ts` (self-embedding) and `core/operators.ts` (pure value operators); none of these imports `core/evaluate.ts`

## Files

(none)
