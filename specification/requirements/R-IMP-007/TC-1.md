---
id: TC-1
title: Library names, qualified and ambiguous references
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C10]
---

With registered or temporary files `acme/cards` (`Card`, `Row`, and `Panel` whose body calls `Card()`), `contoso/cards` (`Card`), `@vendor/kit` (`Chip`), `my-lib/x` (`Tag`) and `acme/more` (`Badge`, importing `contoso/cards`):

1. `acme.Card()` and `contoso.Card()` render their own bodies; `vendor.Chip()` works (C1, C4); `import "contoso/cards" as Co` makes `Co.Card()` work, and `contoso`, no longer a library, is the `unknown` error "unknown view or variable 'contoso'" (C1); a bare `acme.Row` where views are expected renders acme's `Row`, and a `let acme` or a closure parameter `acme` shadows the library (C4).
2. `Card()` alone reports the C6 message naming `acme, contoso` in load order; `Row()` resolves to acme's (C5); `acme.Panel()` uses acme's `Card` inside its body (C5).
3. `acme.Nope { Text("in") }` reports C4's error at its brace and keeps `Text("in")` in the `unknown` view `acme.Nope`; `import "my-lib/x"` warns as C2 says and `Tag()` still works, and `import "my-lib/x" as mine` makes `mine.Tag()` work silently; a library `Font` leaves `Font.title` an enum case in `.font(Font.title)` while `Font.Title()` calls its struct (C10).
4. Importing `acme/more` makes contoso's `Card` belong to `contoso`, not `acme` (C3); `acme/cards` and `acme/more` form one library `acme` (C7).
5. The screen's used components list `acme.Card` for the qualified call (C8).
6. The library names of C1 by rule: `acme/cards`, `@acme/cards`, `kpi`, `kpi.mockitdown`, `/abs/lib/x`, `#cards`, an alias, `./rows` inside library `shared`, and `../rows` in a block whose source is `docs/guide/page.md` (`page`); a block with source `page.mockitdown` importing `./acme/cards` reaches it as `page.Card()`.

Automated in `python/tests/test_libraries.py` (`LibraryNameTests`) and `typescript/tests/unit/libraries.test.ts` with the same sources. The conformance cases `import-libraries` (1, 2), `import-library-alias` (1) and `diag-import-libraries` (C2, C4, C6, its diagnostics checked by hand in `ConformanceCaseTests`) run in both suites.
