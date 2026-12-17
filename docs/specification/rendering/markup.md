---
title: "Rendering: markup"
spec_version: 0.27.1
status: draft
updated: 2026-12-16
page_id: REND.1
---

# Rendering: markup

The HTML a mockup renders to: the figure, role markup, attributes, modifier styles, text, safety, determinism, placeholders, presentations and the Elements table. Each role's parts and attributes are in the [Role catalogue](roles.md); what pack authors may rely on is summarised in the [Markup and CSS contract](css-contract.md).

### R-REND-001 — Figure structure

The figure is the stable outer contract: documentation themes, tests and pack CSS rely on these
classes. The markup is described in full, with an annotated example, on the [Markup](markup.md)
page and in the [Markup and CSS contract](css-contract.md).

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-REND-001.TC-1 — Figure, stage, cells, frames and caption**

Python unit tests `python/tests/test_markup.py` `FigureStructureTests`: the figure's classes, `role`, `aria-label` (title, else id, else
"<pack name> mockup") and data attributes (C1); `appearance="both"` gives `data-count="2"`, two cells, frames light
and dark with `data-device`, `data-chrome` and the size, cell labels `Light` and `Dark` and the caption `S · T`; one
appearance gives one cell without a label, and `device="fit"` `data-fit="true"` without a size (C2, C3, C5, V1); a
SwiftUI phone with a sheet has the status chrome, one screen holding the views and then the presentation layer, and the
home indicator, in that order (C4); the caption shows whichever of id and title exists and nothing with neither or with
captions off (C6); the options' title and id win over `@Screen`'s (C7).

**Realizes.** F-8, F-9, F-10 · **Decisions.** ADR-1

| | Statement |
|---|---|
| C1 | The figure assembler MUST render a mockup as one `div.mkd-figure.mkd-pack-<id>` with `role="figure"`, an `aria-label` (the title, else the id, else "<pack name> mockup"), and `data-pack`, `data-device` and `data-appearance` attributes. |
| C2 | The figure MUST contain one `div.mkd-stage` with `data-count` equal to its number of cells, and one `div.mkd-cell` per rendered appearance (one, or two for `both`). |
| C3 | Each cell MUST contain one `div.mkd-frame` with `data-appearance` (`light`, `dark` or `auto`), `data-device` and `data-chrome`, and either `style="--mkd-w:<width>;--mkd-h:<height>"` in logical points or `data-fit="true"`. |
| C4 | Each frame MUST contain, in order, the top chrome (if any), one `div.mkd-screen` holding the rendered views followed by the presentation layers, and the bottom chrome (if any). |
| C5 | When the appearance is `both`, each cell MUST end with a `div.mkd-cell__label` reading `Light` or `Dark`. |
| C6 | When captions are enabled and the mockup has an id or a title, the figure MUST contain `div.mkd-caption` reading `<id> · <title>` (or whichever of the two exists). |
| C7 | The title MUST come from the `title` option, else `@Screen`'s title; the id from the `id` option, else `@Screen(id:)`. |
| V1 | Rendering `Text("x")` with `appearance="both" title="T" id="S"` yields a figure with two cells, two frames with `data-appearance` light and dark, two cell labels and the caption `S · T`. |

---

### R-REND-002 — Role markup

One markup for all packs is what makes packs data: a pack never generates HTML, it only restyles
the roles. The [Role catalogue](roles.md) lists each role with the attributes it reads.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

A few roles keep another root class (the role catalogue lists them): `icon` uses `mkd-symbol` because `mkd-icon` is every glyph's `svg`, and a table's root is the wrapper that scrolls it.

**R-REND-002.TC-1 — Role roots, components, parts, classes and the role catalogue**

Python unit tests `python/tests/test_markup.py` `RoleMarkupTests`: every `base` element renders a root of class `mkd-<role>` (or the root the
role catalogue names for `icon`, `table`, `tab`, `tablerow`, `toolbaritem`; `tablecolumn` draws none) with `data-el`
as written (C1, C2); a struct's body root carries `data-component` (C2); `Button("Save")` renders
`span.mkd-button[data-el=Button][role=button]` with `mkd-button__label` in every shipped pack, and a toggle, a slider
and a card emit the same part classes in base, SwiftUI, Fluent, Material UI and Windows 95 (C3, V1); `.class(…)`
classes follow the role class (C4); the renderer's roles are exactly the catalogue's, `base` maps the catalogue's
elements to each, and every part class the conformance corpus contains is listed for its role in
`python/tests/fixtures/role-catalogue.json`, the copy of the catalogue's table (C5).

**Realizes.** F-3, F-8 · **Decisions.** ADR-4

| | Statement |
|---|---|
| C1 | The renderer MUST render every view through its element's render role, and every role MUST produce a root element with the class `mkd-<role>`, except the roles the role catalogue gives another root (`icon`, `table`, `tab` outside a `TabView`, `tablerow`, `toolbaritem`) and `tablecolumn`, which draws nothing of its own. |
| C2 | The renderer MUST give each role's root element `data-el` set to the element name as written (`Button`, `InfoBar`), and `data-component` set to the component name when the view is the root of a struct's body. |
| C3 | The renderer MUST name a role's inner parts with BEM classes `mkd-<role>__<part>` (and, where a part has a variant, `mkd-<role>--<modifier>`), and these class names MUST be the same for every pack. |
| C4 | The renderer MUST append the classes given by `.class(…)` to the root element. |
| C5 | The set of roles and the parts and attributes each role emits MUST be as listed in the role catalogue; adding a role or a part is a change to this specification. |
| V1 | `Button("Save")` renders `<span class="mkd-button" data-el="Button" role="button">` with a `mkd-button__label` part in every pack. |

