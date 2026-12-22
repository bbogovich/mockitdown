---
title: Evaluation
impl_version: 0.3.246
status: draft
updated: 2026-12-21
page_id: IMPL.EVAL
---

# Evaluation

Realizes **A-EVAL-1**; requirements R-EVAL-001 – R-EVAL-011, R-PACK-005, R-IMP-001 – R-IMP-007, R-IMP-009.

## `Evaluator` — `evaluate.py`

`Evaluator(registry, diagnostics, default_pack=, pack_override=, imports=ImportContext(...))`
evaluates one `Module` into a `Screen` (M-VIEW-3). Its parts are modules of their own, one for one with the
TypeScript core's except `core/builtins.ts` (last row), and none of them imports `evaluate.py`:

| Module | TypeScript | What |
|---|---|---|
| `env.py` | `core/env.ts` | `Env`, `ImportContext`, `MAX_DEPTH`, `MAX_ITERATIONS`, `ONCE_MODIFIERS`, `format_value`, `truthy` |
| `component_loader.py` | `core/component-loader.ts` | `ComponentLoader`, `ImportCache`: imported component files into their libraries |
| `struct_cycles.py` | `core/struct-cycles.ts` | `StructKey`, `struct_uses`, `struct_cycle`: self-embedding structs |
| `operators.py` | `core/operators.ts` | `binary_op`, `dotted_name`, `text_call`: pure value helpers |
| — (in `_call_value` and `_member_value`) | `core/builtins.ts` | `builtinMethod`, `isBuiltinMethod`, `builtinMember`, `NO_BUILTIN`: the string and sequence methods (`uppercased`, `lowercased`, `capitalized`, `contains`, `hasPrefix`, `hasSuffix`, `joined`) and the dictionary, string, sequence, tuple, enum and `self` members, as free functions over evaluated values; `Evaluator.callValue` and `memberValue` keep the dispatch and the diagnostics (#205) |

`mockitdown.evaluate` re-exports `Env`, `ImportContext`, `ImportCache`, `StructKey`, `MAX_DEPTH`, `MAX_ITERATIONS`,
`format_value` and `truthy`, so callers import them from there. The steps of `evaluate(module)`:

1. `_directives` reads `@Screen` arguments into `meta` (R-EVAL-010).
2. `_select_pack` applies the order fence/option `pack` → first `import <Module>` known to
   `PackRegistry.for_module` → `meta["pack"]` → `default_pack` (R-PACK-005).
3. `ComponentLoader.load(imports, base_dir, importing, block_source)` resolves `import "path"`
   (`_resolve_import` over the candidates of `imports.candidates`, each as written and with
   `.mockitdown`; below), names its library (`libraries.library_name`, below) and recurses into the
   imported file's imports with that library as `importing`; local files are parsed through the
   module-level `ImportCache` keyed by path and mtime, fetched ones on every load (R-IMP). `_loaded`
   (resolved location → module) is made per mockup, so a file is loaded once per mockup, cycles included
   (R-IMP-003.C2); imported again under another library name it only joins that library (`ComponentLoader._join`, once
   per location and library, R-IMP-007.C9). A component file's directives, module imports and top-level
   views take no effect, the views with one `import` warning (R-IMP-001). Tests: IT-34.
4. The block's own structs are declared last (`Libraries.declare`); a plain name finds them first
   (R-IMP-004.C2, R-IMP-007.C5).
5. `block(statements, Env())` evaluates statements to views.

**Import resolution** — `imports.py` (R-IMP-002). `ImportContext(imports, base_dir)` holds the import
map, its targets made tuples by `normalize_map` (which raises `ImportMapError` on a malformed map), and
the block's directory (`source_path.parent`, or None). `candidates(path, importing_dir, imports)`:

| Path | Candidates |
|---|---|
| absolute | the path (C1) |
| `./…`, `../…` | beside the importing file; none without one (`tried nothing: no importing file is known`, C2) |
| any other | beside the importing file when known, then each target of the longest matching key (`match`): a `…/` key joins the rest of the path to the target, `""` the whole path, an exact key is the target itself; none: `tried nothing: no import map key matches` (C6, C7, C8) |

A target is a `Path` relative to the working directory, a `file:` URL made a `Path`, or an `http(s)` URL
kept as text and joined with `urljoin`. `fetch(url)` reads an `http(s)` candidate with `urllib.request`
(10 s timeout): 404 is a missing candidate, any other failure `OSError`, reported as `cannot read import`
and ending the search (C9). A missing import lists every candidate tried, both forms, in order (C4). A
resolved file's directory (`directory`: its parent, or the URL's directory) is the importing directory of
its own imports. `api.evaluate` passes `RenderOptions.imports`, empty by default (C10).

