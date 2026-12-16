---
title: "Component imports"
spec_version: 0.26.18
status: draft
updated: 2026-12-16
page_id: IMP.1
---

# Component imports

Loading custom components from component library files with `import "path"`. The component mechanism itself (structs) is specified in R-LANG-004 and R-EVAL-005.

### R-IMP-001 — File imports load components

A component file is a library: it declares and never renders, so importing it can never change a
mockup except by providing components.

**R-IMP-001.TC-1 — Component files**

Python unit tests `python/tests/test_imports.py` `FileImportTests`, with files beside the block's
`source_path`: a struct declared in the block uses `KPI` from `import "kpi"` with no diagnostic (C1). A
component file with `KPI` and two `Text` views makes `KPI` available, renders neither view and warns once
`kpi.mockitdown: top-level views in an imported file are ignored` with code `import` at the first view's
line in that file (C2, C3, V1); its `import Fluent` selects no pack (C2). Its `@Screen(device:,
appearance:)` and an unknown `@Foo` change nothing and report nothing (C4).

**Realizes.** F-4 · **Decisions.** ADR-10

| | Statement |
|---|---|
| C1 | When a block contains `import "path"`, the evaluator MUST load the struct declarations of the named component file before evaluating the block's own declarations and views. |
| C2 | A component file MUST be mockitdown source; only its imports and struct declarations take effect. |
| C3 | If a component file contains top-level statements, then the evaluator MUST ignore them and warn "<file>: top-level views in an imported file are ignored" with code `import`. |
| C4 | Directives in a component file MUST be ignored. |
| V1 | Importing a file that declares `KPI` and also contains `Text("demo")` makes `KPI` available and warns once about the ignored view. |

---

### R-IMP-002 — Resolving import paths

Resolution against the importing file first lets libraries import their neighbours with short
relative paths; the import map makes libraries available to every page under a namespace, the way
TypeScript's `paths` or a browser import map does:

```yaml
imports:
  "": docs/mockups                 # import "kpi"         → docs/mockups/kpi.mockitdown
  shared/: docs/mockups/shared/      # import "shared/kpi"  → docs/mockups/shared/kpi.mockitdown
  acme/: [vendor/acme/, "https://example.com/acme/"]   # local copy first, then the vendor's URL
```

The longest matching key wins and never falls back to a shorter one, so a namespace cannot be
shadowed by a file of the same name under the root.

**Known gap.** As for assets (R-ASSET-002), a fenced block in a Markdown page has no known file in
a site build, so a block's own bare imports are resolved through the import map only, and `./` imports report
that no importing file is known.

**R-IMP-002.TC-1 — Resolution through the import map**

In a temporary directory used as the working directory, with files `docs/mockups/shared/kpi.mockitdown` (importing `rows` and `./rows`), `docs/mockups/shared/rows.mockitdown`, `vendor/acme/cards.mockitdown`, `alt/one.mockitdown` and a local `http.server` on 127.0.0.1 serving `remote/acme/extra.mockitdown`, render through the API with `imports` = `{"shared/": "docs/mockups/shared/", "acme/": ["vendor/acme/", "http://127.0.0.1:<port>/remote/acme/"], "one": "alt/one.mockitdown", "": "docs"}` and check:

1. An absolute path loads as written (C1); `import "./x"` in a block with no source path reports C4, and with `source_path` set resolves beside it (C2).
2. `import "shared/kpi"` loads the library and its two nested imports, with `.mockitdown` appended (C3, C5, C6); `shared/` wins over `""` for that path (C7).
3. `import "acme/cards"` loads the vendor file; `import "acme/extra"` falls through to the HTTP candidate (C8, C9); a 404 for `acme/none` reports C4 listing the four candidates in order, and does not try `docs/acme/none` (C8); a server that is stopped produces `cannot read import` (C9).
4. `import "one"` loads `alt/one.mockitdown`; `import "one/x"` does not match the exact key (C7).
5. `import "acme/nested"`, fetched, loads its `./extra` and `deep/more` beside its URL; a `file:` target for `f/` loads `alt/one.mockitdown` (C11).
6. Without `imports`, the API and the CLI resolve `import "kpi"` only beside the source file (C10).