---

### R-REND-003 — Attributes on the markup

Pack CSS keys on these attributes — `.mkd-pack-fluent .mkd-button[data-variant="accent"]` — which
is how one element takes on a framework's variants, sizes and states. The allow-list pattern keeps
arbitrary text out of attribute selectors.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

`appearance` is not copied: a view's `data-appearance` would match the stylesheet's frame selectors (`.mkd-frame[data-appearance="dark"]`), so a field's `.appearance(.outline)` reaches the markup as its variant instead.

**R-REND-003.TC-1 — Data attributes on the root**

Python unit tests `python/tests/test_markup.py` `AttributeTests`: each attribute of C1 is copied to `data-<name>`; enum values by name,
numbers, and booleans as `true`/`false`; `appearance` is not copied; values with `<`, `"`, `;`, more than 40
characters or a list are dropped (C1); `state` gives `data-state`, `disabled` overrides it, `error` gives `error` only
without a state and only when not false or empty (C2); `selected` (C3); `.id`, `.ref` with two arguments and `.help`
(C4, V1); every data attribute the conformance corpus puts in a role's markup is common to every role or listed for
that role in the catalogue copy (C5).

**Realizes.** F-3, F-6, F-8

| | Statement |
|---|---|
| C1 | The renderer MUST copy the view attributes `variant`, `size`, `color`, `shape`, `density`, `elevation`, `placement`, `orientation`, `emphasis`, `design`, `severity`, `kind`, `labelStyle`, `position`, `level`, `side`, `withHandle`, `direction`, `labelPlacement` and `rowsPerPage` to `data-<name>` on the root element when the value is a string, number, boolean or enum value whose text matches `^[A-Za-z0-9_. -]{1,40}$`; booleans MUST be written `true`/`false` and enum values by name. |
| C2 | The renderer MUST set `data-state` to the `state` attribute's name; when `disabled` is truthy it MUST set `data-state="disabled"`, and otherwise when `error` is set and not false or empty and no state was given, `data-state="error"`. |
| C3 | When `selected` is truthy, the renderer MUST set `data-selected="true"`. |
| C4 | The renderer MUST set `data-mkd-id` from `.id(x)`, `data-ref` from `.ref(a, b, …)` (space-separated) and `title` from `.help(x)`. |
| C5 | A role MAY add role-specific `data-*` attributes; each MUST be listed in the role catalogue. |
| V1 | `Button("Delete").buttonStyle(.bordered).disabled(true).id("del")` renders `data-variant="bordered" data-state="disabled" data-mkd-id="del"`. |

---

### R-REND-004 — Modifier rendering

Modifiers are how SwiftUI code says "16 points of padding, title font, secondary colour". The style
builder turns them into inline CSS that uses the same frame unit and tokens as the packs, so the
result stays in proportion and follows light and dark mode.

