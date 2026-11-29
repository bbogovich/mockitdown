---
id: R-EVAL-005.CR-4
target: R-EVAL-005
kind: correction
version: 0.19.14
date: 2026-11-29
issue: 77
summary: "as built (#77): C10 names resolved as inside the struct (qualified names count, another library's struct of the same name is no cycle); TC-3 the library cases"
from: 861a9a52c917
to: 3f94106a19ae
---

## Clauses

@ C10 edit
~ Before instantiating a struct, the evaluator MUST decide from the declarations whether the struct can reach itself through the [-struct names-]{+structs+} its body, computed properties and property defaults [-call,-]{+name,+} directly or through other structs (block-local or imported),{+ each name resolved as it would be inside that struct (R-IMP-007.C4, C5) so that a qualified `L.Name` counts and a call of another library's struct of the same name is no cycle,+} counting branches that do not run and not counting a bare name that is one of the struct's own properties; if it can, then the evaluator MUST report "struct S uses itself (S → T → S)" with code `recursion`, naming the first cycle found in source order, at its first use only, once per struct per screen, and MUST produce no views for that use, without expanding it or recording it among the used components.

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -13,2 +13,2 @@
 
-Automated in both variants: Python `tests/test_evaluate.py::SelfEmbeddingTests` (`test_cycles_report_once_and_render_nothing`, `test_reported_once_per_struct_per_screen`, `test_cycle_through_defaults_and_computed_properties`, `test_deep_chain_reports_nests_too_deeply`); TypeScript `tests/unit/evaluate.test.ts` ("self-embedding components report one recursion error naming the cycle and render nothing (R-EVAL-005 TC-3, C10)", "a chain of 49 distinct structs nests too deeply (R-EVAL-005 TC-3, C11)"). Both also check a cycle through a property default and through a computed property, and that a second use reports nothing more.
+Automated in both variants: Python `tests/test_evaluate.py::SelfEmbeddingTests` (`test_cycles_report_once_and_render_nothing`, `test_reported_once_per_struct_per_screen`, `test_cycle_through_defaults_and_computed_properties`, `test_deep_chain_reports_nests_too_deeply`); TypeScript `tests/unit/evaluate.test.ts` ("self-embedding components report one recursion error naming the cycle and render nothing (R-EVAL-005 TC-3, C10)", "a chain of 49 distinct structs nests too deeply (R-EVAL-005 TC-3, C11)"). Both also check a cycle through a property default and through a computed property, and that a second use reports nothing more. Through libraries (`python/tests/test_libraries.py` `QualifiedSelfEmbeddingTests`, `typescript/tests/unit/libraries.test.ts`): `acme.Loop()` whose body calls `acme.Loop()` reports "struct Loop uses itself (Loop → Loop)", `acme.Ping` calling `contoso.Pong` calling `acme.Ping` reports "struct Ping uses itself (Ping → Pong → Ping)", and contoso's `Card` whose body calls `acme.Card()` renders both with no diagnostic.
```
