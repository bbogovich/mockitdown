---
id: R-IMP-009.CR-1
target: R-IMP-009
kind: correction
version: 0.19.13
date: 2026-11-29
issue: 76
summary: "as built (#76): TC-1 names the render order, the nested and forwarded slots, the self-embedding cases, diag-template-slots and the TypeScript tests"
from: c793cd97d87d
to: d57354de57a8
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,8 +8,10 @@
 
-1. `AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }` renders Orders, Nav, the button and Table with no diagnostic (C3, C4).
+1. `AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }` renders Nav, Orders, the button and Table, in that order, with no diagnostic (C3, C4).
 2. `AppShell(sidebar: { Text("Mine") }) { Text("Table") }` — and the labelled trailing-closure form — render Mine instead of Nav (C4).
-3. `AppShell { Text("Table") }` renders App, Nav and Table, no toolbar element and no diagnostic, both in a block and outside a preview (C1, C2).
-4. A default `sidebar` that reads `title` shows the bound title (C1: struct scope).
-5. The conformance corpus holds `template-slots` with the two calls of C5, run by both variants (C5).
+3. `AppShell { Text("Table") }` renders Nav, App and Table, no toolbar element and no diagnostic, at the top level, inside a stack and from another struct's body, outside a preview (C1, C2).
+4. A default `sidebar` that reads `title` shows the bound title, while the trailing closure reads the caller's variable of the same name (C1: struct scope).
+5. A labelled view argument may be a string literal, a view with modifiers or a ternary of views; a slot property forwarded as an argument (`AppShell(toolbar: actions)`) carries its views, or none when it is an unfilled optional slot (C3).
+6. Slots open no path around self-embedding (R-EVAL-005.C10): a struct whose body fills its own slot with itself, or whose slot default calls a struct that calls it, reports its cycle once and renders nothing there; a slot the caller fills with the same struct (`Box { Box { Text("deep") } }`) is plain nesting and renders.
+7. The conformance corpus holds `template-slots` with the two calls of C5 (no diagnostic), and `diag-template-slots` (a missing `content`, a labelled trailing closure naming no property, a trailing closure on a struct with no slot), run by both variants; the diagnostics are checked against values written by hand (C5).
 
-Automated in `python/tests/test_render.py` and the conformance corpus.
+Automated in `python/tests/test_render.py` (`TemplateSlotTests`), `typescript/tests/unit/evaluate.test.ts` ("a template: …", "a template's unfilled slots …", "slots open no path around self-embedding …") and the conformance corpus.
```