**A `Color` view by its parts (#216).** `Color(red:green:blue:)`, with or without an opacity, was accepted as a style but drawn
as a view with a warning and the accent colour. The view and the style now read a colour the same way, so the view is drawn in that
colour without a warning (C6).

**R-REND-004.TC-1 — Modifiers become style and data**

Automated by `tests/test_render.py::EvaluateRenderTests::test_modifiers_become_style_and_data`.

**R-REND-004.TC-2 — Modifier styles by the corpus**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C4, C5, C6, C8: conformance `lang-fonts`, `lang-colors`, `lang-modifiers-layout`, `lang-stacks-spacing`, `shape-*`; `python/tests/test_layout.py`; `python/tests/test_pack_registry.py` (font aliases); `python/tests/test_diagnostics.py` (code `modifier`).

2. C6: `python/tests/test_swiftui_mac_details.py` `ColorByParts` and the conformance cases `lang-colors` and `swiftui-colours-styles`:
   `Color(red:green:blue:)` as a view, with and without an opacity, and as a `foregroundStyle`, is that colour, without a warning.

**R-REND-004.TC-3 — Colours that are not accepted; background content**

Automated by the conformance cases `lang-colour-not-accepted` (C7: `"red;background:url(x)"` and `"zzz"` emit no style, `#336699` does) and `overlay-background-content` (C9: `.background { … }` content stands in `mkd-overlay-host__under`, before `__base`), both variants, and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_colour_that_is_not_accepted_emits_no_style` and `test_background_content_stands_under_the_base`.

**Realizes.** F-2, F-8 · **Decisions.** ADR-7

| | Statement |
|---|---|
| C1 | The style builder MUST translate the rendered layout modifiers into inline styles: `padding` (default 16 points, with edge sets such as `.horizontal`), `frame` (width, height, min/max sizes, `.infinity`, alignment), `offset` and `zIndex`. |
| C2 | The style builder MUST express every length it emits as `calc(N * var(--u))` with N rounded to two decimals (`0` for zero), so inline lengths scale with the frame (R-DEV-004). |
| C3 | The style builder MUST translate typography modifiers: `font` to `data-font` set to a canonical font style (`display`, `largeTitle`, `title`, `title2`, `title3`, `headline`, `subheadline`, `body`, `callout`, `footnote`, `caption`, `caption2`, `overline`) or to an explicit size and weight for `.system(size:weight:)`; `fontWeight`, `bold`, `italic`, `underline`, `strikethrough`, `monospaced`, `fontDesign`, `multilineTextAlignment`, `textCase` and `lineLimit` to the corresponding CSS. |
| C4 | The style builder MUST resolve a font style name through the pack's `fonts` aliases, then the built-in aliases (for example `h4` → `title2`, `body2` → `callout`, `titleMedium` → `headline`). |
| C5 | The style builder MUST translate `foregroundStyle`, `foregroundColor`, `background`, `tint`, `accentColor`, `fill` and `stroke` to colours, `opacity`, `cornerRadius`, `clipShape`, `shadow` and `border` to the corresponding CSS, and `hidden` to `visibility: hidden`. |
| C6 | The style builder MUST accept as colours only: the named colours (`red`, `orange`, `yellow`, `green`, `mint`, `teal`, `cyan`, `blue`, `indigo`, `purple`, `pink`, `brown`, `gray`/`grey`) as their tokens; the semantic colours (`primary`, `secondary`, `tertiary`, `accentColor`, `tint`, `background`, `surface`, `danger`, `error`, `destructive`, `success`, `warning`, `info`, `separator`, `white`, `black`, `clear`, …) as their tokens or values; materials (`ultraThinMaterial` … `bar`); hex colours of 3, 4, 6 or 8 digits; `rgb()`/`rgba()`/`hsl()`/`hsla()` with numeric arguments; and `Color(red:green:blue:)`, `Color(hex:)` or `Color("<accepted colour>")`, each optionally with an opacity, and a `Color` view MUST be drawn in any of them without a warning. |
| C7 | If a colour value is not accepted, then the style builder MUST emit no style for it. |
| C8 | The style builder MUST validate each `.class(…)` name against `[A-Za-z_][A-Za-z0-9_-]*` and warn "invalid class name" with code `modifier` for any other. |
| C9 | The renderer MUST wrap a view with `.overlay(alignment:) { … }` content in `div.mkd-overlay-host` with the view in `__base` and the content in `__layer[data-align]`, and with `.background { … }` content in `__under` beneath `__base`. |
| V1 | `.padding().frame(width: 200).foregroundStyle(.red)` yields `padding: calc(16 * var(--u))` on four sides, `width: calc(200 * var(--u))` and a colour referencing `--mkd-color-red`; `.foregroundStyle("url(x)")` yields no colour. |

---

### R-REND-005 — Text content and inline Markdown

SwiftUI's `Text` supports a small Markdown subset; mockitdown supports the same everywhere text is
shown. Links never navigate — the mockup is a picture.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**R-REND-005.TC-1 — Text is escaped**

Automated by `tests/test_render.py::EvaluateRenderTests::test_text_is_escaped`.

**R-REND-005.TC-2 — Text by the corpus**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2, C4: conformance `lang-text-markdown`, `lang-escape`; `python/tests/test_component_roles.py`, `python/tests/test_swiftui_controls.py`.

**R-REND-005.TC-3 — A line feed in text**

Automated by the conformance case `lang-text-linefeed` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_line_feed_in_text_is_a_br`: `Text("first\nsecond")` renders `first<br>second`.

**Realizes.** F-8

| | Statement |
|---|---|
| C1 | The renderer MUST HTML-escape all text content before applying inline formatting. |
| C2 | The renderer MUST render, in `Text` and every other text attribute shown as text, `**x**` as `<strong>`, `*x*` as `<em>`, `` `x` `` as `<code class="mkd-code">`, `~~x~~` as `<s>`, and `[label](url)` as `<span class="mkd-link" role="link">label</span>` without the URL. |
| C3 | The renderer MUST render line feeds in text as `<br>`. |
| C4 | An attribute that may hold text or views (for example a `label:` given as `Label(…)`) MUST render the views when it holds views and the formatted text otherwise. |
| V1 | `Text("Version **2.4** adds *offline* `sync` [docs](https://x)")` renders strong, em, code and a non-navigating link span; `Text("a <b>")` renders `a &lt;b&gt;`. |

---

### R-REND-006 — Output safety

Documentation sites render untrusted contributions in pull-request previews; a mockup must not be
a way to inject script or style. Every path from source text to HTML goes through escaping or an
allow-list.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-REND-006.TC-1 — Escaping and inert output**

Python unit tests `python/tests/test_markup.py` `OutputSafetyTests`: script tags, both quotes, `&` and `javascript:` in text, help, id and
button labels come out escaped, with no `<` inside an attribute value (C1, V1); the whole conformance corpus contains no
`<script>`, `<iframe>`, `<object>`, `<form>`, `<a href>` or `on…=` attribute, and a `Link` is a `span` without `href`
(C2); a colour carrying `;background:url(x)` and a font size carrying CSS leave no trace in `style`, while a padding
and an accepted colour do (C3); `javascript:`, `data:text/html`, path-escaping and `file:` image sources render a
placeholder without `<img>`, an `https` source is used (C4, V1); hostile title, id, url, device and chrome options
produce no markup (C5).

**Realizes.** F-8 · **Decisions.** ADR-5

| | Statement |
|---|---|
| C1 | The renderer MUST HTML-escape (including quotes) every value it writes into an attribute or text node. |
| C2 | The renderer MUST NOT emit `<script>`, event-handler attributes, `<iframe>`, `<object>`, `<form>` or navigating links (`<a href>`) in mockup markup. |
| C3 | The renderer MUST NOT write a source value into a `style` attribute unless it is a number converted to a length, an accepted colour (R-REND-004.C6) or a value from a fixed keyword table. |
| C4 | The renderer MUST emit image `src` values only as resolved by the asset resolver (R-ASSET-001). |
| C5 | The figure assembler MUST NOT emit markup from a fence attribute except escaped text (title, id, address) and validated tokens. |
| V1 | A block whose strings contain `<script>`, `"` and `javascript:` renders them as inert text, and an `Image("javascript:alert(1)")` renders a placeholder. |

---

### R-REND-007 — Static, deterministic output

Determinism keeps documentation diffs and caches stable; static markup keeps pages light and lets
them work with instant navigation, where a script-initialised widget would not re-initialise.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-REND-007.TC-1 — Static controls, identical output, derived values, decorative icons**

Python unit tests `python/tests/test_markup.py` `StaticOutputTests`: a button, toggle, checkbox, radio button, text field and link carry the
ARIA roles `button`, `switch`, `checkbox`, `radio`, `textbox` and `link` and no form element or script (C1, V1); 120
conformance sources and a block with an avatar, a chart and an overlay render byte-identical twice (C2, V1); an avatar's
hue follows its name, not its place, two charts get distinct identifiers that repeat on the next rendering, and the
renderer uses no randomness, clock or `id()` (C3); every icon of the corpus is `svg.mkd-icon` with
`aria-hidden="true"` and `focusable="false"` (C4). The TypeScript variant renders the same corpus byte for byte
(`npm run test:unit`).

**Realizes.** F-8, F-11 · **Decisions.** ADR-5

| | Statement |
|---|---|
| C1 | Rendered mockups MUST be static: controls MUST be non-interactive elements carrying ARIA roles (`button`, `switch`, `checkbox`, `radio`, `textbox`, `link`, …) and MUST NOT require JavaScript. |
| C2 | Rendering the same source with the same options and files MUST produce byte-identical HTML. |
| C3 | The renderer MUST derive any generated value (avatar hue, chart identifiers) from the source content or its order in the mockup, never from time, randomness or memory addresses. |
| C4 | Decorative icons MUST be inline SVG with `aria-hidden="true"` and `focusable="false"`. |
| V1 | Two renderings of every example page are identical; the output contains no `<script>`. |

---

### R-REND-008 — Unknown elements and roles

A placeholder in place shows the author exactly which element is wrong while keeping the rest of
the screen readable.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**R-REND-008.TC-1 — Unknown elements and roles**

Python unit tests `python/tests/test_markup.py` `UnknownElementTests`: `HStack { Text("a"); Foo { Text("b") }; Text("c") }` reports one
`unknown` error and renders `div.mkd-unknown[data-el=Foo]` with `span.mkd-unknown__name` and `b`, between `a` and `c`
(C1, V1); a site pack element whose role has no renderer reports "pack 'acme': element 'Gizmo' has unknown role
'gizmo'" (code `role`) and renders as an unknown view (C2); the base stylesheet gives `.mkd-unknown` a dashed border
and styles its name (C3).

**R-REND-008.TC-2 — An unknown element in the browser**

Chromium tests `typescript/tests/browser/markup.spec.mjs`: in `base`, Fluent and SwiftUI, an unknown element between
two texts has a visible dashed border and its name shown, holds its child, and sits between its siblings without
overlapping them (C3, V1).

**Realizes.** F-12

| | Statement |
|---|---|
| C1 | The renderer MUST render an `unknown` view as `div.mkd-unknown[data-el=<name>]` containing `span.mkd-unknown__name` with the name, followed by the view's children. |
| C2 | If an element's role has no renderer, then the renderer MUST report the error of R-PACK-004.C4 and render the view as an unknown view. |
| C3 | The base pack's CSS MUST style unknown views as visibly labelled placeholders that keep the surrounding layout intact. |
| V1 | `HStack { Text("a"); Foo { Text("b") }; Text("c") }` renders three children, the middle one an `mkd-unknown` labelled `Foo` holding `b`. |

---

### R-REND-009 — Presentations and navigation composition

SwiftUI attaches navigation chrome and presentations to the content, not to the container; the
renderer reassembles them the way SwiftUI would draw them, so idiomatic code yields the expected
screen.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**R-REND-009.TC-1 — Navigation, tabs and alerts**

Automated by `tests/test_render.py::EvaluateRenderTests::test_navigation_title_and_toolbar`,
`test_tabview_with_tabitems` and `test_alert_modifier_becomes_overlay`.

**R-REND-009.TC-2 — Presented views by the corpus**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C3: conformance `present-sheet`, `present-popover`, `present-popover-modifier`, `overlay-sheet`.

**Realizes.** F-2, F-8

| | Statement |
|---|---|
| C1 | When a view carries `.alert`, `.confirmationDialog`, `.sheet`, `.fullScreenCover`, `.popover` or `.inspector` and its `isPresented:` (or `item:`) argument is absent or truthy, the renderer MUST draw the presentation as a `div.mkd-layer[data-kind]` appended to the screen after the views. |
| C2 | An alert MUST render as a `div.mkd-dialog[role=alertdialog]` with the title, the `message:` slot as body and the closure's views as actions, defaulting to one primary `OK` button; a confirmation dialog MUST render the same way with kind `action-sheet`. |
| C3 | A sheet MUST render a scrim, a grabber and the content; a full-screen cover, popover or inspector MUST render the content in `div.mkd-presented` of its kind. |
| C4 | A `NavigationStack` MUST build its navigation bar from its content: the title from the first `.navigationTitle`, the subtitle from `.navigationSubtitle`, the title display mode from `.navigationBarTitleDisplayMode` (default large; inline when there is no title), toolbar items from `.toolbar` grouped by placement, and a search field from `.searchable`. |
| C5 | A `TabView` MUST build its tab bar from its children's `.tabItem { … }` labels or from `Tab(…)` children, and show the selected tab's content. |
| V1 | `NavigationStack { List { … }.navigationTitle("Settings").toolbar { ToolbarItem(placement: .topBarTrailing) { Button("Edit") } } }` renders a bar with a large title and a trailing Edit button; `.alert("Sign out?", isPresented: true) { … } message: { … }` adds an alert layer. |

---

### R-REND-010 — Elements table and source disclosure

The Elements table carries the prototype's traceability idea forward: the ids form a structural
contract that requirement text and tests can cite. The source disclosure is for tutorials and
references, such as the language reference in this specification.

**R-REND-010.TC-1 — Elements table**

Automated by `tests/test_render.py::EvaluateRenderTests::test_elements_table`.

**R-REND-010.TC-2 — Source option by the corpus**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2, C3: conformance `option-elements`, `option-source`; `python/tests/test_api.py`, `typescript/tests/unit/render.test.ts`.

**Realizes.** F-6, F-1

| | Statement |
|---|---|
| C1 | When the `elements` option is on, the figure assembler MUST append `table.mkd-elements` with the columns ID, Element, Component and Refs, one row per view carrying `.id(…)`, in depth-first source order including slot, modifier and presentation content. |
| C2 | When no view carries `.id(…)`, the figure assembler MUST NOT emit the table. |
| C3 | When the `source` option is on, the library API MUST append `details.mkd-source` with the summary `Source` and the block's source, trimmed and escaped, in `pre > code.language-swift`. |
| V1 | A block with `.id("total")` and `.id("place-order").ref("UC-CHK-3")` and `elements="true"` renders a two-row table; the second row's Refs cell is `UC-CHK-3`. |

---

### R-DEV-007 — Additional chrome kinds

Retro systems each drew their own window frame; a generic frame whose parts a pack switches on avoids a chrome kind per system.

**R-DEV-007.TC-1 — Additional chrome kinds and the generic window**

Python unit tests `python/tests/test_devices.py` `AdditionalChromeTests`: `gnome`, `kde`, `win31` and
`window` are chrome kinds; `gnome` draws no chrome, `kde` a title bar with the title, `win31` the
control-menu box, the title and minimise and maximise; the `gtk` pack maps to `gnome` and `win31` to
`win31` (C1). The `aqua` pack's desktop renders `.mkd-chrome--window` with the title, the leading
close and menu buttons, the trailing help, minimise, maximise, zoom, collapse and close buttons and the
grow box in a bottom strip, and the base stylesheet hides the buttons and the strip (C2, V1).

**Realizes.** F-10

| | Statement |
|---|---|
| C1 | The chrome kinds MUST include, besides those of R-DEV-005, `gnome` (no title bar: a GNOME app draws its own header bar), `kde` (Breeze title bar), `win31` (Windows 3.1 caption with control-menu box and arrow buttons) and `window`. |
| C2 | The `window` chrome MUST render a generic title bar with a leading group (close, menu buttons), the title, a trailing group (help, minimise, maximise, zoom, collapse, close buttons) and a bottom status strip (grow box), all controls hidden by default, so a pack can show and draw the controls its system had. |
| V1 | A pack whose desktop chrome is `window` renders `.mkd-chrome--window` with its title. |

---

### R-REND-013 — Rows without overlap

A real screen never paints siblings over each other (SRC-9): when a row runs out of room SwiftUI
wraps or truncates its text, and the controls keep their size.

**As built.** In an `HStack`, toolbar or labelled row every child but text, spacers and fillers
(`maxWidth: .infinity`) keeps `min-width: min-content`; text is `overflow-wrap: break-word`, so it wraps
at word boundaries first and breaks a long word only when it must. At `fit` a `MessageBubble` takes a
conversation's width (300 points) so that its 75 % bubble holds a short text on one line and wraps a
long one. Segments of a control group that share a border, and avatar stacks, overlap by a negative
margin on purpose; the geometry test leaves those pairs out.

**Crowded rows (as built, #102).** An `HStack` or toolbar without a frame height wraps. Text in it, and a
`VStack` holding no `Spacer` or filler, starts at its longest word and grows to its natural width before a
`Spacer` takes any room, so a toolbar title never collapses to one character per line, and a title beside a
search field and buttons wraps between its words while the row stays on one line. Every other child (a
button, a field, a pack's fixed-width icon) is measured at its natural width: when it does not fit on the
line it moves to the next one rather than shrinking. A row with a frame height keeps one line, because a
second line would have nowhere to go.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**R-REND-013.TC-1 — No overlapping siblings**

Browser test over every pack's element samples and variants (gallery `renderAll`): for each row container, child bounding boxes pairwise do not intersect (1-pixel tolerance); repeated inside a `device=phone` frame. A pair whose second child has a negative leading margin (C5) is left out. (`typescript/tests/browser/geometry.mjs`.)

**R-REND-013.TC-2 — Message bubble wraps**

Render `MessageBubble` with a long text in every pack: the text's box is inside the bubble's box and the bubble is at most 75% of the container's width.

**R-REND-013.TC-3 — Row text keeps its words, crowded rows wrap**

Automated, new tests written by the fixing issue, expected values by hand:

1. Browser test (`typescript/tests/browser/rows.spec.mjs`, Chromium): render the
   shared `calendar` pattern at its index entry's device in `gsos`, `win1`, `win2`, `win95`, `macos9`,
   `nextstep`, `win31`, `mac-classic`, `lisa` and `base`. The title text "November 24 – 28, 2026" is at
   least as wide as its widest word ("November") and no line of it holds a single character; every child
   of the toolbar row lies inside the frame's content box horizontally; in `base` (the row fits) all the
   row's children share one line and the `Spacer` is wider than 0 (C6, C7).
2. The same test with a 320-point phone frame and an `HStack` of `Button("Today")`, `Text("Quarterly
   planning review")` and `Button("Done")`: the text's width is at least that of "Quarterly" and no child
   leaves the frame (C6, C7).
3. R-REND-013.TC-1 (no overlapping boxes among a row's children, `gallery-packs.spec.mjs` TC-4) still
   passes in every pack (C7).

**Realizes.** F-8

| | Statement |
|---|---|
| C1 | In an `HStack`, toolbar, control group or form row, a child that is not text MUST NOT be laid out narrower than its min-content width. |
| C2 | Text that lacks room in a row MUST wrap within its own box, or truncate with an ellipsis when it has `.lineLimit(1)`; it MUST NOT paint over a sibling. |
| C3 | A labelled control (toggle, picker, stepper, slider, date picker, gauge with label) MUST keep its label and its control in separate, non-overlapping boxes at any width the frame allows. |
| C4 | A message bubble MUST wrap its text inside the bubble, the bubble no wider than 75% of its container and no wider than its text needs. |
| V1 | In every shipped pack, the browser test finds no two intersecting boxes among a row's children for each element sample and variant (at the natural `fit` width and inside a 320-point phone frame), and `MessageBubble` with a 40-word text keeps every line inside the bubble. |
| C5 | A pack MAY overlap adjacent children of a row on purpose with a negative leading margin (the joined segments of a control group, stacked avatars); such an overlap is not one that C1–C3 forbid. |
| C6 | Text in a row MUST NOT be laid out narrower than its longest word: it wraps only between words, and breaks inside a word only when that word alone is wider than the row's frame. |
| C7 | When a row's children do not all fit on one line, the row MUST wrap the children that do not fit onto further lines, in order, inside its container, instead of shrinking text below its longest word or painting a child outside the frame; text and a `VStack` without a `Spacer` or filler count at their longest word, any other child at its natural width, and a row whose children fit so MUST lay out on one line as before (a `Spacer` takes free room only after the text has its natural width). A row with a frame height MAY keep one line. |

---

### R-REND-014 — Shape framing

SwiftUI fits a circle into its frame and draws an ellipse as an ellipse; neither is ever a capsule (SRC-9, SRC-9#ellipse). The base stylesheet gave circle, ellipse and capsule the same 9999-pixel radius, so every pack drew both as capsules.

As built, the circle's frame is laid out at its full size and the circle itself is drawn inside it, centred, at the shorter side; a stroke or shadow on a circle therefore follows the circle (C5), and the pencil-drawn Sketch pack draws its stroke and hatching on that circle instead of wobbling the outline. A `Capsule` keeps a very large corner radius, which the browser reduces to exactly half the shorter side. `.clipShape(Circle())` on content that is not square still clips to a capsule; R-REND-014 does not cover it.

A shape stands where SwiftUI puts it (C7, C8). Before #157 the base stylesheet stretched every shape across its stack, which for a shape with a length of its own means the start: a framed circle in a taller `ZStack` or `HStack` stood at the top, and one in a wider `VStack` at the leading edge. In a `ZStack` a shape without a width was 8 points wide instead of as wide as the stack, and a shape framed on one axis did not grow along its stack. A largest size (`maxHeight: 40`) is not a length of C7: the shape fills up to it and stands at the start of the rest.

A shape without a frame is at least 8 × 8 points, so that one with nothing to fill is still seen. Before #160 that minimum held on an axis its frame gave a length for too, so `Rectangle().frame(height: 1)` was drawn 8 points high; the paint pictures of the period packs and the page dots of the SwiftUI iPad home screen were drawn thicker than their code says. Now a length the frame gives is drawn as it is (C9). A largest size below 8 points (`maxHeight: 4`) is not such a length and still draws 8.

A `Group` has no layout in SwiftUI: its children are the stack's (C10). The renderer writes it as an element of `display: contents`, which hands its children to the stack's layout, but the stylesheet's rules for a stack's children did not reach through it. Before #161 the children of a `Group` in a `ZStack` were laid out one below another instead of on one another, and in an `HStack` or `VStack` a child filling the stack (`maxWidth: .infinity`) or a shape framed on one axis in a `Group` in a `Group` kept its own size. No shipped mockup put a `Group` in a stack, and none is drawn differently now. Rules a pack writes for a stack's children still see only the stack's own children.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**R-REND-014.TC-1 — Circle in a wide frame**

Python and TypeScript render tests plus a browser box check: V1 in every shipped pack (computed `border-radius` of the ellipse is 50%, the circle's box square), and the ellipse, capsule and rounded rectangle cases; a stroked circle keeps its stroke on the circle (C5), and an ellipse given to `.background(_, in:)` has 50% radii (C6).

**R-REND-014.TC-2 — A framed shape in a larger stack**

In a browser, in a stack of 200 × 100 points: each of `Circle`, `Ellipse`, `Capsule`, `Rectangle` and `RoundedRectangle`, without a frame, with a width, with a height and with both, in a `ZStack` (default, top leading, top, bottom, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing). On each axis the shape's box has the frame's length at the place the alignment gives, or the stack's whole length; also with `maxWidth: .infinity` and a height, an `.offset` and a callout. In every shipped pack the same for a `Circle` and a `Rectangle` in the default stacks and a bottom trailing `ZStack`. Python and TypeScript unit: a shape framed on one axis has that length and no `flex` inline. Lines thinner than the minimum (C9): a `Rectangle`, `Capsule`, `Ellipse` and `RoundedRectangle` 1 and 4 points high, 1 and 4 points wide, and 4 × 1, in every stack above, and a `Rectangle` so in the default stacks of every shipped pack (in `sketch`, whose pencil border is 2 points, only the 4-point lines). Python and TypeScript unit: the frame's 1- or 4-point length is written whole, and the base stylesheet lifts the minimum on each axis the frame gives a length for.

**R-REND-014.TC-3 — The children of a Group in a stack**

In a browser, in a stack of 200 × 100 points: a `ZStack` (default, top leading, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing), each holding two framed shapes, two texts, a colour and a text, a 4-point line each way, two unframed shapes, a text and a `Spacer` between two texts, and a text filling the width beside a button. Each is drawn with its children in the stack, all in a `Group`, the first outside the `Group`, and in a `Group` in a `Group`; every child has the same box in the stack each time, and the stack the same size. In every shipped pack whose `Group` is the vocabulary's (all but `mantine`) the same for the two framed shapes and the two texts in the default stacks. Python and TypeScript unit: a `Group` and a `Group` in it are written as elements around the stack's children, and the base stylesheet makes a `Group` `display: contents` and its stack rules reach through a `Group` and a `Group` in a `Group`.

**Realizes.** F-8

| | Statement |
|---|---|
| C1 | A `Circle` given a frame of w × h MUST be drawn as a circle of diameter min(w, h) centred in that frame; the frame MUST keep w × h for layout. |
| C2 | An `Ellipse` MUST fill its frame as a true ellipse (radii half its width and half its height, `border-radius: 50%`), never a capsule, in every pack; a `Capsule` MUST have corner radius half its shorter side; a `RoundedRectangle` MUST use its `cornerRadius`. |
| C3 | A `Circle` without a frame MUST fill the shorter side of the space offered, as a circle. |
| C4 | Packs MUST NOT override the geometry of C1–C3; a pack MAY restyle only fill, stroke and shadow. |
| C5 | A `Circle`'s `.stroke()` and `.shadow()` MUST be drawn on the circle of C1, not on its frame. |
| C6 | A shape given to `.background(_, in:)` or `.clipShape()` MUST follow C2: `Ellipse` with radii half the width and half the height, `Capsule` with radius half the shorter side. |
| C7 | On an axis its frame gives a length for (`width:` or `height:`), a shape MUST keep that length and, across an `HStack` or `VStack` and on both axes of a `ZStack`, stand where the stack's alignment puts it, centred by default. |
| C8 | On an axis its frame gives no length for, a shape MUST fill the room its `HStack`, `VStack` or `ZStack` offers it, along the stack as well as across it; a pack element that has a size of its own keeps it. |
| C9 | A length its frame gives (`width:` or `height:`) MUST be drawn at that length also below the 8 points a shape without one has at least, in a pack element as in a plain shape; only borders a pack draws on the shape (the 2-point pencil stroke of `sketch`) MAY make it thicker. |
| C10 | A `Group` in an `HStack`, `VStack` or `ZStack` MUST NOT lay out its children itself: each MUST stand where it would stand as a child of the stack, through a `Group` in a `Group` too, so that in a `ZStack` they lie on one another in its alignment. This is the vocabulary's `Group`: an element of that name a pack defines for its kit's own component (Mantine's `Group`, R-PACK-045.C4) lays out its children as that component does. |
| V1 | In every shipped pack, `Circle().frame(width: 160, height: 96)` renders a 96 × 96 circle centred in a 160 × 96 box, and `Ellipse().frame(width: 160, height: 96)` has border radii of 80 × 48 points (no straight edge). |

## Annotated example

The block

```swift
Button("Save", systemImage: "tray").buttonStyle(.bordered).id("save")
```

rendered with `device="fit" title="Save" id="SCR-1"` produces (indented for reading; icon path
shortened):

```html
<div class="mkd-figure mkd-pack-base" role="figure" aria-label="Save"
     data-pack="base" data-device="fit" data-appearance="light">      <!-- R-REND-001.C1 -->
  <div class="mkd-stage" data-count="1">
    <div class="mkd-cell">
      <div class="mkd-frame" data-appearance="light" data-device="fit"
           data-chrome="none" data-fit="true">                         <!-- R-REND-001.C3 -->
        <div class="mkd-screen">
          <span class="mkd-button" data-el="Button" data-variant="bordered"
                data-mkd-id="save" role="button">                      <!-- R-REND-002, -003 -->
            <span class="mkd-button__icon"><svg class="mkd-icon" viewBox="0 0 24 24"
                  aria-hidden="true" focusable="false">…</svg></span>
            <span class="mkd-button__label">Save</span>
          </span>
        </div>
      </div>
    </div>
  </div>
  <div class="mkd-caption">SCR-1 · Save</div>                         <!-- R-REND-001.C6 -->
</div>
```

`.buttonStyle(.bordered)` became `data-variant="bordered"` through the base pack's modifier map
(R-EVAL-009.C2); the same block in the Fluent pack differs only in `mkd-pack-fluent` and
`data-pack="fluent"` — the Fluent CSS does the rest.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.27.1 | 2026-12-16 | as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos |
| 0.26.18 | 2026-12-16 | as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.25.22 | 2026-12-15 | as built (#180): C10 and TC-3 speak of the vocabulary's Group; a pack's element of that name for its kit's own component (Mantine's Group, R-PACK-045.C4) lays out its children as that component does |
| 0.25.7 | 2026-12-14 | as built (#161): the children of a Group stand as the stack's own children, layered in a ZStack (C10, TC-3) |
| 0.25.6 | 2026-12-14 | as built (#160): a length its frame gives is drawn at that length below the 8-point minimum too (C9, TC-2) |
| 0.24.4 | 2026-12-14 | as built (#157): a framed shape follows its stack's alignment, centred by default, and fills an axis without a frame (C7, C8, TC-2) |
| 0.15.2 | 2026-11-28 | as built (#102): C7 says how a row decides to wrap — text and a VStack without a Spacer or filler at their longest word, other children at their natural width, the Spacer after the text; a row with a frame height may keep one line; TC-3 names rows.spec.mjs |
| 0.15.0 | 2026-11-28 | SRC-22: C6, C7 and TC-3: row text keeps its longest word, a crowded row wraps (gsos calendar title stacked one character per line) |
| 0.12.10 | 2026-11-27 | as built: C1 names the roles with another root (icon, table, tab, tablerow, toolbaritem) and tablecolumn; TC-1 verifies C1-C5 against the role catalogue (#59); as built: C1 copies side, withHandle, direction, labelPlacement, rowsPerPage and not appearance; TC-1 verifies C1-C5 (#59); test cases backfilled (#59) |
| 0.12.9 | 2026-11-27 | C1 names the chrome kinds of R-DEV-005, not R-DEV-004 (length rewriting); TC-1 verifies C1-C2 (#58) |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.7 | 2026-11-27 | re-checked after the renderer split and the gallery spec split: unaffected (#53) |
| 0.8.3 | 2026-11-25 | as built (#9): a Circle's stroke and shadow follow the circle (C5); shapes in .background(_, in:) and .clipShape() follow C2 (C6) |
| 0.8.1 | 2026-11-25 | as built (#8): a deliberate overlap by negative leading margin (joined group segments, stacked avatars) is not a forbidden overlap (C5) |
| 0.2.0 | 2026-11-24 | Page created |
| 0.26.18 | 2026-12-16 | as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.25.22 | 2026-12-15 | as built (#180): C10 and TC-3 speak of the vocabulary's Group; a pack's element of that name for its kit's own component (Mantine's Group, R-PACK-045.C4) lays out its children as that component does |
| 0.25.7 | 2026-12-14 | as built (#161): the children of a Group stand as the stack's own children, layered in a ZStack (C10, TC-3) |
| 0.25.6 | 2026-12-14 | as built (#160): a length its frame gives is drawn at that length below the 8-point minimum too (C9, TC-2) |
| 0.24.4 | 2026-12-14 | as built (#157): a framed shape follows its stack's alignment, centred by default, and fills an axis without a frame (C7, C8, TC-2) |
| 0.15.2 | 2026-11-28 | as built (#102): C7 says how a row decides to wrap — text and a VStack without a Spacer or filler at their longest word, other children at their natural width, the Spacer after the text; a row with a frame height may keep one line; TC-3 names rows.spec.mjs |
| 0.15.0 | 2026-11-28 | SRC-22: C6, C7 and TC-3: row text keeps its longest word, a crowded row wraps (gsos calendar title stacked one character per line) |
| 0.12.10 | 2026-11-27 | as built: C1 names the roles with another root (icon, table, tab, tablerow, toolbaritem) and tablecolumn; TC-1 verifies C1-C5 against the role catalogue (#59); as built: C1 copies side, withHandle, direction, labelPlacement, rowsPerPage and not appearance; TC-1 verifies C1-C5 (#59); test cases backfilled (#59) |
| 0.12.9 | 2026-11-27 | C1 names the chrome kinds of R-DEV-005, not R-DEV-004 (length rewriting); TC-1 verifies C1-C2 (#58) |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.7 | 2026-11-27 | re-checked after the renderer split and the gallery spec split: unaffected (#53) |
| 0.8.3 | 2026-11-25 | as built (#9): a Circle's stroke and shadow follow the circle (C5); shapes in .background(_, in:) and .clipShape() follow C2 (C6) |
| 0.8.1 | 2026-11-25 | as built (#8): a deliberate overlap by negative leading margin (joined group segments, stacked avatars) is not a forbidden overlap (C5) |
| 0.2.0 | 2026-11-24 | Page created |
