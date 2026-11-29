---
id: TC-1
title: A layout template with slots
verifies: [C1, C2, C3, C4, C5]
---

The struct `AppShell` of V1, with the body `HStack { sidebar; VStack { Text(title); toolbar; content } }`:

1. `AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }` renders Nav, Orders, the button and Table, in that order, with no diagnostic (C3, C4).
2. `AppShell(sidebar: { Text("Mine") }) { Text("Table") }` — and the labelled trailing-closure form — render Mine instead of Nav (C4).
3. `AppShell { Text("Table") }` renders Nav, App and Table, no toolbar element and no diagnostic, at the top level, inside a stack and from another struct's body, outside a preview (C1, C2).
4. A default `sidebar` that reads `title` shows the bound title, while the trailing closure reads the caller's variable of the same name (C1: struct scope).
5. A labelled view argument may be a string literal, a view with modifiers or a ternary of views; a slot property forwarded as an argument (`AppShell(toolbar: actions)`) carries its views, or none when it is an unfilled optional slot (C3).
6. Slots open no path around self-embedding (R-EVAL-005.C10): a struct whose body fills its own slot with itself, or whose slot default calls a struct that calls it, reports its cycle once and renders nothing there; a slot the caller fills with the same struct (`Box { Box { Text("deep") } }`) is plain nesting and renders.
7. The conformance corpus holds `template-slots` with the two calls of C5 (no diagnostic), and `diag-template-slots` (a missing `content`, a labelled trailing closure naming no property, a trailing closure on a struct with no slot), run by both variants; the diagnostics are checked against values written by hand (C5).

Automated in `python/tests/test_render.py` (`TemplateSlotTests`), `typescript/tests/unit/evaluate.test.ts` ("a template: …", "a template's unfilled slots …", "slots open no path around self-embedding …") and the conformance corpus.
