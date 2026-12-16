---
title: "Diagnostics"
spec_version: 0.26.13
status: draft
updated: 2026-12-15
page_id: DIAG.1
---

# Diagnostics

How problems are located, collected, coded and shown.

### R-DIAG-001 — Diagnostic content

The format is the same in the page, the build log and the CLI, so a message can be searched for
anywhere.

**R-DIAG-001.TC-1 — Diagnostic content and printed form**

Python unit tests `python/tests/test_diagnostics.py` `ContentTests`: severities are exactly `error` and
`warning`; a default location is line and column 0 with no file; an unknown element reports severity,
message, code `unknown` and its line and column; a component file's ignored view carries the file's
resolved name and its line (C1). `str()` gives `error [unknown] at line 3:5: m`, `warning [icon] at
a.mockitdown:2:9: m`, the file name alone or `?` without a line, and no code part when the code is empty;
rendered unknown icons and elements print in that form (C2, V1). An unknown element and a syntax error
are errors; an unknown modifier, an unknown icon, an unknown directive and a missing image are warnings
(C3).

**Realizes.** F-12

| | Statement |
|---|---|
| C1 | Every diagnostic MUST carry a severity (`error` or `warning`), a message, a location (line and column, 1-based, and the source file name when the problem is in a file; zero when unknown) and a code. |
| C2 | A diagnostic MUST print as `<severity> [<code>] at <where>: <message>`, where `<where>` is `line L:C`, or `<file>:L:C` for a file, or the file name or `?` when no line is known; the code part MUST be omitted when empty. |
| C3 | Errors MUST mean the mockup is wrong (it does not show what was written); warnings MUST mean something was ignored or approximated. |
| V1 | An unknown element in a fenced block prints `error [unknown] at line 3:5: …`; an unknown icon prints `warning [icon] at line 2:9: unknown icon 'xyzzy'`. |

---

### R-DIAG-002 — Collecting diagnostics

One collector per rendering means one bad element never hides another, and repeated problems are
reported once.

**R-DIAG-002.TC-1 — One ordered, de-duplicated collector**

Python unit tests `python/tests/test_diagnostics.py` `CollectorTests`: rendering a block with an unknown
element, an unknown modifier and a missing image prints nothing on standard output or error and returns
the three diagnostics in stage order (evaluation, then rendering); `evaluate` returns its collector; a
syntax error is raised by `parse` as `MockitdownSyntaxError` with code `syntax`, and `evaluate` reports it
in the collector with no screen (C1). The collector keeps the order reported and drops a diagnostic equal
in severity, message and location to an earlier one, whatever its code, through `add` and `extend` (C2);
an unknown icon inside `ForEach(1...5)` is reported once (C2, V1).

**Realizes.** F-12

| | Statement |
|---|---|
| C1 | Every stage MUST report problems to one diagnostics collector per rendering and MUST NOT print or raise them, except that a syntax error is raised (R-LANG-009). |
| C2 | The collector MUST keep diagnostics in the order reported and MUST drop a diagnostic equal in severity, message and location to an earlier one. |
| V1 | An unknown icon used in a `ForEach` over five items is reported once. |

---

### R-DIAG-003 — Diagnostic codes

Codes let tools filter diagnostics (`check --json`) without parsing messages. The
[Diagnostics](diagnostics.md) page lists each code with its severity and typical message.

`argument` also covers a labelled argument that an element does not understand (R-EVAL-004.C9), a
warning.

**R-DIAG-003.TC-1 — Every diagnostic uses a listed code**

Python unit tests `python/tests/test_diagnostics.py` `CodeTests`: an AST scan of `python/src/mockitdown`
finds every diagnostic created (`error`, `warning`, `add`, `Diagnostic(…)`) with a literal code from the
list of C1; every diagnostic in the conformance corpus (`shared/conformance/*.diag.json`, which both
variants must reproduce) has a listed code; sources triggering `syntax`, `empty`, `directive`, `pack`,
`import`, `unknown`, `modifier`, `icon`, `asset` and `appearance` report exactly that code (C1, V1). The
test's list is the clause's, so a new code fails the scan until the specification lists it (C2).