**Library blocks of the page** (R-IMP-008). `ImportContext.libraries` is the render option `libraries`
(name → source). `ComponentLoader._resolve_import` answers `import "#name"` from it alone (`imports.is_page_library`,
`page_library`), its location the path itself (`#cards`), parsed with that as the diagnostics' source; a
name it lacks is `imports.missing_message`'s "no library block '#cards' earlier on this page" (C3, C4).
`imports.nested_directory` makes a library block's own imports resolve where the importing block's do
(C12). `Evaluator.load_library(module, name)` loads a library block's imports into its library, for
`api.check_library`, which the fence calls to report a library block's own diagnostics (C7).

**Scopes** are `Env` objects chained by `parent`. `block` creates a child scope per block;
`_instantiate` creates a fresh `Env()` for a struct body (caller variables invisible, R-EVAL-005.C6)
whose `library` is the library the struct was found in (`None` for the block's own); child scopes
inherit it, and a closure the caller passed keeps the caller's scope, so its names resolve as the
caller's (R-IMP-007.C5).

## Libraries — `libraries.py`

R-IMP-007, R-IMP-004 (TypeScript `core/libraries.ts`, the same functions in camel case).
`library_name(path, alias, importing, block_source)` is C1's rule: the alias; `#name`; for `./` and
`../` the importing file's library, or for the block its source file's base name without extension
(`docs/guide/page.md` → `page`); otherwise the first non-empty path segment without a leading `@`, and
without `.mockitdown` when it is the only segment (`kpi.mockitdown` → `kpi`, so both spellings of one
file name one library). `is_identifier` is the lexer's identifier form; a name that is not one is
warned about once per import (C2) and stays a library key nobody can write qualified, so its structs
are reachable only unqualified.

`Libraries` holds the block's structs (`local`) and, in the order of their first import (`open`), each
library's structs by name. `put(library, decl)` replaces a struct of the same name in that library and
returns whether another file's was replaced, which `_join` reports as "struct S from <file> replaces an
earlier definition" (R-IMP-004.C1); different libraries never replace one another (C4).
`resolve(name, library)` is C5: `local`, then the calling struct's library, then the one library
declaring it; when several libraries hold different structs of that name it returns their names and
`_call_view` reports C6's `import` error with an `unknown` view (a file joined to two libraries holds
the same struct in both, which is not ambiguous). `known(name)` says whether any struct has the name,
which is what the view-versus-value tests ask.

