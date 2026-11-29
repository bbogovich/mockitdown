---
id: R-IMP-002.CR-2
target: R-IMP-002
kind: correction
version: 0.19.12
date: 2026-11-29
issue: 75
summary: "as built (#75): C4 lists both forms of every candidate and says why nothing was tried; C9 an unreadable candidate ends the search; C11 (new) imports inside a fetched file resolve beside its URL, file: targets are local paths; TC-1 names ImportMapTests, its hand-written messages and the conformance cases"
from: 5f9a4b7053a1
to: b182c7c269ea
---

## Clauses

@ C4 edit
~ If no candidate exists, then the evaluator MUST report the error "cannot find import 'x' (tried …)" listing every candidate tried, {+both forms of C3, +}in order, with code [-`import`.-]{+`import`; when there was none to try, the list MUST read "nothing: no importing file is known" for a `./` or `../` path (C2) and "nothing: no import map key matches" otherwise.+}
@ C9 edit
~ The Python evaluator MUST read an `http:` or `https:` candidate with a GET request and a 10-second timeout, treating status 404 as a missing candidate and any other failure as an unreadable file [-(R-IMP-005.C1).-]{+(R-IMP-005.C1), which ends the search.+}
@ C11 insert after V1
+ The evaluator MUST resolve a `./`, `../` or bare import inside a component file fetched from a URL against that URL's directory, and a `file:` target as the local path it names.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Resolution through the import map
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11]
 ---
@@ -12,4 +12,5 @@
 4. `import "one"` loads `alt/one.mockitdown`; `import "one/x"` does not match the exact key (C7).
-5. Without `imports`, the API and the CLI resolve `import "kpi"` only beside the source file (C10).
+5. `import "acme/nested"`, fetched, loads its `./extra` and `deep/more` beside its URL; a `file:` target for `f/` loads `alt/one.mockitdown` (C11).
+6. Without `imports`, the API and the CLI resolve `import "kpi"` only beside the source file (C10).
 
-Automated in `python/tests/test_imports.py`; the TypeScript variant runs the same cases through R-WEB-001.TC-6.
+Automated in `python/tests/test_imports.py` `ImportMapTests` (the expected messages written by hand: `tried nothing: no importing file is known` for step 1, `tried docs/one/x, docs/one/x.mockitdown` for step 4, `tried nothing: no import map key matches` for step 6); the TypeScript variant runs the same cases through R-WEB-001.TC-6, and the conformance cases `import-relative-nested` and `diag-import-relative` hold both variants to the same output.
```