**Realizes.** F-12

| | Statement |
|---|---|
| C1 | Diagnostics MUST use these codes: `syntax` (lexing or parsing), `empty` (no views), `directive` (unknown directive), `pack` (pack selection or loading), `import` (component files), `unknown` (unknown element, view or name), `view` (an expression that is not a view), `foreach`, `recursion`, `argument` (struct arguments, and labelled arguments an element does not understand), `struct` (struct without body), `modifier` (unknown modifier, invalid class name), `value` (value evaluation), `role` (pack element with an unknown role), `icon`, `asset`, `device`, `appearance`, `chrome`, `chart` (a chart with no data), `fence` (fence attributes) and `platform` (a platform the pack does not name, R-PACK-047.C4). |
| C2 | Adding a code MUST be a change to this specification. |
| V1 | Every diagnostic produced by the test suite has one of the listed codes. |

---

### R-DIAG-004 — The error box

The box is styled by the page stylesheet, independent of any pack, so it is legible on any site.

**R-DIAG-004.TC-1 — The error box**

Python unit tests `python/tests/test_diagnostics.py` `ErrorBoxTests`: a block with one unknown element
and one unknown modifier starts with `div.mkd-error[role=alert]`, its `div.mkd-error__title` reading
`mockitdown: 1 error` and one escaped list item, before the figure (C1, C2, C3, V1); with `show_warnings`
the same title and two items, and a block with only a warning is titled `mockitdown: warnings` (C2, C3,
V1); two unknown elements give `mockitdown: 2 errors` (C2). A clean block, and a block with only warnings
when they are not shown, starts with the figure and has no box (C4).

**Realizes.** F-12

| | Statement |
|---|---|
| C1 | When a rendering has errors, the library API MUST place before the figure a `div.mkd-error[role=alert]` holding `div.mkd-error__title` and a list with one item per shown diagnostic. |
| C2 | The title MUST read `mockitdown: 1 error` or `mockitdown: N errors`, or `mockitdown: warnings` when only warnings are shown. |
| C3 | The box MUST list the errors, and also the warnings when `show_warnings` is on. |
| C4 | When there are no errors and warnings are not shown, the library API MUST NOT emit the box. |
| V1 | A block with one unknown element and one unknown modifier shows a box titled `mockitdown: 1 error` with one item (two with `show_warnings`). |

---

### R-DIAG-005 — Syntax errors and partial rendering

A syntax error leaves no tree to render; any other error leaves a tree with a hole, which is
drawn.

**R-DIAG-005.TC-1 — Syntax error renders the error block**

Automated by `tests/test_render.py::EvaluateRenderTests::test_syntax_error_renders_error_block`.

**R-DIAG-005.TC-2 — Errors with the figure**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2: conformance `diag-errors-shown` (errors above the figure with the rest rendered) and `python/tests/test_diagnostics.py` `ErrorBoxTests.box_before_the_figure`.

**Realizes.** F-12

| | Statement |
|---|---|
| C1 | When the source has a syntax error, the library API MUST return the error box as the whole HTML, with no figure and an empty pack list. |
| C2 | When the source parses but has other errors, the library API MUST return the error box followed by the complete figure, with unknown elements as placeholders (R-REND-008). |
| V1 | `Text(` renders only an error box; `VStack { Foo() }` renders an error box and a figure containing an `mkd-unknown` placeholder. |

## Diagnostic codes

