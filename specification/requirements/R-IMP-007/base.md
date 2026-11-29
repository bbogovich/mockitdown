---
id: R-IMP-007
title: Library names and qualified references
status: active
version: 0.12.0
rev: 0
page: IMP.1
slot: reqs
order: 7
hash: b4b69abbc5bc
source: [SRC-19]
realizes: [F-4]
requires: [R-IMP-002]
constrained_by: [A-EVAL-1]
decisions: [ADR-24]
---

C1: Every file import MUST belong to a library, named by the first rule that applies: the alias given with `as` (R-LANG-003.C8); for `import "#name"`, `name` (R-IMP-008); for a path beginning with `./` or `../`, the library of the importing component file, or for a block the importing file's base name without extension; otherwise the first segment of the path as written, without a leading `@` (`acme/cards` and `@acme/cards` → `acme`, `kpi` → `kpi`).
C2: If the name C1 gives is not an identifier, then the evaluator MUST warn "library name of 'x' is not an identifier; import it with `as`" with code `import`, and the import's structs MUST be reachable only unqualified.
C3: Structs that a component file loads through its own imports MUST belong to the libraries of those imports, not to the importing file's library.
C4: When `L.Name` is called, or named bare, where views are expected and `L` names a library loaded in the mockup, the evaluator MUST instantiate the struct `Name` of library `L`, even when the pack has an element or the language an enum namespace written `L.Name`; if library `L` has no struct `Name`, then it MUST report the error "library 'L' has no component 'Name'" with code `unknown` and produce an `unknown` view.
C5: The evaluator MUST resolve an unqualified struct name `Name` to, in order: a struct declared in the block; inside the body of a struct of library `L`, `L`'s struct `Name`; the struct `Name` of the one loaded library that declares it.
C6: If several loaded libraries declare `Name` and C5 does not settle it, then the evaluator MUST report the error "'Name' is ambiguous: declared by libraries a, b; write a.Name or b.Name" (the libraries in load order) with code `import` and produce an `unknown` view.
C7: Imports giving the same library name to different files MUST form one library holding the structs of all of them (R-IMP-004.C1).
C8: The screen's list of used components (R-EVAL-005.C9) MUST record a qualified call by its qualified name `L.Name`.
V1: With `acme/cards` and `contoso/cards` imported, both declaring `Card`, `acme.Card()` and `contoso.Card()` render their own bodies, `Card()` is an `import` error naming `acme` and `contoso`, and `import "contoso/cards" as Co` makes the second `Co.Card()`; a `Row` declared only by `acme` is reachable as `Row()`.
<!-- file: TC-1.md -->
---
id: TC-1
title: Library names, qualified and ambiguous references
verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
---

With registered or temporary files `acme/cards` (`Card`, `Row`, and `Panel` whose body calls `Card()`), `contoso/cards` (`Card`), `@vendor/kit` (`Chip`), `my-lib/x` (`Tag`) and `acme/more` (`Badge`, importing `contoso/cards`):

1. `acme.Card()` and `contoso.Card()` render their own bodies; `vendor.Chip()` works (C1, C4); `import "contoso/cards" as Co` makes `Co.Card()` work and `contoso.Card()` an `unknown` error of C4 (C1).
2. `Card()` alone reports the C6 message naming `acme, contoso` in load order; `Row()` resolves to acme's (C5); `acme.Panel()` uses acme's `Card` inside its body (C5).
3. `acme.Nope()` reports C4's error; `import "my-lib/x"` warns as C2 says and `Tag()` still works.
4. Importing `acme/more` makes contoso's `Card` belong to `contoso`, not `acme` (C3); `acme/cards` and `acme/more` form one library `acme` (C7).
5. The screen's used components list `acme.Card` for the qualified call (C8).

Automated in the Python tests and the TypeScript unit tests with the same sources; one conformance case covers 1 and 2.
<!-- file: prose.md -->
**Requirement.** Each import belongs to a library named by its first path segment (or an `as` alias),
and components are referred to as `Library.Name` when two libraries both declare `Name`, as Swift
qualifies a type by its module:

```swift
import "acme/cards"
import "contoso/cards" as Co

acme.Card(title: "Vendor")
Co.Card(title: "Ours")
Row()                 // only acme declares Row: no prefix needed
```

**Rationale.** Libraries from different sources are written independently; a later file silently
replacing an earlier one's `Card` (the rule before ADR-24) would make a mockup depend on import order.
An unqualified name stays the convenient default and becomes an error only when it is truly
ambiguous. Inside a library's own structs, its own components win, so a library keeps working when
another library with overlapping names is imported beside it.

**Verification.** TC-1, in both variants.