Automated in `python/tests/test_imports.py` `ImportMapTests` (the expected messages written by hand: `tried nothing: no importing file is known` for step 1, `tried docs/one/x, docs/one/x.mockitdown` for step 4, `tried nothing: no import map key matches` for step 6); the TypeScript variant runs the same cases through R-WEB-001.TC-6, and the conformance cases `import-relative-nested` and `diag-import-relative` hold both variants to the same output.

**Realizes.** F-4 · **Decisions.** ADR-10

| | Statement |
|---|---|
| C1 | The evaluator MUST resolve an absolute import path as written. |
| C2 | The evaluator MUST resolve an import path beginning with `./` or `../` against the directory of the importing file only — the component file for nested imports, the block's source file when known; without a known importing file it MUST report the error of C4. |
| C3 | For each candidate, the evaluator MUST try the path as written and then with `.mockitdown` appended, and MUST use the first existing file. |
| C4 | If no candidate exists, then the evaluator MUST report the error "cannot find import 'x' (tried …)" listing every candidate tried, both forms of C3, in order, with code `import`; when there was none to try, the list MUST read "nothing: no importing file is known" for a `./` or `../` path (C2) and "nothing: no import map key matches" otherwise. |
| C5 | Relative paths in an import map MUST be resolved against the process's working directory — for a site build, the directory the build is run from; in the web components, against the import base URL (R-WEB-002.C3). |
| C6 | The evaluator MUST resolve any other relative path (a bare specifier such as `shared/kpi`) first against the directory of the importing file, when that file is known, and then through the import map. |
| C7 | An import map MUST be a mapping from keys to targets: a key ending in `/` matches every path that starts with it, the remainder of the path being joined to the target; any other non-empty key matches only the identical path, its target naming the file; the empty key `""` matches every path, the whole path being the remainder; when several keys match, the evaluator MUST use the longest. |
| C8 | A target MUST be a directory or file path, an `http:`, `https:` or `file:` URL, or a list of these; the evaluator MUST try the candidates of each list entry (C3) in list order, and MUST NOT fall back to a shorter key when the longest matching key yields no file. |
| C9 | The Python evaluator MUST read an `http:` or `https:` candidate with a GET request and a 10-second timeout, treating status 404 as a missing candidate and any other failure as an unreadable file (R-IMP-005.C1), which ends the search. |
| C10 | The render API and the command line MUST default to an empty import map; the Markdown extension's default is R-MDX-002.C1's. |
| V1 | With `imports: {"shared/": docs/mockups/shared/, "acme/": [vendor/acme/, "https://example.com/acme/"]}`, `import "shared/kpi"` loads `docs/mockups/shared/kpi.mockitdown`; inside it, `import "rows"` and `import "./rows"` load `docs/mockups/shared/rows.mockitdown`; `import "acme/cards"` loads `vendor/acme/cards.mockitdown` when it exists and otherwise `https://example.com/acme/cards.mockitdown`; `import "other/x"` reports C4 listing the candidates it tried. |
| C11 | The evaluator MUST resolve a `./`, `../` or bare import inside a component file fetched from a URL against that URL's directory, and a `file:` target as the local path it names. |

---

### R-IMP-003 — Nested imports and cycles

Cycles are harmless — libraries only declare — so they are ignored rather than reported.

**R-IMP-003.TC-1 — Nested imports and cycles**

Python unit tests `python/tests/test_imports.py` `NestedImportTests`: `lib/a` importing `./b` resolves it
beside `a`, in `a`'s library `lib` (R-IMP-007.C1); both files' structs are available, and for a struct both
declare, `b`'s is taken first and `a`'s replaces it with the R-IMP-004.C1 warning (C1). Files `a` and `b` importing each other both load,
with no diagnostic (C2, V1). A file imported by the block, by a nested import and again as
`kpi.mockitdown` and `./kpi.mockitdown` is loaded once (its ignored-view warning appears once), and
another mockup loads it again (C2).