| Code | Severity | Typical message | Requirement |
|---|---|---|---|
| `syntax` | error | expected ',' or ')' in an argument list · unterminated string literal · missing '}' | R-LANG-009 |
| `empty` | warning | the mockup has no views | R-EVAL-002 |
| `directive` | warning | unknown directive @Foo | R-EVAL-010 |
| `pack` | warning / error | import X names no known pack · import X selects pack 'b', but 'a' is already selected · unknown pack 'x' | R-PACK-005 |
| `import` | error / warning | cannot find import 'x' (searched …) · cannot read import · struct S from f replaces an earlier definition · top-level views in an imported file are ignored | R-IMP |
| `unknown` | error | 'Foo' is not an element of pack 'p' and no struct of that name is declared or imported · unknown view or variable · unknown name | R-EVAL-003, R-EVAL-008 |
| `view` | error | this expression does not produce a view · a T value is not a view | R-EVAL-003 |
| `foreach` | error / warning | ForEach needs a content closure · ForEach needs an array, a range or a count · ForEach truncated to 500 items | R-EVAL-006 |
| `recursion` | error | struct S uses itself (S → T → S) · struct S nests too deeply | R-EVAL-005 |
| `argument` | error / warning | missing argument 'x' for struct S · struct S has no property 'x' · too many arguments | R-EVAL-005 |
| `struct` | error | struct S has no `var body: some View { … }` | R-EVAL-005 |
| `modifier` | warning | unknown modifier .x() is ignored · invalid class name | R-EVAL-009, R-REND-004 |
| `value` | error | a range needs integer bounds · subscript out of range · value has no member 'x' · cannot apply '-' to these values | R-EVAL-008 |
| `role` | error | pack 'p': element 'X' has unknown role 'r' | R-PACK-004 |
| `icon` | warning | unknown icon 'x' | R-ASSET-005 |
| `asset` | warning | asset 'x' not found (searched …) · unsupported asset scheme · only data:image/… URIs are accepted · over the embed limit; linked instead | R-ASSET |
| `device` | warning | unknown device 'x'; using desktop | R-DEV-002 |
| `appearance` | warning | unknown appearance 'x'; using light | R-APP-001 |
| `chrome` | warning | unknown chrome 'x' | R-DEV-005 |
| `platform` | warning | unknown platform 'x'; ignored (known: …) · (pack 'p' has no platforms) | R-PACK-047 |
| `fence` | error | unknown fence option 'x' · fence option width='a' is not a valid int · appearance must be one of … | R-MDX-003 |

## Where diagnostics appear

| Context | Errors | Warnings |
|---|---|---|
| Site page | error box above the figure; build log at ERROR; strict mode fails the build | build log at WARNING; error box only with `show_warnings` |
| `mockitdown render` | standard error; exit 1 | standard error |
| `mockitdown check` | standard output (or JSON); exit 1 | standard output (or JSON) |
| Library API | `RenderResult.diagnostics`, `.errors`; error box in `.html` | `RenderResult.diagnostics` |

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.26.13 | 2026-12-15 | `platform`: a platform the pack does not name (R-PACK-047.C4, #193) |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.13.1 | 2026-11-28 | `recursion`: the self-use message (R-EVAL-005.C10), the depth message without "(recursive?)" (#84) |
| 0.12.8 | 2026-11-27 | test cases backfilled: every C clause verified by a TC naming its tests (#57) |
| 0.10.0 | 2026-11-26 | code argument also covers labelled arguments an element does not understand: C1 (ING-1) |
| 0.8.3 | 2026-11-25 | as built (#9): diagnostic code chart (a chart with no data, R-REND-012.C7) |
| 0.2.0 | 2026-11-24 | Page created |
| 0.12.8 | 2026-11-27 | test cases backfilled: every C clause verified by a TC naming its tests (#57) |
| 0.10.0 | 2026-11-26 | code argument also covers labelled arguments an element does not understand: C1 (ING-1) |
| 0.8.3 | 2026-11-25 | as built (#9): diagnostic code chart (a chart with no data, R-REND-012.C7) |
| 0.2.0 | 2026-11-24 | Page created |
