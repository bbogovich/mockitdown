---
id: R-IMP-007.CR-1
target: R-IMP-007
kind: correction
version: 0.19.14
date: 2026-11-29
issue: 77
summary: "as built (#77): C1 the first non-empty segment, .mockitdown dropped from a single segment; C2 the identifier form; C4 a variable shadows a library, the unknown view named L.Name; C6 different structs only, first-import order, the unknown view; C9 (new) a file imported again joins another library; C10 (new) a bare L.Name as a value stays an enum case; TC-1 as tested"
from: b4b69abbc5bc
to: a4b0bd01f16a
---

## Clauses

@ C1 edit
~ Every file import MUST belong to a library, named by the first rule that applies: the alias given with `as` (R-LANG-003.C8); for `import "#name"`, `name` (R-IMP-008); for a path beginning with `./` or `../`, the library of the importing component file, or for a block the importing file's base name without extension; otherwise the first {+non-empty +}segment of the path as written, without a leading [-`@`-]{+`@`, and without `.mockitdown` when it is the only segment+} (`acme/cards` and `@acme/cards` → `acme`, `kpi` {+and `kpi.mockitdown` +}→ [-`kpi`).-]{+`kpi`, `/abs/lib/x` → `abs`).+}
@ C2 edit
~ If the name C1 gives is not [-an-]{+of+} [-identifier,-]{+the identifier form (a letter or `_`, then letters, digits or `_`),+} then the evaluator MUST warn "library name of 'x' is not an identifier; import it with `as`" with code `import`, and the import's structs MUST be reachable only unqualified.
@ C4 edit
~ When `L.Name` is called, or named [-bare,-]{+bare+} where views are [-expected-]{+expected,+} and `L` names a library loaded in the [-mockup,-]{+mockup and is not a variable in scope,+} the evaluator MUST instantiate the struct `Name` of library `L`, even when the pack has an element or the language an enum namespace written `L.Name`; if library `L` has no struct `Name`, then it MUST report the error "library 'L' has no component 'Name'" with code `unknown` and produce an `unknown` [-view.-]{+view named `L.Name` whose children are the views of its unlabelled trailing closure.+}
@ C6 edit
~ If several loaded libraries declare `Name`{+ as different structs+} and C5 does not settle it, then the evaluator MUST report the error "'Name' is ambiguous: declared by libraries a, b; write a.Name or b.Name" (the libraries in [-load-]{+the+} [-order)-]{+order of their first import, each qualified name joined by " or ")+} with code [-`import`-]{+`import`, at the call's opening parenthesis or brace,+} and produce an `unknown` [-view.-]{+view named `Name` whose children are the views of its unlabelled trailing closure.+}
@ C9 insert after V1
+ When a file already loaded in the mockup is imported again under another library name, the evaluator MUST add its structs to that library as well, without loading the file again (R-IMP-003.C2).
@ C10 insert after C9
+ A bare `L.Name` used as a value where no view is expected (an argument of an element or a modifier) MUST keep its meaning as an enum case of namespace `L` (R-EVAL-003.C9), even when `L` names a loaded library.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Library names, qualified and ambiguous references
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C10]
 ---
@@ -8,8 +8,9 @@
 
-1. `acme.Card()` and `contoso.Card()` render their own bodies; `vendor.Chip()` works (C1, C4); `import "contoso/cards" as Co` makes `Co.Card()` work and `contoso.Card()` an `unknown` error of C4 (C1).
+1. `acme.Card()` and `contoso.Card()` render their own bodies; `vendor.Chip()` works (C1, C4); `import "contoso/cards" as Co` makes `Co.Card()` work, and `contoso`, no longer a library, is the `unknown` error "unknown view or variable 'contoso'" (C1); a bare `acme.Row` where views are expected renders acme's `Row`, and a `let acme` or a closure parameter `acme` shadows the library (C4).
 2. `Card()` alone reports the C6 message naming `acme, contoso` in load order; `Row()` resolves to acme's (C5); `acme.Panel()` uses acme's `Card` inside its body (C5).
-3. `acme.Nope()` reports C4's error; `import "my-lib/x"` warns as C2 says and `Tag()` still works.
+3. `acme.Nope { Text("in") }` reports C4's error at its brace and keeps `Text("in")` in the `unknown` view `acme.Nope`; `import "my-lib/x"` warns as C2 says and `Tag()` still works, and `import "my-lib/x" as mine` makes `mine.Tag()` work silently; a library `Font` leaves `Font.title` an enum case in `.font(Font.title)` while `Font.Title()` calls its struct (C10).
 4. Importing `acme/more` makes contoso's `Card` belong to `contoso`, not `acme` (C3); `acme/cards` and `acme/more` form one library `acme` (C7).
 5. The screen's used components list `acme.Card` for the qualified call (C8).
+6. The library names of C1 by rule: `acme/cards`, `@acme/cards`, `kpi`, `kpi.mockitdown`, `/abs/lib/x`, `#cards`, an alias, `./rows` inside library `shared`, and `../rows` in a block whose source is `docs/guide/page.md` (`page`); a block with source `page.mockitdown` importing `./acme/cards` reaches it as `page.Card()`.
 
-Automated in the Python tests and the TypeScript unit tests with the same sources; one conformance case covers 1 and 2.
+Automated in `python/tests/test_libraries.py` (`LibraryNameTests`) and `typescript/tests/unit/libraries.test.ts` with the same sources. The conformance cases `import-libraries` (1, 2), `import-library-alias` (1) and `diag-import-libraries` (C2, C4, C6, its diagnostics checked by hand in `ConformanceCaseTests`) run in both suites.
--- a/prose.md
+++ b/prose.md
@@ -19,2 +19,7 @@
 
+A file imported twice under different library names joins both libraries; a plain name is ambiguous
+only when the libraries declaring it hold different structs. A variable in scope shadows a library of
+its name, as a Swift local shadows a module. A library name must be an identifier: a path such as
+`kde-plasma/components` is imported with `as`.
+
 **Verification.** TC-1, in both variants.
```