**Realizes.** F-4 · **Decisions.** ADR-10

| | Statement |
|---|---|
| C1 | The evaluator MUST process a component file's own file imports, depth first, before taking its struct declarations. |
| C2 | The evaluator MUST load each resolved file at most once per mockup; an import of a file already loaded in that mockup, including an import cycle, MUST be skipped silently. |
| V1 | Files `a` importing `b` and `b` importing `a` both load once without a diagnostic. |

---

### R-IMP-004 — Definition precedence

The nearest definition wins, so a page can adjust a shared component locally, and a site can
replace a pack element with its own component.

**R-IMP-004.TC-1 — Precedence within and across libraries**

Two files imported `as UI` both declaring `Card`: one warning of C1, the later `Card` is used; `acme/cards` and `contoso/cards` both declaring `Card` load with no diagnostic (C4); a block-local `Card` replaces the imported ones silently (C2); a struct `Text` replaces the pack's `Text` (C3). Automated in `python/tests/test_libraries.py` (`PrecedenceTests`) and mirrored in `typescript/tests/unit/libraries.test.ts`; within one library the later `Card` is also reached unqualified, and a block-local `Card` is what a library struct's plain `Card()` calls too (R-IMP-007.C5).

**Realizes.** F-4 · **Decisions.** ADR-10

| | Statement |
|---|---|
| C1 | When several loaded files of the same library (R-IMP-007.C1) declare a struct of the same name, the later declaration in load order MUST replace the earlier one, and the evaluator MUST warn "struct S from <file> replaces an earlier definition" with code `import`. |
| C2 | A struct declared in the block MUST replace an imported struct of the same name without a diagnostic. |
| C3 | A struct (declared or imported) MUST take precedence over a pack element of the same name (R-EVAL-003.C1). |
| C4 | Structs of the same name in different libraries MUST NOT replace one another, and loading them MUST NOT produce a diagnostic; each stays reachable by its qualified name (R-IMP-007.C4). |
| V1 | A block importing a library with `KPI` and declaring its own `KPI` uses its own. |
| V2 | Importing `acme/cards` and `contoso/cards`, both declaring `Card`, loads both silently; two files imported `as UI` that both declare `Card` warn once, and the later one is `UI.Card`. |

---

### R-IMP-005 — Import errors and caching

Caching matters for sites where many pages import the same library: each file is parsed once per
build unless it changes, which also keeps `zensical serve` reloads correct.

**R-IMP-005.TC-1 — Imports and assets**

Automated by `tests/test_render.py::EvaluateRenderTests::test_imports_and_assets`.

**R-IMP-005.TC-2 — Component files by the corpus**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1: conformance `diag-import-missing`, `python/tests/test_imports.py` `FileImportTests`, `typescript/tests/unit/evaluate.test.ts` ("a syntax error in an imported file is reported with the file as its source").

**R-IMP-005.TC-3 — The import cache follows the file's modification time**

Automated by `python/tests/test_clause_gaps.py` `ImportCacheTests.test_a_changed_file_is_parsed_again_and_an_unchanged_one_is_not`: a component file rendered twice is parsed once; after it is rewritten with a later modification time it is parsed again and the new text renders. The cache is the Python variant's; the TypeScript variant registers its files by name and has none (the clause says MAY).

**Realizes.** F-4, F-12

| | Statement |
|---|---|
| C1 | If a component file cannot be read, then the evaluator MUST report "cannot read import 'x': <reason>" with code `import` and continue. |
| C2 | If a component file has a syntax error, then the evaluator MUST report that syntax error, located in that file, and continue without its declarations. |
| C3 | The evaluator MAY cache parsed component files across mockups in one process, keyed by resolved path and modification time; a changed file MUST be re-parsed. |
| V1 | A library with a syntax error on its line 4 produces `error [syntax] at <path>:4:…` and the block still renders its other content. |

---

### R-IMP-006 — Module imports are not file imports

The two forms mirror Swift: `import SwiftUI` names a framework, `import "shared/kpi"` names a file.

**R-IMP-006.TC-1 — Module imports load no file**