**Qualified names** — `_qualified(node, env)` returns `(L, Name)` for a member `L.Name` on a
non-binding identifier that names a loaded library and is not a variable in scope (a `let acme` or a
closure parameter shadows the library, as a Swift local shadows a module). `views` asks it before the
dotted-name test and the modifier call (a call, or a bare `L.Name`, where views are expected), and so do
`_call_value` (a call in a value position) and `_is_view_expr` (so `acme.Card().padding()` is a modifier
chain on a view); `_member_value` does not, so a bare `Font.title` in an argument stays an enum case
(C10). `_call_qualified` instantiates the struct or reports "library 'L' has no component 'Name'"
(`unknown`) with an `unknown` view `L.Name` holding the trailing closure's views (C4).
`_instantiate(decl, call, env, library, recorded)` records `recorded` among the used components:
`acme.Card` for a qualified call, the name as written otherwise (C8); `data-component` stays the
struct's own name (R-EVAL-005.C9). With dotted element names: a loaded library `Badge` makes
`Badge.Ribbon(…)` its struct `Ribbon` (or C4's error) ahead of the pack's `BadgeRibbon`; without such a
library `dotted_name` is unchanged (R-EVAL-003.C9). Tests: IT-82.

## Views versus values

Two mutually recursive entry points:

- `views(expr, env)` — where a view is expected: calls go to `_call_view` (ForEach → struct →
  variable → pack element → unknown) or `_apply_modifier` for member calls; literals become `Text`.
  A member call whose callee is a qualified name `L.Name` goes to `_call_qualified`, one whose callee
  is a dotted name to `_call_view` (below).

## Dotted element names — `dotted_name`

`Badge.Ribbon("New")` parses as a call on a member callee (R-LANG-007.C8; the parser needed no change).
`dotted_name(callee, env)` in `operators.py` (TypeScript: `dottedName` in `operators.ts`) returns the
dotted name `Badge.Ribbon` when the callee is a chain of members on an identifier, every part begins
with an uppercase letter (`str.isupper` on the first character; `/^\p{Lu}/u`), the first part is not
`Color` and not a variable in scope, and the identifier is no `$binding`; otherwise `None`, and the
call stays a modifier call (`let Badge = "x"` then `Badge.Ribbon("New")` warns "unknown modifier
.Ribbon() is ignored"). `views` then calls `_call_view(joined, call, env, written=dotted)`: C1's order
for the joined name `BadgeRibbon` (ForEach, struct, variable, pack element), an element view renamed
to the dotted name (so `data-el="Badge.Ribbon"`), or the C2 error and an `unknown` view under the
dotted name; a struct `CardMeta` gives its own views (R-EVAL-003.C9, C10). `_is_view_expr` answers
for a dotted call by whether its joined name resolves, and `_call_value` makes a resolving dotted
call a `ViewList`, so `let r = Badge.Ribbon("New")` and `Badge.Ribbon("New").padding()` work; an
unresolved dotted call in a value position stays an `EnumValue` as before. Edit mode needs nothing
new: `syntax/nodes.py` (and `tree.ts`) already made a dotted call one view node. Packs keep their
joined names. Tests: IT-73.
- `value(expr, env)` — where a value is expected: literals, collections, enum values, members
  (`_member_value`), calls (`_call_value`: `.constant(x)`, view calls → `ViewList`, unknown callees
  → `CallValue`), operators (`_binary`: `&&` and `||` itself, the others through
  `operators.binary_op`, whose error it reports), ranges and subscripts. `format_value` writes floats with
  `%g` (six significant digits) — the TypeScript `formatG` matches it — and a range with a float
  bound is the list of its two bounds (R-EVAL-008.C2, C7).

Closures are captured as `Thunk(closure, env)` and run only where views are expected
(`run_thunk`, which also binds closure parameters and destructures tuples for `ForEach`).

## Elements, structs, modifiers

- `_element_view` builds a `View` (M-VIEW-1) from the element's `default_attrs`, labelled
  arguments, positional `params`, trailing closures (children and slots) and closure/view-valued
  arguments (slots); action closures are dropped (R-EVAL-004). Labels and the parameter name of a
  positional argument go through the same `attrs` maps, element first, then pack (R-PACK-011.C1,
  C3; `labelFor` in `evaluate.ts`).
- Labelled arguments are bound first; the positional ones are collected and then fill, in order, the `params`
  whose attribute (after the renames) no label set (R-EVAL-004.C2, C14, #259). A positional argument within
  the number of `params` with no parameter left is dropped with the `argument` warning "argument <n> of
  <Element> is dropped in pack '<id>': a labelled argument gives its parameter", at the value's location, unless
  the label set its own parameter to an equal value (Python `==`, TypeScript `pyEq`) (C15). Before #259 the
  positional arguments were bound after the labels and replaced them silently: `Alert("Heads up", message: …)`
  lost its message in apple2-desktop, bootstrap, irix, lisa, mac-classic and mui. Two labels the aliases send
  to one attribute (mac-classic's `title:` and `message:`) still meet silently; the last wins.
- First `_number_stepper(el, call, values)` (TypeScript `numberStepper`) may swap the element definition: where the
  pack's element has role `steps` and the lineage holds one of the same name with role `stepper`, a call with a text, or
  with only `label:` or `value:`, is bound to that one (R-EVAL-004.C13). The argument values are therefore evaluated
  before any is bound, once each. The view's `element` is the inherited definition; the design tools, which look an
  element up by name, still describe it as a row of steps (the inspector shows `value:` without a type).
- Before binding a labelled argument, `_understood(el, arg, val)` decides whether anything reads it
  (R-EVAL-004.C7, #32): the element's `params` or `defaults`, an alias of the element (`el.attrs`) or of
  its pack (`pack.attrs`), a name the element's `types` gives a type (`ElementDef.typed`, R-PACK-017.C3,
  #33), `roles.reads(el.role)` (the keys of the common `params` of `roles.json` plus the role's own,
  loaded by `roles.py`), an action label (`_ACTION_LABELS`), a `Thunk` or `ViewList` value, or a
  binding (`Ident.binding`, set by the parser for `$name`). Otherwise it warns
  `'<label>' is not understood by <Element> in pack '<id>'` with code `argument` at the label
  (`Arg.loc`, the label token's location) and binds the argument as before, so rendering is unchanged.
  A role without `params` (and, in TypeScript, no role rules loaded) warns nothing. TypeScript:
  `understood`, `ACTION_LABELS` in `evaluate.ts`, `roleReads` in `roles.ts`, `ElementDef.types`, `Arg.loc` and
  `Ident.binding` in `syntax/ast.ts`. Warnings come in argument order, before the element's children
  are evaluated, alike in both variants.
- `_instantiate` first asks `_cycle(key)` whether the struct reaches itself (R-EVAL-005.C10): an
  iterative depth-first search over the struct-use graph, whose nodes are `(library, name)` keys
  (`StructKey`; `None` for the block's own; TypeScript a JSON string of the pair) and whose edges
  `struct_uses(libraries, key)` collects from the body, computed properties and property defaults (every branch,
  closures included; a bare name that is one of the struct's own properties is not an edge). Each name
  is resolved as it would be inside that struct (`Libraries.resolve` with the struct's library, a
  qualified `L.Name` through `Libraries.qualified`), so `acme.Loop` calling `acme.Loop()` is a cycle
  and contoso's `Card` calling `acme.Card()` is not; the message names the structs by name. The answer is memoized per
  evaluator, so per screen; a cyclic struct reports "struct S uses itself (S → T → S)" once
  (`_cycles_reported`) at its first use and yields no views, without binding its arguments. Then it
  guards depth with `MAX_DEPTH = 48` ("struct S nests too deeply", C11, now only reachable by a chain
  of distinct structs), binds struct arguments as in R-EVAL-005, and tags root views with
  `component`. The search is `struct_cycle` in `struct_cycles.py` (TypeScript: `structUses` and `structCycle` in
  `struct-cycles.ts`), pure functions over the `Libraries`; `Evaluator._cycle` memoizes it and `_cycles_reported`
  stays in the evaluator.
- **Components as templates** — `slots.py` (R-IMP-009, R-EVAL-005.C2; TypeScript `core/slots.ts`). A
  struct's slots are its view-typed, stored properties (`is_slot`: `Property.is_view`, not `computed`).
  `trailing_slot(props, bound)` picks the slot the unlabelled trailing closure fills among those no
  labelled argument bound: `content`, else the first without a default, else the first; `None` keeps
  the warning "struct S has no view property for a trailing closure". `is_view_argument(prop, value)`
  says a labelled argument that is not a closure binds a slot: `_instantiate` then binds
  `ViewList(self.views(value, env))`, the argument evaluated as a view expression in the caller's scope
  (a string literal becomes a `Text`, a forwarded slot variable its views, `nil` none). A labelled
  closure stays a `Thunk` over the caller's scope. Unfilled slots go through the ordinary property
  loop: a default is evaluated in the struct scope after the properties before it, an optional slot
  (`Property.is_optional_view`, a type ending in `?`) is `None` and renders nothing with no
  diagnostic. Self-embedding is unaffected: slot defaults and the struct's own calls are edges of
  `struct_uses`, while a slot the caller fills is caller code, evaluated in the caller's scope and
  bounded by its finite source. `syntax/ast.py` `_bare_type` drops one trailing `?` and enclosing
  parentheses before the view-type test (R-LANG-004.C6; TypeScript `bareType` in `syntax/ast.ts`).
- `_for_each` normalises the data (count, list, dict items, string), truncates at
  `MAX_ITERATIONS = 500`.
- `_apply_modifier` resolves the modifier against the pack's `modifiers` map, then
  `vocabulary.RENDERED`, then `vocabulary.IGNORED` (R-EVAL-009). Mapped modifiers write
  `view.attrs[attr]`; rendered ones append a `Modifier` (M-VIEW-2). A pack modifier with `roles` (`datePickerStyle`: `["datepicker"]`) is applied by
  `inherit.apply_style` (TypeScript `applyStyle` in `core/inherit.ts`): on the view itself when its role is listed or
  when it has no descendants, otherwise on every descendant of a listed role that has no value of its own, so a style
  written on a container reaches its pickers as in SwiftUI and an inner one wins (R-PACK-009.C2, #216).

## Vocabulary — `vocabulary.py`

`RENDERED` (modifiers the renderer interprets), `IGNORED` (behaviour-only SwiftUI modifiers) and
`NEUTRAL_MODULES` (imports that select no pack), frozensets loaded from the packaged
`vocabulary.json` (`rendered`, `ignored`, `neutral_modules`), a copy of
`shared/language/vocabulary.json` (R-REPO-002.C4). Adding a rendered modifier requires a style
builder or renderer handler and a specification change (R-EVAL-009.C4).

## Known debt

None open; the deviations #1 and #2 recorded on the [overview](index.md#known-debt-and-deviations)
were fixed in 0.1.1.

Tests: `tests/test_render.py` (`EvaluateRenderTests`); unknown labels: `tests/test_unknown_labels.py`
and `typescript/tests/unit/unknown-labels.test.ts` (IT-60), conformance case `diag-unknown-label`.

## Unknown labelled arguments: what was fixed to keep the shipped content clean

R-EVAL-004.C10 holds the patterns, the reference samples and the example site to no such warning.
Where they relied on a label being dropped, the fix went where the label belonged:

| Where | Label | Fix |
|---|---|---|
| carbon, mui, sapui5 `Link`; tailwind `Link` | `destination:` (the core `Link`'s second param) | element alias to `href` (tailwind: `url`) |
| swiftui `ShareLink` | `item:` | element alias to `url` |
| mui `Stepper` (role `steps`) | `value:` (the core `Stepper`'s) | element alias to `activeStep`, as prime's `value` → `current`; without steps the call is the core's number stepper since #181 (C13) |
| patterns chat, list-detail, mail-client, wizard | `Row(…, subtitle:, detail:, avatar:)` | `ListItem(…)`: antd's and bootstrap's `Row` is a grid row, prime's a table row |
| example site (prime, swiftui, vuetify pages, vuetify components) | `badge:` on a menu item, `selection:` on ColorPicker, `fluid:`, `chips:`, `lines:` on VList, `destructive:` on VListItem, `hideDetails:` on VSwitch | removed (they never had an effect); `VDivider(inset: true)` became `variant: "inset"` |
| conformance `lang-colors` | `Color(red:green:blue:)` | kept: the case now expects the three warnings (the RGB form is not rendered) |
| edit corpus `set-name-chain` | `role:` after renaming to `Link` | the case renames to `MenuItem`, whose role reads `role` (R-EDIT-002.C17) |


## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Page written |
| 0.1.1 | 2026-11-24 | Debt #1, #2 fixed |
| 0.3.2 | 2026-11-25 | Vocabulary loaded from shared/language/vocabulary.json (#1) |
| 0.3.9 | 2026-11-25 | Positional arguments take their parameter's `attrs` alias (R-PACK-011.C3, #8) |
| 0.3.26 | 2026-11-27 | Import loading per mockup described; the unreachable `unsupported statement` error carries code `view` (R-DIAG-001.C1); IT-34 (#57) |
| 0.3.27 | 2026-11-27 | Float formatting and continuous ranges described (R-EVAL-008 as built); IT-36 (#58) |
| 0.3.38 | 2026-11-28 | Self-embedding structs rejected by cycle detection before expansion; the depth limit kept as a backstop (R-EVAL-005.C10, C11); IT-50 (#84) |
| 0.3.48 | 2026-11-28 | Unknown labelled arguments warned in both variants (`_understood`, `roles.py`, `Arg.loc`, `Ident.binding`); the fixes that keep the shipped content clean; IT-60 (#32) |
| 0.3.49 | 2026-11-28 | The labels come from the `params` keys; a label an element's `types` names is understood (#33) |
| 0.3.61 | 2026-11-28 | Dotted element names (`_dotted`, `dottedName`): `Badge.Ribbon(…)` calls `BadgeRibbon` and keeps its name; IT-73 (#45) |
| 0.3.102 | 2026-11-29 | Components as templates: `slots.py` (`is_slot`, `trailing_slot`, `is_view_argument`), labelled view arguments bound as view expressions, optional view types (R-IMP-009, R-EVAL-005.C2, R-LANG-004.C6); IT-81 (#76) |
| 0.3.103 | 2026-11-29 | Libraries: `libraries.py` (`library_name`, `Libraries`), qualified `L.Name` before dotted names, unqualified resolution with the struct's library in `Env.library`, the ambiguity error, self-embedding over `(library, name)` keys (R-IMP-007, R-IMP-004, R-EVAL-003.C1, C9, R-EVAL-005.C10); IT-82 (#77) |
| 0.3.104 | 2026-11-29 | Library blocks of the page: `import "#name"` from `ImportContext.libraries`, `missing_message`, `nested_directory`, `load_library` (R-IMP-008) (#78) |
| 0.3.126 | 2026-12-14 | `evaluate.py` split into `env.py`, `component_loader.py`, `struct_cycles.py` and `operators.py`, parallel to the TypeScript core; the names importable from `mockitdown.evaluate` unchanged (#153) |
| 0.3.174 | 2026-12-15 | `_number_stepper`, `numberStepper`: the core's number stepper where a pack's `Stepper` is a row of steps (R-EVAL-004.C13, #181) |
| 0.3.190 | 2026-12-15 | The built-in string and sequence methods and the member lookups moved from `Evaluator` into `core/builtins.ts`; `evaluate.ts` 821 to 790 lines; behaviour unchanged (#205) |
| 0.3.209 | 2026-12-16 | `inherit.py`, `inherit.ts`: a modifier with `roles` reaches the descendants of those roles (R-PACK-009.C2, #216) |
| 0.3.246 | 2026-12-21 | `_element_view`, `elementView`: labelled arguments first, positional ones fill the free `params`, a positional argument left over dropped and warned (R-EVAL-004.C2, C14, C15, #259) |
