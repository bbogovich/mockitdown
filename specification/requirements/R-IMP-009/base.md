---
id: R-IMP-009
title: Components as templates with content slots
status: active
version: 0.12.0
rev: 0
page: IMP.1
slot: reqs
order: 9
hash: c793cd97d87d
source: [SRC-19]
realizes: [F-4]
requires: [R-EVAL-005, R-LANG-004]
constrained_by: [A-EVAL-1]
decisions: [ADR-24]
---

C1: When no argument binds a view-typed stored property that has a default, the evaluator MUST evaluate the default in the struct's own scope and place its views wherever the body names the property.
C2: When no argument binds an optional view-typed property (R-LANG-004.C6) without a default, the evaluator MUST produce no views where the body names it, without a diagnostic and also outside a preview.
C3: When a labelled argument (not a closure) binds a view-typed property, the evaluator MUST evaluate its value as a view expression in the caller's scope and bind the resulting views, as a labelled trailing closure holding that expression would.
C4: A caller MUST be able to fill any combination of a struct's view-typed properties in one call: the unlabelled trailing closure (R-EVAL-005.C2), labelled trailing closures and labelled arguments, while its other properties take arguments or their defaults (R-EVAL-005.C1, C4).
C5: The conformance corpus (R-REPO-004) MUST hold a template case with a struct that has a `content` slot, a slot with a default, an optional slot and a defaulted value property, called once filling all of them and once filling only `content`.
V1: `struct AppShell: View { var title = "App"; @ViewBuilder var sidebar: some View = Text("Nav"); @ViewBuilder var toolbar: (some View)?; @ViewBuilder var content: some View; var body: some View { … } }` called as `AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }` renders "Orders", "Nav", the button and "Table"; `AppShell { Text("Table") }` renders "App", "Nav" and "Table", no toolbar and no diagnostic.
<!-- file: TC-1.md -->
---
id: TC-1
title: A layout template with slots
verifies: [C1, C2, C3, C4, C5]
---

The struct `AppShell` of V1, with the body `HStack { sidebar; VStack { Text(title); toolbar; content } }`:

1. `AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }` renders Orders, Nav, the button and Table with no diagnostic (C3, C4).
2. `AppShell(sidebar: { Text("Mine") }) { Text("Table") }` — and the labelled trailing-closure form — render Mine instead of Nav (C4).
3. `AppShell { Text("Table") }` renders App, Nav and Table, no toolbar element and no diagnostic, both in a block and outside a preview (C1, C2).
4. A default `sidebar` that reads `title` shows the bound title (C1: struct scope).
5. The conformance corpus holds `template-slots` with the two calls of C5, run by both variants (C5).

Automated in `python/tests/test_render.py` and the conformance corpus.
<!-- file: prose.md -->
**Requirement.** A component is a template: its value properties are overridable defaults and its
`@ViewBuilder` properties are content slots. The trailing closure fills `content`; labelled closures
or labelled view arguments fill the other slots; an unfilled slot shows its default or, when its
type is optional, nothing.

```swift
struct AppShell: View {
  var title = "App"
  @ViewBuilder var sidebar: some View = Text("Navigation")
  @ViewBuilder var toolbar: (some View)?
  @ViewBuilder var content: some View
  var body: some View {
    HStack { sidebar; VStack { HStack { Text(title).font(.title); Spacer(); toolbar }; content } }
  }
}

AppShell(title: "Orders", toolbar: Button("New order")) {
  Table { … }
}
```

**Rationale.** This is SwiftUI's own mechanism (the request's "@ContentBuilder" is `@ViewBuilder`),
so the same code stays valid Swift (ADR-10.C1). Before this requirement the trailing closure went to
the first view property even when that one had a default, which made a defaulted slot declared
before `content` unusable.

**Verification.** TC-1 and the conformance case `template-slots`.