Python unit tests `python/tests/test_imports.py` `ModuleImportTests`, with `Charts.mockitdown`,
`Kpi.mockitdown` and `Fluent.mockitdown` beside the block: `import Charts` neither loads the file nor
warns; `import Kpi` warns `import Kpi names no known pack` (code `pack`) and does not load the file, so
its struct is unknown; `import Fluent` selects the Fluent pack (C1, V1). `import "Kpi"` loads the file
(C2).

**Realizes.** F-3, F-4

| | Statement |
|---|---|
| C1 | An `import` of an unquoted module name MUST only select a pack (R-PACK-005) or be accepted as neutral (R-EVAL-011.C3); it MUST NOT load a file. |
| C2 | A component library MUST be imported with a quoted path. |
| V1 | `import Charts` neither loads a file nor warns; `import Kpi` warns that it names no known pack. |

---

### R-IMP-007 — Library names and qualified references

**Requires:** R-IMP-002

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

A file imported twice under different library names joins both libraries; a plain name is ambiguous
only when the libraries declaring it hold different structs. A variable in scope shadows a library of
its name, as a Swift local shadows a module. A library name must be an identifier: a path such as
`kde-plasma/components` is imported with `as`.

**Verification.** TC-1, in both variants.

**R-IMP-007.TC-1 — Library names, qualified and ambiguous references**

With registered or temporary files `acme/cards` (`Card`, `Row`, and `Panel` whose body calls `Card()`), `contoso/cards` (`Card`), `@vendor/kit` (`Chip`), `my-lib/x` (`Tag`) and `acme/more` (`Badge`, importing `contoso/cards`):

1. `acme.Card()` and `contoso.Card()` render their own bodies; `vendor.Chip()` works (C1, C4); `import "contoso/cards" as Co` makes `Co.Card()` work, and `contoso`, no longer a library, is the `unknown` error "unknown view or variable 'contoso'" (C1); a bare `acme.Row` where views are expected renders acme's `Row`, and a `let acme` or a closure parameter `acme` shadows the library (C4).
2. `Card()` alone reports the C6 message naming `acme, contoso` in load order; `Row()` resolves to acme's (C5); `acme.Panel()` uses acme's `Card` inside its body (C5).
3. `acme.Nope { Text("in") }` reports C4's error at its brace and keeps `Text("in")` in the `unknown` view `acme.Nope`; `import "my-lib/x"` warns as C2 says and `Tag()` still works, and `import "my-lib/x" as mine` makes `mine.Tag()` work silently; a library `Font` leaves `Font.title` an enum case in `.font(Font.title)` while `Font.Title()` calls its struct (C10).
4. Importing `acme/more` makes contoso's `Card` belong to `contoso`, not `acme` (C3); `acme/cards` and `acme/more` form one library `acme` (C7).
5. The screen's used components list `acme.Card` for the qualified call (C8).
6. The library names of C1 by rule: `acme/cards`, `@acme/cards`, `kpi`, `kpi.mockitdown`, `/abs/lib/x`, `#cards`, an alias, `./rows` inside library `shared`, and `../rows` in a block whose source is `docs/guide/page.md` (`page`); a block with source `page.mockitdown` importing `./acme/cards` reaches it as `page.Card()`.

Automated in `python/tests/test_libraries.py` (`LibraryNameTests`) and `typescript/tests/unit/libraries.test.ts` with the same sources. The conformance cases `import-libraries` (1, 2), `import-library-alias` (1) and `diag-import-libraries` (C2, C4, C6, its diagnostics checked by hand in `ConformanceCaseTests`) run in both suites.

**R-IMP-007.TC-2 — A file imported again under another library name**

Automated by `python/tests/test_clause_gaps.py` `LibraryJoinTests.test_a_file_imported_again_under_another_name_joins_that_library_without_loading_again` (the file is loaded once, `acme.Card()` and `Co.Card()` both render) and by "R-IMP-007 TC-2" in `typescript/tests/unit/clause-gaps.test.ts` (the same sources, no diagnostic).

**Realizes.** F-4 · **Decisions.** ADR-24

