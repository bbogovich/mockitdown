---
id: F-6
title: Element identifiers and the Elements table
status: active
version: 0.2.0
rev: 0
page: FEAT.1
slot: features
order: 6
family: authoring
source: [SRC-3]
hash: 91d048040fa6
---

G1: A specification must be able to cite individual parts of a screen, and a mockup must show which parts carry which requirement.
C1: An author tags an element with an identifier (`.id("…")`) and with references to requirement or use-case IDs (`.ref("…")`).
C2: On request, the figure is followed by an Elements table listing every tagged element with its identifier, element name, component and references.
C3: A mockup carries a screen identifier and title (from the fence or `@Screen`) shown in its caption.
C4: The tags appear on the rendered markup, so tests and tooling can locate elements.
AC1: With `elements="true"`, a block with three `.id` tags renders a three-row Elements table in source order.
AC2: The caption reads `<id> · <title>` when both are given.
<!-- file: prose.md -->
**Problem.** Prose such as "the button at the bottom" is ambiguous; requirements need stable names
for parts of a screen.

**Change.** `.id()` and `.ref()` tag elements; `elements="true"` adds the Elements table under the
figure. This keeps the prototype's Elements table (SRC-3) in the new notation.
<!-- file: usecases/UC-1.md -->
---
id: UC-1
title: Trace a control to a use case
---

**Actor:** specification author.

1. The author writes `Button("Place order").id("place-order").ref("UC-CHK-3")` and sets
   `elements="true" id="SCR-CHK-2"` on the fence.

**Outcome:** the figure is captioned `SCR-CHK-2 · …` and followed by a table row
`place-order · Button · · UC-CHK-3`; requirement text can cite `SCR-CHK-2 place-order`.