| | Statement |
|---|---|
| C1 | Every file import MUST belong to a library, named by the first rule that applies: the alias given with `as` (R-LANG-003.C8); for `import "#name"`, `name` (R-IMP-008); for a path beginning with `./` or `../`, the library of the importing component file, or for a block the importing file's base name without extension; otherwise the first non-empty segment of the path as written, without a leading `@`, and without `.mockitdown` when it is the only segment (`acme/cards` and `@acme/cards` → `acme`, `kpi` and `kpi.mockitdown` → `kpi`, `/abs/lib/x` → `abs`). |
| C2 | If the name C1 gives is not of the identifier form (a letter or `_`, then letters, digits or `_`), then the evaluator MUST warn "library name of 'x' is not an identifier; import it with `as`" with code `import`, and the import's structs MUST be reachable only unqualified. |
| C3 | Structs that a component file loads through its own imports MUST belong to the libraries of those imports, not to the importing file's library. |
| C4 | When `L.Name` is called, or named bare where views are expected, and `L` names a library loaded in the mockup and is not a variable in scope, the evaluator MUST instantiate the struct `Name` of library `L`, even when the pack has an element or the language an enum namespace written `L.Name`; if library `L` has no struct `Name`, then it MUST report the error "library 'L' has no component 'Name'" with code `unknown` and produce an `unknown` view named `L.Name` whose children are the views of its unlabelled trailing closure. |
| C5 | The evaluator MUST resolve an unqualified struct name `Name` to, in order: a struct declared in the block; inside the body of a struct of library `L`, `L`'s struct `Name`; the struct `Name` of the one loaded library that declares it. |
| C6 | If several loaded libraries declare `Name` as different structs and C5 does not settle it, then the evaluator MUST report the error "'Name' is ambiguous: declared by libraries a, b; write a.Name or b.Name" (the libraries in the order of their first import, each qualified name joined by " or ") with code `import`, at the call's opening parenthesis or brace, and produce an `unknown` view named `Name` whose children are the views of its unlabelled trailing closure. |
| C7 | Imports giving the same library name to different files MUST form one library holding the structs of all of them (R-IMP-004.C1). |
| C8 | The screen's list of used components (R-EVAL-005.C9) MUST record a qualified call by its qualified name `L.Name`. |
| V1 | With `acme/cards` and `contoso/cards` imported, both declaring `Card`, `acme.Card()` and `contoso.Card()` render their own bodies, `Card()` is an `import` error naming `acme` and `contoso`, and `import "contoso/cards" as Co` makes the second `Co.Card()`; a `Row` declared only by `acme` is reachable as `Row()`. |
| C9 | When a file already loaded in the mockup is imported again under another library name, the evaluator MUST add its structs to that library as well, without loading the file again (R-IMP-003.C2). |
| C10 | A bare `L.Name` used as a value where no view is expected (an argument of an element or a modifier) MUST keep its meaning as an enum case of namespace `L` (R-EVAL-003.C9), even when `L` names a loaded library. |

---

### R-IMP-008 — Library blocks on a page

**Requires:** R-IMP-007, R-MDX-003

**Requirement.** A block marked `library="name"` declares components for the rest of its page;
later blocks write `import "#name"`:

````markdown
```mockitdown library="cards" source="true"
struct Pill: View {
  var text: String
  var body: some View { Text(text).padding(4).border(.separator) }
}
```

```mockitdown
import "#cards"
HStack { Pill(text: "On"); Pill(text: "Off") }
```
````

The web components use `<mockitdown-library name="cards">` the same way.

**Rationale.** A page often needs one component for several of its mockups without a site-wide
library file. The `#` keeps page libraries apart from the import map's namespaces, and "earlier on
the page" matches how Python-Markdown converts a page, top to bottom, and how a reader reads it.

**Verification.** TC-1 (site pages), TC-2 (web components).


**Re-checked at specification 0.12.10.** Re-read against R-MDX-003 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).

**R-IMP-008.TC-1 — Library blocks in a site page**

Converting Markdown pages with `markdown.Markdown(extensions=["mockitdown", "pymdownx.superfences"], …)`:

1. Page A: a block `library="cards"` declaring `Pill`, then a block `import "#cards"` / `Pill(text: "On")`: the output holds exactly one mockup figure and no listing (C1, C2, C3); with `source="true"` on the library block a code listing of its source appears and still no figure for it (C2).
2. Page A again with the importing block first: C4's error (C4).
3. Two library blocks named `cards`: the warning of C5, and the block after the second uses the second's `Pill` (C5).
4. Page B converted after a reset of the same `Markdown` instance: `import "#cards"` reports C4 (C6).
5. A syntax error in the library block, with `strict: true`, fails with a `SuperFencesException` naming the library block (C7).
6. `render(source, libraries={"cards": "struct Pill: View {…}"})` resolves `import "#cards"` (C9).

Automated in `python/tests/test_page_libraries.py` (`LibraryBlockTests` 1 to 5, `LibrariesOptionTests` 6 with the `#name` library name, a library block importing another (C12) and a syntax error located in `#cards`, `ConformanceCaseTests` the corpus cases `import-page-library` and `diag-import-page-library` against values written by hand); the TypeScript variant renders the same cases (R-REPO-004).

**R-IMP-008.TC-2 — The mockitdown-library element**

Browser test (Chromium): a page with `<mockitdown-library name="cards">` holding a `<script type="text/mockitdown">` that declares `Pill`, followed by a `mockitdown-mockup` importing `#cards`, renders the pill; the library element renders nothing, and with the attribute `source` renders a code listing; a mockup element placed before the library element reports the C4 error of R-IMP-008. A later library element of the same name replaces it for the mockups after it with the C5 warning on the library element; changing a library element's code re-renders the mockup after it (C11); a library element with a syntax error reports it, and so does the mockup importing it (C7, C10). Automated in `typescript/tests/browser/library.spec.mjs`. The unit tests `typescript/tests/unit/page-libraries.test.ts` call the TypeScript `render` with `libraries` (C9) with the cases of TC-1 6, `checkLibrary` (C7) and `libraryHtml` (C2).

**Realizes.** F-4, F-11 · **Decisions.** ADR-24

| | Statement |
|---|---|
| C1 | When a fence has the attribute `library="<name>"`, the fence MUST treat the block as a library block: parse its source as a component file (R-IMP-001.C2 to C4) and register it for its page under the name `name`. |
| C2 | A library block MUST NOT render a mockup; while its `source` attribute is true it MUST render its source as a code listing, `<pre class="mkd-library" data-library="name"><code class="language-swift">…</code></pre>`, and otherwise it MUST render nothing visible (the fence an HTML comment, so that no empty paragraph is left), with the error box of its fence errors (R-MDX-003.C4) above either. |
| C3 | An `import "#name"` MUST resolve to the library block `name` registered earlier on the same page, and never through the import map or the file system. |
| C4 | If no library block `name` precedes the importing block on its page, then the evaluator MUST report the error "no library block '#name' earlier on this page" with code `import`. |
| C5 | When a later library block on a page has the name of an earlier one, the fence and the library element MUST register it in place of the earlier one for the blocks after it and warn "library block '#name' redefined" with code `import`, located at line 1, column 1 of the later block. |
| C6 | The Markdown extension MUST forget the page's library blocks when Python-Markdown is reset between pages. |
| C7 | A library block's diagnostics MUST be the block's own — its syntax errors, the problems of its own imports (resolved as the block's, `#name` against the library blocks before it), and the warning "top-level views in a library block are ignored" with code `import` at its first top-level statement — logged with the label `library block '#name'` and, under `strict`, failing the build on an error as for any block (R-MDX-005), and located in the block. |
| C8 | Loading the package entry of the web components MUST define the element `mockitdown-library`, which takes its source as the mockup element does (R-WEB-002.C2) and its name from its `name` attribute, registers it as C1 says for the mockup elements after it in document order, and renders nothing unless it has the attribute `source` (present without a value, or a true value), in which case it renders its source as the code listing of C2. |
| C9 | The render API MUST accept the render option `libraries`, a mapping from library name to source, as the library blocks that `import "#name"` resolves against; the fence and the web components MUST pass the library blocks preceding a block through it. |
| C10 | The library element MUST report its diagnostics as C7 says through its `diagnostics` property and a `mockitdown-diagnostics` event, and a `name` that is not an identifier as the error "library name 'x' is not an identifier" with code `element`, the mockups then not seeing it. |
| C11 | When a library element's name or source changes, or it is removed, the mockup elements after it MUST render again (the event `mockitdown-library-change`). |
| C12 | In the importing block, the imports inside a library block MUST resolve as the importing block's own do (its directory and import map; `#name` against the libraries given to it), and its `./` and `../` imports MUST belong to the library block's library (R-IMP-007.C1). |
| V1 | A page whose first block is ```` ```mockitdown library="cards" ```` declaring `Pill`, followed by a block with `import "#cards"` and `Pill(text: "On")`, renders one mockup and no listing; on the next page `import "#cards"` is the C4 error; with `source="true"` the library block shows its code. |

---

### R-IMP-009 — Components as templates with content slots

**Requires:** R-EVAL-005, R-LANG-004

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

**R-IMP-009.TC-1 — A layout template with slots**

The struct `AppShell` of V1, with the body `HStack { sidebar; VStack { Text(title); toolbar; content } }`:

1. `AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }` renders Nav, Orders, the button and Table, in that order, with no diagnostic (C3, C4).
2. `AppShell(sidebar: { Text("Mine") }) { Text("Table") }` — and the labelled trailing-closure form — render Mine instead of Nav (C4).
3. `AppShell { Text("Table") }` renders Nav, App and Table, no toolbar element and no diagnostic, at the top level, inside a stack and from another struct's body, outside a preview (C1, C2).
4. A default `sidebar` that reads `title` shows the bound title, while the trailing closure reads the caller's variable of the same name (C1: struct scope).
5. A labelled view argument may be a string literal, a view with modifiers or a ternary of views; a slot property forwarded as an argument (`AppShell(toolbar: actions)`) carries its views, or none when it is an unfilled optional slot (C3).
6. Slots open no path around self-embedding (R-EVAL-005.C10): a struct whose body fills its own slot with itself, or whose slot default calls a struct that calls it, reports its cycle once and renders nothing there; a slot the caller fills with the same struct (`Box { Box { Text("deep") } }`) is plain nesting and renders.
7. The conformance corpus holds `template-slots` with the two calls of C5 (no diagnostic), and `diag-template-slots` (a missing `content`, a labelled trailing closure naming no property, a trailing closure on a struct with no slot), run by both variants; the diagnostics are checked against values written by hand (C5).

Automated in `python/tests/test_render.py` (`TemplateSlotTests`), `typescript/tests/unit/evaluate.test.ts` ("a template: …", "a template's unfilled slots …", "slots open no path around self-embedding …") and the conformance corpus.

**Realizes.** F-4 · **Decisions.** ADR-24

| | Statement |
|---|---|
| C1 | When no argument binds a view-typed stored property that has a default, the evaluator MUST evaluate the default in the struct's own scope and place its views wherever the body names the property. |
| C2 | When no argument binds an optional view-typed property (R-LANG-004.C6) without a default, the evaluator MUST produce no views where the body names it, without a diagnostic and also outside a preview. |
| C3 | When a labelled argument (not a closure) binds a view-typed property, the evaluator MUST evaluate its value as a view expression in the caller's scope and bind the resulting views, as a labelled trailing closure holding that expression would. |
| C4 | A caller MUST be able to fill any combination of a struct's view-typed properties in one call: the unlabelled trailing closure (R-EVAL-005.C2), labelled trailing closures and labelled arguments, while its other properties take arguments or their defaults (R-EVAL-005.C1, C4). |
| C5 | The conformance corpus (R-REPO-004) MUST hold a template case with a struct that has a `content` slot, a slot with a default, an optional slot and a defaulted value property, called once filling all of them and once filling only `content`. |
| V1 | `struct AppShell: View { var title = "App"; @ViewBuilder var sidebar: some View = Text("Nav"); @ViewBuilder var toolbar: (some View)?; @ViewBuilder var content: some View; var body: some View { … } }` called as `AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }` renders "Orders", "Nav", the button and "Table"; `AppShell { Text("Table") }` renders "App", "Nav" and "Table", no toolbar and no diagnostic. |

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.26.18 | 2026-12-16 | as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.19.15 | 2026-11-29 | as built (#78): the listing's markup and a comment for nothing visible (C2), the element's redefinition warning at 1:1 (C5), what a library block reports and its log label (C7), the source attribute (C8); new C10 the element's diagnostics, C11 re-rendering on change, C12 a library block's imports resolve as the importing block's; TC-1 and TC-2 name their tests |
| 0.19.14 | 2026-11-29 | as built (#77): C1 the first non-empty segment, .mockitdown dropped from a single segment; C2 the identifier form; C4 a variable shadows a library, the unknown view named L.Name; C6 different structs only, first-import order, the unknown view; C9 (new) a file imported again joins another library; C10 (new) a bare L.Name as a value stays an enum case; TC-1 as tested; as built (#77): TC-1 imports ./b so that b shares a's library (R-IMP-007.C1); as built (#77): TC-1 automated in test_libraries.py and libraries.test.ts |
| 0.19.13 | 2026-11-29 | as built (#76): TC-1 names the render order, the nested and forwarded slots, the self-embedding cases, diag-template-slots and the TypeScript tests |
| 0.19.12 | 2026-11-29 | as built (#75): C4 lists both forms of every candidate and says why nothing was tried; C9 an unreadable candidate ends the search; C11 (new) imports inside a fetched file resolve beside its URL, file: targets are local paths; TC-1 names ImportMapTests, its hand-written messages and the conformance cases |
| 0.12.11 | 2026-11-27 | re-checked against R-MDX-003: unaffected (#81) |
| 0.12.8 | 2026-11-27 | test cases backfilled: every C clause verified by a TC naming its tests (#57) |
| 0.12.0 | 2026-11-27 | SRC-19: import map replaces import_paths; library names and qualified references; page library blocks; templates with slots; User guide |
| 0.2.0 | 2026-11-24 | Page created |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.19.15 | 2026-11-29 | as built (#78): the listing's markup and a comment for nothing visible (C2), the element's redefinition warning at 1:1 (C5), what a library block reports and its log label (C7), the source attribute (C8); new C10 the element's diagnostics, C11 re-rendering on change, C12 a library block's imports resolve as the importing block's; TC-1 and TC-2 name their tests |
| 0.19.14 | 2026-11-29 | as built (#77): C1 the first non-empty segment, .mockitdown dropped from a single segment; C2 the identifier form; C4 a variable shadows a library, the unknown view named L.Name; C6 different structs only, first-import order, the unknown view; C9 (new) a file imported again joins another library; C10 (new) a bare L.Name as a value stays an enum case; TC-1 as tested; as built (#77): TC-1 imports ./b so that b shares a's library (R-IMP-007.C1); as built (#77): TC-1 automated in test_libraries.py and libraries.test.ts |
| 0.19.13 | 2026-11-29 | as built (#76): TC-1 names the render order, the nested and forwarded slots, the self-embedding cases, diag-template-slots and the TypeScript tests |
| 0.19.12 | 2026-11-29 | as built (#75): C4 lists both forms of every candidate and says why nothing was tried; C9 an unreadable candidate ends the search; C11 (new) imports inside a fetched file resolve beside its URL, file: targets are local paths; TC-1 names ImportMapTests, its hand-written messages and the conformance cases |
| 0.12.11 | 2026-11-27 | re-checked against R-MDX-003: unaffected (#81) |
| 0.12.8 | 2026-11-27 | test cases backfilled: every C clause verified by a TC naming its tests (#57) |
| 0.12.0 | 2026-11-27 | SRC-19: import map replaces import_paths; library names and qualified references; page library blocks; templates with slots; User guide |
| 0.2.0 | 2026-11-24 | Page created |
