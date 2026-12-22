---
title: "Pack format"
spec_version: 0.31.8
status: draft
updated: 2026-12-21
page_id: PACK.1
---

# Pack format

What a design pack is, how packs are found, inherited and selected, and the rules their tokens and CSS follow. The reference for every `pack.json` key follows the requirements.

### R-PACK-001 — Pack directory layout and lookup

Packs are plain files so that a site can add or replace one without code (ADR-4). Because the
site's directories are searched first, a site can also override a shipped pack by reusing its
identifier.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-PACK-001.TC-1 — Pack directories, lookup order, listing and loading once**

Python unit tests `python/tests/test_pack_registry.py` `LayoutAndLookupTests`: a directory with `pack.json` is a pack whether or not it has
`pack.css`, a directory without `pack.json` is none, and every built-in pack's id is its directory name (C1); with two
pack directories the first holding `<id>/pack.json` wins, the built-in directory comes last, and a block with
`pack_paths` and `pack="fluent"` uses the site's pack (C2, V1); `ids()` lists the configured directories' packs first,
sorted within each directory, then the built-in ones, without duplicates or pack-less directories (C3); `pack="nope"`
raises "unknown pack 'nope'; known packs: …" listing `ids()`, and a block reports it (C4, V1); `get()` returns the same
object every time and does not read a changed `pack.json` again (C5).

**Realizes.** F-3, F-7 · **Decisions.** ADR-4

| | Statement |
|---|---|
| C1 | A pack MUST be a directory named by its identifier holding `pack.json` (UTF-8 JSON) and, optionally, `pack.css`. |
| C2 | The pack registry MUST look a pack identifier up in each configured pack directory (`pack_paths`) in order, then in the built-in pack directory, and MUST use the first directory that contains `<id>/pack.json`. |
| C3 | The pack registry MUST list the known packs as the subdirectories holding a `pack.json`, from the configured directories first and then the built-in directory, sorted by name within each directory and without duplicates. |
| C4 | If no directory holds the requested identifier, then the pack registry MUST raise an error "unknown pack 'x'; known packs: …". |
| C5 | The pack registry MUST load each pack at most once per registry and reuse it. |
| V1 | With `pack_paths: [site/packs]` and `site/packs/fluent/pack.json` present, `pack="fluent"` uses the site's pack, not the built-in one; `pack="nope"` reports the known packs. |

---

### R-PACK-002 — pack.json keys

`pack.json` is the whole vocabulary of a framework as data. The specification's
[Pack format](format.md) page documents every key with an example; the built-in `base` pack is the
reference instance.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-PACK-002.TC-1 — pack.json keys**

Python unit tests `python/tests/test_pack_registry.py` `PackJsonKeyTests`: a `pack.json` with every key of C1 and two unknown ones loads each key
into the pack and ignores the others; without keys the id and name are the directory name (C1); `modules` select the
pack through `import` (C2); `device` defaults to the parent's, `desktop` for `base` (C3); an unlisted device form has
chrome `none` (C4); light and dark tokens (C5); an element definition's role, params, defaults, variants and doc (C6);
a modifier with and without a fixed value sets its attribute (C7); a font alias (C8), a size (C9) and an icon (C10)
map as given; `{"id": "acme", "extends": "mui"}` has the Material UI pack's elements, tokens, modifiers, chrome and
sizes (V1).
`PackJsonKeyTests.test_idioms_variant_names_and_window_toolbar`: a size `null` drops the parent's form (C9); `idioms`,
`idiom` and `windowToolbar` are inherited, a screen is drawn in the idiom its root's modifier names (`data-idiom`,
`data-device` the form drawn) and an unknown idiom warns and draws the default (C12); a child's `variantNames` entry
replaces its parent's and renames the written variant (C13); the title bar unifies only when the screen begins with
the `windowToolbar` element (C14). Catalyst's own use: `python/tests/test_catalyst.py`.
`PackJsonKeyTests.test_form_idioms`: an idiom mapped to `null` draws at the device's own form, `formIdioms` chooses
the idiom per form and is inherited and extended, and the root's modifier still overrides it (C12). Ionic's own use:
`python/tests/test_ionic.py`.
`TrademarkTests.test_the_key_is_read_and_inherited` (and `typescript/tests/unit/packs.test.ts`, "the trademarks
notice is read …"): a pack's own `trademarks` is read, a child declaring none takes its parent's, a child declaring
one keeps its own, and `base` has none (C1, C11).

**Realizes.** F-3 · **Decisions.** ADR-4

| | Statement |
|---|---|
| C1 | The pack registry MUST read these `pack.json` keys, all optional except as stated: `id` (default: the directory name), `name` (default: the id), `framework`, `version`, `extends`, `modules`, `device`, `chrome`, `tokens`, `elements`, `modifiers`, `fonts`, `sizes`, `icons`, `hidden` (R-PACK-010), `attrs` (R-PACK-011), `glyphs` and `period` (R-PACK-031), `trademarks` (R-PACK-008.C11), `darkForms` and `formVariants` (R-DEV-011.C12, C13), `idioms`, `idiom`, `formIdioms`, `variantNames` and `windowToolbar` (C12 to C14), `platforms` (R-PACK-047.C1); other keys MUST be ignored. |
| C11 | A pack that declares no `trademarks` notice MUST take its parent's, and a root pack without one MUST have none. |
| C2 | `modules` MUST be a list of module names that `import <Module>` accepts to select the pack. |
| C3 | `device` MUST be the pack's default device form (default: the parent's, and `desktop` for a root pack). |
| C4 | `chrome` MUST map device forms to chrome kinds (R-DEV-006); a form not listed MUST mean `none`. |
| C5 | `tokens` MUST hold `light` and `dark` objects mapping token names to CSS values. |
| C6 | `elements` MUST map element names to element definitions (R-PACK-004). |
| C7 | `modifiers` MUST map modifier names to `{ "attr": <attribute>, "value": <optional fixed value> }` (R-EVAL-009.C2). |
| C8 | `fonts` MUST map font style names written in the source (`.font(.h4)`) to canonical font styles. |
| C9 | `sizes` MUST map device forms to `[width, height]` in logical points, overriding the default device sizes; `null` MUST drop a form the parent offers as its own. |
| C10 | `icons` MUST map icon names to built-in glyph names, consulted before the global icon aliases. |
| C12 | `idioms` MUST map an idiom to the device form a screen in it is drawn as, inside the device's own frame, size and chrome (`null`: the device's own form), `idiom` MUST name the default one and `formIdioms` MUST map a device form to the idiom it defaults to instead; the screen MUST be drawn in the idiom its root view's `idiom` attribute names (set by a pack modifier), the frame's `data-device` naming the form drawn and `data-idiom` the idiom; all three MUST be inherited, a child's `formIdioms` adding to its parent's. |
| C13 | `variantNames` MUST map an element name to `{written variant: drawn variant}`, renaming the element's variant before it is drawn; a child's entry for an element MUST replace the parent's entry for it. |
| C14 | `windowToolbar` MUST name an element with which the macOS title bar unifies with the root's toolbar row only when the screen's first view is that element, the title bar consuming it; a screen of such a pack that does not begin with it MUST get no toolbar row in its title bar, while a pack without `windowToolbar` lets the root decide (R-DEV-010.C2); it MUST be inherited. |
| V1 | A minimal `{"id": "acme", "extends": "mui"}` loads with the Material UI pack's elements, tokens, modifiers, chrome and sizes. |

---

### R-PACK-003 — Pack inheritance

Inheritance is what keeps the core vocabulary portable: `VStack`, `Text`, `Button` and the other
`base` elements exist in every pack, styled by each pack's CSS, and a framework pack only adds what
is specific to it.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-PACK-003.TC-1 — Inheritance, merging, fonts and lineage**

Python unit tests `python/tests/test_pack_registry.py` `InheritanceTests`: `base` has no parent, a pack without `extends` extends `base`, and every
pack's lineage starts at `base` (C1); a pack extending itself raises "a pack cannot extend itself" (C2); a pack
extending `fluent` that redefines `Button`, adds an element and overrides one modifier, chrome form, size, icon and
argument map keeps every other Fluent entry (C3, V1); one light token is replaced and the dark tokens are Fluent's (C4,
V1); a font alias resolves from the nearest pack, then its ancestors, and an unmapped name to itself (C5);
`own_elements` holds only the pack's own definitions (C6); the lineage is base, fluent, the pack, and its stylesheet
holds base, then Fluent, then its own CSS before its own token rules (C7, V1). `python/tests/test_catalyst.py` `test_inherits_swiftui`: a `catalyst`
figure carries `mkd-pack-swiftui mkd-pack-catalyst`, and the conformance corpus holds every other pack's figure with
its own class only (C7).

**Realizes.** F-3, F-7 · **Decisions.** ADR-4

| | Statement |
|---|---|
| C1 | A pack MUST extend the pack named by `extends`; when `extends` is absent, every pack other than `base` MUST extend `base`, and `base` MUST extend nothing. |
| C2 | If a pack extends itself, then the pack registry MUST raise "a pack cannot extend itself". |
| C3 | The pack registry MUST merge `elements`, `modifiers`, `chrome`, `sizes`, `icons` and `attrs` over the parent's, the child's entries replacing the parent's entries of the same name. |
| C4 | The pack registry MUST merge `tokens` per mode over the parent's tokens of that mode. |
| C5 | Font aliases MUST be resolved from the pack itself up through its ancestors, the nearest definition winning; an unmapped name MUST resolve to itself. |
| C6 | The pack registry MUST record which element names the pack defines itself, as distinct from inherited ones. |
| C7 | The pack's lineage MUST be the chain from the root pack to the pack, the stylesheet for a pack MUST include every pack in its lineage, root first, and a figure MUST carry the class `mkd-pack-<id>` of every pack in its lineage below the root, root first (only its own for a pack extending the root), so that each one's scoped rules apply. |
| V1 | A pack extending `fluent` that redefines `Button` and adds one token keeps every other Fluent element and token, and its stylesheet contains base, then fluent, then its own CSS. |

---

### R-PACK-004 — Element definitions

The element definition is the whole mapping from a framework's component to mockitdown's markup:
`"InfoBar": {"role": "alert", "params": ["title"], "defaults": {"variant": "infobar"}}` makes
Fluent's `InfoBar("Saved")` render through the shared `alert` role, restyled by the Fluent CSS.

Checked at 0.10.1 after M-PACK-2.F7 and F8 (`rules`, `types`; R-PACK-016.C5, R-PACK-017.C3): both are optional and read only by the design tools, so C1 to C5 and the contract test are unchanged; C2 lists the keys that rendering uses.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-PACK-004.TC-1 — Pack contract — roles and rendering**

Automated by `tests/test_packs.py::PackTests::test_packs_load_and_roles_exist` and
`test_every_element_renders`.

**R-PACK-004.TC-2 — Element definitions by the registry tests**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C2, C4: `python/tests/test_pack_registry.py` `PackJsonKeyTests` and `LayoutAndLookupTests`, `python/tests/test_roles.py`, `python/tests/test_packs.py` (every element of every pack renders); `typescript/tests/unit/packs.test.ts`.

**Realizes.** F-3 · **Decisions.** ADR-4

| | Statement |
|---|---|
| C1 | An element definition MUST name its render `role`; if `role` is missing, then the pack registry MUST raise "element 'X' has no 'role'". |
| C2 | An element definition MAY give `params` (the attribute names of positional arguments, in order), `defaults` (attribute values applied before the call's arguments), `variants` (the documented values of its `variant` attribute) `doc` (one line of usage), and `platforms` and `variantPlatforms` (the platforms the element, and each variant named, is presented on, R-PACK-047.C2). |
| C3 | Every element's role MUST be one of the renderer's roles (the role catalogue). |
| C4 | If an element's role is not a renderer role, then the renderer MUST report "pack 'p': element 'X' has unknown role 'r'" with code `role` and render the view as an unknown element. |
| C5 | Every element a pack lists MUST render without errors (other than missing struct arguments) when called with no arguments. |
| V1 | The contract test loads every pack, checks every element's role against the renderer, and renders `Name()` for every element of every pack without errors. |

---

### R-PACK-005 — Pack selection

The order goes from the most specific to the most general: the page author's fence attribute,
then what the code itself says, then site policy. `import SwiftUI` is what a pasted Swift file
already contains, so SwiftUI code selects the SwiftUI pack with no extra attribute.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-PACK-005.TC-1 — Unique module names**

Automated by `tests/test_packs.py::PackTests::test_module_names_are_unique`.

**R-PACK-005.TC-2 — Pack selection by the corpus**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C2, C3, C4: conformance `option-pack-overrides-import`, `option-default-pack`, `import-module`, `import-module-alias`, `diag-module-conflict`, `diag-unknown-module`, `diag-unknown-pack-option`; `python/tests/test_pack_registry.py` `PackJsonKeyTests.modules_select_the_pack`; `python/tests/test_imports.py` `ModuleImportTests`.

**Realizes.** F-3 · **Decisions.** ADR-4

| | Statement |
|---|---|
| C1 | The evaluator MUST select a mockup's pack by the first of: the `pack` fence attribute or render option; the first `import <Module>` whose module name a pack declares (compared case-insensitively); the `pack` argument of `@Screen`; the configured default pack (`default_pack`, default `base`). |
| C2 | If a later `import <Module>` selects a different pack than an earlier one, then the evaluator MUST warn "import M selects pack 'b', but 'a' is already selected; the first import wins" with code `pack`. |
| C3 | If `import <Module>` names no pack's module and is not a neutral module (R-EVAL-011.C3), then the evaluator MUST warn "import M names no known pack" with code `pack`. |
| C4 | If the selected pack cannot be loaded, then the evaluator MUST report the registry's error with code `pack` and use the `base` pack. |
| C5 | When several packs declare the same module name, the first pack in registry order MUST win; shipped packs MUST NOT share a module name. |
| V1 | A block with `import SwiftUI` and fence `pack="fluent"` renders with Fluent; without the fence attribute it renders with SwiftUI; `@Screen(pack: "mui")` applies only when no import selects a pack. |

---

### R-PACK-006 — Design tokens

Tokens are the bridge between a pack's data and its CSS and the mechanism of light and dark mode:
pack CSS says `background: var(--mkd-surface)`, and the frame's appearance decides which value
that is. The complete base token list, with values, is on the [Pack format](format.md) page.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-PACK-006.TC-1 — Tokens for light and dark**

Automated by `tests/test_packs.py::PackTests::test_tokens_have_light_and_dark`.

**R-PACK-006.TC-2 — Tokens by the pack tests**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2, C3: `python/tests/test_pack_registry.py` `CoreVocabularyTests`, `python/tests/test_appearance.py`, and the token tests of the pack suites (for example `python/tests/test_mantine.py`, `python/tests/test_chakra.py`, `python/tests/test_fluent_web.py`): every token present in light and dark with the contrast the suites check.

**Realizes.** F-3, F-9 · **Decisions.** ADR-6

| | Statement |
|---|---|
| C1 | Every pack MUST define light tokens for at least every light token name of `base`, and MUST define at least one dark token. |
| C2 | The stylesheet assembler MUST emit each token as the CSS custom property `--mkd-<name>`; it MUST skip a token whose name is not made of letters, digits, `_` and `-`, or whose value contains `{`, `}`, `;`, `<` or `>`. |
| C3 | The base token set MUST include surface and text colours (`bg`, `surface`, `surface-2`, `surface-3`, `fg`, `fg-2`, `fg-3`, `border`, `divider`), the accent (`accent`, `on-accent`, `accent-soft`), status colours (`danger`, `warning`, `success`, `info`), field colours, `scrim`, three shadows, five radii, the fonts, base font size and line height, icon stroke and size, control height, gap and padding, chrome colours, a size and weight for each canonical font style, thirteen named colours and six chart colours. |
| C4 | Pack CSS MUST take colours, radii, shadows and typography from tokens rather than literal values wherever a token exists, so that appearance switching (R-APP-002) restyles it. |
| V1 | The contract test checks that every pack's light tokens include all of `base`'s and that its dark tokens are non-empty. |

---

### R-PACK-007 — Pack stylesheet rules

Scoping lets several packs share one page — a Fluent and a Material mockup side by side — and
keeps mockitdown's CSS from leaking into the documentation theme. Writing plain `px` keeps pack
CSS ordinary; scaling is applied when the stylesheet is assembled.

**As built (audit 2026-12-16).** The `swiftui` pack's `pack.css` is now a list of includes of its partials, so C1 and C2 read the stylesheet after they are resolved, and the contract test reads `pack.css` and the partials resolved into it. C3 named only role and part classes; the packs' CSS also selects the frame (`.mkd-frame` and its `data-device`, `data-chrome`, `data-idiom`), modifier classes (`mkd-chrome--window`) and `data-el`, and C3 now lists them.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-PACK-007.TC-1 — Scoped, appearance-neutral pack CSS**

Automated by `tests/test_packs.py::PackTests::test_css_is_scoped` and
`test_css_has_no_appearance_branching`.

**R-PACK-007.TC-2 — Pack CSS by the pack tests**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C6: `python/tests/test_packs.py`, `test_no_duplicated_css_runs` and the browser test `typescript/tests/browser/gallery-render.spec.mjs`: every pack renders, `base` alone as a usable wireframe.

**R-PACK-007.TC-3 — No network, no script, lengths in px**

Automated by `python/tests/test_clause_gaps.py` `PackAndWorkflowFileTests`: `test_pack_css_writes_lengths_in_px` (no `rem`, `vw`, `vh`, `vmin`, `vmax` or absolute unit other than `pt` in any `shared/packs/*/pack.css`; `em` is allowed for type relative to the font) and `test_pack_css_imports_nothing_from_the_network_and_needs_no_script` (no `@import` of a URL, no `http(s)://` other than the SVG namespace, no `javascript:`, `<script` or `expression(`; an `@import` of a local partial is not a network import).

**Realizes.** F-3, F-8 · **Decisions.** ADR-5, ADR-6, ADR-7

| | Statement |
|---|---|
| C1 | Every selector in a non-base pack's `pack.css`, after the stylesheet partials it includes are resolved (R-PACK-018), MUST start with `.mkd-pack-<id>` (the pack's figure class; a partial writes it `.mkd-scope`), so a pack's rules never apply outside its own figures. |
| C2 | A pack's `pack.css` other than `base`, and the partials it includes, MUST NOT contain `data-appearance` or `prefers-color-scheme`; appearance MUST be expressed through tokens only. |
| C3 | Pack CSS MUST select markup only through the markup contract: the classes and `data-*` attributes of the figure and its frames (`mkd-frame`, `data-device`, `data-chrome`, `data-fit`, `data-idiom`; R-REND-001), the role classes `mkd-<role>`, part classes `mkd-<role>__<part>`, modifier classes `mkd-<role>--<modifier>`, `data-el` (R-REND-002), the view attributes of R-REND-003 and the role-specific `data-*` attributes the role catalogue lists. |
| C4 | Pack CSS MUST write lengths in `px`; it MUST NOT depend on the frame unit being 1px (R-DEV-005). |
| C5 | Pack CSS MUST NOT import fonts, images or other resources from the network, and MUST NOT require JavaScript. |
| C6 | The `base` pack's CSS MUST define the structure of every render role (layout, parts, states) so that a pack without CSS still renders a usable wireframe. |
| V1 | The contract test parses every pack's CSS and fails on an unscoped selector or on appearance branching. |

---

### R-PACK-008 — Shipped packs

The selection answers SRC-2: SwiftUI, Windows with Fluent, the most popular web frameworks — React
through Material UI (its current major version) and Angular through Angular Material — and SAPUI5;
Bootstrap and shadcn/ui are the proposed additions, covering the most common non-Material web
styles. Ant Design, Tailwind Catalyst, IBM Carbon and GitHub Primer followed (ADR-13). The element catalogue of each pack is on the
[Pack catalogue](catalogue.md) page.

The platform packs added in 0.3 widen coverage to Android and the Linux desktops (SRC-4); the retro packs serve enthusiasts and historical documentation (SRC-5); the easter eggs reward readers who reach the end of the documentation.

Release 0.4 adds four web kits from the recommended-next list (Ant Design, Tailwind Catalyst, IBM Carbon, GitHub Primer), the cross-platform .NET toolkit Avalonia UI and five retro systems (NLS, Windows 1.0, NeXTSTEP, Windows 95, Mac OS X Aqua); the retro pages are ordered by year so the section reads as a history of the GUI.
**At 0.11.0 (SRC-18).** Four further retro systems, the Amiga and four handhelds join, each specified on
the [Retro and handheld packs](retro-handheld.md) page. The Retro group is ordered by the year each
system first appeared; the handhelds followed the current mobile frameworks in the Mobile group, which the
generator assigns by their default device (`phone`), until they moved to a Retro Mobile group of their own after
Retro (R-PACK-012.C10, SRC-33). Since then the Web group is in alphabetical order of its labels, so C43 no longer
places its web packs by hand (R-PACK-012.C9).

**Operating-system packs and real logos (SRC-23).** C12 names the packs that imitate a whole system;
each shows its bare desktop and the desktop with applications running (C10), faithful to the system
(R-PACK-031), and draws the system's real logos with a trademark notice (C11, ADR-16).
The notice is a single sentence in `pack.json` (`trademarks`), written once and shown twice: in the
gallery's pack facts and at the foot of the example site's pack page. The operating-system packs whose
real logos are drawn now or by their own follow-up issues carry it already (C13); swiftui names the
Apple logo among its icon names.


**As built (#67).** `gem` draws the Atari logo (its glyph `atari-logo`, in the Desktop Info box) and joins
the packs of C13 with the notice of R-PACK-022.C13.


**As built (#68).** `geos` draws the Commodore logo (its glyph `commodore-logo`, in the GEOS info box, and
on the GEOS system file's icon) and joins the packs of C13 with the notice of R-PACK-023.C13.


**As built (#69).** `riscos` draws the Acorn logo (its glyph `acorn-logo`, the Task Manager's icon at the right
end of the icon bar) and joins the packs of C13 with the notice of R-PACK-024.C13.


**As built (#110).** `xerox-star` has no requirement of its own, so its system examples and period are
named here (C14, C15). The reference is the 8010's bit-mapped screen dump and the photograph of its
screen on the Xerox Star pages the GUI timeline links to (SRC-18): application windows tiled so that they
never overlap and open at the left, clear of the icons on the right; property and option sheets the only
windows allowed over them; an opened icon left on the desktop as a white ghost; no waste basket, which
came later; and a window header two lines deep, its name boxed at the centre of a band of black and white
lines and its commands below. The Star showed no logo on its screen, so the pack has no trademark notice.
Charts are dithered, as Star printed them in halftones; the pack's own `ChoiceButtons` keep the Star's
reverse-video choices while a core segmented picker becomes boxes to tick (R-PACK-031.C5).

**As built (#111).** `lisa` has no requirement of its own either, so its system examples and period are
named here (C16, C17). The examples show the Office System 1.0 that shipped with the Lisa in 1983 — the
issue asked for the Profile, the Clipboard and the Wastebasket, which later versions renamed — from the
Office System 1.0 tour and the 3.1 screen dumps on the Lisa pages the GUI timeline links to (SRC-18): the icons along
the bottom of a 50 % grey desktop, overlapping windows of which only the front one is active, its title
reversed between stripes, an opened object left on the desktop as a white silhouette, and no Apple menu.
The Lisa drew the Apple logo only on its keyboard's command key, so the pack draws it where that key
appears on screen: before a menu command's shortcut letter and in LisaCalc's status panel. The pixel
artwork of the logo is taken from the screen dumps and drawn as the pack's own glyph and as SVG in its
stylesheet (ADR-16.D4); the notice names the Office System's tools as well.

**As built (#112).** `mac-classic` has no requirement of its own, so its system examples and period are
named here too (C18, C19). The examples show System 6 on the compact black-and-white Macs, compared with
the System 1.1 screenshots on the Macintosh pages the GUI timeline links to (SRC-18): the Finder with the
disks down the right of a 50 % grey desktop and the Trash in its corner, MacWrite with its ruler, MacPaint
with its tools and patterns, and HyperCard, whose cards were exactly the size of that screen. The Apple
menu is titled with the real Apple logo instead of the neutral glyph it had before (ADR-16.D1, SRC-23),
drawn as SVG in the pack's stylesheet and as its own glyph; menu shortcuts keep the ⌘ key the Mac used.
The notice names the system's applications as well. MultiFinder's application icon at the right end of
the menu bar shows that MacWrite is in front.

**As built (#113).** `win2` has no requirement of its own, so its system examples and period are named
here (C20, C21). The examples follow the Windows 2.03 screenshots on toastytech's GUI Gallery (SRC-18),
whose default colour scheme the pack now draws in place of its earlier grey desktop, white menu bars and
dark blue caption: a light cyan desktop and menus, the active caption light blue, every title in a black
box, dithered window frames and scroll-bar shafts, the chosen menu command light red and the modal frame
light blue, in the fixed-pitch System font. Windows overlap and the active one is always on top. An
iconised application stood on the desktop as its icon alone, with no name, wherever it was put down. The
mimics are the applications people ran on Windows 2: Microsoft Excel 2 and Aldus PageMaker 1.0, which
shipped with the Windows run-time, and Windows Write. Windows 2 showed no logo on its desktop, so the pack
draws none and has no trademark notice.

**NeXTSTEP (C22, C23).** The pack shows NeXTSTEP 3.3 as it looked on the monochrome MegaPixel display, which
NeXT shipped with the NeXTstation and the NeXTcube and on which NeXTSTEP drew in four greys; the colour NeXTstations
showed the same interface with colour icons, so the four greys are the period the pack imitates. The examples follow the
NeXTSTEP 2.0 and 3.3 screenshots on toastytech's GUI Gallery: applications have no menu bar, the active one's main
menu stands at the top-left corner of the screen, and its submenus can be torn off and left on screen; the Dock of
64-point tiles stands at the right edge, the NeXT logo on its first tile and the Recycler at its foot. The mimics are
applications people ran on NeXT machines: Mail and Edit, which came with the system, and Lotus Improv, the spreadsheet
that first shipped on NeXTSTEP. NeXT had no dark mode, so the dark appearance turns the greys round.

**Windows 3.1 (C24, C25).** The pack shows Windows 3.1 as Setup left it, in the Windows Default colour scheme: a
light grey desktop, navy active captions, white inactive ones, and a white application workspace. It is drawn on the
800 × 600 Super VGA screen in sixteen colours, which Windows 3.1 Setup offered beside VGA; the examples follow the
Windows 3.1 screenshots on toastytech's GUI Gallery. Program Manager is the shell: its program groups open as child
windows or lie minimised along the bottom of its workspace, and nothing stands on the desktop but minimised
applications. The pack draws its own 32-point program icons in the VGA colours, without the frame the earlier
stylesheet put round them. The mimics are the accessories and games that came with Windows 3.1: File Manager,
Paintbrush, Solitaire and Write; Write's About box shows the Windows logo, the waving flag of Windows 3.1, drawn from
SVG in the stylesheet. Windows 3.1 had no dark mode; the dark appearance is a high-contrast scheme on a black desktop.

**Windows 95 (C26, C27).** The pack shows Windows 95 as Setup left it, in the Windows Standard colour scheme, on an
800 × 600 Super VGA screen in 256 colours, the mode most Windows 95 machines ran; the examples follow the Windows 95
screenshots on toastytech's GUI Gallery. A 256-colour screen gives the system only the twenty static colours of the
palette (the sixteen VGA colours and four more), and applications the rest; the period palette is those twenty, so the
bevels' light edge, `#dfdfdf` in the scheme, is drawn in the face grey, and the tooltip's pale yellow is the palette's
cream, as a 256-colour screen showed them. Pictures are dithered to the levels of those colours, which comes close to
the halftone palette of the time. High colour was rejected as the period because it would leave the shared examples'
pictures and pastel hues unchanged, which most Windows 95 screens could not show. The desktop holds the shell's own
icons down its left edge and the taskbar along its bottom; the Start button carries the Windows logo, the waving flag
drawn from SVG in the stylesheet, and the Start menu's banner reads Windows 95. The mimics are the programs that came
with Windows 95: Windows Explorer, WordPad, Minesweeper and Paint. The dark appearance is the High Contrast Black
scheme Windows 95 shipped.

**Windows XP (C34, C35).** The pack shows Windows XP in its default Luna Blue style on the 800 × 600 screen of
toastytech's Windows XP screenshots. XP ran in 32-bit colour, so, as for Mac OS 9 and Mac OS X, faithfulness comes from
the controls, the icons and the logo rather than from a palette: pictures are shown as they are. The wallpaper is drawn
by the stylesheet as a green hill under a blue sky with clouds, after *Bliss*, whose photograph the pack never ships;
its colours are read from the screenshots. The XP flag on the start button, the All Programs menu, Explorer's throbber
and Windows Media Player is drawn from SVG in the stylesheet, its four panes in the colours of the screenshots. The
mimics are programs that came with Windows XP: Windows Explorer's My Computer, Windows Media Player 8, Outlook Express 6
and Paint. The dark appearance is the pack's Luna Noir variant, with the hill at dusk.

**Windows Vista (C36, C37).** The pack shows Windows Vista with Aero on the 1024 × 768 screen of toastytech's Windows
Vista screenshots. Vista ran in 32-bit colour, so, as for Windows XP, faithfulness comes from the controls, the icons and
the logo rather than from a palette: pictures are shown as they are. The wallpaper is drawn by the stylesheet after the
aurora Vista shipped as its default, ribbons of green light over a deep teal, and every picture is a drawn thumbnail,
never a photograph. The Windows flag on the Start orb is drawn from SVG in the stylesheet, its four panes in the colours
of the orb in the screenshots. The Sidebar with the Clock, Slide Show and Feed Headlines gadgets stands along the right
edge as on a freshly installed Vista. The mimics are programs that came with Windows Vista: Windows Explorer, Windows
Media Player 11, Windows Photo Gallery and Windows Mail. Vista had search boxes with a magnifier in the shell, which the
pack keeps on its own `SearchBox` and `StartSearch`; a shared example's search field is drawn as a plain edit control,
as R-PACK-031.C5 asks of every pack with a period. The dark appearance is the pack's graphite colourisation, with a
darker aurora.

**Windows 11 (C38).** The `fluent` pack imitates the WinUI 3 controls of Windows 11 apps, so its system examples show
Windows 11 itself, on the pack's own 1280 × 800 desktop, compared with the Windows 11 desktop screenshot of
Wikipedia's article. Windows 11 is the present, so the pack declares no period and nothing is degraded (ADR-25.C2);
faithfulness comes from the shell's parts, the logo and the icons. The wallpaper is drawn by the stylesheet after
Bloom, Windows 11's default, never the picture. The Windows 11 logo on Start is drawn from SVG in the stylesheet, its
four squares in the blues of the screenshot. The Start menu follows the current one: search, Pinned, Recommended and
All in category view, the account and power at its foot. The mimics are Windows 11's own File Explorer, Microsoft
Edge and Outlook, and the desktop with running applications shows them in a snap layout. Because `fluent` is also
the pack of real WinUI and web mockups, the shell's elements and icons are additions with names of their own: a
mockup that does not use them looks as it did before.

**macOS, iOS and iPadOS (C39).** One pack imitates three systems, so it shows a desktop or home screen of each, with
ids of their own (`swiftui-mac-…`, `swiftui-iphone-…`, `swiftui-ipad-…`). They follow version 26, which the pack's
controls imitate, not the later 27, whose desktop and home screens differ mostly in the wallpaper and a few icons.
The present has no period, so nothing is degraded (ADR-25.C2). A current Mac shows no hard disk on the desktop until a
setting asks for it, so the examples show an external disk, which it does show. The pack is above all the pack of
real app mockups: everything the systems need is an addition with a name of its own, and the one visible change for an
existing mockup is the real Apple logo in place of the generic app icon. The wallpapers, icons and logo are drawn
anew; every person, file, message and web page is invented (ADR-16.C2).

**Android (C40).** The examples follow Android 16, which the pack's controls imitate, as a phone with Google's apps
shows it: the Pixel-style launcher of the emulator's screenshots, with its default wallpaper redrawn. The default icons
in colour come from the Android 15 screenshot, because the Android 16 one has themed icons switched on. Google redrew
several of its app icons with gradients during 2026; the pack keeps the flat ones of Android 15 and 16. The overview is
laid out as in an Android 12 screenshot, the only clean one at hand: a card in the middle under its icon, the actions
below. Google's apps use a blue scheme where the pack's baseline is purple, so `GoogleApp` carries that scheme for one
screen and leaves every other mockup alone. The Android robot hardly appears on a running phone; it is there for
mockups that name the system, where `Icon("android")` was the generic app icon before. The present has no period, so
nothing is degraded (ADR-25.C2); every person, message, place and web page is invented (ADR-16.C2).

**Android's text and sheets (C44).** A filled button is drawn in the primary colour, so a red label on it cannot be read;
Material draws such an action outlined, and the pack does so when the author colours the label. A sheet's title stands
24 points from its sides and its content follows it; list rows have insets of their own and reach the sides, so that
their pressed state and their dividers do.

A yellow made for a fill cannot be read as text on a light surface, so text in a named colour takes a darker ink of the
same hue in light; in dark the named colours read as they are, all but gray. A symbol alone is a picture, not text: a yellow star stays
yellow. Where Material has a pair for a fill it is used (on-primary on the first series of a chart); the fill itself
stays, since it is what a reader recognises. Flutter's Cupertino widgets imitate iOS, whose blue on white is below AA;
they are kept as iOS draws them. In light, the clock and the date of `android-desktop` are white on a pale wallpaper, as in
the screenshots of Android 16, with a shadow; they are the one text of the examples that is below AA.

The third text colour (`.tertiary`, a hint, a date under a title) was near Material's outline colour, which is made for
lines (in dark it was that colour): 4.24:1 on the dimmest light surface and 2.95 to 3.9:1 on the higher dark containers
(#217). It is drawn a step further from the surfaces, `#615c66` in light and `#b7b3bd` in dark (`#b8b3bd` in `flutter`),
at least 4.5:1 on all of them; the outline colour itself is unchanged.

**The shared examples (C45).** Every pack draws these six, so they are put right in the base pack and in the examples
themselves. A plot is drawn in one logical size and scaled, text included, so a wide card made its labels huge; 1.3 is
as far as they still look like labels. Half an hour is too low for two lines. Three columns do not fit a phone, whose
own systems show the first; an author who gives the columns widths has decided otherwise. A `maxWidth` narrows a part
that fills its stack, and the stack's alignment then says where it stands, as in SwiftUI.

**The figures of `swiftui` and `win95` (C46).** Three cards beside each other on an iPhone leave 73 points for a value,
less than "1,284" takes in title size; four on the admin console's screen leave 99 pixels in Windows 95, less than
"$128.4k" takes at the base pack's 26 pixels in a reader's fallback font.

**Three figures in a phone's row (C47, C49).** Every pack meets the same narrow cards, and at their own sizes of 26 to 32
pixels "1,284" ended up to 6 pixels past its card for a Linux reader (#220). A figure cannot wrap and must not be shortened,
and one card a row would fill the phone with three numbers, so the figure is drawn smaller, with room to spare in the widest
usual letters. The twentieth lets the old systems whose "phone" is a whole wide screen keep their large figures.

**GNOME (C41).** The examples follow GNOME 48 and 49, which the pack's controls imitate. GNOME has no desktop icons and no
taskbar: a session starts in the Activities overview, so that is the full desktop, with the file manager's window on the
first workspace and the dash below; outside it only the top bar and the windows are left, which the example with running
applications shows. The GNOME foot marked the main menu of older GNOME panels; today's shell shows it on neither the
desktop nor the overview, so the examples do not, and it is there for mockups that name the system. The wallpaper is
drawn after the blue default of the newer screenshot, never the picture. The shell is dark whatever the appearance: the
dark style turns the applications and the wallpaper only. GNOME's windows have just the close button by default, as the
pack's `HeaderBar` draws. Because `gtk` is above all the pack of real app mockups, the shell's parts and icons are
additions with names of their own. Application content is invented (ADR-16.C2).

**KDE Plasma (C42).** The examples follow Plasma 6.4 with the Breeze style, which the pack's controls imitate. The prompt's
issue asked for the KDE logo on the launcher; Plasma itself ships Kickoff with the Plasma logo, the three dots and the
chevron, so the examples show that, and the KDE logo is there as `KdeLogo()` and for
`KickoffButton(icon: "kde.logo")`, which some distributions and icon themes set. `kde` and `plasma` keep the generic icon
because existing mockups use them. Home and the Trash stand on the desktop, as Plasma's default desktop folder has the
Trash and distributions add the home folder. Kickoff takes the focus while it is open, so the windows behind it are
inactive. The wallpaper is a simplified drawing after Plasma 6.4's default, never the picture. Because `kde-plasma` is
above all the pack of real app mockups, the system's parts and icons are additions with names of their own. Application
content is invented (ADR-16.C2).

**Recorded gap (audit 2026-12-14).** C14 to C42 are clauses about one pack each (its examples and, for the retro packs, its declared period): `xerox-star`, `lisa`, `mac-classic`, `win2`, `nextstep`, `win31`, `win95`, `macos9`, `cde`, `aqua`, `winxp`, `vista`, `fluent`, `swiftui`, `android`, `gtk` and `kde-plasma`, with C10 the rule they instance. The newer packs (R-PACK-033 to R-PACK-039) hold such clauses in a requirement of their own. Moving these seventeen packs' clauses into requirements of their own, with a test case each (their tests are already one file per pack, `python/tests/test_retro_<pack>.py`, #152), changes no obligation but is a rewrite of one item into seventeen; it was not done in this audit.

**Why the move was not made (audit 2026-12-16, #218).** Clause labels are permanent, and the code cites them: 69 files of the code, its tests and its `trace:` comments name `R-PACK-008.C14` to `C42` (and `C10`, `C11`, `C45`, `C47`), and the specification auditor may not edit code. A clause moved to another item would leave those citations pointing at a clause that is no longer there. The move therefore needs an issue that moves the clauses and rewrites the citations in the same commit. Proposal for it: one requirement per pack group, each taking the example clause and the period clause of its packs under new labels and leaving here a one-line pointer under the old label (C14 to C42 retired in place, never reused): the 1980s-90s retro packs (`xerox-star`, `lisa`, `mac-classic`, `win2`, `nextstep`, `win31`, `win95`, `macos9`, `cde`), the 2000s Windows and Mac packs (`aqua`, `winxp`, `vista`), and the modern system packs (`fluent`, `swiftui` into R-PACK-048, `android`, `gtk`, `kde-plasma`, with C44 and C46 to C48 following their pack: `android`, `swiftui` and `win95`, `vuetify`). C1 to C13 and C45 stay here as the rules for all packs.

**As built (audit 2026-12-16).** C1 names the six systems `swiftui` presents (R-PACK-047, R-PACK-048). C39 still counts the seven examples of Apple's first three systems; the examples that followed, the Mac's settings and documents windows and those of watchOS, visionOS and tvOS, are now named at its end, in gallery order as `python/tests/test_modern_packs.py` checks them.

**R-PACK-008.TC-1 — The shipped packs**

Automated. Steps 1 and 6 were written by the test backfill for the pack area (#59); steps 1 and 6 grow with
each pack issue of C8 (its pack is then listed and placed).

1. `python/tests/test_packs.py` `ShippedPackTests.test_shipped_packs`: `mockitdown packs` lists exactly the ids of C1,
   C7 (without `lcars`, `phosphor`, `hologram`) and of C8 and C43 that are built, no pack outside C1, C7, C8 and C43 is
   built, and `mockitdown packs --all` adds the three easter eggs; every listed pack's `framework` and `version` keys are non-empty (C1, C6,
   C7, C8, C43).
2. `test_packs_load_and_roles_exist`, `test_tokens_have_light_and_dark` and `test_module_names_are_unique`:
   every pack loads, declares import modules, light and dark tokens, and its elements map to real roles;
   the registry makes each extend `base` (R-PACK-003.C1) (C2).
3. `python/tests/test_syntax.py` and the conformance cases of the `swiftui` area: `import SwiftUI`
   selects `swiftui` (C3).
4. `test_every_element_renders` and the Reference pages (R-PACK-012, `gen_reference.py --check`):
   every element a pack defines renders, with its `doc` line and variants listed (C4).
5. The conformance corpus (R-REPO-004.C2, every shipped pack at least once) and the SwiftUI and Material
   control tests: style modifiers map to `variant` and render the framework's variants (C5).
6. `python/tests/test_site_nav.py` `TestSiteNav.test_group_order`: the Reference nav and `shared/reference/index.json`
   list the Retro, Mobile and Retro Mobile groups in the order of C9 and the packs of C43 where it places them, leaving out packs not yet built (C9, C43).
7. `python/tests/test_packs.py` `PackTests.test_every_element_has_a_doc_line`: no element of any `shared/packs/*/pack.json`
   has an empty or missing `doc` line (C4).
8. One test file per web and themed pack, `python/tests/test_web_<pack>.py` (`mui`, `angular-material`, `sapui5`,
   `bootstrap`, `shadcn`, `antd`, `tailwind`, `carbon`, `primer`, `vuetify`, `prime`) and `test_themed_<pack>.py`
   (`sketch`, `hologram`, `lcars`, `phosphor`), with the checks of `tests/pack_particulars.py`: the pack's identity,
   its import modules (each selects it, no other pack claims them), its theme's documented light and dark tokens, its
   elements under the framework's own names with their roles, doc lines and rendered samples, its type scale's
   aliases, and its attribute and modifier aliases; the themed files also find the pack's `<pack>-screen` case using
   every element of its own and `pack-<pack>-variants-<n>` cases showing every variant of them (C1, C3, C4, C5).

**R-PACK-008.TC-2 — Operating-system examples**

Automated, grown by each pack issue that builds a system's examples:

1. `python/tests/test_retro_packs.py` (`SystemExamplesTests`): for every operating-system pack of C12
   whose examples are built, `shared/patterns/index.json` has at least two entries whose `packs` name the
   pack — one whose id ends in `-desktop`, one whose id ends in `-running` (the desktop with
   applications running) — and at least two application mimics among the pack's entries; each file
   exists, imports no module other than the pack's, and renders without an error diagnostic (C10). The
   test's list of built packs is C12's list (C12). A pack whose full desktop is built
   ahead of its other examples (`DESKTOP_ONLY`; none since #151 built `news`'s) has its `-desktop` entry, imports only its own
   modules and renders without an error diagnostic (C10).
2. The pack's example-site page (`python/examples/site/docs/<group>/<pack>.md`) holds a mockup with the
   `-desktop` example's body and one with the `-running` example's body (C10).
3. The gallery's every-pack test (R-WEB-004.TC-1) renders them for the pack (C10).
4. `xerox-star` (C14, C15): `python/tests/test_retro_xerox_star.py` (`XeroxStarPackTests`): the pack's own
   examples are, in index order, `xerox-star-desktop`, `xerox-star-running` and `xerox-star-records`, each
   with `packs: ["xerox-star"]`, device `desktop`, chrome `none`, a title starting "Xerox Star: " (the
   mimics naming the document editor and records processing), the parts C14 names, no colour but black
   and white, no waste basket, rendering light and dark without a diagnostic; the conformance case
   `xerox-star-screen` renders the desktop; the period of C15, its pictograms drawn by `DesktopIcon`, no
   token colour but black and white outside the chart series, the charts filtered; no shared pattern
   omits the pack or gives it a variant; no `trademarks` and no logo glyph; the example-site page holds
   both desktops' bodies. `typescript/tests/browser/retro-xerox-star.spec.mjs` (test "TC-2: xerox-star …"),
   light and dark: each example's frame is 1024 × 808 with the message line across its top; the
   application windows lie inside the screen, below the message line and left of every icon, and never
   overlap one another; every window and sheet header is a repeating line gradient of black and white,
   its name in a box of the paper colour outlined in ink centred on the window, its commands below the
   name and `?` first; every icon is right of the screen's middle and draws a `xerox-star:` glyph,
   documents, record files and folders hold their names inside; a ghost is paper on paper, a selected
   icon ink; no text says trash or waste; the desktop has the one window Projects (`?`, Close), the
   running example Q3 Report above Customers with the Paragraph Properties sheet (`?`, Done, Cancel,
   Defaults) and a dithered chart, the records example Customers above its record with the Filter
   Options sheet. `period.spec.mjs` (R-PACK-031.TC-1 steps 2 and 3) checks the palette, icons, pictures
   and controls of C15 for the pack. `retro-xerox-star.spec.mjs` (test "TC-2: the Paragraph Properties sheet …"), in the
   pack's letters and in wider ones: every field and choice of the running example's property sheet lies inside the
   sheet (C14, C15). `retro-xerox-star.spec.mjs` (test "TC-2: names inside the xerox-star pictograms …") draws each of the
   three examples alone: in the pack's letters no word of a name inside a document's, record file's or folder's pictogram
   is broken across lines ("Customers", "Blank Document"), and in those and in wider letters no part of an icon lies
   outside it; `XeroxStarPackTests` finds the pictogram name wrapping with `overflow-wrap: break-word`, not
   `anywhere` (C14).
5. `lisa` (C16, C17): `python/tests/test_retro_lisa.py` (`LisaPackTests`): the pack's own examples are,
   in index order, `lisa-desktop`, `lisa-running` and `lisa-draw`, each with `packs: ["lisa"]`, device
   `desktop`, chrome `none`, a title starting "Lisa Office System: " (the mimics naming LisaWrite and
   LisaCalc, and LisaDraw), the parts C16 names, no colour but black and white, no Apple menu, rendering
   light and dark without a diagnostic; `lisa-running` draws the `lisa:appleLogo` glyph twice; the
   conformance case `lisa-screen` renders the desktop; the screen is 720 × 364; the period of C17 with
   its own icons, `Image(systemName: "apple.logo")` drawing `lisa:appleLogo`, the shortcut's Apple key a
   `mask` of SVG in the stylesheet, `MenuItem`'s sample a shortcut letter, `DesktopIcon` offering `clock`,
   no token colour but black and white outside the chart series, the charts filtered; the notice of C16;
   no shared pattern omits the pack or gives it a variant but a compact one (C47); the example-site page holds both desktops'
   bodies. `typescript/tests/browser/retro-lisa.spec.mjs` (test "TC-2: lisa …"), light and dark: each
   example's frame is 720 × 364 with the menu bar across its top, File/Print its first menu; the desktop
   is a repeating conic gradient (the 50 % dither); at least five icons stand within 80 points of the
   screen's bottom, an opened one paper on paper without a drawing; every window lies inside the screen,
   below the menu bar and above the icons, its title centred; exactly one is active, its title ink with
   paper text over a striped gradient, the others' titles paper with ink text; the desktop's menus are
   File/Print, Edit, View and Disk and its one window Profile; the running example's menus are LisaWrite's,
   Sales Forecast inactive behind Sales Memo, both icons opened, two Apple logos and a worksheet of at
   least 40 cells; the drawing's menus end with Arrangement, Lines and Shades, its one window Office Plan
   with at least nine tools and the canvas, the one shortcut D drawn after an ink Apple key masked from
   SVG. `period.spec.mjs` checks the palette, icons, pictures and controls of C17 for the pack (C16, C17).
6. `mac-classic` (C18, C19): `python/tests/test_retro_mac_classic.py` (`MacClassicPackTests`): the pack's own
   examples are, in index order, `mac-classic-desktop`, `mac-classic-running`, `mac-classic-paint` and
   `mac-classic-hypercard`, each with `packs: ["mac-classic"]`, device `desktop`, chrome `none`, a title
   starting "Macintosh System 6: " (the mimics naming MacWrite and MacPaint, MacPaint, and HyperCard), the
   parts C18 names, no colour but black and white, a menu bar starting with the Apple menu, rendering light
   and dark without a diagnostic; the conformance case `mac-classic-screen` renders the desktop; the screen
   is 512 × 342; the period of C19 with its own icons, `Image(systemName: "apple.logo")` drawing
   `mac-classic:appleLogo`, the Apple menu's title a `mask` of SVG in the stylesheet, `AppleMenu`'s doc no
   longer naming a neutral glyph, `Ruler`, `MultiFinderIcon`, `StackIcon` and `CardArrow` with samples and
   `DesktopIcon` offering `stack`, no token colour but black and white outside the chart series, the dark
   `desktop` token the 50 % dither, the charts filtered; the notice of C18; no shared pattern omits the pack
   or gives it a variant but a compact one (C47); the example-site page holds both desktops' bodies.
   `typescript/tests/browser/retro-mac-classic.spec.mjs` (test "TC-2: mac-classic …"), light and dark: each
   example's frame is 512 × 342 with the menu bar across its top, File its first menu after the Apple menu,
   whose title at the left is an ink (paper when pulled down) box at least 11 × 13 masked by SVG; every
   window lies inside the screen below the menu bar; the desktop and running examples are a repeating conic
   gradient (the 50 % dither) with the Hard Disk at the top and the Trash at the bottom of the right edge and
   exactly one active window with a striped title bar; the desktop's menus are File, Edit, View and Special,
   the Apple menu pulled down with About the Finder… and the eight desk accessories, its one window Hard Disk
   with the System Folder, MacWrite, MacPaint and HyperCard and the disk's icon opened; the running
   example's menus are MacWrite's, Harbour inactive behind Letter to Ana, the MultiFinder icon at the menu
   bar's right end, a ruler and a canvas; MacPaint's menus end with Goodies, Font, FontSize and Style, its
   one active window Harbour with twenty tools and the canvas; HyperCard's menus are File, Edit and Go, with
   Home, at least eight stacks and two arrows. `period.spec.mjs` checks the palette, icons, pictures and
   controls of C19 for the pack (C18, C19).

7. `win2` (C20, C21): `python/tests/test_retro_win2.py` (`Win2PackTests`): the pack's own examples are, in
   index order, `win2-desktop`, `win2-running` and `win2-pagemaker`, each with `packs: ["win2"]`, device
   `desktop`, chrome `none`, a title starting "Windows 2: " (the mimics naming Microsoft Excel and Write, and
   PageMaker), the parts C20 names, no colour but the sixteen EGA colours, exactly one active window,
   rendering light and dark without a diagnostic; the conformance case `win2-screen` renders the desktop;
   the screen is 640 × 480; the light tokens of C20; the period of C21 with its own icons and no `icons`
   aliases left, `DialogIcon("exclamation")` drawing `win2:exclamation`, every token colour of both
   appearances one of the sixteen, the dark desktop and map colours its own; `ClockFace`, `SizeBox` and
   `Worksheet` with samples; no `trademarks` and no logo glyph; no shared pattern omits the pack or gives it
   a variant but a compact one (C47); the example-site page holds both desktops' bodies. `typescript/tests/browser/retro-win2.spec.mjs`
   (test "TC-2: win2 …"), light and dark: each example's frame is 640 × 480; the desktop light cyan (black
   in dark); every window lies inside the screen with a dithered frame (a repeating conic gradient), its
   title in a black (white in dark) box with white (black) text and its arrow boxes masked from SVG, the
   caption light blue when active and white otherwise, the menu bar light cyan; exactly one window is
   active and drawn on top of the others; every iconised application draws a `win2:` glyph and shows no
   name; the desktop's windows are Clock behind MS-DOS Executive (File, View, Special; drives A, B and C,
   C reversed; the path C:\WINDOWS; at least fourteen files; the clock face) with the Calendar and Cardfile
   icons; the running example's are Write - REPORT.WRI behind Microsoft Excel - SALES.XLS with their menus,
   at least sixty cells, one active cell, the reference E6, the status line Page 1 reversed, a dithered
   scroll-bar shaft and the MS-DOS Executive and Paint icons; PageMaker's one window has its seven menus and
   eight tools; the `PopupMenu` sample's chosen command is light red with white text on a light cyan menu
   (white with black text on black in dark). `period.spec.mjs` checks the palette, icons, pictures and
   controls of C21 for the pack (C20, C21).

8. `gsos`, which has its own requirement: R-PACK-021.TC-2 checks its examples (R-PACK-021.C15) and period
   (R-PACK-021.C16), the Apple logo it draws and its notice (C10, C11, C12).
9. `amiga`, which has its own requirement: R-PACK-019.TC-1 and TC-2 check its examples (R-PACK-019.C9, C11),
   period (R-PACK-019.C12), its own icons and the Amiga key it draws, and its notice (C10, C11, C12).
10. `nextstep` (C22, C23): `python/tests/test_retro_nextstep.py` (`NextstepPackTests`): the pack's own examples are,
   in index order, `nextstep-desktop`, `nextstep-running` and `nextstep-improv`, each with `packs: ["nextstep"]`,
   device `screen`, chrome `none`, a title starting "NeXTSTEP 3.3: " (the mimics naming Mail and Edit, and Lotus
   Improv), the parts C22 names, no colour but the four greys, exactly one key window, rendering light and dark
   without a diagnostic; the conformance case `nextstep-screen` renders the desktop; the screen is 1120 × 832; the
   period of C23 with its own icons, `DockTile("Mail", icon: "Mail")` drawing `nextstep:mail`, every token colour of
   both appearances one of the four greys, the light desktop, face, key and inactive titles and selection of C22,
   the dark desktop black and its map, menu and callout colours its own; `CategoryTile` (role `chip`, variant
   `category`) with a sample; the logo of C22 (`DockTile(icon: "Workspace")` drawing `nextstep:nextLogo`, the
   stylesheet's `--mkd-next-logo` SVG mask and logo token) and the notice; no shared pattern omits the pack or gives
   it a variant but a compact one (C47); the example-site page holds both desktops' bodies. `typescript/tests/browser/retro-nextstep.spec.mjs`
   (test "TC-2: nextstep …"), light and dark: each example's frame is 1120 × 832, the workspace dark grey (black in
   dark); the main menu's top-left corner at the screen's, its last items Hide and Quit (Log Out in the Workspace);
   the Dock's top and right edges at the screen's, its first tile the NeXT logo masked from SVG in black at least 48
   points wide, its last the Recycler at the screen's foot, every tile a `nextstep:` icon; every window inside the
   screen and left of the Dock, the key window's title black with white text (white with black in dark) and the
   others' light grey with black (dark grey with white), exactly one key window, on top; the desktop's Workspace menu
   and its ten items, its one window File Viewer with the available space, at least three shelf icons, two path
   icons and three browser columns, one docked application running; Mail's menu and the torn-off Message menu,
   north-quay.rtf behind the key Active.mbox, at least five messages, two miniwindows at the screen's foot, the Mail
   and Edit tiles without the ellipsis; Improv's menu, Sales Plan: Chart behind the key Sales Plan: Worksheet, the
   tiles Product, Year and Quarter, at least five rows and a chart. `period.spec.mjs` checks the palette, icons,
   pictures and controls of C23 for the pack (C22, C23).

11. `win31` (C24, C25): `python/tests/test_retro_win31.py` (`Win31PackTests`): the pack's own examples are, in
   index order, `win31-desktop`, `win31-running` and `win31-write`, each with `packs: ["win31"]`, device `desktop`,
   chrome `none`, a title starting "Windows 3.1: " (the mimics naming File Manager, Paintbrush and Solitaire, and
   Write), the parts C24 names, no colour but the sixteen of C25, exactly one active window, rendering light and dark
   without a diagnostic; the conformance case `win31-screen` renders the desktop; the screen is 800 × 600; the period
   of C25 with its own icons, `ProgramItem("Write", icon: "Write")` drawing `win31:write`, every glyph filled only
   with palette colours or the current colour, every token colour of both appearances one of the sixteen, the light
   Windows Default colours of C24 (the desktop `#c0c0c0`, the captions, frames, menus, selection, button face and
   Solitaire's green table), the dark desktop black and its map, menu, callout and table colours its own;
   `PaintToolbox`, `PaintTool`, `LineSizeBox`, `PaintPalette`, `PlayingCard` and `WindowsLogo` with samples; the logo
   of C24 (`WindowsLogo()` drawing `win31:windowsLogo`, the stylesheet's `--mkd-windows-logo` SVG mask) and the
   notice; no shared pattern omits the pack or gives it a variant; the example-site page holds both desktops' bodies.
   `typescript/tests/browser/retro-win31.spec.mjs` (test "TC-2: win31 …"), light and dark: each example's frame is
   800 × 600, the desktop light grey (black in dark); every window inside the screen, exactly one active and on top,
   in light its caption navy with white text and the others' white with black text; every minimised application's
   icon a `win31:` icon inside the screen; Program Manager's menus, its one open group Main with its eight programs
   in order drawn as `win31:` icons and the four minimised groups; File Manager, Paintbrush and Solitaire in that
   order, only Solitaire active, their menus, the drives a, b and c, at least twelve files, eighteen `win31:` tools,
   28 palette colours, a face-down card, four empty foundations, at least seven face-up cards and the green table,
   Program Manager minimised; Write behind its About box, the box's texts and the Windows logo masked from SVG,
   32 points wide, painted red, green, blue and yellow. `period.spec.mjs` checks the palette, icons, pictures and
   controls of C25 for the pack. Test "TC-2: win31 icon titles break between words only", in the pack's letters and
   in wider ones: no icon's title breaks inside a word (C24, C25).

12. `win95` (C26, C27): `python/tests/test_retro_win95.py` (`Win95PackTests`): the pack's own examples are, in index
   order, `win95-desktop`, `win95-running` and `win95-paint`, each with `packs: ["win95"]`, device `desktop`, chrome
   `none`, a title starting "Windows 95: " (the mimics naming Explorer, WordPad and Minesweeper, and Paint), the parts
   C26 names, no colour but the twenty of C27, no window active on the desktop and exactly one in the others, a
   taskbar button per window with the active one's pressed, 81 mine cells and two counters, rendering light and dark
   without a diagnostic; the conformance case `win95-screen` renders the desktop; the screen is 800 × 600; the period
   of C27 with its own icons, every icon alias naming one of them, `DesktopIcon("My Computer", systemImage:
   "my.computer")` drawing `win95:computer`, every glyph filled only with palette colours or the current colour, every
   token colour of both appearances and every colour written in the stylesheet one of the twenty, the light Windows
   Standard colours of C26, the dark desktop black and its map, menu, callout, workspace, counter and mine colours its
   own; `MineField`, `MineCell`, `MineCounter`, `FaceButton`, `PaintToolBox`, `PaintTool`, `ColorBox`, `Ruler`,
   `WindowsLogo`, `RichEdit` and `Workspace` with samples; the logo of C26 (`StartButton()` and `WindowsLogo()`
   drawing `win95:windowsLogo`, the stylesheet's `--mkd-windows-logo` SVG mask, the Start menu's banner Windows 95) and
   the notice; no shared pattern omits the pack or gives it a variant; the example-site page holds both desktops'
   bodies and no longer speaks of a neutral glyph. `typescript/tests/browser/retro-win95.spec.mjs` (test "TC-2: win95
   …"), light and dark: each example's frame is 800 × 600, the desktop teal (black in dark), the taskbar 28 points
   high along the screen's whole bottom, face grey (black), with a clock; the Start button first, labelled Start, its
   logo 16 points wide masked from SVG and painted red, green, blue and yellow; every window inside the desktop above
   the taskbar with a `win95:` caption icon, in light its caption navy when active and grey otherwise, the active one
   on top; the taskbar's buttons are the windows' titles in order, each with a `win95:` icon, the active window's
   pressed; the desktop's five icons in order down the left edge drawn as `win95:` icons, My Computer inactive with its
   menus and five `win95:` file icons, every desktop icon's name centred below it and at most 3 points wider at each side,
   the Start button pressed, the banner Windows 95, the seven Start menu items with
   their own icons, the menu at the screen's left above the taskbar and Programs' menu beside it; Exploring - (C:),
   Letter - WordPad and Minesweeper in that order, only Minesweeper active, their menus, the ruler, 81 cells, two
   three-digit counters red on black and the `win95:smiley` face; Paint's one active window with its menus, sixteen
   `win95:` tools, 28 colours and the grey (black) workspace. `period.spec.mjs` checks the palette, icons, pictures
   and controls of C27 for the pack. The test runs a second time in a Linux reader's wider letters (R-WEB-005.C7), with the
   same result. `test_glyph_black_shows_in_dark` and the test "TC-2: win95's glyphs keep their black outlines visible in
   dark": the token `glyph-ink` is black in light and `#808080` in dark, and in dark no glyph's black is drawn black
   (C26, C27).

13. `macos9` (C28, C29): `python/tests/test_retro_macos9.py` (`MacOS9PackTests`): the pack's own examples are, in
   index order, `macos9-desktop`, `macos9-running` and `macos9-quicktime`, each with `packs: ["macos9"]`, device
   `screen`, chrome `none`, a title starting "Mac OS 9: " (the mimics naming AppleWorks and SimpleText, and QuickTime
   Player), the parts C28 names, no colour written but the pack's own tokens, exactly one active window each, the Apple
   menu first and the Application menu naming the frontmost application (Finder, AppleWorks, QuickTime Player),
   rendering light and dark without a diagnostic; the conformance case `macos9-screen` renders the desktop; the screen
   is 800 × 600 with chrome `none`; the period of C29 (`truecolor`, `photo`, text fallback, no magnifier among the
   period icons) with its own icons, every icon alias naming one of them, `Label(…, systemImage: "archivebox")` drawing
   `macos9:hardDisk` and `ApplicationMenu("Finder")` `macos9:finder`; the light desktop `#31427b`, the Platinum greys
   and the six logo stripes; every colour token of the light appearance defined in the dark one, the dark desktop its
   own; no `data-appearance` in the stylesheet; `Ruler`, `MetalWindow`, `RoundButton`, `TimeBar`, `TimeSlider`,
   `AppleMenu` and `ApplicationMenu` with samples; the logo of C28 (`AppleMenu()` and `Image(systemName:
   "apple.logo")` drawing `macos9:appleLogo`, the stylesheet's `--mkd-apple-logo` SVG mask painted with the six logo
   tokens, no neutral glyph) and the notice; no shared pattern omits the pack or gives it a variant but a compact one (C47); the example-site
   page holds both desktops' bodies and no longer speaks of a neutral glyph.
   `typescript/tests/browser/retro-macos9.spec.mjs` (test "TC-2: macos9 …"), light and dark: each example's frame is
   800 × 600, the desktop `#31427b` (`#1c274a` in dark), the menu bar 20 points high across the screen's top, Platinum
   grey in light; the Apple menu first, its logo at least 12 points wide masked from SVG and painted in the six
   stripes; the Application menu last at the right end, naming the frontmost application with a `macos9:` icon; every
   window inside the screen below the menu bar, exactly one active and on top, its title bar pinstriped unless it is
   metal, the inactive ones' plain; Macintosh HD at the top of the right edge, the Trash at its bottom, the Control
   Strip at the bottom left with at least six `macos9:` modules; the Finder's menus, the Apple menu's sixteen items in
   order with their `macos9:` icons and Macintosh HD active; AppleWorks's menus, Read Me inactive behind Letter (WP)
   and the ruler; QuickTime Player's menus, the Movies folder inactive behind the metal Harbour.mov window with its
   gradient, the time slider, at least five round `macos9:` buttons and the movie wider than 300 points.
   `period.spec.mjs` checks the icons, pictures and controls of C29 for the pack (C28, C29).

14. `cde` (C30, C31): `python/tests/test_retro_cde.py` (`CdePackTests`): the pack's own examples are, in index order,
   `cde-desktop`, `cde-running` and `cde-calendar`, each with `packs: ["cde"]`, device `desktop`, chrome `none`, a title
   starting "CDE: " (the mimics naming the Text Editor, the Mailer and the Terminal, and the Calendar and the Style
   Manager), the parts C30 names, no colour written but the pack's own tokens, exactly one active window each, written
   last, the Front Panel's controls in order with four workspace buttons, rendering light and dark without a
   diagnostic; the conformance case `cde-screen` renders the desktop; the screen is 1152 × 900; the period of C31 (the
   light and dark lists, `dither-palette`, text fallback, no magnifier among the period icons) with its own icons,
   every icon alias naming one of them, every glyph filled only with the static colours, `DtIcon(…, icon: "folder")`
   drawing `cde:folder`, `FrontPanelControl(…, icon: "Dtmail")` `cde:mailbox` and `Label(…, systemImage:
   "archivebox")` `cde:homeFolder`; the light colours of C30 and C31; every token of each appearance in its list,
   every colour written in the stylesheet in both, every colour token of base's defined in both appearances, no
   `data-appearance` in the stylesheet; `DtWindowIcon`, `IconPath`, `CalendarMonth`, `CalendarDay`, `SolarisLogo`,
   `FrontPanel` and `WorkspaceSwitch` (four columns) with samples; the logo of C30 (`SolarisLogo()` drawing
   `cde:solarisLogo`, the stylesheet's `--mkd-solaris-logo` SVG mask tiled 113 × 88 over the workspace) and the notice;
   no shared pattern omits the pack or gives it a variant; the example-site page holds both desktops' bodies.
   `typescript/tests/browser/retro-cde.spec.mjs` (test "TC-2: cde …"), light and dark: each example's frame is
   1152 × 900 and the workspace fills it, its colour the backdrop (`#524a8c`, `#2f3437` in dark) under the logo's shadow
   and face, both masked from SVG; the Front Panel along the screen's bottom, centred, its ten controls each a `cde:`
   icon below its arrow, five either side of the switch, whose buttons are One to Four (the workspace buttons' blue with
   white text in light), One current, with the lock, the busy light and Exit; every window inside the screen above the
   Front Panel, in light its frame and title maroon when active and slate otherwise, exactly one active and on top;
   minimised windows `cde:` icons at the screen's left edge; the File Manager's menus, the path's four folders, at least
   ten `cde:` icons on the select colour, the Terminal and Calculator minimised; Terminal and Mailer - Inbox inactive
   behind the Text Editor, their menus, at least five messages, the text on the cream text background, the File
   Manager minimised; the Style Manager inactive behind the Calendar, its menus, a seven-column month of 35 days and
   nine `cde:` settings. `period.spec.mjs` checks the palette, icons, pictures and controls of C31 for the pack (C30,
   C31).


15. `aqua` (C32, C33): `python/tests/test_retro_aqua.py` (`AquaPackTests`): the pack's own examples are, in index order,
   `aqua-desktop`, `aqua-running`, `aqua-itunes` and `aqua-safari`, each with `packs: ["aqua"]`, device `screen`,
   chrome `none`, a title starting "Mac OS X: " (the mimics naming Mail, Safari and iTunes, iTunes, and Safari), the
   parts C32 names, no colour written but the pack's own tokens, exactly one active window each, the Apple menu first
   and the application menu after it naming the frontmost application (Finder, Mail, iTunes, Safari), rendering light
   and dark without a diagnostic; the conformance case `aqua-screen` renders the desktop; the screen is 1024 × 768 with
   chrome `none`, the version Mac OS X 10.2; the period of C33 (`truecolor`, `photo`, text fallback, no magnifier among
   the period icons) with its own icons, every icon alias naming one of them, `Label(…, systemImage: "archivebox")`
   drawing `aqua:hardDisk` and `DockItem("Finder", icon: "finder")` `aqua:finder`; the light desktop and logo colours
   of C33; every colour token of the light appearance defined in the dark one, the dark logo its own; no
   `data-appearance` in the stylesheet; `AppleMenu`, `SourceList`, `SourceItem`, `BookmarksBar` and `Bookmark` with
   samples; the logo of C32 (`AppleMenu()`, `SystemMenu()` and `Image(systemName: "apple.logo")` drawing
   `aqua:appleLogo`, the stylesheet's `--mkd-apple-logo` SVG mask painted with the logo tokens, no neutral orb) and the
   notice; no shared pattern omits the pack or gives it a variant but a compact one (C47); the example-site page holds both desktops' bodies
   and no longer speaks of a neutral bead. `typescript/tests/browser/retro-aqua.spec.mjs` (test "TC-2: aqua …"),
   light and dark: each example's frame is 1024 × 768, the desktop a gradient, the menu bar 22 points high across the
   screen's top; the Apple menu first, its logo at least 13 points wide masked from SVG, painted in the blue gel in light
   and not in dark, white while pulled down; the application menu second, in bold, naming the frontmost application;
   every window inside the screen below the menu bar, exactly one active and on top, its close button red in light,
   the others' not; Macintosh HD (`aqua:hardDisk`) at the top of the right edge; the Dock centred on the screen's
   bottom edge with at least eight items, the Finder first and running, the Trash last, every item an `aqua:` picture
   without a tile; the Finder's menus, the Apple menu's eleven items in order and Macintosh HD active; Mail's menus,
   the two inactive metal windows (iTunes first) behind Mail's active viewer with its drawer and the LCD, the Finder,
   Mail, Safari and iTunes running; iTunes's menus, its active metal window with the previous, pause and next buttons,
   the LCD and the sources Library, Radio and Music Store first, every source an `aqua:` icon; Safari's menus, the
   inactive Untitled TextEdit window behind its active metal window and at least four bookmarks. `period.spec.mjs`
   checks the icons, pictures and controls of C33 for the pack (C32, C33).

16. `winxp` (C34, C35): `python/tests/test_retro_winxp.py` (`WinXPPackTests`): the pack's own examples are, in index order,
   `winxp-desktop`, `winxp-running`, `winxp-media-player`, `winxp-outlook-express` and `winxp-paint`, each with
   `packs: ["winxp"]`, device `desktop`, chrome `none`, a title starting "Windows XP: " (the mimics naming My Computer,
   Windows Media Player and Outlook Express, Windows Media Player, Outlook Express, and Paint), the parts C34 names, no
   colour written but the pack's own tokens (Paint's picture and colour box excepted), as many taskbar buttons as
   windows in the same order, only the active window's pressed (none on the desktop, where the Start menu is open),
   rendering light and dark without a diagnostic; the conformance case `winxp-screen` renders the desktop; the screen is
   800 × 600 with the device `desktop`; the period of C35 (`truecolor`, `photo`, text fallback, no magnifier among the
   period icons) with its own icons, every icon alias naming one of them and drawing it (`Image(systemName:)` of each
   alias), `DesktopIcon("Recycle Bin", systemImage: "recycle.bin")` drawing `winxp:recycleBin`; the light flag, sky and
   hill colours of C34 and C35; every colour token of the light appearance defined in the dark one, the dark sky its own;
   no `data-appearance` in the stylesheet; `WindowsLogo`, `Throbber`, `CascadeMenu`, `GroupHeader`, `FolderBar`,
   `PaneHeader`, `PreviewPane`, `MediaPlayer`, `PlayerTaskList`, `PlayerTask`, `NowPlaying`, `Playlist`, `PlaylistItem`,
   `PlayerStatus`, `TransportBar`, `TransportButton`, `PaintToolBox`, `PaintTool`, `ColorBox` and `Workspace` with their
   roles and samples; the logo of C34 (`StartButton()`, `WindowsLogo()`, `Throbber()` and `BrandGlyph()` drawing
   `winxp:windowsLogo`, the stylesheet's `--mkd-windows-logo` SVG mask painted with the four logo tokens, no neutral
   glyph) and the notice; the desktop's Start menu with both columns, its All Programs cascade drawing the flag at least
   twice and the start button the flag; no shared pattern omits the pack or gives it a variant; the example-site page
   holds both desktops' bodies and no longer speaks of a neutral glyph. `typescript/tests/browser/retro-winxp.spec.mjs`
   (test "TC-2: winxp …"), light and dark: each example's frame is 800 × 600, the desktop a gradient holding the sky and
   hill colours in light and not in dark, the taskbar 30 points high across the screen's bottom with a gradient, the
   clock and the notification area at the right edge; the start button first at the left edge labelled start, its flag
   at least 18 points wide masked from SVG and painted in the four logo colours; every window inside the desktop above
   the taskbar, at most one active and on top, the taskbar buttons the windows' titles in order with the active one's
   pressed and each an own icon; the Recycle Bin (`winxp:recycleBin`) at the bottom right; on the desktop the start
   button pressed, My Computer inactive with its six menus, the throbber's flag, the three task pane sections and the
   three group headers, the Start menu at the screen's left edge down to the taskbar with Internet and E-mail first,
   the ten places and Log Off and Turn Off Computer, each an own icon, and All Programs beside it, Windows Catalog and
   Windows Update first under the flag; running: My Computer and Windows Media Player inactive behind Outlook Express
   with its folder bar and preview; the player's seven tasks with Now Playing chosen, the flag at the list's foot, the
   black Now Playing pane, at least three playlist songs, Ready and the play, stop, previous and next buttons; Outlook
   Express's six menus, nine toolbar buttons with own icons, the folder bar Inbox, own folder icons and the preview;
   Paint's six menus, sixteen own tools and 28 colours. `period.spec.mjs` checks the icons, pictures and controls of C35
   for the pack (C34, C35).

17. `vista` (C36, C37): `python/tests/test_retro_vista.py` (`VistaPackTests`): the pack's own examples are, in index order,
   `vista-desktop`, `vista-running`, `vista-media-player`, `vista-photo-gallery` and `vista-mail`, each with
   `packs: ["vista"]`, device `desktop`, chrome `none`, a title starting "Windows Vista: " (the mimics naming Windows
   Explorer, Windows Media Player and Windows Photo Gallery, Windows Media Player 11, Windows Photo Gallery, and Windows
   Mail), the parts C36 names, no colour written but the pack's own tokens, as many taskbar buttons as windows in the
   same order, only the active window's pressed (none on the desktop, where the Start menu is open), rendering light and
   dark without a diagnostic; the conformance case `vista-screen` renders the desktop; the screen is 1024 × 768 with the
   device `desktop`; the period of C37 (`truecolor`, `photo`, text fallback, no magnifier among the period icons, the
   stylesheet drawing `SearchBox`'s) with its own icons, every icon alias naming one of them and drawing it
   (`Image(systemName:)` of each alias), `DesktopIcon("Recycle Bin", systemImage: "recycle.bin")` drawing
   `vista:recycleBin`; the light flag and aurora colours of C36 and C37; every colour token of the light appearance
   defined in the dark one, the dark aurora its own; no `data-appearance` in the stylesheet; `WindowsLogo`,
   `GroupHeader`, `DriveTile`, `Thumbnail` (its six variants), `SlideShowGadget`, `FeedGadget`, `RefreshButton`,
   `MediaPlayer`, `PlayerTabs`, `PlayerTab`, `TransportBar`, `TransportButton`, `SeekBar`, `Playlist`, `PlaylistItem`,
   `ToolBar`, `ToolBarButton` and `PreviewPane` with their roles and samples; the logo of C36 (`StartOrb()`,
   `StartButton()`, `WindowsLogo()` and `BrandGlyph()` drawing `vista:windowsLogo`, the stylesheet's `--mkd-windows-logo`
   SVG mask painted with the four logo tokens, no neutral glyph) and the notice; the desktop's Start menu with both
   panes and the user's picture, the orb the flag; no shared pattern omits the pack or gives it a variant; the
   example-site page holds both desktops' bodies and no longer speaks of a neutral glyph.
   `typescript/tests/browser/retro-vista.spec.mjs` (test "TC-2: vista …"), light and dark: each example's frame is
   1024 × 768, the desktop a gradient holding the aurora's base and glow in light and not in dark, the taskbar 30 points
   high across the screen's bottom with a gradient, Quick Launch's own icons, the clock and the notification area at the
   right edge; the round orb first at the left edge, its flag at least 18 points wide masked from SVG and painted in the
   four logo colours; the Sidebar at the right edge above the taskbar with the clock, a slide show and View headlines;
   every window inside the desktop left of the Sidebar and above the taskbar, at most one active and on top, the
   taskbar buttons the windows' titles in order with the active one's pressed and each an own icon; the Recycle Bin
   (`vista:recycleBin`) at the top left; on the desktop the orb pressed, Computer inactive with its favorite links, own
   command icons, the two group headers and the two drives, the Start menu at the screen's left edge down to the
   taskbar with the user's picture, Internet and E-mail first, every program an own icon, the thirteen places without
   icons, the power, lock and arrow buttons and Start Search; running: Pictures and Windows Media Player inactive behind
   Windows Photo Gallery, at least six thumbnails drawn as gradients; the player's six tabs with Library chosen, the
   seven transport buttons with the large Pause, at least three songs listed, own tree icons; Windows Photo Gallery's
   eight commands with own icons, own tree icons, at least eight thumbnails and its eight controls; Windows Mail's six
   menus, seven toolbar buttons with own icons, own folder icons and the preview. `period.spec.mjs` checks the icons,
   pictures and controls of C37 for the pack (C36, C37).

18. `fluent` (C38): `python/tests/test_modern_packs.py` (`FluentSystemTests`): the pack's own examples are, in index
   order, `fluent-desktop`, `fluent-running`, `fluent-file-explorer`, `fluent-edge` and `fluent-outlook`, each with
   `packs: ["fluent"]`, device `desktop`, chrome `none`, a title starting "Windows 11: " (the mimics naming File
   Explorer, Microsoft Edge and Outlook), the parts C38 names, no colour written but the pack's own tokens, as many
   taskbar buttons as windows in the same order, only the active window's pressed (none on the desktop, where the
   Start menu is open), rendering light and dark without a diagnostic; the conformance case `fluent-screen` renders
   the desktop; no period and no own screen size; its own colour icons, each alias naming its glyph and drawing it,
   no glyph named like a shared icon, and the shared icons (`folder`, `gear`, `Home`, `Mail` …) still drawn from the
   shared set; the light logo and Bloom colours of C38; every colour token of the light appearance defined in the
   dark one, the dark Bloom its own; no `data-appearance` in the stylesheet; the shell's elements with their roles
   and samples; the logo (`StartButton()` and `WindowsLogo()` drawing `fluent:windowsLogo`, the stylesheet's
   `--mkd-windows-logo` SVG mask painted with the two logo tokens) and the notice; the Start menu with its search,
   sections, at least twelve pinned apps, the account and power; the example-site page holds both desktops' bodies.
   `SystemExamplesTests` lists `fluent` (step 1). `typescript/tests/browser/modern-packs-fluent.spec.mjs` (test "TC-2:
   fluent …"), light and dark: each example's frame is 1280 × 800, the desktop a gradient holding the Bloom's sky and
   deepest blue in light and not in dark, the taskbar 48 points high across the screen's bottom, its apps centred
   with Start first and the search box, the weather at the left, the tray and the clock (time over date) at the
   right edge, the pinned apps own icons; the logo at least 18 points wide masked from SVG and painted in the two
   logo blues; every window inside the desktop above the taskbar, at most one active and on top, the taskbar buttons
   the windows' titles in order with the active one's pressed and its indicator 16 points long (6 otherwise), each an
   own icon; the Recycle Bin (`fluent:recycleBin`) at the top left; on the desktop Start pressed, File Explorer
   inactive on Home, the Start menu centred 8 to 16 points above the taskbar with its search, the sections Pinned,
   Recommended and All, at least twelve pinned apps in rows (Edge first) and four categories, own icons throughout,
   the user's picture and power; running: Microsoft Edge active on the left half (640 × 752), File Explorer and
   Outlook in the right quarters (640 × 376), none with a round corner; File Explorer on This PC with its own tree
   icons and the drives; Microsoft Edge with at least three tabs, the first selected, and the address; Outlook's app
   bar of own icons with Mail chosen and at least five messages (C10, C38).

19. `swiftui` (C39): `python/tests/test_modern_packs.py` (`SwiftUISystemTests`): the pack's own examples are, in index
   order, the four app examples and then the seven of C39, each with its device, chrome, the title's start and the
   names of the apps it shows, importing no module file, rendering light and dark without a diagnostic; the conformance
   cases `swiftui-screen` and `swiftui-home-screen` render the Mac desktop and the iPhone Home Screen; no period;
   `Image(systemName: "apple.logo")`, `Image(systemName: "applelogo")`, `AppleLogo()` and `AppleMenu()` draw
   `swiftui:appleLogo`, and the notice; every other own icon has an alias starting `apple.`, no glyph or alias is named
   like a shared icon, and the shared icons (`folder`, `gear`, `envelope` …) are still drawn from the shared set; the
   three wallpapers are SVG data URLs and nothing else is loaded; the dark appearance defines the shell's colours
   anew; the Mac examples' windows from back to front with only the last active, the Dock's twenty-four items in the
   order of the macOS 26 screenshot with the running apps marked, the Apple logo before the front app's name, the
   external disk; the home screens' widgets, apps and Docks; the iPhone apps under the status bar; the example-site
   page holds the five bodies. `SystemExamplesTests` lists `swiftui` (step 1) with a desktop or home screen of each of
   its systems (`swiftui-mac`, `swiftui-iphone`, `swiftui-ipad`) and running applications on the Mac and the iPhone.
   `typescript/tests/browser/modern-packs-apple.spec.mjs` (test "TC-2: swiftui …"), light and dark: the wallpaper an SVG
   over the whole screen; the menu bar across the top with the Apple logo at the left at least 12 points high, the
   front app's name in bold and the clock at the right; every window between the menu bar and the Dock with corners of
   at least 16 points, the last one alone active and on top; the Dock centred less than 20 points above the bottom
   edge, its twenty-four own icons on one line from the Finder to the Trash; the home screens' wallpaper behind the
   status bar, the widgets inside it, square app icons in four columns on the iPhone and six on the iPad, the docked
   ones in the Dock, the red counts on the icons' top right corners, Search above the iPhone's Dock; the Messages and
   Safari fields inside the screen at its bottom (C10, C39).

20. `android` (C40): `python/tests/test_modern_packs.py` (`AndroidSystemTests`): the pack's own examples are, in index
   order, the five of C40, each on the phone with the pack's own chrome, a title starting "Android: " and naming what it
   shows, importing no module file, rendering light and dark without a diagnostic under the Android status bar; the
   conformance case `android-screen` renders the home screen; no period; `Icon("android")`, `Icon("android.logo")` and
   `AndroidLogo()` draw `android:androidRobot` in `#3ddc84`, and the notice; every other own icon has an alias starting
   `android.`, no glyph or alias is named like a shared icon, and the Material names (`mail`, `phone`, `settings`,
   `restaurant` …) are still drawn from the shared set; the wallpaper and the street map are SVG data URLs and nothing
   else is loaded; every rule of the stylesheet partial names one of the shell's own elements or an own icon; the dark
   appearance defines the shell's and the blue scheme's colours anew; the home screen's five apps, the hotseat's five and
   the search box after them; the overview's cards, Maps before Chrome, and its two actions; the parts of Gmail, Google
   Maps and Messages; the example-site page holds the home screen's and the overview's bodies. `SystemExamplesTests`
   lists `android` (step 1). `typescript/tests/browser/modern-packs-android.spec.mjs` (test "TC-2: android …"), light and dark:
   the wallpaper an SVG on the whole frame under a white status bar; two rows of five round 54-point icons in the same
   columns, only the upper row named; the search box a centred pill below them and above the gesture handle; Chrome's
   card 272 points wide in the middle under its icon, Maps' cut off by the left edge, the actions below; the blue
   scheme's surface, Compose, Start chat and selected tab colours; the map an SVG that only dark filters, its five places
   and the search box inside the screen, the panel over its bottom edge, the three buttons above the panel, directions
   in teal. The test runs
   a second time in a Linux reader's wider letters (R-WEB-005.C7), with the same result (C10, C40).

21. `gtk` (C41): `python/tests/test_modern_packs.py` (`GnomeSystemTests`): the pack's own examples are, in index order,
   the four of C41, each on the `wide` screen without chrome, a title starting "GNOME: " and naming what it shows,
   importing no module file, rendering light and dark without a diagnostic; the conformance case `gtk-screen` renders the
   overview; no period; `gnome`, `gnome.logo` and `GnomeLogo()` draw `gtk:gnomeFoot`, the sole and four toes in the
   current colour, and the notice; no example names the foot; every other own icon has an alias starting `gnome.`, no glyph
   or alias is named like a shared icon, and the freedesktop names (`folder`, `user-home-symbolic`, `user-trash` …) are
   still drawn from the shared set; the wallpaper is an SVG data URL and nothing else is loaded; every rule of the
   stylesheet partial names one of the shell's own elements or an own icon; the shell's colours are those of the
   screenshots in both appearances, and dark defines the windows' and the wallpaper's anew; the dash's six applications,
   the two workspaces, the eight folders and the ten places of Files; Calendar and Files in the backdrop behind Text
   Editor; the parts of Calendar, with 42 days, and of Text Editor; the example-site page holds the overview's and the
   running applications' bodies. `SystemExamplesTests` lists `gtk` (step 1).
   `typescript/tests/browser/modern-packs-gtk.spec.mjs` (test "TC-2: gtk …"), light and dark: the 32-point bar with the clock
   in the middle, black except in the overview, and no foot; the search entry, the first workspace and the dash centred,
   the next workspace smaller and cut off by the right edge; Files' icon over its window's lower edge and in front of it;
   six 64-point icons in the dash and one dot; two rows of four folders; Text Editor alone undimmed and in front; the
   windows' light and dark colours; 42 equal days with today's on Monday the 23rd, and the events inside the window in
   four colours (C10, C41).

22. `kde-plasma` (C42): `python/tests/test_modern_kde_plasma.py` (`PlasmaSystemTests`): the pack's own examples are, in
   index order, the four of C42, each on the `wide` screen without chrome, a title starting "KDE Plasma: " and naming what
   it shows, importing no module file, rendering light and dark without a diagnostic; the conformance case
   `kde-plasma-screen` renders the desktop; no period; the Plasma logo on every example's launcher, the KDE logo for
   `kde.logo` and `KdeLogo()` and on none of them, and the notice; every own icon has an alias starting `kde.`, or
   `plasma.logo`, no glyph or alias is named like a shared icon, and `kde`, `plasma`, `folder`, `user-home`,
   `systemsettings` … are still drawn from the shared set; the wallpaper is an SVG data URL and nothing else is loaded;
   every rule of the stylesheet partial names one of the system's own elements or an own icon; the eight folders and
   twelve places of Dolphin, the eleven categories and six actions of Kickoff; Dolphin and KMail inactive behind Kate,
   and the panel's tasks pinned, running and active; the parts of Kate and of KMail; the example-site page holds the
   desktop's and the running applications' bodies. `SystemExamplesTests` lists `kde-plasma` (step 1).
   `typescript/tests/browser/modern-packs-plasma.spec.mjs` (test "TC-2: kde-plasma …"), light and dark: the panel 44 points high
   and 8 off the edges with the launcher, the five tasks, the tray, the clock and Show Desktop inside it in that order;
   each window inside the screen above the panel, its title in the middle and its title bar's colour that of its state;
   Kickoff 655 × 516 over the panel's left end, its categories inside their list and its applications in four columns;
   the twelve places with Home selected, eight 58-point folders in three columns and the summary at the window's foot;
   Kate in front of Dolphin and KMail; Kate's status bar on one line inside the window under the source; KMail's unread
   messages in blue, the date under the status icon, and the message below the list. The test runs
   a second time in a Linux reader's wider letters (R-WEB-005.C7), with the same result (C10, C42).

23. `android` (C44): `AndroidSystemTests.test_readable_text_colours`: green at 4.5:1 or more on every light surface, and
   the third text colour on every surface, light and dark, in `android` and in `flutter` (#217); `test_readable_inks`: in `android` and `flutter`, light and dark, the ink of each of the thirteen
   named colours on every surface, the label colour on each of the six series, the text on the callout and the place
   labels on the map at 4.5:1 or more. `typescript/tests/browser/android.spec.mjs`, light and dark: every text of every
   gallery example and element sample at AA, text over a drawn wallpaper or a picture not measured (`flutter.spec.mjs` for `flutter`'s, but for the Cupertino texts R-PACK-046's
   tests name); in both packs, text, a label and a plain button in named colours at AA on seven surfaces, while a shape, a
   rating, a symbol alone, an icon button and text on a black ground keep the named colour; the names and shares on six
   series at AA; `AppIcon` and `AtAGlance` white only in a `HomeScreen`, and a `CarouselItem`'s text only over a picture;
   five kinds of disabled button, with red, white and destructive text, drawn as the plain disabled one; in `android` and `flutter`, a filled button with `.foregroundStyle(.red)`, `.accentColor` or `.secondary` is
   outlined on a clear ground, one in white, with a background, disabled or destructive keeps its ground, and the texts
   of those buttons and of an alert with destructive filled, text and tonal buttons are at AA; a sheet's text, field,
   switch, slider, check box and full-width button are 24 points from its sides, its divider and list rows 0, the switch 8 below the field, also for a
   stack given to `.sheet(isPresented:)`, where the author's own padding stays, also in wider letters (C44).

24. The shared examples (C45): `SharedExampleMarkupTests` (`python/tests/test_shapes_charts.py`) and "plots and short
   events" (`typescript/tests/unit/render.test.ts`): a chart's plot names its height, and an event under an hour, but
   not one of a whole hour in a day of ten or twelve, is marked short. `typescript/tests/browser/shared-examples.spec.mjs`
   in every pack showing the example: no chart of `dashboard` and `admin-console` is drawn above 1.3 or below 0.45 times
   its size, and the charts of `dashboard` fill one row of a screen wider than 1100 points; no event of `calendar`
   draws its time over its title or cuts the title's height; at `phone`, `list-detail` shows one column and, like
   `wizard`, neither reaches past the screen nor cuts its content, all four step titles shown, and on the pack's own
   device, in its letters and in wider ones, each column of `list-detail` lies inside the screen; the card of `sign-in`
   stands in the middle at its own device, `desktop` and `phone`. `calendar` and `wizard` also in wider letters.
   In `base`, a limited card follows a leading, trailing or default stack, and a chart with a frame height fills it.

25. The figures of `swiftui` and `win95` (C46): the test "keeps the figures of dashboard and admin-console inside their
   cards …" of `typescript/tests/browser/shared-examples.spec.mjs`, once for each of the two packs as it is and once in
   wider letters: no label, value or change of a `Stat` in `dashboard` (3 cards) and `admin-console` (4 cards) reaches
   into its card's padding, and neither they nor `wizard` reach past the screen or cut their content.

26. The content of `admin-console`, `data-table` and `dashboard` (C47): the test "keep their content in its card and on
   the screen" of `typescript/tests/browser/shared-examples.spec.mjs`, in four parts over every pack showing the
   examples, normal and in wider letters (R-WEB-005.C7, with .06em between them as a margin): no text, control or table reaches past its card or the screen or is cut or
   shortened, and the texts a reader needs are shown. "in swiftui a scroll view goes on under the home indicator and a
   list in a card has no backdrop": `dashboard` and, light and dark, `wizard` on an iPhone.

   "three key figures beside each other on a phone are drawn smaller, two or a figure on a wider screen are not" (C49):
   in `base`, `gtk` and `carbon`, three `Stat`s in an `HStack` and in a `Grid` of three columns, given as a number and as a
   list, at 20 pixels on a phone and at the pack's size at `desktop`; two, two columns and a `VStack` at the pack's size.

27. `vuetify` (C48): `typescript/tests/browser/web-packs.spec.mjs`, "the current page of vuetify's pagination reads on its
   ground": light and dark, the current page's number in the text colour at 4.5:1 or more on its ground.

Manual: the pack's issue compares the examples side by side with the reference screenshots its own
requirement's TC-M1 names (C10); for `xerox-star`, which has none, the 8010's bit-mapped screen dump and
the photograph of its screen on the Xerox Star pages the GUI timeline of SRC-18#refs links to, with the
shared calendar, chat and dashboard (R-PACK-031.TC-M1) (C14, C15); for `lisa`, which has none either,
the Lisa Office System 1.0 tour and the Office System 3.1 screen dumps on the Lisa pages the GUI
timeline of SRC-18#refs links to, with the same shared examples (C16, C17); for `mac-classic`, which has
none either, the System 1.1 screenshots (the Finder, MacWrite, MacPaint) on the Macintosh pages the same
timeline links to, with the same shared examples (C18, C19); for `win2`, which has none either, the
Windows 2.03 screenshots (the MS-DOS Executive, the accessories, a dialog, Notepad, Write with a message
box) on toastytech's Windows 2.03 page in the GUI Gallery, with the same shared examples (C20, C21); for `nextstep`, which has none either, the NeXTSTEP 2.0 screenshots (the desktop, Mail with
Digital Webster, the window list) and the NeXTSTEP 3.3 ones on toastytech's NeXTSTEP pages, with the shared calendar,
chat, dashboard, settings, product page and kanban board (C22, C23); for `win31`, which has none either, the
Windows 3.1 screenshots (the default desktop, Program Manager, File Manager, the accessories, the games and the
logo) on toastytech's Windows 3.1 pages, with the shared calendar, chat, dashboard, settings, product page,
kanban board, sign-in, wizard and mail client (C24, C25); for `win95`, which has none either, the Windows 95
screenshots (the desktop, the Start menu, Explorer, WordPad, Paint, Minesweeper and the logo) on toastytech's
Windows 95 pages, with the same shared examples (C26, C27); for `macos9`, which has none either, the
Mac OS 9.2.2 screenshots (the desktop with About This Computer, the Finder's folders, Sherlock 2 and QuickTime Player)
on toastytech's Mac OS 9.2.2 page, with the same shared examples (C28, C29); for `cde`, which has none either,
the Solaris 8 CDE screenshots (the desktop with the Workspace menu and subpanels, the File Manager with the Icon
Editor, and the Calculator, Calendar and Application Manager) on toastytech's Solaris 8 page, with the same shared
examples (C30, C31); for `aqua`, which has none either, the Mac OS X 10.1 screenshots (the desktop with the Finder's
icon, list and column views, the Dock and the Apple menu's blue gel logo, System Preferences) on toastytech's Mac OS X
pages, with the same shared examples (C32, C33); for `winxp`, which has none either, the Windows XP screenshots (the
default desktop with the Start menu, My Computer with its task pane, Windows Media Player 8) on toastytech's Windows XP
pages, with the same shared examples (C34, C35); for `vista`, which has none either, the Windows Vista screenshots (the
desktop with the Sidebar, the Start menu, Explorer on a folder, Flip 3D) on toastytech's Windows Vista pages, with the
same shared examples (C36, C37); for `fluent`, the Windows 11 desktop screenshot of Wikipedia's Windows 11 article (the
Bloom wallpaper, the Start menu with Pinned, Recent and All, the centred taskbar with Start and search) (C38); for `swiftui`, the macOS Tahoe, iOS 26 and iPadOS 26 screenshots of
Wikipedia's articles (the desktop with the menu bar and the Dock, the two home screens) and its Safari screenshot on
macOS 26 (C39); for `android`, the Android 16, Android 15 and Android 12 (app switcher) screenshots of Wikimedia Commons
and the Gmail, Google Maps and Google Messages screenshots of Wikipedia's articles (C40); for `gtk`, the GNOME 48 on GNOME OS (desktop, overview, application
grid), GNOME Shell, GNOME Files, GNOME Text Editor and GNOME Calendar screenshots and the GNOME logo of Wikimedia Commons
(C41); for `kde-plasma`, the KDE Plasma 6.4.5 (light, dark, application launcher), Dolphin 25.08 and Kate 25.04 and 25.08
screenshots and the KDE logo of Wikimedia Commons, and the screenshot of KMail on apps.kde.org (C42).

**R-PACK-008.TC-3 — Trademark notices**

1. `python/tests/test_pack_registry.py` (`TrademarkTests`): the shipped packs whose `pack.json` names an
   element, icon or glyph saying `logo` (not `logout`), `AppleMenu`, `StartButton` or `StartOrb`, or whose
   `pack.css` draws the Amiga key, are exactly `amiga`, `android`, `aqua`, `beos`, `blackberry`, `cde`, `fluent`, `gem`, `geos`, `gsos`, `gtk`,
   `irix`, `kde-plasma`, `lisa`, `mac-classic`, `macos9`, `newton`, `nextstep`, `palm`, `riscos`, `swiftui`, `vista`, `win31`, `win95`, `wince` and `winxp`; each of
   them and each pack of C13 declares a `trademarks` string saying "trademark(s) of" an owner, with the `amiga`, `android`, `aqua`,
   `beos`, `blackberry`, `cde`, `fluent`, `gem`, `geos`, `gsos`, `gtk`, `irix`, `kde-plasma`, `lisa`, `mac-classic`, `macos9`, `newton`, `nextstep`, `palm`, `riscos`, `swiftui`, `vista`, `win31`, `win95`, `wince`
   and `winxp` notices written by hand; `base`,
   `mui`, `bootstrap`, `nls`, `win1`, `win2` and `lcars` have none (C11, C13, C20, C22, C24, C26, C28, C30, C32, C34, C36, C38, C39, C40, C41, C42). A pack declaring none takes its
   parent's (R-PACK-002.C1).
2. `python/tests/test_shared.py` (`ReferenceJsonTests`): `shared/reference/mac-classic.json` and
   `winxp.json` carry their notices in `trademarks`, `base.json` and `lcars.json` null; the gallery shows
   them (R-WEB-004.TC-12) (C11).
3. `python/tests/test_examples.py`: the Reference pages of `mac-classic` and `winxp` end with
   `## Trademarks` and the notice, those of `base`, `mui` and `nls` have no such section; in the Zensical
   build the `mac-classic` page shows the notice after every rendered element, and `base` has no
   `trademarks` heading (C11).

**Realizes.** F-3 · **Decisions.** ADR-13, ADR-16, ADR-25, ADR-26

| | Statement |
|---|---|
| C1 | mockitdown MUST ship these packs: `base` (neutral wireframe, the core vocabulary), `swiftui` (SwiftUI on iOS, iPadOS, macOS, watchOS, visionOS and tvOS, one platform entry each, R-PACK-048), `fluent` (Fluent 2 · WinUI 3), `mui` (Material UI v9, React), `angular-material` (Angular Material), `sapui5` (SAPUI5 with the Fiori Horizon theme), `bootstrap` (Bootstrap 5.3), `shadcn` (shadcn/ui), `antd` (Ant Design 5, React), `tailwind` (Tailwind Catalyst, Tailwind Plus), `carbon` (IBM Carbon 11), `primer` (GitHub Primer), `vuetify` (Vuetify 3, Vue), `prime` (PrimeVue 4 / PrimeNG with the Aura theme), `slds` (Salesforce Lightning Design System 2, Cosmos theme), `atlassian` (Atlassian Design System, visual refresh), `sketch` (hand-drawn wireframe), `android` (Jetpack Compose Material 3), `gtk` (GTK 4 with libadwaita), `qt` (Qt 6 Widgets, Fusion), `avalonia` (Avalonia UI 12, Fluent theme) and `kde-plasma` (KDE Plasma 6, Breeze). |
| C7 | mockitdown MUST ship the retro packs `nls` (Engelbart's NLS, 1968), `xerox-star` (Xerox Star), `lisa` (Lisa Office System), `mac-classic` (Macintosh System 1–6), `win1` (Windows 1.0), `win2` (Windows 2.x), `gsos` (Apple IIgs GS/OS), `nextstep` (NeXTSTEP, greyscale), `openstep` (OPENSTEP 4.2, the final colour release, R-PACK-050), `win31` (Windows 3.1.1), `win95` (Windows 95), `macos9` (Mac OS 9, Platinum), `cde` (Solaris CDE), `aqua` (Mac OS X Aqua), `winxp` (Windows XP, Luna) and `vista` (Windows Vista, Aero), and the hidden easter-egg packs `lcars`, `phosphor` and `hologram` (R-PACK-010, ADR-16). |
| C2 | Every shipped pack other than `base` MUST extend `base` directly or indirectly, declare at least one import module, define light and dark tokens, and choose a default device and per-device chrome that match its platform. |
| C3 | The `swiftui` pack MUST be selected by `import SwiftUI`. |
| C4 | Each framework pack SHOULD define elements for as many of its framework's components as practical, under the framework's own names, with documented `variants`; every element of every pack, `base` and the hidden packs included, MUST have a `doc` line saying what the element is in its framework. |
| C5 | Each framework pack MUST map the framework's style modifiers or properties onto attributes its CSS styles (for example a button style onto `variant`), so that the same core elements take on the framework's variants. |
| C6 | The pack's `framework` and `version` keys MUST name the imitated framework and the version whose design it follows. |
| C8 | mockitdown MUST also ship the retro packs `gem` (R-PACK-022), `geos` (R-PACK-023), `amiga` (R-PACK-019), `riscos` (R-PACK-024), `irix` (R-PACK-033), `beos` (R-PACK-025), `xerox-alto` (R-PACK-036), `perq` (R-PACK-037), `visi-on` (R-PACK-038) and `news` (R-PACK-039), `apple2-desktop` (R-PACK-052), `qnx-photon` (R-PACK-053), `os2` (R-PACK-054), `globalview` (R-PACK-055) and `ms-bob` (R-PACK-057) and the handheld packs `psion` (R-PACK-051), `magic-cap` (R-PACK-056), `newton` (R-PACK-026), `palm` (R-PACK-027), `wince` (R-PACK-028) and `blackberry` (R-PACK-029), each as its own requirement says. |
| C9 | The Retro group MUST list its packs in this order: `nls`, `xerox-alto`, `perq`, `xerox-star`, `lisa`, `visi-on`, `mac-classic`, `gem`, `win1`, `geos`, `news`, `apple2-desktop`, `win2`, `amiga`, `gsos`, `nextstep`, `riscos`, `win31`, `irix`, `ms-bob`, `win95`, `beos`, `cde`, `globalview`, `os2`, `openstep`, `macos9`, `aqua`, `winxp`, `qnx-photon`, `vista` (by the year each system first appeared); the Mobile group MUST list `swiftui` (its platform `ios`, R-PACK-048.C1; its other platforms stand in the Desktop group, `macos` directly after `fluent`, and in "Watch, TV and headset"), `android`, `ionic`, `flutter`; and the Retro Mobile group `psion`, `magic-cap`, `newton`, `palm`, `wince`, `blackberry` (R-PACK-012.C10). |
| C10 | The gallery MUST show, for every operating-system pack of C12, at least two examples of its own before the shared ones: a full desktop — the system's desktop (a handheld's home screen or launcher) with its file manager or launcher window, its menu bar or taskbar, and its disk or volume icons and Trash where the system has them — and the same desktop with applications running on it (on a single-tasking handheld, an application open over the system's own status area); at least two of the pack's own examples MUST mimic applications that were well known on that system, named descriptively in the entry's title; each is a pattern of `shared/patterns/` whose index entry names the pack (R-WEB-004.C14), and the pack's page on the example site MUST show the full desktop and the desktop with running applications. The pack's own requirement names its examples; for `nls` the examples are those of R-PACK-032. |
| C11 | A pack that draws a trademarked logo or icon (ADR-16.D1) MUST declare a `trademarks` notice in its `pack.json`, one string naming each mark and its owner (for example "Apple, the Apple logo and Macintosh are trademarks of Apple Inc."), the marks drawn from SVG or CSS in the pack's own files (ADR-16.D4); the gallery shows it in the pack's facts (R-WEB-004.C35) and the example site under a closing "Trademarks" heading, the last section of the pack's Reference page. |
| C13 | The packs `lisa`, `mac-classic`, `gem`, `geos`, `gsos`, `amiga`, `nextstep`, `riscos`, `win31`, `irix`, `win95`, `beos`, `cde`, `openstep`, `macos9`, `aqua`, `winxp`, `vista`, `newton`, `palm`, `wince`, `blackberry`, `psion`, `apple2-desktop`, `qnx-photon`, `os2`, `globalview`, `magic-cap`, `ms-bob`, `fluent`, `swiftui`, `android`, `gtk`, `kde-plasma`, `slds`, `atlassian`, `xerox-alto`, `perq`, `visi-on`, `news`, `appkit-classic`, `catalyst`, `fluent-web` and `flutter` MUST declare a `trademarks` notice (C11). |
| C12 | The operating-system packs MUST be every retro pack of C7 and C8 other than the hidden ones, every handheld pack of C8, and `swiftui`, `appkit-classic`, `android`, `fluent`, `gtk` and `kde-plasma`; their examples follow R-PACK-031. |
| C14 | The `xerox-star` pack, which has no requirement of its own, MUST show three examples of its own, each a pattern of `shared/patterns/` with `"packs": ["xerox-star"]`, device `desktop` (the 8010's 1024 × 808 display) and chrome `none`: `xerox-star-desktop`, the Star desktop (the message line across the top; the out- and in-baskets, a file drawer, a directory, documents, folders, a record file, the calculator and a printer in columns down the right of the stippled desktop, documents, record files and folders named inside their pictograms, a name breaking between its words and inside a word only when no line of the pictogram could hold it, and the others below theirs, one icon selected; the Projects folder open in a window at the top left, its icon a ghost); `xerox-star-running`, the document editor (a report with a heading, text and a bar chart in a graphics frame) tiled above a record file shown as a table, both icons ghosts, a paragraph's property sheet over them, every field and choice of it whole inside the sheet, a row of choices wrapping rather than cut; and `xerox-star-records`, records processing (a record file's table above one record's form, a filter's option sheet over them). Application windows never overlap one another and lie left of the icons; a window's header is a band of black and white lines with the name in a box at its centre and the commands, `?` first, in a row below it; no waste basket and no logo are drawn, since the original Star showed neither; the pack's example-site page shows the first two, and the conformance corpus holds a case `xerox-star-screen` rendering `xerox-star-desktop`. |
| C15 | The `xerox-star` pack MUST declare its period (R-PACK-031): black and white in both appearances (the dark one inverts the screen); the core icons `doc`, `folder`, `printer`, `tray`, `tray.full`, `archivebox`, `book`, `number`, `square.grid.3x3`, `chart.bar`, `envelope`, `person` and `checkmark` drawn as its own pictograms and other icons as their words; pictures, charts and a reaction's emoji dithered to black and white; and every shared example of `shared/patterns/` shown in the Star's own forms with no variant or omission (R-PACK-031.C6): a segmented picker other than its own `ChoiceButtons` as boxes to tick, a switch as an on/off box, a toast as a boxed message in the middle of the screen, avatars, tags, calendar events and message bubbles as framed black and white boxes. |
| C16 | The `lisa` pack, which has no requirement of its own, MUST show three examples of its own showing the Lisa Office System 1.0 as the Lisa shipped it in 1983, each a pattern of `shared/patterns/` with `"packs": ["lisa"]`, device `desktop` (the Lisa's 720 × 364 screen), chrome `none` and a title starting "Lisa Office System: ": `lisa-desktop`, the Desktop Manager (the menus File/Print, Edit, View and Disk with View pulled down; the Profile hard disk open in a window whose information line gives the free blocks, holding folders, the Clock, the Calculator and a stationery pad for each tool; the Twiggy diskette, the Wastebasket, Preferences, the Clipboard and the Profile along the bottom of the 50 % grey desktop, the Profile's icon a white silhouette); `lisa-running`, a LisaWrite document active in front of an inactive LisaCalc worksheet whose status panel shows the Apple logo before its G Cells and M Formula lines, both documents' icons white silhouettes; and `lisa-draw`, LisaDraw with its tool palette and a drawing on the dotted grid, Edit pulled down with a command whose shortcut is the Apple key and a letter. The windows lie inside the screen below the menu bar and above the icons; exactly one window is active, its title reversed in a black box at the centre of its title bar between stripes, the window's small icon at the title bar's left; the menu bar has no Apple menu; the Apple logo is drawn from the pack's own glyph `appleLogo` (R-PACK-031.C8) and, in a menu command's shortcut, from SVG in its stylesheet, with the pack's `trademarks` notice naming Apple, the Apple logo, Lisa, LisaWrite, LisaCalc, LisaDraw, LisaGraph, LisaList, LisaProject and ProFile; the pack's example-site page shows the first two, and the conformance corpus holds a case `lisa-screen` rendering `lisa-desktop`. |
| C17 | The `lisa` pack MUST declare its period (R-PACK-031): black and white in both appearances (the dark one inverts the screen); the core icons `doc`, `doc.text`, `folder`, `printer`, `trash`, `doc.on.doc`, `clock`, `gear`, `number`, `checkmark` and `apple.logo` drawn as its own 16 × 16 icons and other icons as their words; pictures, charts and a reaction's emoji dithered to black and white; and every shared example of `shared/patterns/` shown in the Lisa's own forms with no omission, and no variant but the compact ones of C47 (R-PACK-031.C6): a segmented control as radio buttons, a switch as a check box, a toast as a message box with the Lisa's thick border in the middle of the screen, avatars, tags, calendar events, banners and message bubbles as framed black and white boxes, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C18 | The `mac-classic` pack, which has no requirement of its own, MUST show four examples of its own showing the black-and-white Macintosh under System 6, each a pattern of `shared/patterns/` with `"packs": ["mac-classic"]`, device `desktop` (the compact Macintosh's 512 × 342 screen), chrome `none` and a title starting "Macintosh System 6: ": `mac-classic-desktop`, the Finder (the Apple menu pulled down with About the Finder… and the desk accessories Alarm Clock, Calculator, Chooser, Control Panel, Find File, Key Caps, Note Pad and Scrapbook, then File, Edit, View and Special; the hard disk open in an icon-view window whose information line gives the items and the space in disk and available, holding the System Folder, MacWrite, MacPaint, HyperCard, a folder and a HyperCard stack; the disk's icon greyed at the top of the right edge, a floppy below it and the Trash in the bottom right corner of the 50 % grey desktop); `mac-classic-running`, MacWrite and MacPaint under MultiFinder (MacWrite's menus File, Edit, Search, Format, Font and Style with its small icon at the menu bar's right end, its letter in the active document window below its ruler, in front of MacPaint's picture in an inactive window); `mac-classic-paint`, MacPaint (the menus File, Edit, Goodies, Font, FontSize and Style, the twenty tools in two columns at the left with the pencil chosen, the line widths below them, the current pattern and two rows of patterns along the bottom, the picture in its window); and `mac-classic-hypercard`, HyperCard's Home card filling the screen below the menus File, Edit and Go (a button for each stack, its icon above its name, and the arrows to the previous and next card). Every menu bar starts with the Apple menu, titled with the Apple logo drawn from SVG in the pack's stylesheet, and the pack's own glyph `appleLogo` (R-PACK-031.C8) draws `Image(systemName: "apple.logo")`; the pack's `trademarks` notice names Apple, the Apple logo, Macintosh, Finder, MacPaint, MacWrite and HyperCard; in the desktop and running examples the windows lie inside the screen below the menu bar and exactly one is active, its title bar striped; the pack offers `Ruler` (MacWrite's ruler), `MultiFinderIcon`, `StackIcon` and `CardArrow` and the icon kind `stack`; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `mac-classic-screen` rendering `mac-classic-desktop`. |
| C19 | The `mac-classic` pack MUST declare its period (R-PACK-031): black and white in both appearances (the dark one inverts the screen, keeping the 50 % grey desktop); the core icons `doc`, `doc.text`, `folder`, `printer`, `trash`, `archivebox`, `clock`, `number`, `checkmark` and `apple.logo` drawn as its own 16 × 16 icons and other icons as their words; pictures, charts and a reaction's emoji dithered to black and white; and every shared example of `shared/patterns/` shown in the Macintosh's own forms with no omission, and no variant but the compact ones of C47 (R-PACK-031.C6): a segmented control as radio buttons, a switch as a check box crossed when on, a search field as a plain framed box, a toast as a message box with a double border in the middle of the screen, avatars, tags, calendar events, banners and message bubbles as framed black and white boxes, a picture without an image as a framed box holding its label, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C20 | The `win2` pack, which has no requirement of its own, MUST show three examples of its own showing Windows 2.03 in its default colour scheme on the VGA screen, each a pattern of `shared/patterns/` with `"packs": ["win2"]`, device `desktop` (640 × 480), chrome `none` and a title starting "Windows 2: ": `win2-desktop`, the MS-DOS Executive (the menus File, View and Special; the drive icons A, B and C with C selected, then the path C:\WINDOWS; the files of the WINDOWS directory in a column, the PIF directory first) active in front of the Clock (an analogue face, `ClockFace`), with Calendar and Cardfile iconised at the bottom left of the desktop; `win2-running`, Microsoft Excel 2 (the menus File, Edit, Formula, Format, Data, Options, Macro and Window; a worksheet, `Worksheet`, with the formula bar showing the active cell's reference and formula) active in front of Windows Write (a report, the status line Page 1 reversed at the bottom left, the size box `SizeBox` where the scroll bars meet), with the MS-DOS Executive and Paint iconised; and `win2-pagemaker`, Aldus PageMaker 1.0 maximised (the menus File, Edit, Options, Page, Type, Lines and Shades, the ruler, a newsletter's page on the pasteboard, the page icons and the Toolbox of eight tools: the pointer, the diagonal and perpendicular lines, text, the square-cornered and rounded rectangles, the oval and cropping). Every window lies inside the screen; exactly one is active and on top of the others, its caption light blue (`#5555ff`) and the others' white; every title is white in a black box between the system-menu box and the outlined minimise and maximise arrow boxes, masked from SVG in the pack's stylesheet; a window is framed by a 50 % dithered sizing border; the desktop, the menu bars and the open menus are light cyan (`#55ffff`), a chosen menu command light red (`#ff5555`) with white text and a greyed one dotted; scroll-bar shafts are dithered; a modal dialog box is framed in light blue; an iconised application is its icon alone, with no name below it; Windows 2 showed no logo, so the pack draws none and declares no `trademarks`; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `win2-screen` rendering `win2-desktop`. |
| C21 | The `win2` pack MUST declare its period (R-PACK-031): the sixteen EGA colours in both appearances (the dark one a monochrome inversion on a black desktop); the core icons `exclamationmark.triangle`, `questionmark.circle`, `info.circle`, `xmark.circle`, `calendar`, `clock`, `number`, `palette`, `pencil`, `square`, `circle`, `doc`, `doc.text`, `checkmark`, `archivebox` and `app` drawn as its own 16 × 16 icons in Windows 2's pixel style, which replace its former icon aliases, and other icons as their words; pictures, a heat map's shades and a reaction's emoji reduced to the palette by dithering, charts in the EGA series colours; and every shared example of `shared/patterns/` shown in Windows 2's own forms with no omission, and no variant but the compact ones of C47 (R-PACK-031.C6): a segmented control as radio buttons, a switch as a check box crossed when on, a search field as a plain edit control, a toast as a message box framed in light blue in the middle of the screen, avatars, tags, calendar events and message bubbles as framed boxes, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C22 | The `nextstep` pack, which has no requirement of its own, MUST show three examples of its own showing NeXTSTEP 3.3 on the MegaPixel display, each a pattern of `shared/patterns/` with `"packs": ["nextstep"]`, device `screen` (1120 × 832), chrome `none` and a title starting "NeXTSTEP 3.3: ": `nextstep-desktop`, the Workspace Manager (the Workspace menu at the screen's top-left corner with Info, File, Edit, Disk, View, Tools, Windows, Services, Hide and Log Out; the File Viewer as the key window with its shelf, the space available on the hard disk, the icon path from the computer to the home folder and a browser of at least three columns; the Dock down the right edge, its first tile the NeXT logo, the tiles of docked applications that are not running marked with the ellipsis, and the Recycler at its foot); `nextstep-running`, Mail and Edit running (Mail's menu at the top-left corner, its Message submenu torn off, Mail's mailbox window key with its button row, message list and message in front of Edit's inactive document with its ruler, two miniwindows at the bottom left, and the Dock's Mail and Edit tiles without the ellipsis); and `nextstep-improv`, Lotus Improv (its menu at the top-left corner, a worksheet window key with its category tiles `CategoryTile`, the grid and the formulas written in words, beside an inactive chart window). Every window lies inside the screen and left of the Dock; exactly one is key, its title bar black with white text (white with black text in dark) and on top of the others, the others' light grey (dark grey in dark); the NeXT logo is the cube tilted with its lettering cut out, masked from SVG in the pack's stylesheet and painted in the logo token (`DockTile(icon: "Workspace")`), with the pack's `trademarks` notice naming NeXT, the NeXT logo and NeXTSTEP; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `nextstep-screen` rendering `nextstep-desktop`. |
| C23 | The `nextstep` pack MUST declare its period (R-PACK-031): the four greys of the MegaPixel display (black, `#555555`, `#aaaaaa`, white) in both appearances, the light one a dark grey workspace under light grey windows and the dark one the greys turned round on a black workspace; the core icons `folder`, `doc`, `doc.text`, `app`, `house`, `archivebox`, `trash`, `printer`, `envelope`, `clock`, `calendar`, `number`, `book`, `square.and.pencil`, `pencil`, `gear`, `checkmark`, `arrow.up`, `arrow.down`, `arrowshape.turn.up.left`, `forward`, `paperplane` and `photo` drawn as its own 16 × 16 icons, its application names (`Workspace`, `Mail`, `Edit`, `Terminal`, `Preferences`, `Librarian`, `Improv`, `Recycler`, Mail's buttons) naming its own icons, and other icons as their words; pictures, a heat map's shades and a reaction's emoji dithered to the four greys, charts in grey series; and every shared example of `shared/patterns/` shown in NeXTSTEP's own forms with no omission, and no variant but the compact ones of C47 (R-PACK-031.C6): a segmented control as a radio matrix, a switch as a raised box ticked when on, a search field as a plain text field, a toast as a panel framed on every side in the middle of the screen, avatars, tags, calendar events and message bubbles as framed grey cells, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C24 | The `win31` pack, which has no requirement of its own, MUST show three examples of its own showing Windows 3.1 in the Windows Default colour scheme on a 16-colour Super VGA screen, each a pattern of `shared/patterns/` with `"packs": ["win31"]`, device `desktop` (800 × 600), chrome `none` and a title starting "Windows 3.1: ": `win31-desktop`, Program Manager (the menus File, Options, Window and Help; the Main group open with File Manager, Control Panel, Print Manager, Clipboard Viewer, MS-DOS Prompt, Windows Setup, PIF Editor and Read Me, File Manager selected; Accessories, Games, StartUp and Applications minimised along the bottom of its workspace) active on the light grey desktop; `win31-running`, File Manager (the menus File, Disk, Tree, View, Options, Window and Help; a directory window with the drive bar, the directory tree and the file list, and the status bar) and Paintbrush (the menus File, Edit, View, Text, Pick, Options and Help; the Toolbox of eighteen tools `PaintToolbox`/`PaintTool`, the line-size box `LineSizeBox`, the palette of 28 colours `PaintPalette` and a picture) inactive behind Solitaire (the menus Game and Help; the deck, the four empty foundations and seven piles of `PlayingCard`s on its green table `Felt`), with Program Manager minimised on the desktop; and `win31-write`, Write (the menus File, Edit, Find, Character, Paragraph, Document and Help; a letter, the page number Page 1 beside the horizontal scroll bar) inactive behind its About box, which shows the Windows logo (`WindowsLogo`), the program's name, version and copyright, the licensee, the mode and the memory and system resources free. Every window lies inside the screen; exactly one window is active and on top of the others, its caption navy (`#000080`) with white text, the others' white with black text; a program's icon is the pack's own 32 × 32 icon above its name, with no frame, the name breaking between its words and never inside one; a minimised application stands on the desktop as its icon above its name; the Windows logo is the waving flag in red, green, blue and yellow, masked from SVG in the pack's stylesheet (`--mkd-windows-logo`), with the pack's `trademarks` notice naming Microsoft, Windows and the Windows logo; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `win31-screen` rendering `win31-desktop`. |
| C25 | The `win31` pack MUST declare its period (R-PACK-031): the sixteen colours of the VGA palette Windows 3.1 reserved (black, `#800000`, `#008000`, `#808000`, `#000080`, `#800080`, `#008080`, `#c0c0c0`, `#808080`, `#ff0000`, `#00ff00`, `#ffff00`, `#0000ff`, `#ff00ff`, `#00ffff`, white) in both appearances, the light one the Windows Default scheme (a light grey desktop, a white application workspace) and the dark one a high-contrast scheme on a black desktop; its own 16 × 16 icons drawn in those colours and shown at 32 × 32 for Program Manager's programs (its icon names `ProgramManager`, `FileManager`, `ControlPanel`, `PrintManager`, `Clipboard`, `MSDOS`, `Setup`, `PIFEditor`, `ReadMe`, `Write`, `Paintbrush`, `Terminal`, `Notepad`, `Recorder`, `Cardfile`, `Calendar`, `Calculator`, `Clock`, `ObjectPackager`, `CharacterMap`, `MediaPlayer`, `SoundRecorder`, `Solitaire` and `Minesweeper` naming them) and Paintbrush's eighteen tools, the core icons `doc`, `doc.text`, `folder`, `printer`, `calendar`, `clock`, `number`, `pencil`, `paintbrush`, `gear`, `terminal`, `app`, `checkmark` and the four chevrons drawn as its own icons, and other icons as their words; pictures, a heat map's shades and a reaction's emoji reduced to the palette by dithering, charts in the VGA series colours; and every shared example of `shared/patterns/` shown in Windows 3.1's own forms with no variant or omission (R-PACK-031.C6): a segmented control as radio buttons, a switch as a check box crossed when on, a search field as a plain edit control, a toast as a message box framed in navy in the middle of the screen, avatars, tags, calendar events and message bubbles as framed boxes, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C26 | The `win95` pack, which has no requirement of its own, MUST show three examples of its own showing Windows 95 in the Windows Standard colour scheme on an 800 × 600 Super VGA screen in 256 colours, each a pattern of `shared/patterns/` with `"packs": ["win95"]`, device `desktop` (800 × 600), chrome `none` and a title starting "Windows 95: ", each a `Desktop` above the `Taskbar` (the `StartButton` first, a `TaskbarButton` per window in order, the active window's pressed, and the `Tray` with the `Clock`): `win95-desktop`, the teal desktop with My Computer, Network Neighborhood, Inbox, the Recycle Bin and My Briefcase down its left edge (each name whole and centred below its icon, a word wider than the icon's 74 points hanging over both sides), My Computer open on 3½ Floppy (A:), (C:), (D:), Control Panel and Printers, and the Start menu open over the taskbar with the Windows 95 banner, Programs, Documents, Settings, Find, Help, Run... and Shut Down..., Programs' menu beside it, the Start button pressed and no window active; `win95-running`, Windows Explorer (the menus File, Edit, View, Tools and Help, the toolbar, the folder tree and the Details view, the status bar) and WordPad (the menus File, Edit, View, Insert, Format and Help, the toolbar and the format bar, the ruler `Ruler`, a letter in `RichEdit`) inactive behind Minesweeper (the menus Game and Help; the mine counter and timer `MineCounter`, the smiley `FaceButton` and the Beginner board of 81 `MineCell`s in a `MineField`) in front and active; and `win95-paint`, Paint (the menus File, Edit, View, Image, Options and Help; the tool box `PaintToolBox` of sixteen `PaintTool`s, the brush chosen, a picture on the grey `Workspace`, the colour box `ColorBox` of 28 colours and the status bar) active. Every window lies inside the desktop above the taskbar; the active window's caption is navy (`#000080`) and on top, the others' grey (`#808080`); every window's and taskbar button's icon is one of the pack's own; the Windows logo is the waving flag in red, green, blue and yellow, masked from SVG in the pack's stylesheet (`--mkd-windows-logo`) on the pack's glyph `windowsLogo`, drawn on the Start button (`StartButton` defaults to the icon `start`) and by `WindowsLogo`, with the pack's `trademarks` notice naming Microsoft, Windows and the Windows logo; the Start menu's banner defaults to Windows 95; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `win95-screen` rendering `win95-desktop`. |
| C27 | The `win95` pack MUST declare its period (R-PACK-031): the twenty static colours Windows reserves in a 256-colour palette (black, `#800000`, `#008000`, `#808000`, `#000080`, `#800080`, `#008080`, `#c0c0c0`, `#c0dcc0`, `#a6caf0`, `#fffbf0`, `#a0a0a4`, `#808080`, `#ff0000`, `#00ff00`, `#ffff00`, `#0000ff`, `#ff00ff`, `#00ffff`, white) in both appearances, the light one the Windows Standard scheme as a 256-colour screen shows it (the teal desktop, the bevels' 3D light the face grey `#c0c0c0`, a tooltip cream `#fffbf0`) and the dark one the High Contrast Black scheme on a black desktop; its own 16 × 16 icons drawn in those colours (in dark the icons' black drawn `#808080`, so that their outlines show on the black faces) and shown at 32 × 32 on the desktop, in folders and in the Start menu (the shell's, the applications', the Control Panel applets', the toolbars' and Paint's sixteen tools), every icon alias of the pack naming one of them, the core icons `doc`, `doc.text`, `doc.richtext`, `folder`, `printer`, `trash`, `gear`, `number`, `pencil`, `paintbrush`, `terminal`, `app`, `checkmark`, `envelope`, `tray`, `photo`, `questionmark.circle`, `globe`, `briefcase`, `desktopcomputer`, `clock`, `speaker`, `scissors`, `doc.on.doc`, `doc.on.clipboard`, `arrow.uturn.backward`, `xmark`, `square.and.arrow.down`, the text styles and alignments, `list.bullet` and the four chevrons drawn as its own icons, and other icons as their words; pictures, a heat map's shades and a reaction's emoji reduced to the palette by dithering, charts in the palette's colours; and every shared example of `shared/patterns/` shown in Windows 95's own forms with no variant or omission (R-PACK-031.C6): a segmented control as option buttons, a switch as a check box ticked when on, a search field as a plain edit control, a toast as a message box with a raised edge in the middle of the screen, avatars, tags, calendar events and message bubbles as framed boxes, chips and reactions square, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C28 | The `macos9` pack, which has no requirement of its own, MUST show three examples of its own showing Mac OS 9.2 with the Platinum appearance on the 800 × 600 screen of toastytech's Mac OS 9.2.2 screenshots, each a pattern of `shared/patterns/` with `"packs": ["macos9"]`, device `screen` (800 × 600), chrome `none` and a title starting "Mac OS 9: ", each a `Desktop` with the Platinum `MenuBar` across its top (the `AppleMenu` first, the frontmost application's menus, the clock and the `ApplicationMenu` naming that application with its icon at the right end), the `Disk` Macintosh HD and the installation CD at the top of the right edge, the `TrashIcon` at the bottom right and the `ControlStrip` of at least six modules along the bottom left of the blue desktop: `macos9-desktop`, the Finder (the menus File, Edit, View, Window, Special and Help; the Apple menu pulled down with About This Computer and the Apple Menu Items Apple System Profiler, Calculator, Chooser, Control Panels, Favorites, Key Caps, Network Browser, Recent Applications, Recent Documents, Recent Servers, Remote Access Status, Scrapbook, Sherlock 2, Speakable Items and Stickies, each with its small icon; Macintosh HD open in an icon-view window with its proxy icon, its information line giving the items and the space available, holding Applications (Mac OS 9), Documents, System Folder and the other top-level folders) with that window active; `macos9-running`, AppleWorks and SimpleText running (AppleWorks's menus File, Edit, Format, Font, Size, Style, Outline and Window; its word-processing letter active with the button bar, the ruler `Ruler` and the text, in front of SimpleText's Read Me in an inactive window); and `macos9-quicktime`, QuickTime Player 4 (the menus File, Edit, Movie, Favorites, Window and Help; a movie in the brushed-metal `MetalWindow` with the picture, the time display `TimeBar` with the elapsed time and the `TimeSlider`, the volume and the round buttons `RoundButton`, the movie paused, in front of the Movies folder's inactive Finder window). Every window lies inside the screen below the menu bar; exactly one is active and on top, its title bar pinstriped unless it is metal, the others' title bars plain; a window given `systemImage:` shows its proxy icon before its title; the Apple logo is the bitten apple with its leaf in six stripes (green, yellow, orange, red, purple and blue), masked from SVG in the pack's stylesheet (`--mkd-apple-logo`) on the pack's glyph `appleLogo`, which `AppleMenu` shows by default and `Image(systemName: "apple.logo")` draws, with the pack's `trademarks` notice naming Apple, the Apple logo, Macintosh, Mac OS, Finder, AppleWorks, SimpleText, QuickTime and Sherlock; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `macos9-screen` rendering `macos9-desktop`. |
| C29 | The `macos9` pack MUST declare its period (R-PACK-031): millions of colours (`truecolor`), pictures shown as they are (`photo`), the light appearance the Mac OS 9.2 desktop blue (`#31427b`) under the Platinum greys and the dark one a dark platinum scheme defining every colour the light one does; its own icons, drawn in colour (the Apple logo, the Finder's face, the hard disk, the CD, folders, documents, applications, the Trash, the Apple Menu Items, SimpleText, AppleWorks, QuickTime and its buttons, the Control Strip's modules and the toolbars' buttons), every icon alias of the pack naming one of them, the core icons `doc`, `doc.text`, `folder`, `trash`, `archivebox`, `app`, `printer`, `checkmark`, `gear`, `globe`, `envelope`, `photo`, `play`, `pause`, `speaker`, `clock`, `number`, `questionmark.circle`, `apple.logo`, `scissors`, `doc.on.doc`, `square.and.arrow.down` and the four chevrons drawn as its own icons and other icons as their words; and every shared example of `shared/patterns/` shown in Mac OS 9's own forms with no omission, and no variant but the compact ones of C47 (R-PACK-031.C6): a segmented control as Platinum radio buttons, a switch as a check box checked when on, a search field as a plain edit-text field, a toast as an alert box in the middle of the screen, avatars, tags and message bubbles as framed square-cornered boxes, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C30 | The `cde` pack, which has no requirement of its own, MUST show three examples of its own showing the Common Desktop Environment 1.4 of Solaris 8 in the Solaris default palette on a Sun workstation's 1152 × 900 screen in 256 colours, each a pattern of `shared/patterns/` with `"packs": ["cde"]`, device `desktop` (1152 × 900), chrome `none` and a title starting "CDE: ", each a `Workspace` filling the screen with the `FrontPanel` centred along its bottom (a handle at each end; the Links, Calendar, Files, Text Editor and Mail controls, each a `FrontPanelControl` below its subpanel arrow; the `WorkspaceSwitch` with the lock, the four `WorkspaceButton`s One to Four, the busy light and Exit, One current; the Printer, Style Manager, Applications, Help and Trash controls): `cde-desktop`, the File Manager open on the home folder (`File Manager - dana`: the menus File, Selected, View and Help; the iconic path `IconPath` from / down to dana; the path; the folder's icons in a `DtIconGrid` on the select colour, one selected; the item count in the `StatusLine`) with the Terminal and the Calculator minimised as `DtWindowIcon`s down the workspace's left edge; `cde-running`, the Text Editor (the menus File, Edit, Format, Options and Help; a note in an `XmScrolledText`) active in front of the Mailer reading the Inbox (the menus Mailbox, Message, Edit, Attachments, View, Compose, Move and Help; the message list with Sender, Subject, Date and Time and Size, the buttons Delete, Next, Previous, Reply to Sender and Print One, and the message) and a Terminal after a build, the File Manager minimised; and `cde-calendar`, the Calendar's month view (the menus File, Edit, View, Browse and Help; the arrows either side of Today, the Day, Week, Month and Year views with Month chosen, a `CalendarMonth` of 35 `CalendarDay`s with their appointments, one selected) active in front of the Style Manager's row of nine settings. Every window lies inside the screen above the Front Panel; exactly one is active and on top, its frame in the active colour set (maroon `#b54a7b`), the others' in the window background; a minimised window is its icon and name in a raised square; the workspace shows Solaris 8's default backdrop, the Solaris logo (the rising sun's rays and dome, the swoosh and the word SOLARIS) tiled every 113 × 88 points and embossed in the backdrop's shades, masked from SVG in the pack's stylesheet (`--mkd-solaris-logo`), also drawn by `SolarisLogo`, with the pack's `trademarks` notice naming Sun, Sun Microsystems, Solaris and the Solaris logo; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `cde-screen` rendering `cde-desktop`. |
| C31 | The `cde` pack MUST declare its period (R-PACK-031): CDE's palette model on a 256-colour screen in both appearances, a `light` and a `dark` list each of the palette's colour sets (backgrounds with their top and bottom shadows and select colours: in light the Solaris default palette's `#adb5c6`, `#dedee7`, `#5a636b`, `#9494a5`, the active frame's `#b54a7b`, `#deadc6`, `#522139`, the text background `#fff7ef`, the workspace buttons' `#63639c`, `#b5b5d6`, `#29294a` and the backdrop's `#524a8c`, `#5a529c`, `#31315a`, read from toastytech's Solaris 8 screenshots; in dark a Charcoal palette with a teal active frame) followed by CDE's sixteen static icon colours (black, white, `#ff1042`, `#39ff31`, `#5252ff`, `#ffff00`, `#00ffff`, `#ff00ff` and the greys `#dedede`, `#bdbdbd`, `#adadad`, `#949494`, `#737373`, `#636363`, `#424242`, `#212121`), every token of either appearance one of its list's colours; its own 16 × 16 pixel icons drawn only in the static colours (the Front Panel's, the File Manager's folders and files, the Style Manager's nine settings, the Calculator, the Terminal and the Motif message symbols), every icon alias of the pack naming one of them, the core icons `doc`, `doc.text`, `doc.richtext`, `folder`, `photo`, `archivebox`, `tray`, `envelope`, `paperplane`, `calendar`, `clock`, `printer`, `questionmark.circle`, `trash`, `lock`, `power`, `globe`, `terminal`, `square.and.pencil`, `pencil`, `gearshape`, `slider.horizontal.3`, `square.grid.2x2`, `app`, `number`, `checkmark`, `xmark.circle`, `exclamationmark.triangle`, `info.circle`, `palette`, `keyboard`, `speaker`, `display`, `hourglass` and the four chevrons drawn as its own icons and other icons as their words; pictures, a heat map's shades and a reaction's emoji reduced to the palette by dithering, charts in the static colours; and every shared example of `shared/patterns/` shown in Motif's own forms with no variant or omission (R-PACK-031.C6): a segmented control as a radio box with diamonds, a switch as a bevelled toggle button filled with the select colour when on, a search field as a plain text field, a toast as a message box framed in the active colour in the middle of the screen, avatars, tags, calendar events and message bubbles as framed boxes, round marks square, and an icon-only button whose icon is written as its word as a push button as wide as the word. |
| C32 | The `aqua` pack, which has no requirement of its own, MUST show four examples of its own showing Mac OS X 10.2 Jaguar on the 1024 × 768 screen of toastytech's Mac OS X screenshots, each a pattern of `shared/patterns/` with `"packs": ["aqua"]`, device `screen` (1024 × 768), chrome `none` and a title starting "Mac OS X: ", each a `Desktop` on the blue wave with the translucent `MenuBar` across its top (the `AppleMenu` first, the frontmost application's name in bold in the `AppMenu`, its menus, then the menu extras and the clock), the `DiskIcon` Macintosh HD at the top of the right edge and the `Dock` centred along the bottom (the Finder first, the applications Mail, iChat, Safari, iTunes, iPhoto, iCal and System Preferences among them, a `DockSeparator`, then Documents and the Trash last, each `DockItem` the pack's own picture without a tile, the running ones marked with the black triangle): `aqua-desktop`, the Finder (the menus File, Edit, View, Go, Window and Help; the Apple menu pulled down with About This Mac, Get Mac OS X Software…, System Preferences…, Dock, Location, Recent Items, Force Quit…, Sleep, Restart…, Shut Down… and Log Out…; Macintosh HD open in an icon-view `Window` with its proxy icon, the Finder toolbar with Back, the View buttons, Computer, Home, Favorites and Applications, the `InfoBar` giving the items and the space available, and the top-level folders Applications, Applications (Mac OS 9), Documents, Library, System, System Folder and Users); `aqua-running`, Mail, Safari and iTunes running (Mail's menus File, Edit, View, Mailbox, Message, Format, Window and Help; its viewer active with the toolbar Delete, Reply, Reply All, New, Forward, Get Mail and Junk, the message list and the message, the Mailboxes `Drawer` beside it, in front of Safari's and iTunes's inactive brushed-metal windows); `aqua-itunes`, iTunes 4 (the menus File, Edit, Controls, Visualizer, Advanced, Window and Help; its `MetalWindow` with the round transport buttons, the volume, the LCD `StatusDisplay` with the playing song, the search field, the `SourceList` of `SourceItem`s Library, Radio, Music Store, the smart playlists and the playlists, the song list and the buttons along the bottom, in front of the Music folder's inactive Finder window); and `aqua-safari`, Safari 1.0 (the menus File, Edit, View, History, Bookmarks, Window and Help; its `MetalWindow` with Back, Forward, Reload and Add Bookmark, the address field, the search field, the `BookmarksBar` of `Bookmark`s and an invented page, in front of a TextEdit document's inactive window). Every window lies inside the screen below the menu bar; exactly one is active and on top, its window buttons red, yellow and green, the others' grey; a window given `systemImage:` shows its proxy icon before its title; the Apple logo is the bitten apple with its leaf in blue gel (graphite in the dark appearance, white while the Apple menu is pulled down), masked from SVG in the pack's stylesheet (`--mkd-apple-logo`) on the pack's glyph `appleLogo`, which `AppleMenu` (and its alias `SystemMenu`) shows by default and `Image(systemName: "apple.logo")` draws, with the pack's `trademarks` notice naming Apple, the Apple logo, Mac OS X, Aqua, Finder, iTunes, Safari, iChat, iPhoto, iCal, QuickTime and Sherlock; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `aqua-screen` rendering `aqua-desktop`. |
| C33 | The `aqua` pack MUST declare its period (R-PACK-031): millions of colours (`truecolor`), pictures shown as they are (`photo`), the light appearance Jaguar's Aqua blue (the desktop `#4973ad`, `#2e599e` and `#234791`, the Apple logo's gel `#9bc7f4`, `#357ccc`, `#68acf3` and `#173484`, read from the screenshots) and the dark one a deepened Graphite defining every colour the light one does; its own icons, drawn in colour (the Apple logo, the Finder's face, the hard disk, the CD, folders, documents, the Applications "A", the Trash, the Finder toolbar's places, the Dock's applications, Mail's and Safari's toolbar buttons, iTunes's sources and buttons, System Preferences' panes and the menu extras), every icon alias of the pack naming one of them, the core icons `doc`, `doc.text`, `folder`, `trash`, `archivebox`, `opticaldisc`, `app`, `house`, `desktopcomputer`, `heart`, `globe`, `gear`, `envelope`, `photo`, `film`, `music.note`, `play`, `pause`, `backward`, `forward`, `speaker`, `clock`, `calendar`, `number`, `printer`, `checkmark`, `questionmark.circle`, `apple.logo`, `lock`, `person`, `wifi`, `arrow.clockwise`, `arrowshape.turn.up.left`, `square.and.pencil`, `plus`, `book` and the four chevrons drawn as its own icons and other icons as their words; and every shared example of `shared/patterns/` shown in Jaguar's own forms with no omission, and no variant but the compact ones of C47 (R-PACK-031.C6): a segmented control as Aqua radio buttons (except in a toolbar, where it keeps the Finder's gel View segments), a switch as an Aqua check box, blue with the check mark when on, a search field as a plain rounded field, a toast as a pinstriped message box in the middle of the screen, avatars as framed buddy pictures, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C34 | The `winxp` pack, which has no requirement of its own, MUST show five examples of its own showing Windows XP in the Luna Blue visual style on the 800 × 600 screen of toastytech's Windows XP screenshots, each a pattern of `shared/patterns/` with `"packs": ["winxp"]`, device `desktop` (800 × 600), chrome `none` and a title starting "Windows XP: ", each a `Desktop` drawn by the pack's stylesheet as a green hill under a blue sky with clouds in the manner of *Bliss* (never the photograph), the Recycle Bin at the bottom right, and the `Taskbar` along the bottom (the green `StartButton` labelled start first, a `TaskbarButton` with its own icon for each window in order, the active window's pressed, and the `NotificationArea` with the volume, the security shield and the `Clock` at the right): `winxp-desktop`, the desktop (My Computer open but inactive, with the menus File, Edit, View, Favorites, Tools and Help, the `Throbber` at the menu bar's end, Back, Forward, Up, Search, Folders and Views, the `AddressBar` with Go, the `TaskPane` with the sections System Tasks, Other Places and Details, and the `GroupHeader`s Files Stored on This Computer, Hard Disk Drives and Devices with Removable Storage over tiles of Shared Documents, the user's documents, Local Disk (C:), 3½ Floppy (A:) and CD Drive (D:); the two-column `StartMenu` open over the taskbar from the screen's left edge, the user's picture and name in its header, Internet and E-mail pinned, the frequently used programs, All Programs pressed, the places My Documents, My Recent Documents ▸, My Pictures, My Music, My Computer, Control Panel, Printers and Faxes, Help and Support, Search and Run..., Log Off and Turn Off Computer; and All Programs open as a `CascadeMenu`, Windows Catalog and Windows Update first under the Windows flag, then Accessories, Games and Startup, Internet Explorer, Outlook Express, Remote Assistance, Windows Media Player and Windows Messenger); `winxp-running`, Outlook Express active (its folder bar, folders, message list and `PreviewPane`) in front of the inactive Windows Media Player and My Computer; `winxp-media-player`, Windows Media Player 8 in its default skin (`MediaPlayer`: the `PlayerTaskList` Now Playing, Media Guide, Copy from CD, Media Library, Radio Tuner, Copy to CD or Device and Skin Chooser with the Windows flag at its foot, the black `NowPlaying` pane with the artist and title, the `Playlist` of `PlaylistItem`s with the current song in red, the green `PlayerStatus` line and the `TransportBar` of round `TransportButton`s play, stop, previous, next and mute with the volume and seek sliders); `winxp-outlook-express`, Outlook Express 6 (the menus File, Edit, View, Tools, Message and Help with the `Throbber`; the large toolbar buttons Create Mail, Reply, Reply All, Forward, Print, Delete, Send/Recv, Addresses and Find with their labels; the `FolderBar` Inbox; the Folders tree with Local Folders, Inbox, Outbox, Sent Items, Deleted Items and Drafts over the Contacts under their `PaneHeader`s; the message list with the unread messages in bold; the `PreviewPane` with From, To and Subject over the text; the status bar); and `winxp-paint`, Paint (the menus File, Edit, View, Image, Colors and Help; the `PaintToolBox` of sixteen `PaintTool`s with the brush chosen; the grey `Workspace` round the picture; the `ColorBox` of 28 colours; the status bar). Every window lies inside the desktop above the taskbar; at most one is active and on top, none while the Start menu is open; the Windows logo is the XP flag, four waving panes in red, green, blue and yellow (`#ff6e13`, `#8fda0b`, `#5078ff` and `#fecd0b`, read from the screenshots, the same in both appearances), masked from SVG in the pack's stylesheet (`--mkd-windows-logo`) on the pack's glyph `windowsLogo`, which `StartButton` (its icon `start`), `WindowsLogo`, `Throbber` and `BrandGlyph` show and the icons `windows.update` and `windows.catalog` name, with the pack's `trademarks` notice naming Microsoft, Windows, the Windows logo, Windows XP, Windows Media, Internet Explorer and Outlook; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `winxp-screen` rendering `winxp-desktop`. |
| C35 | The `winxp` pack MUST declare its period (R-PACK-031): 32-bit colour (`truecolor`), pictures shown as they are (`photo`), the light appearance Luna Blue with the hill and sky of C34 (`#2c65e8` the sky and `#7aa12e` the hill, read from the screenshots) and the dark one the Luna Noir variant with the hill at dusk, defining every colour the light one does; its own icons, drawn in colour (the Windows flag, My Computer, My Documents, My Pictures, My Music, My Recent Documents, My Network Places, the Recycle Bin, the user's picture, Internet Explorer, Outlook Express, Windows Media Player, Paint, Notepad, the Calculator, the Command Prompt, Control Panel, Printers and Faxes, Help and Support, Search, Run, Log Off, Turn Off Computer, program groups, folders, documents, pictures, music, drives, Explorer's toolbar buttons and task links, Outlook Express's folders and toolbar buttons, the player's transport and Paint's sixteen tools), every icon alias of the pack naming one of them and drawing it, the core icons `doc`, `doc.fill`, `doc.text`, `folder`, `folder.fill`, `trash`, `trash.fill`, `printer`, `gear`, `envelope`, `tray`, `photo`, `questionmark.circle`, `globe`, `desktopcomputer`, `app`, `macwindow`, `music.note`, `play`, `pause`, `stop`, `backward`, `forward`, `speaker`, `checkmark`, `person`, `clock`, `key`, `power`, `pencil`, `paintbrush`, `xmark`, `shield`, `number`, `terminal`, `arrowshape.turn.up.left`, `square.and.pencil`, `arrow.left`, `arrow.right`, `arrow.up`, `arrow.down` and the four chevrons drawn as its own icons and other icons as their words; and every shared example of `shared/patterns/` shown in XP's own forms with no variant or omission (R-PACK-031.C6): a segmented control as option buttons, a switch as a Luna check box with the green check when on, a search field as a plain edit control, a toast as a notification balloon in the middle of the screen, messages as framed lines, avatars as framed display pictures, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C36 | The `vista` pack, which has no requirement of its own, MUST show five examples of its own showing Windows Vista with Aero on the 1024 × 768 screen of toastytech's Windows Vista screenshots, each a pattern of `shared/patterns/` with `"packs": ["vista"]`, device `desktop` (1024 × 768), chrome `none` and a title starting "Windows Vista: ", each a `Desktop` drawn by the pack's stylesheet as the aurora wallpaper (ribbons of green light over a deep teal, never the picture), the Recycle Bin at the top left, the `GadgetSidebar` along the right edge with the `ClockGadget`, the `SlideShowGadget` and the `FeedGadget` View headlines, and the black glass `Taskbar` along the bottom (the round `StartOrb` first, the `QuickLaunch` with Show desktop and Switch between windows, a `TaskbarButton` with its own icon for each window in order, the active window's pressed, and the `NotificationArea` with the network, volume and security icons and the `Clock` at the right): `vista-desktop`, the desktop (Computer open but inactive in Windows Explorer, with the `NavigationBar` Back, Forward, the `BreadcrumbBar` Computer, the `RefreshButton` and the `SearchBox` in its glass top, the `CommandBar` Organize, Views, System properties and Map network drive, the `NavigationPane` Favorite Links, the `GroupHeader`s Hard Disk Drives (1) and Devices with Removable Storage (1) over the `DriveTile`s Local Disk (C:), with its capacity bar and free space, and DVD Drive (D:), and the `DetailsPane`; the Start menu open over the taskbar from the screen's left edge, the user's picture framed above it, Internet and E-mail pinned, the recently used programs Welcome Center, Windows Media Center, Windows Media Player, Windows Photo Gallery, Windows DVD Maker, Windows Meeting Space and Paint, All Programs and the `StartSearch` box on the white side, the places Nathan, Documents, Pictures, Music, Games, Search, Recent Items ▸, Computer, Network, Connect To, Control Panel, Default Programs and Help and Support without icons on the glass side, and the power, lock and arrow buttons); `vista-running`, Windows Photo Gallery active in front of the inactive Windows Media Player and the Pictures folder in Windows Explorer, its pictures `Thumbnail`s; `vista-media-player`, Windows Media Player 11 (`MediaPlayer`: the black glass frame, the `PlayerTabs` Now Playing, Library, Rip, Burn, Sync and Media Guide with Library chosen, the address Music ▸ Library ▸ Songs with the search box, the navigation tree Playlists and Library with Recently Added, Artist, Album, Songs, Genre, Year and Rating, two albums in album view each with its art and songs, the List pane `Playlist` Unsaved List with the song playing, the `SeekBar` and the black `TransportBar` with shuffle, repeat, stop, previous, the round blue Pause, next, mute and the volume); `vista-photo-gallery`, Windows Photo Gallery (the glass top with Back, Forward and the search box, the command bar File, Fix, Info, Print, E-mail, Burn, Make a Movie and Open, the tree All Pictures and Videos, Recently Imported, Tags, Date Taken, Ratings and Folders, the pictures as `Thumbnail`s under a `GroupHeader` for each year, and the light `TransportBar` with zoom, actual size, previous, the round blue Play Slide Show, next, the two rotations and delete); and `vista-mail`, Windows Mail (the menus File, Edit, View, Tools, Message and Help, the light `ToolBar` Create Mail, Reply, Reply All, Forward, Send/Receive, Contacts and Windows Calendar with the search box, the folders of Local Folders and Microsoft Communities, the Inbox with the unread messages in bold, the `PreviewPane` and the status bar). Every window lies inside the desktop left of the Sidebar and above the taskbar; exactly one is active and on top, except on the desktop, where the Start menu has the focus; an Explorer window holds its navigation bar in its glass top and shows no title; the Windows logo is the waving flag in red, green, blue and yellow (`#cd471e`, `#80ae3b`, `#4aa3d5` and `#fbc82b`, read from the orb in the screenshots), masked from SVG in the pack's stylesheet (`--mkd-windows-logo`) on the pack's glyph `windowsLogo`, drawn on the Start orb (`StartOrb` and `StartButton` default to the icon `start`) and by `WindowsLogo` and `BrandGlyph`, with the pack's `trademarks` notice naming Microsoft, Windows, the Windows logo, Windows Vista, Aero, Windows Media, Internet Explorer and Windows Mail; the pack's example-site page shows all five examples, and the conformance corpus holds a case `vista-screen` rendering `vista-desktop`. |
| C37 | The `vista` pack MUST declare its period (R-PACK-031): 32-bit colour (`truecolor`), pictures shown as they are (`photo`), the light appearance Aero with the aurora of C36 (`#0b3d4f` its base and `#8ed34a` its glow) and the dark one the graphite colourisation with a darker aurora, defining every colour the light one does; its own icons, drawn in colour (the Windows flag, Computer, the user's folders, Games, Network, the Recycle Bin, Control Panel, Default Programs, Help and Support, Internet Explorer, Windows Mail, Windows Media Player, Windows Photo Gallery, the Welcome Center, Windows Media Center, Windows DVD Maker, Windows Meeting Space, Paint, the Calculator, Notepad, the Command Prompt, the user's picture, folders, documents, pictures, music, video, drives, Explorer's command bar and navigation buttons, the Start menu's power and lock buttons, Quick Launch, the tray, Windows Mail's folders and toolbar, the players' transport and Windows Photo Gallery's commands), every icon alias of the pack naming one of them and drawing it, the core icons `doc`, `doc.fill`, `doc.text`, `folder`, `folder.fill`, `trash`, `trash.fill`, `printer`, `gear`, `gearshape`, `envelope`, `tray`, `photo`, `questionmark.circle`, `globe`, `desktopcomputer`, `app`, `macwindow`, `music.note`, `film`, `play`, `pause`, `stop`, `backward`, `forward` and their filled forms, `shuffle`, `repeat`, `speaker`, `speaker.slash`, `checkmark`, `person`, `person.2`, `clock`, `calendar`, `lock`, `power`, `star`, `shield`, `number`, `terminal`, `pencil`, `arrowshape.turn.up.left`, `square.and.pencil`, `arrow.clockwise`, `arrow.left`, `arrow.right`, `arrow.up`, `arrow.down`, `xmark`, `wifi`, `info.circle`, `tag`, `paperplane` and the four chevrons drawn as its own icons and other icons as their words; and every shared example of `shared/patterns/` shown in Vista's own forms with no variant or omission (R-PACK-031.C6): a segmented control as option buttons, a switch as an Aero check box checked when on, a shared search field as a plain edit control (the shell's own `SearchBox` and `StartSearch` keep the magnifier, drawn in the stylesheet), a toast as a notification balloon in the middle of the screen, messages as framed lines, avatars as framed user pictures, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| C38 | The `fluent` pack MUST show five examples of its own showing Windows 11 on the pack's 1280 × 800 desktop, compared with the Windows 11 desktop screenshot of Wikipedia's Windows 11 article, each a pattern of `shared/patterns/` with `"packs": ["fluent"]`, device `desktop`, chrome `none` and a title starting "Windows 11: ", each a `Desktop` drawn by the pack's stylesheet as the Bloom wallpaper (blue ribbons unfolding over a pale sky, `#9cbcd5` the sky and `#033399` the deepest blue, read from the screenshot; a darker Bloom in dark; never the picture), the Recycle Bin and Microsoft Edge at the top left, and the 48-point `Taskbar` along the bottom (the `WidgetsButton` with the weather at the left; the centred `TaskbarApps` with `StartButton` first, the `TaskbarSearch` box, Task View and the apps, a `TaskbarButton` with its own icon for each window in order, the active window's with the longer accent indicator, and `TaskbarPin`s for pinned apps with no window; the `NotificationArea` with the tray icons and the `Clock`'s time over the date at the right): `fluent-desktop`, the desktop (File Explorer open on Home but inactive, its `WindowTabs` in the title bar, the `AddressBar`, the `CommandBar`, the navigation pane and the `FolderTile`s of Quick access with the recent files; the `StartMenu` open and centred above the taskbar with the `StartSearch` box, the `StartSection`s Pinned (sixteen `PinnedApp`s), Recommended (`RecommendedItem`s) and All (`AppCategory`s in category view), and the `StartMenuFooter` with the `UserButton` and the `PowerButton`); `fluent-running`, Microsoft Edge active, snapped to the left half, with File Explorer and Outlook in the right quarters of a snap layout (`.snapped()`, without their round corners); `fluent-file-explorer`, File Explorer on This PC (two tabs, the navigation pane, the folders and the drives with their capacity bars, the `StatusBar`); `fluent-edge`, Microsoft Edge with three tabs, the address bar and an invented web page; and `fluent-outlook`, Outlook for Windows (the `AppRail` of Mail, Calendar, People, To Do and the other apps, the Home, View and Help ribbon, the folder pane, the Focused Inbox and the reading pane). Every window lies inside the desktop above the taskbar; at most one is active, none while the Start menu is open; the Windows 11 logo is four squares in the logo's blues (`#2cc3fb` read from the screenshot to `#0078d4`, the same in both appearances), masked from SVG in the pack's stylesheet (`--mkd-windows-logo`) on the pack's glyph `windowsLogo`, which `StartButton` (its icon `start`) and `WindowsLogo` show; the pack draws Windows 11's own icons in colour as glyphs (the apps, File Explorer's places, folders, drives and files, the user's picture, the weather, Task View and Outlook's apps), each named by an icon alias that no shared icon name and no existing alias of the pack uses, so the pack's WinUI controls and every shared example look as before; the pack's `trademarks` notice names Microsoft, Windows, the Windows logo, Windows 11, File Explorer, Microsoft Edge, Outlook, Word, Excel, PowerPoint, OneNote, OneDrive and Microsoft Store; the pack declares no period (ADR-25.C2); the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `fluent-screen` rendering `fluent-desktop`. |
| C39 | The `swiftui` pack MUST show seven examples of its own showing Apple's systems themselves, macOS 26, iOS 26 and iPadOS 26 (the versions the pack imitates), compared with the screenshots of Wikipedia's articles on them, each a pattern of `shared/patterns/` with `"packs": ["swiftui"]`, after the pack's four app examples, which stay as they were. Three on the 1280 × 800 desktop (device `desktop`, chrome `none`, a title starting "macOS: "), each a `Desktop` with the drawn wallpaper, the `MenuBar` (`AppleMenu` with the Apple logo, the front app's bold `AppMenu`, its `MenuBarMenu`s, the `MenuBarExtra`s and the `MenuBarClock` at the right), an external disk at the top right, `Window`s with 22-point corners that lie between the menu bar and the `Dock`, the last one alone active with coloured traffic lights and the others `.variant(.inactive)` with grey ones, and the `Dock` centred above the bottom edge with the macOS 26 default apps, the Downloads folder and the Trash, a dot under each `.running()` app: `swiftui-mac-desktop`, the Finder open on Documents (the sidebar, the `WindowToolbar`, the folders and documents as `FileIcon`s); `swiftui-mac-running`, Safari in front of Mail and the Finder; and `swiftui-mac-mail`, Mail with its mailboxes, the Inbox and the open message. Three on the iPhone (device `phone`, the pack's own status bar, a title starting "iOS: "): `swiftui-iphone-desktop`, the Home Screen (a `HomeScreen` whose wallpaper runs behind the status bar, two `HomeWidget`s, a `HomeGrid` of sixteen `AppIcon`s in four columns, the `HomeSearch` capsule and the `HomeDock` of four); `swiftui-iphone-running`, a conversation in Messages; and `swiftui-iphone-safari`, a web page in Safari with the `AddressField` at the bottom. One on the iPad (device `tablet`, a title starting "iPadOS: "): `swiftui-ipad-desktop`, the Home Screen with four widgets, twelve apps in six columns and the Dock of eight. The wallpapers are SVG drawn in the pack's stylesheet after each system's default, dimmed in dark, never the picture; the icons `apple.logo` and `applelogo`, which named a generic app before, draw the pack's glyph `appleLogo`, as `AppleMenu` and `AppleLogo` do; the pack draws the systems' app icons, folders, documents and Trash in colour as glyphs, each named by an icon alias starting `apple.` that no shared icon uses, so apart from the Apple logo every SwiftUI control and existing mockup looks as before; the pack's `trademarks` notice names Apple, the Apple logo, App Store, Apple Music, Apple TV, FaceTime, Finder, iMessage, iPad, iPadOS, iPhone, Keynote, Mac, macOS, Numbers, Pages, Photos, Safari, Siri, SwiftUI and IOS; the pack declares no period (ADR-25.C2); the pack's example-site page shows the Mac desktop, the Mac's running applications, both home screens and Messages, and the conformance corpus holds the cases `swiftui-screen` and `swiftui-home-screen` rendering `swiftui-mac-desktop` and `swiftui-iphone-desktop`. The examples of the platforms that came later follow these seven in the gallery: the two Mac examples `swiftui-mac-settings` and `swiftui-mac-documents` (R-PACK-048.C6), five for the watch, two for the headset and two for the TV (R-PACK-048.C6, R-DEV-011), each with `device`, a title starting with its system's name and no `import`, as the seven are. |
| C40 | The `android` pack MUST show five examples of its own showing Android 16 itself (the version the pack imitates), the home screen and the overview compared with the screenshots of Wikimedia Commons and the apps with those of Wikipedia's articles, each a pattern of `shared/patterns/` with `"packs": ["android"]`, device `phone`, the pack's own status bar and a title starting "Android: ": `android-desktop`, the home screen (a `HomeScreen` whose drawn wallpaper, after the Android 16 emulator's default, runs behind the white status bar and gesture handle, the `AtAGlance` date at the top left, an `AppGrid` of five `AppIcon`s with their names, the `Hotseat` with Phone, Messages, Play Store, Chrome and Camera without names, every icon a 54-point circle, and the `SearchWidget` with the Google logo, the microphone and Lens above the gesture handle); `android-running`, the Recents `Overview` (a `RecentsRow` with the `RecentsCard` of Chrome on a web page in the middle under its icon and that of Google Maps cut off by the left edge, each card showing its app's screen at 66 %, and the `OverviewActions` Screenshot and Select); `android-gmail`, Gmail's Primary inbox with the search box, the Compose button and the Mail and Meet tabs; `android-maps`, Google Maps (a `StreetMap` drawn by the stylesheet that runs behind the status bar, with `StreetName`s, `MapPlace`s, the blue dot, the search box with the pin, the category chips, the layers, compass and directions buttons, the area's panel and the Explore, You and Contribute tabs); and `android-messages`, the conversations of Messages with the Google logo and Start chat. Google's apps MUST be drawn in their blue colour scheme through the `GoogleApp` element (`.variant(.maps)` with Maps' teal), which changes the colour roles for its own screen only. The pack MUST draw the Android robot for `android` and `android.logo`, and its other own icons in colour, the app icons as they were on Android 15 and 16, under names starting `android.`; it declares no period (ADR-25.C2), and the Compose elements, the other icons and the shared examples MUST look as they did before. In dark the wallpaper is dimmed, the search box and the overview are dark, and the map is recoloured by a filter. An `AppIcon`'s name MUST stay on one line under its icon's middle and never move the icon: in a font wider than Roboto it hangs over the icon's sides, and past 66 points it ends in an ellipsis. |
| C41 | The `gtk` pack MUST show four examples of its own showing GNOME 48 and 49 themselves (the versions the pack imitates), compared with the GNOME screenshots of Wikimedia Commons, each a pattern of `shared/patterns/` with `"packs": ["gtk"]`, device `wide` (1440 × 900), chrome `none` and a title starting "GNOME: ", each a `Shell` under the 32-point `TopBar` (the `ActivitiesButton` with the workspace dots at the left, the `TopBarClock`'s date and time in the middle, the `SystemStatus` icons at the right; black on the desktop, the overview's grey there): `gtk-desktop`, the Activities `Overview` (the `OverviewSearch` entry; the `Workspaces`, the first in the middle at 74.7 % of its size holding the window of Files on Home under its `PreviewIcon`, the next cut off by the right edge; the `Dash` with Web, Calendar, Files, Software, Text Editor and Calculator, a dot under Files alone, which runs, and the `ShowAppsButton`); `gtk-running`, a `Workspace` that fills the screen under the bar, with Text Editor active in front of Files and Calendar, whose `ShellWindow`s take `.variant(.backdrop)` and dim their header bars, and neither dash nor icons; `gtk-calendar`, GNOME Calendar (the `MiniCalendar` and the next days' events in the sidebar, Today, Week and Month in the header bar, and the `MonthView` of six weeks of `MonthDay`s from Monday with their `MonthEvent`s in four calendars' colours, today's number in an accent circle); and `gtk-text-editor`, Text Editor (the Open menu, a new tab, the document's name over its folder, its properties and the main menu, and the `EditorText` in the monospace font with the cursor). The wallpaper MUST be drawn by the stylesheet, after the blue default of the screenshots. The shell's colours (`#222226`, `#38383b` the dash, `#404045` the entry, `#5e5e61` the pressed button, read from the screenshots) MUST be the same in both appearances; dark turns the windows and dims the wallpaper. The pack MUST draw the GNOME foot for `gnome`, `gnome.logo` and `GnomeLogo` in the current text colour, and none of the four examples shows it, since GNOME Shell shows it on neither the desktop nor the overview; its other own icons (the applications and the folders of Files in colour, the symbolic ones in the text colour) are named `gnome.` and a name of their own. It declares no period (ADR-25.C2), and the GTK and libadwaita elements, the other icons and the shared examples MUST look as they did before; the pack's example-site page shows the overview and the running applications, and the conformance corpus holds a case `gtk-screen` rendering `gtk-desktop`. |
| C42 | The `kde-plasma` pack MUST show four examples of its own showing KDE Plasma 6 itself (the version the pack imitates), compared with the Plasma 6.4.5, Dolphin and Kate screenshots of Wikimedia Commons and KDE's own screenshot of KMail, each a pattern of `shared/patterns/` with `"packs": ["kde-plasma"]`, device `wide` (1440 × 900), chrome `none` and a title starting "KDE Plasma: ", each a `PlasmaDesktop` with the home folder and the Trash at its top left and the 44-point `FloatingPanel` 8 points off the left, right and bottom edges (the `KickoffButton`; the `TaskButton`s of System Settings, Discover, Dolphin, Kate and KMail, `.running` or `.active` with a line along their top; the `SystemTray`, the `PanelClock` and the `ShowDesktopButton`): `kde-plasma-desktop`, `Kickoff` open over the panel's left end (the user, the search field, eleven categories, the favourites in a grid of four columns, and Applications, Places, Sleep, Hibernate, Restart and Shut Down along its bottom) beside Dolphin on Home, inactive because Kickoff has the focus; `kde-plasma-running`, Kate active in front of Dolphin and KMail; `kde-plasma-kate`, Kate (its menus and tool bar, the tool views' buttons at the left, the documents' tabs, the path, the highlighted source and the status bar); and `kde-plasma-kmail`, KMail (the favourite folders, the folder tree with its unread counts, the search field, the message list and a message with its headers). A `BreezeWindow` with `.variant(.inactive)` MUST have its title and tool bar in the window's colour and its title and buttons grey. The wallpaper MUST be drawn by the stylesheet, after Plasma 6.4's default: a blue spring binding, over red in light and violet in dark. The launcher MUST show the Plasma logo, as Plasma ships it, in the current text colour; the pack MUST also draw the KDE logo, for `kde.logo` and `KdeLogo`, and none of the four examples shows it. Its own icons are named `kde.` and a name of their own, or `plasma.logo`; `kde` and `plasma` keep the shared generic icon. It declares no period (ADR-25.C2), and the Breeze elements, the other icons and the shared examples MUST look as they did before; the pack's example-site page shows the desktop and the running applications, and the conformance corpus holds a case `kde-plasma-screen` rendering `kde-plasma-desktop`. In a `BreezeWindow`'s `StatusBar` the 7 points beside each `Text` MUST give way before any of its text is cut, so that a wider font than Noto Sans leaves every item of Kate's status bar inside its window. |
| C43 | mockitdown MUST also ship the packs `appkit-classic` (R-PACK-040), `catalyst` (R-PACK-041), `fluent-web` (R-PACK-042), `ionic` (R-PACK-043), `chakra` (R-PACK-044), `mantine` (R-PACK-045) and `flutter` (R-PACK-046), each as its own requirement says; the Desktop group MUST list `appkit-classic` and `catalyst` directly after `fluent` and `swiftui`'s `macos` entry, and the Web group `fluent-web`, `chakra` and `mantine` where their names put them (R-PACK-012.C9). |
| C44 | The `android` pack MUST keep its text readable and its sheets spaced, light and dark: every text of its gallery examples and of its element samples at WCAG 2.2 AA (disabled text is exempt, and the white clock and date over the pale part of the home screen's wallpaper stay as Android draws them, C40), and its third text colour at 4.5:1 or more on every Material surface, light and dark; text given one of the thirteen named colours MUST be drawn in a readable ink of that hue, at 4.5:1 or more on every Material surface, while shapes, fills, a symbol or an icon button alone, a rating's stars and text on a ground of the author's own keep the named colour; the name and value on a chart's area MUST take the colour that reads on that series, and a callout's text a dark one, their fills unchanged; white text with a shadow MUST be drawn only over a picture, a wallpaper or a ground of the author's; a disabled button MUST be grey whatever its role and the colour given to its text; an enabled filled button whose text is given a named colour of its own MUST be drawn outlined on a clear ground, except where that colour is white or the button has a background of its own; a destructive filled or tonal button in a dialog's actions MUST keep its own text colour on its ground; the content of a bottom sheet MUST keep 24 points from the sheet's sides, 8 points between two parts of its body that are not rows, while list rows, lists, dividers, tabs and accordions reach the sides; a stack presented as a sheet with padding of its own keeps that. `flutter` inherits all of it, but draws an alert's buttons as text buttons, and its `Cupertino…` widgets keep iOS's own colours (R-PACK-046), also where those are below AA. |
| C45 | In every shipped pack that shows them, light and dark, the shared examples `dashboard`, `admin-console`, `calendar`, `list-detail`, `wizard` and `sign-in` MUST stay readable and on their screen: a chart without an author's height, other than a sparkline, MUST be drawn at most 1.3 times its logical size, in the middle of a wider card; a `Schedule` event shorter than an hour MUST draw its title and time on one line, the title whole in height, and drop the time when the line has no room for it; on a `phone`, a split view of three columns without widths of the author's MUST show its first column alone, at full width, and on the pack's own screen, in its letters and in wider ones, `list-detail` MUST keep each of its columns inside the screen (R-PACK-009.C7); horizontal `Steps` too wide for their place MUST draw their titles under the markers instead of reaching past the screen; and a card, field, list or other filling part that `.frame(maxWidth:)` limits MUST stand in a core `VStack` where the stack's alignment puts it, in the middle unless it is leading or trailing. |
| C46 | `swiftui` and `win95` MUST keep the figures of the shared examples `dashboard` and `admin-console` (the label, value and change of each `Stat`) inside their card's padding, also in a Linux reader's wider letters (R-WEB-005.C7): in `swiftui` a `Stat`'s value on a `phone` MUST be in title 2's size (22 points), and in `win95` a `Stat`'s value MUST be 20 pixels. |
| C47 | In every shipped pack that shows them, the shared examples `admin-console`, `data-table` and `dashboard` MUST keep their content inside its card and on the screen, also in a Linux reader's wider letters (R-WEB-005.C7), without hiding a text a reader needs or shortening a figure: `admin-console` at its desktop and at `tablet`, `data-table` at `phone`, at the pack's own device and at `desktop`, `dashboard` at `phone`, where a scroll view may go on past the screen's bottom. To that end a table on a `phone` MUST show fewer columns (R-PACK-009.C4) and never a cut one; the packs whose screen is too small for the full example (`xerox-alto`, `lisa`, `visi-on`, `mac-classic`, `gem`, `win1`, `geos`, `win2`, `amiga`, `gsos`, `nextstep`, `riscos`, `macos9` and `aqua` for `admin-console`; `lisa`, `mac-classic`, `win1` and `win2` for `data-table`) MUST show a compact variant of it (R-PACK-031.C6), named `<example>-compact`; a badge on a button whose icon is drawn as its word MUST stand beside the word; a scroll view that ends an iPhone or iPad screen MUST go on under the home indicator; and in `swiftui` a list inside a card MUST have no backdrop of its own. |
| C48 | The `vuetify` pack MUST draw the number of the current page of a `Pagination` in its text colour on that page's ground, at 4.5:1 or more, light and dark. |
| C49 | On a `phone`, the value of a `Stat` in a row of three or more (in a horizontal stack, or in a grid whose mockup fixes three or more columns) MUST be no larger than 24 pixels or a twentieth of the screen's width, whichever is more; a pack that draws it larger elsewhere MUST take 20 pixels or that twentieth, whichever is more. One or two beside each other, and every other device, MUST keep the pack's own size, which in `win31` MUST be 20 pixels, as in `win95` (C46). |
| V1 | `mockitdown packs` lists the framework and retro identifiers but not the hidden ones; the example site has one page per framework and retro pack, the retro pages listed in chronological order, and one hidden page per easter egg (F-14). |

---

### R-PACK-009 — The core vocabulary

The core vocabulary is SwiftUI's own names plus the cross-framework components SwiftUI lacks
(`Card`, `Chip`, `Breadcrumb`, `Table`, `Toast` …). A block written with it renders in every pack —
which is what makes imported component libraries portable (F-4.C6).

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items A-PACK-2 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.

**A style on a container (#216).** In SwiftUI `.datePickerStyle(.graphical)` written on a `Form` or a stack styles every date picker
inside it. It used to set only the container's own `variant`, so the pickers stayed compact. The modifier now lists the role it styles
(`"roles": ["datepicker"]`), and each `DatePicker` inside the container without a style of its own, or from a nearer container, takes it;
a view of another role that has nothing inside it, as android's `DatePicker`, still takes the style written on it (C2).

**R-PACK-009.TC-1 — The core vocabulary of base**

Python unit tests `python/tests/test_pack_registry.py` `CoreVocabularyTests`: the 90 core elements of C1 by family, plus the elements other
requirements add to `base`, are exactly `base`'s own elements (134), every pack inherits all 90, and
`mockitdown elements base` lists exactly those (C1, V1); `base`'s modifiers are exactly the mappings of C2, and
`.buttonStyle(.bordered)`, `.controlSize(.large)` and `.buttonBorderShape(.capsule)` render `data-variant`,
`data-size` and `data-shape` (C2); `base` declares `Wireframe` and `Mockitdown`, defaults to `desktop` and has chrome
`none` on every form, and `import Wireframe` renders a desktop figure without chrome (C3).

The conformance cases `table-min-device` and `grid-adaptive` render the same in both variants: `data-min-device` on the
head and the cells of a column with `minDevice`, and an adaptive column of at most the grid's width (C4, C5).
`typescript/tests/browser/shared-examples.spec.mjs`, "a table drops the columns named with a larger smallest device":
the texts shown at `phone` (also in Mac Catalyst's Mac idiom), `phone-landscape`, `tablet`, `desktop` and `fit` (C4);
`dashboard` at `phone` in every pack (R-PACK-008.TC-2) has a grid narrower than its column's minimum in `win2` (C5).

`python/tests/test_swiftui_mac_details.py` `StyleOnAContainer` and the conformance case `swiftui-colours-styles`, which both variants
render alike: `.datePickerStyle(.graphical)` on a `VStack` or a `Form` styles the `DatePicker`s inside it and not the container, a picker's
own `.datePickerStyle(.compact)` wins, and android's `DatePicker`, of another role, keeps the style written on it (C2).

`typescript/tests/browser/shared-examples.spec.mjs`, "TC-2: list-detail and wizard fit a phone": `list-detail` drawn on every pack's
own device, in its letters and in wider ones, keeps each of its three columns inside the screen (C7).

`python/tests/test_swiftui_small_faults.py` `PickerStyleOnAContainer` and the conformance case `control-picker-style-container`:
a `.pickerStyle` on a `Form` gives its `Picker` the style and leaves the `Form` its own, `.grouped` or automatic (C2).

**R-PACK-009.TC-2 — A button's badge**

Browser test (`typescript/tests/browser/gallery-render.spec.mjs`, "R-PACK-009 TC-2"): `IconButton("bell").badge(3)` and
`IconButton("bell").badge(12)` in every shipped pack, light and dark. In `base` the badge reaches past the button's top
and right edges, carries a 2-point ring, and the one-figure badge covers at most 16 square points of the icon's box; in
every pack that stands the badge inside the button, it lies inside the button and off the icon.

**Realizes.** F-3 · **Decisions.** ADR-4

| | Statement |
|---|---|
| C1 | The `base` pack MUST define the core vocabulary inherited by every pack: layout (`VStack`, `HStack`, `ZStack`, `LazyVStack`, `LazyHStack`, `Grid`, `GridRow`, `LazyVGrid`, `LazyHGrid`, `ScrollView`, `Group`, `Spacer`, `Divider`), shapes and colour (`Rectangle`, `RoundedRectangle`, `Circle`, `Capsule`, `Ellipse`, `Color`), content (`Text`, `Label`, `Image`, `AsyncImage`, `Icon`, `Avatar`, `Badge`, `Chip`, `Tag`, `Link`, `ProgressView`, `Gauge`, `Rating`, `Placeholder`, `Chart`), controls (`Button`, `IconButton`, `FloatingActionButton`, `Toggle`, `Checkbox`, `RadioButton`, `RadioGroup`, `TextField`, `SecureField`, `TextEditor`, `SearchField`, `Picker`, `SegmentedControl`, `Slider`, `Stepper`, `DatePicker`, `Calendar`, `Dropzone`), navigation (`NavigationStack`, `NavigationView`, `NavigationSplitView`, `TabView`, `Tab`, `Tabs`, `AppBar`, `Sidebar`, `NavItem`, `Breadcrumb`, `Pagination`, `Steps`), containers (`Card`, `GroupBox`, `Section`, `List`, `Row`, `ListItem`, `NavigationLink`, `LabeledContent`, `Form`, `Table`, `TableRow`, `TableColumn`, `Toolbar`, `ToolbarItem`, `ToolbarItemGroup`, `ControlGroup`, `DisclosureGroup`, `Accordion`) and overlays (`Dialog`, `Alert`, `Sheet`, `Menu`, `MenuItem`, `Tooltip`, `Toast`, `Banner`). |
| C2 | The `base` pack MUST map the SwiftUI style modifiers `buttonStyle`, `listStyle`, `pickerStyle`, `toggleStyle`, `textFieldStyle`, `datePickerStyle`, `tabViewStyle`, `progressViewStyle`, `gaugeStyle`, `menuStyle`, `formStyle`, `groupBoxStyle` and `navigationSplitViewStyle` to the `variant` attribute (`datePickerStyle` and `pickerStyle`, written on a container, on each `DatePicker` or `Picker` inside it that has no style of its own or from a nearer container, the container keeping its own style), `controlSize` to `size`, `buttonBorderShape` to `shape`, `labelStyle` to `labelStyle`, and the generic modifiers `variant`, `size`, `severity`, `state`, `selected`, `disabled`, `badge`, `elevation`, `density`, `expanded`, `open` and `color` to the attribute of the same name. |
| C3 | The `base` pack MUST declare the modules `Wireframe` and `Mockitdown`, default to the `desktop` device and draw no chrome. |
| C4 | `TableColumn`, and a pack's element of the same role, MUST accept `minDevice` (`tablet` or `desktop`), the smallest device that shows the column: one with `tablet` MUST be hidden, head and cells, on an upright `phone` and on a `watch`, one with `desktop` also on an upright `tablet`, by the device of the figure whatever idiom it is drawn in, and both MUST be shown on every other device and in a `fit` figure; the markup holds every cell. |
| C5 | A column of an adaptive grid (`GridItem(.adaptive(minimum:))`) MUST NOT be wider than the grid: in a narrower one it takes the grid's width. |
| C6 | The badge of a button whose icon stands for it (an `IconButton`, or a `Button` with an icon) MUST hang over the button's top right corner, set off from the button by a ring of the background, and a one-figure badge MUST cover no more than a corner of the icon; a pack MAY place it as its framework does, and a pack that stands it inside the button MUST keep it clear of the icon. |
| C7 | On a screen too narrow for its columns, a split view of three columns without widths of the author's MUST let its first two columns give way, in proportion to their widths, so that the last column keeps 200 points, or 40 % of the split when that is less. |
| V1 | `mockitdown elements base` lists the 90 core elements of C1 and the 44 that R-REND-011.C1, R-ANN-001.C5, R-ANN-002 and R-REND-012.C1 add to `base`, 134 in all. |

---

### R-PACK-010 — Hidden packs

Easter-egg packs reward readers of the documentation without cluttering the lists of real frameworks.
**In the gallery (SRC-18#gallery).** The easter eggs must be reachable in the pack gallery without being
listed in it, so the generator writes their reference data like any pack's and lists them apart, under
`hidden` in the index; the gallery and its home page read that list (R-WEB-004, R-WEB-006). A hidden pack's reference file has no menu group, so its `group` is null, and the gallery leaves the group out of its facts; with reference data, its own elements also reach the conformance corpus, so both variants are compared on them.

**R-PACK-010.TC-1 — Hidden packs work but are not listed**

Automated. Step 1 ties C1 to existing behaviour and needs a new assertion; steps 2 and 3 are new with C2.

1. `python/tests/test_packs.py::test_hidden_packs` (new): `mockitdown packs` lists none of `lcars`,
   `phosphor`, `hologram`, `mockitdown packs --all` lists all three, and rendering `Text("Hi")` with
   `pack="lcars"`, and with `import LCARS`, gives no error diagnostic and the pack lineage
   `["base", "lcars"]` (C1, C3).
2. `python/tests/test_shared.py::test_hidden_packs_have_reference_data` (new): `shared/reference/index.json`
   has `hidden` equal to `["hologram", "lcars", "phosphor"]`, no group lists any of them, and each has
   `shared/reference/<id>.json` with `group` null and every element of the pack; `gen_reference.py --check`
   passes (C2, C4).
3. `python/tests/test_examples.py::test_reference_pages_are_current` and
   `test_hidden_packs_have_egg_pages_only`: the example site
   has no Reference page and no nav entry for a hidden pack, and `docs/eggs/<id>.md` exists for each of
   the three while `mkdocs.yml`'s nav names none of them (C2, C3).
4. `python/tests/test_conformance.py::test_check_passes`: the corpus holds `pack-lcars-own-1` and the
   other own-element cases of the hidden packs, and the TypeScript conformance test renders them alike (C5).

| | Statement |
|---|---|
| C1 | A pack MAY declare `"hidden": true`; a hidden pack MUST work wherever it is named (fence `pack=`, `import`) and MUST be left out of `mockitdown packs` (unless `--all`) and of the generated catalogue. |
| C2 | `tools/gen_reference.py` MUST also write `shared/reference/<id>.json` for every hidden pack and list the hidden packs, sorted by id, under the key `hidden` of `shared/reference/index.json` (`{"groups": […], "hidden": [id, …]}`), outside every group; it MUST NOT write a Reference page or a navigation entry for a hidden pack. |
| C3 | The shipped hidden packs MUST be `lcars`, `phosphor` and `hologram`, each with a hidden page of the example site under `eggs/` that the site's navigation does not list. |
| C4 | The `group` of a hidden pack's `shared/reference/<id>.json` (R-REPO-003.C6) MUST be `null`, since a hidden pack belongs to no Reference menu group. |
| C5 | The conformance corpus (`tools/gen_conformance.py`) MUST hold the `pack-<id>-own-<n>` cases of a hidden pack's own elements, as for any pack with reference data. |
| V1 | `mockitdown packs` does not list `lcars`; `pack="lcars"` renders. |

---

### R-PACK-011 — Argument aliases

Frameworks spell the same idea differently (`PlaceholderText`, `placeholder`, `hint`); aliases let each pack accept its own framework's names.

**As built (issue #8).** A pack's `params` name a framework's own argument (`Dialog(header:)` in
PrimeVue, `Toast(summary:)`), and its `attrs` map that name onto the attribute the render role reads.
Until 0.8.1 the map was applied to labelled arguments only, so `Dialog("Edit")` in `prime` lost its
title; 26 elements in eight packs were affected.

**R-PACK-011.TC-1 — Positional arguments take the parameter's alias**

Python (`test_fit.py`) and TypeScript (`render.test.ts`): in `prime`, whose `Dialog` has the parameter `header` mapped to `title`, `Dialog("Edit")` and `Dialog(header: "Edit")` render the same HTML, a dialog titled Edit.

**R-PACK-011.TC-2 — Colour names by the corpus**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2: conformance `lang-colors`; `python/tests/test_flutter.py` and conformance `pack-flutter-own-6` (a pack colour by name).

| | Statement |
|---|---|
| C1 | A pack MAY map argument labels onto attribute names with `attrs` (pack-wide) and an element MAY do so with its own `attrs`; the evaluator MUST apply the element map, then the pack map, to labelled arguments and to labelled trailing closures. |
| C2 | A colour value naming no known colour MUST resolve to the pack token of the same name in kebab case (`.primaryContainer` → `var(--mkd-primary-container)`). |
| V1 | In a pack mapping `placeholderText` to `placeholder`, `TextBox(placeholderText: "x")` shows the placeholder x. |
| C3 | The evaluator MUST apply the same maps to the parameter name that receives a positional argument, so that a positional argument and the same argument labelled with its parameter's name set the same attribute. |

---

### R-PACK-012 — Pack reference gallery and site sections

The demo pages show packs at work in realistic screens; the Reference pages answer the narrower question
"what can I write in this pack, and what does it look like?". They are generated, never hand-written, so
they cannot drift from `pack.json`: the test suite regenerates them in memory and compares.

The documentation (docs branch) and the example site (main branch) remain two Zensical builds published
side by side (`/` and `/demos/`); identical header tabs make them read as one site. The Reference section
lives in the example site because it is generated from code and needs every pack's CSS.

The pack gallery of the web components (R-WEB-004) is published beside them at `/gallery/` and has its
own header tab, Gallery, next to the User guide (formerly Demo) on both sites (SRC-17, SRC-19).

**Order of the groups (SRC-33).** Web is alphabetical, so a reader finds a framework by name. Desktop follows the
share of the system: StatCounter Global Stats, desktop operating systems worldwide, November 2026
(https://gs.statcounter.com/os-market-share/desktop/worldwide, checked 2026-12-16) gives Windows 76 %, macOS 16.1 %
(its rows "OS X" 10.83 % and "macOS" 5.27 % together) and Linux 6.12 %. No reliable figure was found for one Linux
desktop over another or for Qt against Avalonia, so those keep their order. The four handhelds of the past form
Retro Mobile, named like the Retro packs with the year of the version they imitate: Pocket PC 2002 shipped in
October 2001, despite its name.

**R-PACK-012.TC-1 — Header tabs of both sites**

Python test (`test_site_nav.py`): the top-level `nav` entries of `python/examples/site/mkdocs.yml` are
User guide, Designer, Gallery, History, Definition, Specification, Implementation and Reference in that order, Designer
being the absolute URL `https://bbogovich.github.io/mockitdown/designer/` and Gallery
`https://bbogovich.github.io/mockitdown/gallery/`, with `navigation.tabs` and
`navigation.tabs.sticky` enabled. The published-site test of the Pages workflow (R-WEB-004.TC-9, step 5)
checks the same eight tabs, in order, in the built pages of both sites.

**R-PACK-012.TC-2 — Reference section by the generator and its tests**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C2, C3, C4: `python/tools/gen_reference.py --check` (the Reference pages and `shared/reference/*.json` are current), `python/tests/test_examples.py`, `typescript/tests/unit/reference.test.ts` and `test_packs.py` (every sample renders without a diagnostic).

2. C5, C7: `python/tests/test_site_nav.py` (the navigation groups and the order of the packs read from `python/tools/pack_groups.py`) and `typescript/tests/browser/published.spec.mjs`, `gallery-home.spec.mjs`.

**R-PACK-012.TC-3 — Order of the groups and the Retro Mobile group**

1. Python test: in `python/examples/site/mkdocs.yml` the User guide's pack groups and the generated Reference block
   both read Core, Wireframe, Desktop, Web, Mobile, "Watch, TV and headset", Retro, Retro Mobile.
2. The Web entries in both menus are in alphabetical order of their labels, compared without regard to case.
3. The Desktop entries read `fluent`, `swiftui` for macOS, `appkit-classic`, `catalyst`, `gtk`, `kde-plasma`, `qt`,
   `avalonia`.
4. Retro Mobile lists `newton`, `palm`, `wince`, `blackberry` in that order, each label ending in its year in
   parentheses (1997, 2000, 2001, 2009); Mobile lists none of them; the pages keep their paths
   (`packs/newton.md` and so on).
5. `shared/reference/index.json` has the same groups and entries in the same order.
6. Browser test: the gallery's side panel and the designer's pack choice show the same groups in the same order.

**Realizes.** F-14

| | Statement |
|---|---|
| C1 | The example site MUST have a Reference section with an overview page and one page per shipped, non-hidden pack, or one per platform of a pack that names platforms (R-PACK-047.C6), generated by `tools/gen_reference.py` from the pack definitions; `base` is listed as Core. |
| C2 | Each Reference page MUST list every element the pack offers, a platform's page those available on the platform — its own elements first, then the inherited core vocabulary, on a platform's page after the elements available on no other platform — each with its role, positional arguments, defaults, variants and `doc` line, and a mockup rendering it in the pack's style with its source. |
| C3 | The sample of an element MUST render without any diagnostic; unless the element declares a sample (R-PACK-013.C2), the generator MUST simplify a sample (fewer arguments, no children) until it does, falling back to the bare call. |
| C4 | A pack's own elements that declare variants SHOULD be shown once per variant (at most eight) in one mockup. |
| C5 | The generator MUST also maintain the Reference block of the example site's navigation, between the `>>> reference nav` and `<<< reference nav` markers of `mkdocs.yml`, grouping packs as Core, Wireframe (alternative looks of the core vocabulary, such as `sketch`), Desktop, Web, Mobile, "Watch, TV and headset", Retro and Retro Mobile — a pack with platforms stands in the group each of them names (R-PACK-047.C1), and a group only platforms name directly before Retro; any other framework pack is Web when its default device uses browser chrome, Mobile when its default device is a phone or tablet, Desktop otherwise — the retro packs in chronological order, in the order of C9; the User guide menu of the example site MUST list the packs in the same groups. |
| C8 | Both sites MUST keep the header tabs visible at every window width and while scrolling (`navigation.tabs.sticky`, and a stylesheet overriding the theme's narrow-screen rule that moves the tabs into the drawer). |
| C6 | Both published sites (documentation and example site) MUST enable header tabs and list the same eight top-level sections in the order User guide, Designer, Gallery, History (R-PACK-049), Definition, Specification, Implementation, Reference; a section built elsewhere (by the other site, the designer demo at `/designer/`, R-WEB-008.C9, or the pack gallery at `/gallery/`, R-WEB-004.C27) is a link to its published URL. |
| C7 | The site root MUST redirect to the User guide section, which stays published at `/demos/`. |
| V1 | `python tools/gen_reference.py --check` fails, and with it the test suite, when a Reference page or the nav block differs from what the pack definitions generate. |
| C9 | Within a group the packs MUST stand in this order: Web by the name the menu shows, compared without regard to case; Desktop by the desktop market share of the system a pack belongs to — Windows (`fluent`), macOS (`swiftui` for macOS, `appkit-classic`, `catalyst`), Linux (`gtk`, `kde-plasma`) — then the toolkits for several systems (`qt`, `avalonia`); Retro and Retro Mobile by the year in the name of each pack; the other groups as they are. |
| C10 | The Retro Mobile group MUST hold `psion`, `magic-cap`, `newton`, `palm`, `wince` and `blackberry`, named with the system and version each imitates and the year of that version — Psion Series 3a (its year, R-PACK-051.C1), Magic Cap (its version and year, R-PACK-056.C1), Apple Newton (Newton OS 2.1, 1997), Palm OS 3.5 (2000), Windows CE (Pocket PC 2002, 2001), BlackBerry OS 5 (2009) — and the Mobile group MUST NOT list them; their pages MUST keep their addresses. |
| C11 | The order of C9 and the groups MUST be one list that the example site's menus, the Reference, `shared/reference/index.json` (R-REPO-003.C8), the pack gallery (R-WEB-004) and the designer's pack choice (R-PACK-047.C9) all read. |

---

### R-PACK-013 — Element samples

**Requires:** R-PACK-012

Generated samples (`Picker("Label")`, a lone `Tab`, charts with one-dimensional `values:`) said
nothing about the element (SRC-9). Packs now name a sample where the generic one is empty.

A sample is mockitdown source, written in the pack's own vocabulary, for example the `base` picker:

```
Picker("Size", selection: "Medium") { Text("Small"); Text("Medium"); Text("Large") }
```

The generator takes a declared sample verbatim, so a mistake in it is reported (pack, element and the
diagnostics) rather than quietly simplified away. An element with variants is shown once per variant by
appending `.variant("…")` to its sample, which is why such a sample must be a call of the element itself;
a `Tab`, which has none, may instead be shown inside a `TabView`.

Samples declared by `base` travel with the core vocabulary into every pack, so they are checked in every
pack's style. For the many framework elements that declare none, the generic sample gives the content
their role needs — options and a selection for pickers, a date for date pickers, a `TabView` around a
tab — so that only elements whose job the generic sample cannot show need a declaration.

Checked at 0.10.1 after R-PACK-012.CR-4 (six header tabs, C6): that change concerns the site sections, not samples, so C1 to C8 are unchanged.

**Re-checked at 0.11.0.** Its cited items A-PACK-2 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-012 (changed at 0.12.0: SRC-19 import map (0.12.0), which changes how imports are found and nothing this item obliges). No obligation this item rests on changed, and none of its clauses is altered (#81).

**R-PACK-013.TC-1 — Declared samples**

Python unit test of `gen_reference`: a declared sample is used verbatim; a declared sample with a diagnostic fails naming pack and element; `--check` passes on the shipped packs.

Also: a declared sample of an element with variants that is not a call of the element fails; the variants sample is the declared sample with `.variant("…")`; every pack's reference JSON shows pickers, radio groups, segmented controls, tabs, date pickers and charts with content (IT-18, `python/tests/test_samples.py`).

**R-PACK-013.TC-2 — Base samples carry content**

Python test over `shared/reference/base.json`: the listed elements' samples contain the required arguments; browser gallery test asserts each chart sample draws at least one mark.

IT-18: `python/tests/test_samples.py` (`BaseSampleTests`, every chart sample rendered with at least one mark) and `typescript/tests/browser/gallery-render.spec.mjs` ("R-PACK-013 TC-2").

**Realizes.** F-18, F-14

| | Statement |
|---|---|
| C1 | An element definition in `pack.json` MAY declare `sample`: mockitdown source of one call in the pack's vocabulary, showing the element doing its job. |
| C2 | `tools/gen_reference.py` MUST use a declared `sample` as the element's sample and build its variants sample from it; it MUST fail, naming the pack and element, when a declared sample renders with a diagnostic, instead of simplifying it. On a platform whose `samples` name the element (R-PACK-047.C1), that sample takes its place, under the same rules. |
| C3 | The `base` pack MUST declare samples that give: charts data suited to their kind (`points:` for scatter, bubble and candlestick, `matrix:` with labels for heatmaps, `labels:` for categorical kinds); presentations (Alert, Dialog, Sheet, Popover, ConfirmationDialog, Toast) a title, a message or content and actions; `Picker` three options and a selection; `Tab` a place inside a `TabView`; `NavigationSplitView` a sidebar list and a detail; `Tooltip` an anchor button; `MessageBubble` a sentence of at least 15 words; `DatePicker` a selection. |
| C4 | Every framework pack MUST declare samples for its own elements whose generic sample would be empty or meaningless (no options, no data, no content); the `swiftui` pack MUST do so for every element of R-PACK-014 and R-PACK-015. |
| C5 | The variants sample MUST keep its variants side by side at their natural size (`HStack(alignment: .top, spacing: 24)`), on a watch's entry one under the other (`VStack(alignment: .leading, spacing: 12)`), each captioned; showing them whole relies on R-DEV-008.C1. |
| C6 | When an element with variants declares a `sample`, the sample MUST be a call of that element, and `tools/gen_reference.py` MUST build the variants sample by applying `.variant("…")` to it; otherwise it MUST fail, naming the pack and element. |
| C7 | A declared `sample` MUST be inherited with its element by every pack that extends the declaring pack, and `tools/gen_reference.py` MUST check it in each of those packs as in C2. |
| C8 | Where an element declares no `sample`, the generic sample of `tools/gen_reference.py` MUST give pickers, radio groups and segmented controls three options and a selection (unless a positional argument already gives a list), date pickers a selection, charts values, table rows two cells, and an element of role `tab` a place as one of two tabs inside a `TabView`. |
| V1 | `gen_reference.py --check` passes; a pack whose declared sample emits a diagnostic makes it fail with the pack and element named; the reference JSON of `swiftui` shows `Picker` with three options. |

---

### R-PACK-014 — SwiftUI control styles

**Requires:** R-REND-013, R-PACK-013

Each style must look like the native style it names (SRC-9, F-3.C7). The clauses list the visible
parts that make each style recognisable; colours, sizes and radii come from the pack's tokens, which
follow Apple's iOS 26 and macOS 26 design resources.

As built (#11): the styles are CSS in the `swiftui` pack over role markup that both renderers emit.
Where a style needs parts the generic markup lacks, the renderers draw them for the SwiftUI style names
only: one menu button for a `.compactMenu`/`.menu` control group, the date and time capsules, the
`.wheel` columns and the field stepper of a date picker, the open arc of an `.accessoryCircular` gauge,
the dot of an `.accessoryLinear` gauge and the bounds of any gauge, and the wheel of a picker. A wheel
shows the selection with two neighbours on each side, the way the iOS wheel shows five rows. A text
field keeps its title as its accessible name when its text replaces the placeholder, which is what the
macOS columns form shows as the row's label.

A selected table row wins over the Mac's alternating row stripes: the gallery's Mac example (#15) selects the second, striped row, which used to keep its stripe under white text.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**Re-checked at 0.11.0.** Its cited items A-PACK-2, R-PACK-013 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

A button is a whole row of a form on iOS and iPadOS, but a push button on the Mac, which sizes it to its title (C17, as built
in #189). `catalyst` inherits both: its Mac idiom, drawn as the `desktop` form on every device, sizes the button, and its iPad
idiom, drawn as the `tablet` form, keeps the row.

**As built (#213).** The circular style of a progress view without a value hid its ring and drew nothing in its place, everywhere but on
the Mac and the watch, which have rules of their own (C19). It is drawn still, like every other indicator of the pack, so a reader who
asks for reduced motion sees the same. `PointMark` shared the line's kind (C20), and a colour picker always showed the accent (C18).

**Points by their x (#216).** A `PointMark` with a number for x was placed by its order in the code, as a category, so a scatter
chart's points stood evenly spaced. They now stand at their x on a linear axis when every x is a number, and Swift Charts' opaque dot of
8 points replaces the small translucent one (C20).

**R-PACK-014.TC-1 — SwiftUI control variants**

Python and TypeScript render tests (conformance cases) per element and variant asserting the listed parts (e.g. graphical DatePicker has 7 weekday cells and one selected day; Picker .segmented has one segment per option; Gauge default is a linear track). Implemented as IT-19 (`python/tests/test_swiftui_controls.py` and the `control-*` conformance cases).

C15 and C16 are measured by `typescript/tests/browser/modern-packs-apple.spec.mjs` (test "TC-1: swiftui keeps the stepper and the
titles …"), once as the pack is and once in a Linux reader's wider letters (R-WEB-005.C7). In the examples `swiftui-ipad`
and `swiftui-iphone-detail`, every `GroupBox` title whole within its box and at least 2 points inside its card. In
`swiftui-ipad`, whose card has room for it, the Servings stepper's buttons 95 points wide and clear of the card's 16-point
padding, the label, the value and the buttons at least 10 points apart. In a card 210 points wide, too narrow for the same
stepper, its buttons 95 points wide, in the padding and at least 2 points inside the card, the parts 3 to 10 points apart.

C2's, C3's and C6's Mac forms, C3's controls column, a phone's `.columns` form, C7's check box and C17's centred title are measured by
`typescript/tests/browser/swiftui-mac.spec.mjs`; C2's month and clock, C4's level bar and the places of C6's and C7's labels on a
Mac by `typescript/tests/browser/swiftui-mac-look.spec.mjs`.

C8 and C17 are measured by the test "TC-1: a Button in a Form is sized to its title …" of the same file, also in both letters.
In `swiftui` and in `catalyst`'s Mac idiom, at `desktop` and `wide`, in each of the form's styles: buttons outside and inside a
section are their title's width and 24 points, all at the left edge of the text field's control (`.columns`, `.automatic`) or
of their row (`.grouped`); a button 120 points wide stays so, and one with `.frame(maxWidth: .infinity)` reaches the row's
right end. On a `swiftui` phone and tablet and in `catalyst`'s iPad idiom every button spans its row.

C18 to C20 are checked by `python/tests/test_swiftui_details.py` (the colour in the markup, no diagnostic, the mark's circles and no
polyline) and the conformance case `swiftui-details`, and C18 and C19 drawn, C19 in light and dark, in both letters by
`typescript/tests/browser/swiftui-details.spec.mjs`: the colour in the ring and in the Mac's capsule; the circular indicator on iPhone,
iPad, Apple TV and Vision Pro, in both idioms of `catalyst` and as `flutter`'s Cupertino one, as large as the automatic one and without an
animation, the label under it on an iPhone.

C20's x and dot: `python/tests/test_swiftui_mac_details.py` `ScatterByX` (each point at its own x, in proportion) and the
conformance case `swiftui-colours-styles`; `typescript/tests/browser/swiftui-mac-details.spec.mjs`, in both letters: four points in the order of their x, each dot of radius 4.

C21: `python/tests/test_swiftui_small_faults.py` `SymbolOnlyButton` (a `Button(action:)` holding only `Image(systemName:)` is
icon-only, without an empty `aria-label`; with words beside the image it is not) and the conformance case `control-button-symbol-child`.

C22: `typescript/tests/browser/swiftui-small-faults.spec.mjs`, in both letters and both appearances: a `.badge(3)` on a `Button` of
every style and of every content (a word, a symbol and a word, `systemImage:` alone, an `Image` in its braces), and on the two
toolbar buttons of a `NavigationStack`, on the forms `phone`, `tablet`, `desktop`, `watch`, `vision`, `tv`, at `fit` with and without
`platform="macos"`, and in `catalyst` on `desktop` and `tablet`: the badge is shown, covers none of its button's symbol and words and
none of another button, and lies inside the screen; `test_swiftui_small_faults.py` `PackRules` (the badge rule of `swiftui-core.css`).

C5's row counts and C22's capsule items (#252): `python/tests/test_swiftui_leftovers.py` `ListRowBadge` (a `Text`'s and a `Label`'s
badge in a `List` row, not outside a list) and `PackRules`, and the conformance case `control-list-row-badge`;
`typescript/tests/browser/swiftui-leftovers.spec.mjs`, in both letters and both appearances: the counts grey, without a background and
at the row's end on a `swiftui` phone, tablet and desktop, at `fit` with `platform="macos"` and in `catalyst` on `desktop` and
`tablet`; on a Mac's and an iPad's toolbar capsule three items side by side with no gap, each badge inside its item and the
capsule; in `admin-console` on the Mac forms the bell's badge at least 2 points clear of the avatar.

**R-PACK-014.TC-2 — Selected table rows**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C14: `typescript/tests/browser/gallery-examples.spec.mjs` (the selected, zebra-striped table row is accent with white text).

**R-PACK-014.TC-M1 — Visual comparison with SwiftUI**

TC-M: open the gallery at `#pack=swiftui`, compare each card with the same control in Xcode previews or Apple's HIG screenshots.

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | `ControlGroup` in the `swiftui` pack MUST render `.automatic` as a joined Liquid Glass capsule of its buttons, `.navigation` as a joined capsule of icon-only buttons, `.palette` as a row of borderless icon buttons, and `.compactMenu` and `.menu` as one button (the group's label and `systemImage:`, or an ellipsis glyph; `.menu` with a trailing chevron) that stands for a menu. |
| C2 | `DatePicker` MUST show a selection even without `selection:` (fixed default 23 Nov 2026, 9:41 AM, for deterministic output); `.automatic`/`.compact` MUST render the label and grey capsules holding the date (`Nov 23, 2026`) and, unless `displayedComponents: .date`, the time; `.graphical` a month calendar (month title with chevrons, weekday initials, a 7-column day grid, the selected day in a filled accent circle) whose width fits its frame; `.wheel` wheel columns with a selection band; `.field` (macOS) a text field `11/23/2026` (followed by `, 9:41 AM` unless `displayedComponents: .date`); `.stepperField` that field with a stepper; on `desktop` and `wide` forms `.automatic` and `.compact` MUST be drawn as `.stepperField`, and `.graphical` as a small month with a clock (R-PACK-048.C18). |
| C3 | `Form` MUST render `.grouped` — and `.automatic`, its default, on `phone` and `tablet` forms and at `fit` — as inset rounded sections on the grouped background with each row's label leading and control trailing, and `.columns` — and `.automatic` on `desktop` and `wide` forms (R-DEV-010.C5) — as two columns — trailing-aligned labels, leading-aligned controls, a view without a label of its own (a `Button`, `Link`, `Menu`, `NavigationLink`) among the controls — without section backgrounds; on `desktop` and `wide` forms the page of a `.grouped` form MUST have the window's colour (R-PACK-048.C18); on a phone both columns MUST keep within the screen. On `desktop` and `wide` forms a `.switch` toggle in a `.columns` form MUST have its label among the labels and its switch among the controls (R-PACK-048.C16). |
| C4 | `Gauge` MUST default to `.automatic` (a linear track with the value filled and its current value, minimum and maximum labels, each label shown when the gauge gives it), render `.accessoryCircular` as an open 240° ring with the current value in its centre, `.accessoryCircularCapacity` as a closed ring filled to the value with the value in its centre, `.accessoryLinear` as a thin track with a dot marker at the value, `.accessoryLinearCapacity` as a thicker capsule filled to the value, and `.linearCapacity` as a full-width capsule filled to the value with the label above; on `desktop` and `wide` forms `.automatic` and `.linearCapacity` MUST be the Mac's level bar (R-PACK-048.C18). |
| C5 | `List` MUST render `.insetGrouped` as rounded sections inset 16 points on the grouped background, `.grouped` as full-width sections on the grouped background, `.inset` as rounded inset rows on the plain background, `.plain` as full-width rows with separators inset 16 points, `.sidebar` as a source list (section headers, rows with icons, the selected row an accent-tinted rounded highlight; translucent on macOS), and `.bordered` (macOS) as a bordered box with alternating row backgrounds. The `.badge` of a `Text` or a `Label` that is a row of a `List` MUST be the row's count: its number in the secondary text colour, without a capsule, at the row's trailing end. |
| C6 | `Picker` MUST render its options from its children (`Text`, or any view with `.tag`) and mark the `selection:` (default: the first); `.menu`/`.automatic` as the label leading and the selected option with an up-down chevron in the accent colour trailing; `.segmented` as a segmented control of the options, its label above them, on `desktop` and `wide` forms before them (R-PACK-048.C18); `.inline` as rows with a checkmark on the selected, on `desktop` and `wide` forms as `.radioGroup` (R-PACK-048.C16); `.radioGroup` (macOS) as radio buttons; `.wheel` as a wheel with the selection band; `.navigationLink` as a row with the label, the selected option in secondary colour and a chevron; `.palette` as a row of the options with the selected one highlighted. A picker with no options MUST show its label and an empty value, never an empty box. |
| C7 | `Toggle` MUST render `.automatic`/`.switch` as the label leading and a 51 × 31 switch trailing (green when on), on `desktop` and `wide` forms outside a form directly after its label (R-PACK-048.C18), `.automatic` on `desktop` and `wide` forms outside a `.grouped` form as `.checkbox`, `.button` as a capsule button tinted when on, and `.checkbox` (macOS) as a checkbox followed by the label. |
| C8 | `Button` variants MUST each keep their natural width (R-REND-013; the joined capsules of C1 are a deliberate overlap under R-REND-013.C5); `.glass` and `.glassProminent` MUST render as Liquid Glass capsules (translucent, light edge, soft shadow; prominent tinted with the accent). |
| C9 | `displayedComponents: .date` MUST hide a `DatePicker`'s time and `.hourAndMinute` its date; a `selection:` MAY carry a time (`2026-11-23T14:05`), shown in place of 9:41 AM. |
| C10 | `DatePicker` `.wheel` MUST show one column per part — weekday with month and day, hour, minute and AM/PM for a date and time; month, day and year for a date alone; hour, minute and AM/PM for a time alone — each with up to two neighbours either side of the selection. |
| C11 | A `Picker` option MAY be any child with `.tag(…)`; a `selection:` matching a tag MUST select that option and show its content. |
| C12 | `List(selection:)` MUST mark the row whose text or tag equals the selection, and `.sidebar` and `.bordered` MUST draw that row as selected. |
| C13 | In `Form` `.columns`, a filled `TextField` MUST be labelled by its title (the placeholder argument) in the labels column. |
| C14 | A `Table` row marked `.selected()` MUST be drawn with the accent background and white text on every form, also where it falls on an alternating (striped) row of a `desktop` or `wide` form. |
| C15 | A `Stepper` in a card MUST keep its buttons at their full size inside the card: one wider than the card's column (a label word, the value and the buttons, 10 points apart) reaches into the padding at its right up to 2 points from the card's edge, and then the 10 points at each side of the value give way, down to 3. |
| C16 | A word of a card's title wider than the card's column MUST reach into the padding at its right up to 2 points from the card's edge and end there in an ellipsis; a title followed by a status or actions in its header is not affected. |
| C17 | On `desktop` and `wide` forms a `Button` in a `Form`, in a `Section` of it or not, MUST be as wide as its title and its padding, at the start of its row in `.grouped` and of the controls column in `.columns`; only one with `.frame(maxWidth: .infinity)` fills that row or column, and a width of its own is kept, the title centred in either. On `phone` and `tablet` forms it MUST span its row. |
| C18 | A `ColorPicker` MUST show the colour its `selection:` names, in the Mac's capsule on `desktop` and `wide` forms (R-PACK-048.C16) and in a ring of colours on the others, without a diagnostic; without a colour there it MUST show the accent colour. |
| C19 | Outside the forms `desktop`, `wide` and `watch`, which have indicators of their own (R-PACK-048), a `ProgressView` without a value MUST be the same spoked activity indicator in the style `.circular` as in `.automatic`, drawn still, its label under it. |
| C20 | A `PointMark` MUST draw its values as points without a line between them, on every platform of the pack, each at its own x when the x values are numbers, as an opaque dot of 8 points. |
| C21 | A `Button` whose label is only symbols (`Image(systemName:)` views, in its braces or as its `label:`) MUST be icon-only as one with `systemImage:` and no title is, without an empty accessible name. |
| C22 | A `Button`'s `.badge` MUST cover neither its symbol nor its words nor a button beside it, and the screen's edge MUST NOT cut it, on every platform of the pack: on a button without a drawn box it MUST stand after the content, raised to the content's top, the buttons beside it making room; on a drawn box (`.bordered`, `.borderedProminent`, `.glass`, `.glassProminent`, a push button of the forms `desktop`, `wide`, `vision` and `tv`, a watch button with words, a bar button) it MUST hang over the top right corner, set off by a 2-point ring of the background, further out over the edge of an icon-only button, and less far up in a bar at the top of the screen (R-PACK-009.C6); on the forms `desktop` and `wide` a view after such a button in a row that is not a button MUST stand clear of the badge. On an item of a Mac's or an iPad's grouped Liquid Glass toolbar capsule the badge MUST stand inside the item, after its symbol and raised, the item widening to hold it, so that the capsule keeps its even spacing. |
| V1 | Each variant of each element above, built from its declared sample (R-PACK-013.C4), renders at `fit` with its listed parts present (checked by markup assertions) and, in the gallery, without overlapping boxes. |

---

### R-PACK-015 — SwiftUI presentations and navigation

**Requires:** R-DEV-008, R-PACK-013

Presentations and navigation containers are where SwiftUI's look is most distinctive (SRC-9). The
clauses fix the visible structure of each; at `fit` they are drawn whole (R-DEV-008).

SwiftUI writes an alert's and a confirmation dialog's buttons in the closure
(`.alert("Delete?", isPresented: $p) { Button("Delete", role: .destructive) }`), so the `Alert` and
`ConfirmationDialog` elements take their `Button` children as actions (C9); `actions:` still works and
wins when given. Because the dialog role is shared, this holds in every pack whose alert is a dialog, as
do the popover's placeholder anchor (C10) and the one-item tab bar of a lone `Tab` (C11).

As built (#12): the column titles of a split view come from each column's `.navigationTitle`, drawn as a
large title on the sidebar and content columns and inline on the detail; on a desktop the sidebar title
is small and secondary until the macOS floating sidebar of R-DEV-010.C3 replaces it. `.balanced` keeps
the columns side by side as `.automatic` does; `.prominentDetail` floats the sidebar as a glass panel
over the full-width detail. On iPadOS and macOS chrome, a confirmation dialog takes the alert's card.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**Re-checked at 0.11.0.** Its cited items A-PACK-2, R-PACK-013 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**As built (#213).** SwiftUI takes an alert's text fields from the closure of its buttons, so they arrive among the actions. They used to
take the look of a button without its capsule and to count as a third action, which stacked Cancel and OK (C12).

**The page dots (#216).** On an iPad and a Mac the floating tab bar's rules came after the page style's and won: the dots of
`.tabViewStyle(.page)` were drawn as a wide bar of large pills at the top. They are now the dots of 8 points near the bottom of the
pages on every device, and at `fit` they stay over the bottom of the pages in a frame of fixed height too, where they were pushed out (C6).

**R-PACK-015.TC-1 — SwiftUI presentations**

Python and TypeScript render tests per element asserting the parts (alert title, message, capsule actions; action-sheet rows and separate cancel; popover arrow; sheet grabber; tab item); browser box checks at `fit`. Button children become actions (C9); a popover alone has its anchor (C10); a lone `Tab` is a one-item bar (C11). Built as IT-20; the Mac's alert is measured by IT-104 (R-PACK-048.TC-1).

C12 is measured in both letters by `typescript/tests/browser/swiftui-details.spec.mjs`: on an iPhone, an iPad, at `fit` and in `catalyst`'s
iPad idiom, light and dark, the field has a fill, its text at its start and more than 80 % of the card's width, and the two buttons stand
side by side below it, equally wide; two fields stand one above the other, and three buttons still stack; on a watch the field and the buttons follow one another, each across the card.

**R-PACK-015.TC-2 — SwiftUI navigation containers**

Render tests: TabView variants (content box above the bar box; page dots for `.page`); V1 split view columns and widths; `.prominentDetail` detail spans the frame. Built as IT-20.

C6's page dots are measured in both letters by `typescript/tests/browser/swiftui-mac-details.spec.mjs`: on a phone, a tablet and in a `fit` frame of 200 × 100,
three dots of 8 points inside the pages, their row centred, under half the pages' width and less than 16 points from their bottom.

**R-PACK-015.TC-M1 — Visual comparison with SwiftUI**

TC-M: compare the gallery cards with Apple's iOS 26 and macOS 26 HIG screenshots.

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | An `Alert` in the `swiftui` pack MUST render as the iOS 26 alert: a centred Liquid Glass card about 300 points wide with large corner radius (`--mkd-radius-alert`, 34 points), bold centred title, centred message, and its actions as capsule buttons — side by side for two, stacked for more — a `.cancel` role in the neutral style and a `.destructive` role in red; on the forms `desktop` and `wide`, with or without chrome, as the Mac's alert (R-PACK-048.C17). |
| C2 | A `ConfirmationDialog` MUST render on a phone as an action sheet at the bottom — a Liquid Glass panel with the title in secondary small type, one row per action, the `.cancel` action set apart below — with `ipados` chrome as an alert-style dialog, and on the forms `desktop` and `wide`, with or without chrome, as the Mac's alert (R-PACK-048.C17). |
| C3 | A `Popover` MUST render as a rounded Liquid Glass bubble with an arrow pointing at its anchor; alone, the arrow points up at a placeholder anchor above it. |
| C4 | A `Sheet` MUST render from the bottom with rounded top corners, a grabber, its content and the dimmed screen above it (R-DEV-008.C4, C9). |
| C5 | A `Tab` alone MUST render as one item of a tab bar (icon over label, selected tint) inside the tab bar capsule; inside a `TabView` it is one of its tabs. |
| C6 | A `TabView` MUST render its selected tab's content above a floating Liquid Glass capsule tab bar with icon-over-label items and a highlight pill on the selected item, and the content MUST NOT extend under the bar at `fit`; `.page` MUST render the content with no tab bar and its page indicator: dots of 8 points, centred near the bottom edge of the pages on every device, inside a frame of fixed height at `fit` too; `.sidebarAdaptable` MUST render as `.automatic` on a phone and as a sidebar list of the tabs on tablet and desktop; `.tabBarOnly` as `.automatic`. |
| C7 | A `NavigationSplitView` MUST take its columns from `sidebar:`/`content:`/`detail:` closures (or, unlabelled, the first child as sidebar and the last as detail, a middle child as content) and render two or three columns: the sidebar (a `.sidebar` list with its own navigation title, 320 points on a tablet and at `fit`, 220 on a desktop), the optional content column, and the detail with its title, separated by hairlines at `fit` and with `ios` chrome; a column's title is the `.navigationTitle` of its content unless the column is a `NavigationStack`, which draws its own bar; `.balanced` MUST share the width between the columns side by side (as `.automatic`) and `.prominentDetail` MUST keep the detail at full width with the sidebar floating over it; with `macos` or `ipados` chrome it MUST follow R-DEV-010.C3 and C6, and on a `phone` form R-DEV-010.C5 (the split view collapsed to its sidebar). |
| C8 | At `fit` with no device, `NavigationSplitView` MUST render at least 640 × 360 points so that its columns are visible. |
| C9 | In every pack, a dialog whose variant is `alert` or `action-sheet` and that has no `actions:` MUST render its `Button` children as its actions, in order and with their roles, and its other children in its body. |
| C10 | In every pack, a dialog of variant `popover` written on its own MUST render a placeholder anchor button above its surface; a pack other than `swiftui` MAY omit the arrow. |
| C11 | In every pack, a `Tab` written outside a `TabView` MUST render as a tab bar with that one tab selected, placed as the pack's `TabView` places its bar. |
| C12 | A `TextField` or `SecureField` among an `Alert`'s actions MUST be drawn as a filled field with its placeholder at its start, above the buttons and across the card, and MUST NOT count among the actions that C1 stacks, so two buttons stay side by side below it; on a `watch` form the fields and the buttons stand one under the other, and on `desktop` and `wide` forms the field is the Mac's bordered one. |
| V1 | Each element above renders from its declared sample (R-PACK-013.C4); `NavigationSplitView { List { Label("Inbox", systemImage: "tray") } .navigationTitle("Mail") } detail: { Text("Select a message") }` renders a sidebar column with the title Mail and an Inbox row beside a detail column. |

---

### R-PACK-049 — History section of the example site

**Requires:** R-PACK-012

The History serves readers who come for the history rather than the tool (F-23). It is written from sources, not
from memory: the research notes of 2026-12-16 in the vault are a starting point, and every fact on a page is checked
against the source it cites, preferring the maker's documents, papers, period magazines and museums over
encyclopedias. Its mockups are drawn with the packs, so a reader sees each contribution in the look it had and can
open the pack page to try it.

The tests check the form — every fact cited, every source dated, every system shown in its pack, links both ways —
not the truth of a fact; that rests on the sources, which a script can fetch again to find addresses that have moved.

**R-PACK-049.TC-1 — Pages, timeline and links of the History**

1. Python test (`test_history.py`): the example site's menu has a History tab after Gallery whose entries are the
   pages of C1 written so far, in that order, and no other page is in `docs/history/`; once all nine exist, all nine.
2. The timeline table of `history/index.md` names every shipped, non-hidden pack outside the
   Core, Wireframe and Web groups (`base` and `sketch` imitate no system) once, with a year, a link to an existing
   section of its era page once that page is written, and a link to the pack page.
3. Every era section about a system with a pack contains a `mockitdown` block in that pack and a link to the pack page.
4. `interaction.md` and `visual-design.md` each contain at least one group of four or more blocks in different packs
   side by side.
5. Every pack page of a system in the timeline links to an existing section of the History.
6. The site builds, and every History block renders without a diagnostic (as for every page, R-PACK-012).

**R-PACK-049.TC-2 — Citations of the History**

1. Python test (`test_history.py`): on every History page each footnote reference has a definition and each
   definition is referenced; every definition holds an absolute `https` URL and a date in the form
   `checked YYYY-MM-DD`; the page's last level-two heading is Sources and the footnotes follow it; a label defined on several pages
   holds the same addresses on each (`test_a_footnote_label_names_one_source_on_every_page`).
2. No paragraph of a History page that states a year (four digits from 1940 to the present) lacks a footnote reference.
3. A script in `python/tools/` (run by hand, not in CI, since it needs the network) fetches every cited address and
   lists those that fail, with the page and footnote; its run is reported in the issue that adds or changes a page.
4. Manual (TC-M1, by the issue's builder for each page written): each disputed fact gives each version with its
   source; each claim to be first is qualified; no quotation is longer than one sentence; no encyclopedia is the only
   source of a disputed fact; the page shows no picture other than mockups.

**Realizes.** F-23

| | Statement |
|---|---|
| C1 | The example site MUST have a History section, reached by its own header tab (R-PACK-012.C6), with these pages under `docs/history/`: `index.md` (overview and timeline), `research.md` (1963 to 1983, the research systems and the first commercial interfaces), `personal-computers.md` (1984 to 1992), `mainstream-desktop.md` (1993 to 2007), `modern-desktop.md` (2007 to today), `handhelds.md` (mobile devices from 1993 to the iPhone), `touch.md` (2007 to today: phones, tablets, watch, TV and headset), `interaction.md` and `visual-design.md` (each change across the eras). |
| C2 | The overview MUST hold a timeline of every system a shipped, non-hidden pack imitates other than the web frameworks, with its year, its name, the organisation that made it, and links to its section of the History and to its pack page. |
| C3 | Each era page MUST give every system it covers a section of its own that states when it appeared, who made it and what that organisation was and became, the hardware it ran on, what it introduced or popularised in visual design and in interaction, the technical limits that shaped it and the advances that made it possible, its influence, and how it fared. |
| C4 | Every date, figure, name and claim to be first in the History MUST be followed by a footnote reference whose footnote names the source: its title, its author or publisher, its address as an absolute `https` URL, and the date it was checked. |
| C5 | Each History page MUST end with a section headed Sources in which its footnotes are listed, and every footnote MUST be referenced and every reference defined; a footnote label MUST name the same source on every History page that uses it. |
| C6 | A source cited MUST be the most authoritative one found: the maker's own documents and announcements, papers, period publications, museum collections and interviews before encyclopedias; an encyclopedia MUST NOT be the only source of a disputed fact. |
| C7 | Where sources disagree, the History MUST give each version with its source, and a claim to be first MUST be qualified (for example "the first commercial", "one of the first") or attributed to whoever makes it. |
| C8 | Each system section whose system has a shipped pack MUST show at least one mockup in that pack, captioned with what it shows of the system's contribution, and MUST link to the pack's page. |
| C9 | `interaction.md` and `visual-design.md` MUST each show the same task or element in at least four packs of different eras side by side, so that a change can be seen, and link each to the era section that explains it. |
| C10 | Each pack page of the example site whose system the History covers MUST link to its system's section of the History. |
| C11 | The History MUST NOT copy text from a source beyond a quotation of one sentence at most, marked as a quotation and cited, and MUST NOT show pictures other than mockups. |
| V1 | `python/tests/test_history.py` fails when a page of C1 is missing from the menu or the folder, a footnote is unreferenced or undefined or lacks an `https` address or a checked date, a page lacks its Sources section, a section of a system with a pack has no mockup in that pack or no link to the pack page, or a pack page lacks its link into the History. |

---

### R-PACK-030 — User guide: installation and defined terms

**Requires:** R-PACK-012, R-IMP-007, R-IMP-008, R-IMP-009

**Requirement.** The example site is the User guide (formerly "Demo"). It opens with an Installation
page for both variants — the Python package in a Zensical or MkDocs site, and the web components in
a plain HTML page — with tables of every extension option and fence attribute, and says where the
import map is defined in each integration. The Custom components page shows the import map, page
library blocks, qualified library names and templates with slots.

**Rationale.** The developer found terms used but never defined (where `import_paths` was set, how to
use a component from the same page). The option and attribute tables are tested against the code so
they cannot fall behind it; the published URL stays `/demos/` so existing links keep working.

**Verification.** TC-1 and TC-2 automated; TC-M1 a reading of every User guide page.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-030.TC-1 — User guide structure and option tables**

`python/tests/test_examples.py`: the first nav section of `python/examples/site/mkdocs.yml` is `User guide` with Home, Installation, Language tour, Custom components first (C1); every key of the extension's configuration schema (the removed `import_paths` included, listed as removed) and every fence attribute of R-MDX-003.C1, both lists also written by hand in the test and compared with `MockitdownExtension().config` and `FENCE_OPTIONS`, appears in the first column of the Installation page's `Option` and `Attribute` tables (C4); the Installation page has a `yaml` block with `imports:`, a `bash` block with ` -I `, a `python` block with `imports=` and an `html` block with `<script type="mockitdown-imports">`, each holding the same example target `vendor/acme/` (C5); the Custom components page holds a block with `library=`, an `import "#` in a later block, a qualified call, an `as` import and a struct with a `content` slot, a defaulted and an optional view property (C6); the site configuration has `imports` and no `import_paths`, and every line of the Installation page's first-site configuration (its first `yaml` block with `markdown_extensions:`) but `site_name:` is a line of the site's `mkdocs.yml` (C8). The example-site page test counts no figure for a fence shown inside a listing of four or more backticks.

**R-PACK-030.TC-2 — The Installation steps build a page**

`python/tests/test_examples.py` (with Zensical installed): `InstallationBuildTests` writes the Installation page's first-site configuration (its first `yaml` block with `markdown_extensions:`) as `mkdocs.yml` and its first page (the ```` ````markdown ```` listing holding a `mockitdown` fence) as `docs/index.md` into a temporary directory, runs `zensical build` and finds exactly one `mkd-figure`, no `mkd-error` and the page stylesheet in `site/index.html` (C2). `typescript/tests/browser/installation.spec.mjs` serves the page's first `html` block holding a `<mockitdown-mockup>` as `/my-site/index.html` and the built `typescript/dist/` as `/my-site/dist/` (a Playwright route standing for the reader's folder), and finds one `mockitdown-mockup` rendered with a figure, no error box, no diagnostic and no page error (C3).

**R-PACK-030.TC-M1 — Every term defined or linked**

Reading each User guide page in the built site, top to bottom: every option, attribute, flag, file name and term is explained where first used or links to its explanation. Record the pages read and any gap on the issue; a gap fails the issue.

**Realizes.** F-14

| | Statement |
|---|---|
| C1 | The example site's first navigation section MUST be named `User guide` and list, in this order, Home, Installation, Language tour and Custom components, followed by the pages it lists today. |
| C2 | The Installation page MUST describe the Python variant: installing `mockitdown[markdown]` with Zensical or MkDocs from PyPI; the `markdown_extensions` entries for the `mockitdown` extension and the `pymdownx.superfences` fence (R-MDX-001); a first page with a `mockitdown` block; the build command and where the built page is; and `mockitdown render` for a single file. |
| C3 | The Installation page MUST describe the TypeScript variant: installing the release archive (R-WEB-007, `npm install <archive URL>`) or copying its `dist/`; a plain HTML page that loads `dist/mockitdown.js` and holds a `mockitdown-mockup` element; and serving that page over HTTP. |
| C4 | The Installation page MUST hold a table of every option of the Markdown extension (R-MDX-002.C1) with its default and meaning, and a table of every fence attribute (R-MDX-003.C1) with its meaning, each linking to the page that specifies it further. |
| C5 | The Installation page MUST say where the import map is defined in each integration — the extension's `imports` option, the command line's `-I`, the render option `imports` and the web components' `<script type="mockitdown-imports">` — with one example map used by all four. |
| C6 | The Custom components page MUST show, each as a rendered block with its source: the site's import map configuration, a library block used by a later block on the page, two libraries declaring a component of the same name used qualified and through `as`, and a layout template with a `content` slot, a slot with a default and an optional slot. |
| C7 | Every option, attribute, command-line flag, file name and term a User guide page uses MUST be explained on that page where first used, or link to the page that explains it. |
| C8 | The example site's own configuration MUST use `imports` (no `import_paths`), and the Installation page's Python configuration MUST be the subset of it that a new site needs. |
| V1 | The User guide tab opens Home, then Installation; the test suite fails when an extension option or fence attribute is missing from the Installation tables, and when the Installation snippets no longer build a page with a rendered mockup. |

## Reference: `pack.json`

A complete, minimal site pack that extends Material UI:

```json
{
  "id": "acme",
  "name": "Acme Design System",
  "framework": "Acme DS (Material UI based)",
  "version": "3.2",
  "extends": "mui",
  "modules": ["AcmeUI"],
  "device": "desktop",
  "chrome": {"desktop": "browser", "phone": "android"},
  "tokens": {
    "light": {"accent": "#0b6e4f", "on-accent": "#ffffff", "radius-m": "10px"},
    "dark":  {"accent": "#4fd1a5", "on-accent": "#002116"}
  },
  "elements": {
    "AcmeKpi":   {"role": "card", "params": ["title", "value"], "defaults": {"variant": "kpi"},
                  "doc": "AcmeKpi(\"Revenue\", \"$48k\", status: .success)"},
    "AcmeButton": {"role": "button", "params": ["label"], "variants": ["primary", "ghost"]}
  },
  "modifiers": {"acmeTone": {"attr": "variant"}, "compact": {"attr": "density", "value": "compact"}},
  "fonts": {"display1": "display"},
  "sizes": {"desktop": [1366, 768]},
  "icons": {"acme.logo": "sparkles"}
}
```

| Key | Type | Inherited | Meaning |
|---|---|---|---|
| `id` | string | — | Identifier used by `pack="…"`, `@Screen(pack:)` and the CSS scope `.mkd-pack-<id>`; defaults to the directory name. |
| `name` | string | — | Display name (figure `aria-label`, `mockitdown packs`). |
| `framework`, `version` | string | — | The imitated framework and the design version followed. |
| `extends` | string | — | Parent pack id; default `base` (none for `base`). |
| `modules` | list of strings | no | Names that `import <Module>` accepts (case-insensitive) to select this pack; unique across packs. |
| `device` | string | yes | Default device form when neither fence nor `@Screen` nor site names one. |
| `chrome` | object | merged | Device form → chrome kind (`none`, `ios`, `ipados`, `macos`, `windows`, `android`, `browser`). |
| `tokens` | `{light: {}, dark: {}}` | merged per mode | Token name → CSS value; becomes `--mkd-<name>`. Dark values fall back to light ones. |
| `elements` | object | merged | Element name → `{role, params, defaults, variants, doc}`. |
| `modifiers` | object | merged | Modifier name → `{attr, value?}`: the attribute the modifier sets, and an optional fixed value. |
| `fonts` | object | looked up through the lineage | Font style alias → canonical font style. |
| `sizes` | object | merged | Device form → `[width, height]` in points. |
| `icons` | object | merged | Icon name → built-in glyph name. |
| `platforms` | object | no | The platforms the pack is presented for, the first the default: id → `{name, group, devices, omits?, sharedExamples?}`, the title of its group, its device forms (the default first) the inherited elements it leaves out, and `false` when the gallery does not offer the shared examples on it (R-PACK-047). |

**Element definition keys**: `role` (required; a [render role](../rendering/roles.md)), `params`
(names for positional arguments), `defaults` (attributes applied first), `variants` (documented
`variant` values, shown in the catalogue), `doc` (one usage line), `platforms` (ids of the platforms the element is
presented on; absent: all) and `variantPlatforms` (variant → ids, for a variant not on all of those).

## Reference: base tokens

Every pack defines at least these token names (R-PACK-006). Values shown are the `base` pack's;
lengths are scaled to the frame unit when the stylesheet is assembled. Canonical font styles each
have `fs-<style>` (size) and `fw-<style>` (weight) tokens.

| Custom property | Light | Dark |
|---|---|---|
| `--mkd-bg` | `#ffffff` | `#16181d` |
| `--mkd-surface` | `#ffffff` | `#1e2128` |
| `--mkd-surface-2` | `#f4f5f7` | `#252932` |
| `--mkd-surface-3` | `#e9ebef` | `#2e333d` |
| `--mkd-fg` | `#1d2129` | `#eceef2` |
| `--mkd-fg-2` | `#5b6270` | `#a7adb9` |
| `--mkd-fg-3` | `#8d93a0` | `#757c8a` |
| `--mkd-border` | `#d5d9e0` | `#3a404c` |
| `--mkd-divider` | `#e4e7ec` | `#2f343e` |
| `--mkd-accent` | `#3b6fd8` | `#6d9bf2` |
| `--mkd-on-accent` | `#ffffff` | `#0b1220` |
| `--mkd-accent-soft` | `#e6eefc` | `#243552` |
| `--mkd-danger` | `#d0342c` | `#f2665f` |
| `--mkd-warning` | `#c77700` | `#f0a43a` |
| `--mkd-success` | `#2e8540` | `#4cc26e` |
| `--mkd-info` | `#2f6fdc` | `#6d9bf2` |
| `--mkd-field-bg` | `#ffffff` | `#1b1e24` |
| `--mkd-field-border` | `#c4c9d2` | `#464c59` |
| `--mkd-scrim` | `rgb(15 18 24 / 0.36)` | `rgb(0 0 0 / 0.55)` |
| `--mkd-shadow-1` | `0 1px 2px rgb(0 0 0 / 0.08)` | `0 1px 2px rgb(0 0 0 / 0.5)` |
| `--mkd-shadow-2` | `0 4px 12px rgb(0 0 0 / 0.12)` | `0 4px 12px rgb(0 0 0 / 0.5)` |
| `--mkd-shadow-3` | `0 12px 32px rgb(0 0 0 / 0.18)` | `0 12px 32px rgb(0 0 0 / 0.6)` |
| `--mkd-radius-s` | `4px` | (light value) |
| `--mkd-radius-m` | `6px` | (light value) |
| `--mkd-radius-l` | `10px` | (light value) |
| `--mkd-radius-xl` | `16px` | (light value) |
| `--mkd-radius-pill` | `999px` | (light value) |
| `--mkd-font` | `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | (light value) |
| `--mkd-font-mono` | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` | (light value) |
| `--mkd-font-size` | `14px` | (light value) |
| `--mkd-line-height` | `1.4` | (light value) |
| `--mkd-icon-stroke` | `1.75` | (light value) |
| `--mkd-icon-size` | `18px` | (light value) |
| `--mkd-control-h` | `34px` | (light value) |
| `--mkd-gap` | `8px` | (light value) |
| `--mkd-pad` | `12px` | (light value) |
| `--mkd-chrome-bg` | `#eceef1` | `#23262d` |
| `--mkd-chrome-fg` | `#1d2129` | `#eceef2` |
| `--mkd-fs-display` | `40px` | (light value) |
| `--mkd-fw-display` | `700` | (light value) |
| `--mkd-fs-largeTitle` | `32px` | (light value) |
| `--mkd-fw-largeTitle` | `700` | (light value) |
| `--mkd-fs-title` | `26px` | (light value) |
| `--mkd-fw-title` | `700` | (light value) |
| `--mkd-fs-title2` | `22px` | (light value) |
| `--mkd-fw-title2` | `700` | (light value) |
| `--mkd-fs-title3` | `19px` | (light value) |
| `--mkd-fw-title3` | `600` | (light value) |
| `--mkd-fs-headline` | `15px` | (light value) |
| `--mkd-fw-headline` | `600` | (light value) |
| `--mkd-fs-subheadline` | `14px` | (light value) |
| `--mkd-fw-subheadline` | `400` | (light value) |
| `--mkd-fs-body` | `14px` | (light value) |
| `--mkd-fw-body` | `400` | (light value) |
| `--mkd-fs-callout` | `14px` | (light value) |
| `--mkd-fw-callout` | `400` | (light value) |
| `--mkd-fs-footnote` | `12px` | (light value) |
| `--mkd-fw-footnote` | `400` | (light value) |
| `--mkd-fs-caption` | `11px` | (light value) |
| `--mkd-fw-caption` | `400` | (light value) |
| `--mkd-fs-caption2` | `10px` | (light value) |
| `--mkd-fw-caption2` | `400` | (light value) |
| `--mkd-fs-overline` | `11px` | (light value) |
| `--mkd-fw-overline` | `600` | (light value) |
| `--mkd-color-red` | `#e5484d` | (light value) |
| `--mkd-color-orange` | `#f76b15` | (light value) |
| `--mkd-color-yellow` | `#f5c400` | (light value) |
| `--mkd-color-green` | `#30a46c` | (light value) |
| `--mkd-color-mint` | `#3dd6b5` | (light value) |
| `--mkd-color-teal` | `#12a594` | (light value) |
| `--mkd-color-cyan` | `#05a2c2` | (light value) |
| `--mkd-color-blue` | `#0090ff` | (light value) |
| `--mkd-color-indigo` | `#3e63dd` | (light value) |
| `--mkd-color-purple` | `#8e4ec6` | (light value) |
| `--mkd-color-pink` | `#d6409f` | (light value) |
| `--mkd-color-brown` | `#ad7f58` | (light value) |
| `--mkd-color-gray` | `#8b8d98` | (light value) |
| `--mkd-chart-1` | `#3b6fd8` | (light value) |
| `--mkd-chart-2` | `#30a46c` | (light value) |
| `--mkd-chart-3` | `#f76b15` | (light value) |
| `--mkd-chart-4` | `#8e4ec6` | (light value) |
| `--mkd-chart-5` | `#e5484d` | (light value) |
| `--mkd-chart-6` | `#12a594` | (light value) |

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.31.8 | 2026-12-21 | as built (#253): every element of every pack has a doc line (C4, 420 added); TC-1 steps 7 and 8: the completeness test and one test file per web and themed pack |
| 0.31.7 | 2026-12-21 | as built (#252): a Text's or Label's badge in a List row is the row's grey trailing count (R-PACK-014.C5); a badge on an item of the Mac and iPad toolbar capsule stands inside the item, and on a Mac a badged box keeps clear of a following view (C22); on watchOS only the first automatic or primary-action toolbar item is drawn, pinned beneath the navigation bar (R-DEV-011.C25) |
| 0.31.6 | 2026-12-21 | as built (#251): gem's Alert shows its title (the first argument) as the first line of its text and its message under it, where the first argument used to replace the message (R-PACK-022.C7); a name inside a xerox-star pictogram breaks between its words, and inside a word only when no line could hold it (R-PACK-008.C14); the tests that check both |
| 0.31.0 | 2026-12-19 | OS/2 Warp 4, Xerox GlobalView 2.1 and Microsoft Bob (Retro) and Magic Cap (Retro Mobile) as new packs (SRC-37) |
| 0.30.6 | 2026-12-18 | as built (#236): the avalonia pack follows Avalonia UI 12 (12.2) with the Fluent theme |
| 0.30.5 | 2026-12-18 | as built (#233): pickerStyle on a container styles its Pickers, the container keeps its style (R-PACK-009.C2); a Button labelled only by symbols is icon-only (R-PACK-014.C21); swiftui's button badge after its content or over a drawn box's corner, covering neither symbol nor words (C22); the Mac alert's generic app icon (R-PACK-048.C17) and no destination text for a form's NavigationLink (C18); catalyst's UIColorWell takes its stack's alignment (R-PACK-041.C8); riscos's bell without the alarm's red marks (R-PACK-024.C12) |
| 0.30.4 | 2026-12-18 | as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label |
| 0.30.0 | 2026-12-17 | Psion Series 3a (Retro Mobile), Apple II DeskTop 1.1 and QNX 6.2.1 Photon (Retro) as new packs (SRC-36) |
| 0.28.0 | 2026-12-17 | the final, colour release of NeXTSTEP as a new Retro pack openstep (SRC-34) |
| 0.27.5 | 2026-12-16 | as built (#223): the header tabs are eight, History after Gallery on both sites; the History's checks cover the pages written so far, the timeline leaves out the Core and Wireframe packs, which imitate no system, and links an era section once its page exists |
| 0.27.4 | 2026-12-16 | as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10) |
| 0.27.3 | 2026-12-16 | as built (#217): names and values on a chart's colours read in every pack, light and dark, tinted or not, in the design system's pairing or white or black; android's third text colour reads on every surface, light and dark |
| 0.27.1 | 2026-12-16 | as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos |
| 0.27.0 | 2026-12-16 | define and specify (#222): pack group order (Web alphabetical, Desktop by market share), Retro Mobile group, History section with cited pages (SRC-33) |
| 0.26.27 | 2026-12-16 | as built (#220): three key figures in a phone's row are drawn smaller in every pack, and the tests over every pack use a Linux reader's letters |
| 0.26.26 | 2026-12-16 | audit #218: as built — swiftui's six systems and later examples (R-PACK-008.C1, C39), the markup contract and partials (R-PACK-007.C1-C3), designer choice written <pack>/<platform> (R-PACK-047.C9), swiftui-mac-controls and role families watch and windows (A-PACK-2, A-REND-1); R-PACK-008 move recorded as not safe |
| 0.26.25 | 2026-12-16 | as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos |
| 0.26.24 | 2026-12-16 | as built (#201): text of every element sample at AA, inks for named colours, label colours on charts and callouts, grey disabled buttons in android and flutter; the current page in vuetify; as built (#201): the white clock and date over the home screen's wallpaper named as the exception to AA |
| 0.26.23 | 2026-12-16 | as built (#215): the rest of the Mac's controls, boxes and labels: grouped ground, GroupBox label, month with clock, labels beside controls, gauges, progress, small parts |
| 0.26.22 | 2026-12-16 | as built (#200): content past its card or screen in admin-console, data-table and dashboard; minDevice of a table column; compact variants in small retro packs |
| 0.26.20 | 2026-12-16 | as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version |
| 0.26.18 | 2026-12-16 | as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.16 | 2026-12-15 | as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform |
| 0.26.15 | 2026-12-15 | as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform |
| 0.26.14 | 2026-12-15 | `sharedExamples` of a platform (R-PACK-047, #194) |
| 0.26.13 | 2026-12-15 | `platforms` of a pack, `platforms` and `variantPlatforms` of an element (R-PACK-047, #193) |
| 0.26.9 | 2026-12-15 | as built (#204): the test cases name the spec files the browser tests moved to (forms-watch, -vision, -tv; modern-packs-fluent, -apple, -android, -gtk, -plasma) |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.26.3 | 2026-12-15 | as built (#189): a button in a Form is sized to its title on the Mac and stands in the controls column (C17, TC-1) |
| 0.26.2 | 2026-12-15 | as built (#183): the figures of the shared examples inside their cards in swiftui and win95 (R-PACK-008.C46, TC-2); C15 of R-PACK-014 tested in a narrow card of its own, the iPad example's stepper clear of the padding (TC-1) |
| 0.26.1 | 2026-12-15 | as built (#188): the shared examples readable and on their screen in every pack (R-PACK-008.C45, TC-2); a chart grows at most 1.3 times (R-REND-012.C5); win1's short events on one line (R-PACK-020.C12) |
| 0.25.28 | 2026-12-15 | as built (#187): android's readable text, coloured and destructive buttons and the sides of a sheet's content (C44, TC-2) |
| 0.25.18 | 2026-12-15 | as built (#176): C1 and C12 the key formIdioms, an idiom drawn at the device's own form (null); TC-1 names its test |
| 0.25.15 | 2026-12-14 | as built (#173): C1 and C12 to C14 the keys idioms, idiom, variantNames and windowToolbar; C9 a size null drops the parent's form; TC-1 names their test; as built (#173): C7 a figure carries the class of every pack in its lineage below the root, so a child's figures take its parent's scoped rules; TC-1 names the test |
| 0.25.10 | 2026-12-14 | as built (#168): the watch form — the title under the time (C2), the examples' ids with the swiftui- prefix (C10), the places of C11 named, darkForms (C12), formVariants and the labelled wheel (C13), .verticalPage (C14); R-PACK-002 reads darkForms and formVariants; packs --json gives devices; TC-1 and TC-2 name the watch's tests |
| 0.25.5 | 2026-12-14 | as built (#159): a stepper and a title too wide for their card stay inside it, in fonts wider than San Francisco (C15, C16); as built (#159): a desktop icon's name wider than its icon hangs over both sides (C26) |
| 0.25.1 | 2026-12-14 | TC-1 verifies C43 (SRC-31) |
| 0.25.0 | 2026-12-14 | the packs of the roadmap page (SRC-31): C43 new ships and places them; C9, C12 and C13 name them |
| 0.24.6 | 2026-12-14 | recorded gap (audit 2026-12-14): per-pack clauses C14 to C42 |
| 0.24.3 | 2026-12-14 | as built (#158): an AppIcon's name never moves its icon and the room beside the status bar's texts gives way, for fonts wider than the imitated one (C40, C42) |
| 0.23.23 | 2026-12-14 | as built (#151): TC-2 lists every pack of C12 as built, news the last |
| 0.23.21 | 2026-12-14 | as built (#149): TC-2 lists visi-on among the built packs |
| 0.23.19 | 2026-12-14 | as built (#147): TC-2 lists perq among the built packs |
| 0.23.17 | 2026-12-14 | as built (#145): TC-2 lists xerox-alto among the built packs |
| 0.23.8 | 2026-12-14 | as built (#128): the kde-plasma system examples for KDE Plasma 6 (C42), their tests (TC-2 step 22), the notice by hand (TC-3), and the packs of C12 not built yet (TC-2 step 1) |
| 0.23.7 | 2026-12-14 | as built (#127): gtk's system examples (C41): GNOME 48 and 49 themselves, the Activities overview with the dash, the desktop with running applications, Calendar and Text Editor, the GNOME foot |
| 0.23.6 | 2026-12-14 | as built (#126): android's system examples — C40 (new: the Android 16 home screen, the Recents overview with Chrome and Google Maps, Gmail, Google Maps and Messages; the drawn wallpaper and street map, the real Android robot on android, own colour icons under android.* aliases, Google's blue scheme in GoogleApp, no period), TC-2 step 20, TC-3 (android's notice by hand) |
| 0.23.5 | 2026-12-14 | as built (#125): swiftui's system examples — C39 (new: the macOS 26 desktop with the Finder, with Safari, Mail and the Finder running, and Mail; the iPhone Home Screen, Messages and Safari; the iPad Home Screen; the drawn wallpapers, the real Apple logo on apple.logo, own colour icons under apple.* aliases, no period), TC-2 step 19, TC-3 (swiftui's notice by hand) |
| 0.23.1 | 2026-12-14 | test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152) |
| 0.23.0 | 2026-12-14 | SRC-30 (#150): ships news (R-PACK-039) in the Retro group after geos, with a trademarks notice: C8, C9, C13 |
| 0.22.0 | 2026-12-09 | SRC-29 (#144, #146, #148): ships xerox-alto (R-PACK-036), perq (R-PACK-037) and visi-on (R-PACK-038) in the Retro group after nls, after xerox-alto and after lisa, each with a trademarks notice: C8, C9, C13 |
| 0.21.0 | 2026-11-29 | as built (#124): fluent's system examples — C38 (new: fluent-desktop, fluent-running, fluent-file-explorer, fluent-edge, fluent-outlook on the 1280 x 800 desktop, the drawn Bloom, the centred taskbar, the Start menu, the Windows 11 logo on Start, own colour icons under aliases of their own, no period), TC-2 step 18, TC-3 (fluent draws a logo, its notice by hand); ships slds (Salesforce Lightning Design System 2) and atlassian (Atlassian Design System) in the Web group, both with trademark notices: C1, C13 (#140, #142; SRC-28) |
| 0.19.34 | 2026-11-29 | as built (#123): vista's examples and period — C36 (new: vista-desktop, vista-running, vista-media-player, vista-photo-gallery, vista-mail on the 1024 x 768 screen, the drawn aurora, the Sidebar, the Windows flag on the Start orb), C37 (new: 32-bit colour, the graphite dark set, own icons in colour), TC-2 step 17, TC-3 |
| 0.19.33 | 2026-11-29 | as built (#122): winxp's examples and period — C34 (new: winxp-desktop, winxp-running, winxp-media-player, winxp-outlook-express, winxp-paint on the 800 x 600 screen, the drawn Bliss-like hill, the XP flag), C35 (new: 32-bit colour, the Luna Noir dark set, own icons in colour), TC-2 step 16, TC-3 |
| 0.19.32 | 2026-11-29 | as built (#121): aqua's examples and period — C32 (new: aqua-desktop, aqua-running, aqua-itunes, aqua-safari on the 1024 x 768 screen, the blue gel Apple logo), C33 (new: millions of colours, the Graphite dark set, own icons in colour), TC-2 step 15, TC-3 |
| 0.19.31 | 2026-11-29 | as built (#120): cde's examples and period — C13 (cde declares a notice), C30 (new: cde-desktop, cde-running, cde-calendar on the 1152 x 900 screen, the embossed Solaris logo backdrop), C31 (new: the colour-set palette model in 256 colours, CDE's static icon colours, own icons), TC-2 step 14, TC-3 |
| 0.19.30 | 2026-11-29 | as built (#119): macos9's examples and period — C28 (new: macos9-desktop, macos9-running, macos9-quicktime, the six-colour Apple logo on the Apple menu), C29 (new: millions of colours, own icons), TC-2 step 13, TC-3 |
| 0.19.29 | 2026-11-29 | as built (#118): win95's examples and period — C26 (new: win95-desktop, win95-running, win95-paint, the Windows logo on the Start button), C27 (new: the twenty static colours of a 256-colour screen, own icons), TC-2 step 12, TC-3 |
| 0.19.28 | 2026-11-29 | as built (#134): TC-2 step 1 — no pack is built desktop-only any more; irix has its running desktop and mimics |
| 0.19.27 | 2026-11-29 | as built (#133): TC-2 step 1 checks a pack whose desktop is built ahead of its other examples (irix); TC-3 lists irix among the packs drawing a logo with a hand-written notice |
| 0.19.26 | 2026-11-29 | as built (#117): the win31 system examples (Program Manager, File Manager with Paintbrush and Solitaire, Write's About box with the Windows logo) and the pack's VGA period (C24, C25 new); TC-2 step 11 and manual comparison, TC-3 (win31 draws a logo) |
| 0.19.25 | 2026-11-29 | as built (#116): C22 (new), the nextstep examples nextstep-desktop, nextstep-running and nextstep-improv with the NeXT logo; C23 (new), its period in the four greys; TC-2 step 10 and manual, TC-3 (nextstep draws a logo, its notice by hand) |
| 0.19.24 | 2026-11-29 | as built (#115): TC-2 step 9, amiga checked by R-PACK-019 TC-1 and TC-2 |
| 0.19.23 | 2026-11-29 | as built (#114): TC-2 step 8 names R-PACK-021.TC-2 for gsos; TC-3 lists the gsos notice among those written by hand |
| 0.19.22 | 2026-11-29 | as built (#113): C20 (new) the win2 examples win2-desktop (the MS-DOS Executive in front of the Clock, Calendar and Cardfile iconised), win2-running (Microsoft Excel 2 in front of Windows Write, the MS-DOS Executive and Paint iconised) and win2-pagemaker (Aldus PageMaker 1.0 with its Toolbox), the Windows 2.03 default colours, title boxes, dithered frames and scroll shafts, icons without names, no logo and no notice, ClockFace, SizeBox and Worksheet, the conformance case win2-screen; C21 (new) its period, the sixteen EGA colours, its own icons replacing the aliases, dithered pictures, every shared example in its own forms; TC-2 step 7 and the manual reference; TC-3 lists win2 among the packs without a notice |
| 0.19.21 | 2026-11-29 | as built (#112): C18 (new) the mac-classic examples mac-classic-desktop (the System 6 Finder, the Apple menu pulled down), mac-classic-running (MacWrite over MacPaint under MultiFinder), mac-classic-paint (MacPaint) and mac-classic-hypercard (the HyperCard Home card), every menu bar starting with the Apple menu titled with the real Apple logo, the notice naming the applications, Ruler, MultiFinderIcon, StackIcon and CardArrow, the conformance case mac-classic-screen; C19 (new) its period, black and white, its own icons, dithered pictures and charts, every shared example in its own forms; TC-2 step 6 and the manual reference; TC-3 verifies C18 |
| 0.19.20 | 2026-11-29 | as built (#111): C16 (new) the lisa examples lisa-desktop (the Office System 1.0 Desktop Manager), lisa-running (LisaWrite over LisaCalc) and lisa-draw (LisaDraw), icons along the bottom of the grey desktop, the active title reversed between stripes, white silhouettes, no Apple menu, the Apple logo in shortcuts and LisaCalc with the notice, the conformance case lisa-screen; C17 (new) its period, black and white, its own icons, dithered pictures and charts, every shared example in its own forms; TC-2 step 5 and the manual reference; TC-3 lists lisa |
| 0.19.19 | 2026-11-29 | as built (#110): C14 (new) the xerox-star examples xerox-star-desktop, xerox-star-running (the document editor) and xerox-star-records (records processing), tiled windows left of the icons, the two-line striped header, ghosts, no waste basket and no logo, the conformance case xerox-star-screen; C15 (new) its period, black and white, its own pictograms, dithered pictures and charts, every shared example in its own forms; TC-2 step 4 and the manual reference |
| 0.19.17 | 2026-11-29 | as built (#79): C5 names the example site's first menu User guide (formerly Demo); as built (#79): TC-1 with the hand-written option and attribute lists, the four import map blocks sharing vendor/acme/ and the first-site configuration as a subset of the site's; TC-2 with the blocks it extracts and the routed reader folder |
| 0.19.11 | 2026-11-29 | as built (#74): blackberry draws the BlackBerry logo and joins the packs of C13; TC-3 |
| 0.19.10 | 2026-11-29 | as built (#73): wince draws the Windows logo and joins the packs of C13; TC-3 |
| 0.19.9 | 2026-11-29 | as built (#72): palm draws the Palm logo and joins the packs of C13; TC-3 |
| 0.19.8 | 2026-11-29 | as built (#71): newton draws the Newton logo and joins the packs of C13; TC-3 |
| 0.19.7 | 2026-11-29 | as built (#70): beos draws the BeOS logo and joins the packs of C13; TC-3 |
| 0.19.6 | 2026-11-29 | as built (#69): riscos draws the Acorn logo and joins the packs of C13; TC-3 |
| 0.19.5 | 2026-11-29 | as built (#68): geos draws the Commodore logo and carries a trademark notice (C13, TC-3) |
| 0.19.4 | 2026-11-29 | as built (#67): gem draws the Atari logo and carries a trademark notice (C13, TC-3) |
| 0.19.0 | 2026-11-29 | SRC-26 (#133): an SGI IRIX pack — IRIX 6.5 Interactive Desktop (Indigo Magic) in the Retro group after win31, an operating-system pack with its trademark notice (R-PACK-033) |
| 0.17.3 | 2026-11-28 | as built (#107): C11 the notice is one string, shown under a closing Trademarks heading of the Reference page; C13 the sixteen packs carrying a notice; TC-3 names the tests; as built (#107): C1 lists glyphs, period and trademarks; C11 a pack without a notice takes its parent's; TC-1 the trademarks tests |
| 0.17.0 | 2026-11-28 | SRC-24 (#129): a Designer header tab after the first tab, with the designer demo and its help page (F-22, R-WEB-008): C6 seven top-level sections, Designer second, TC-1 |
| 0.16.0 | 2026-11-28 | SRC-23 (#105): faithful operating-system examples — full desktop and running applications, degrading by pack period rules (ADR-25, R-PACK-031), NLS limited to the 1968 system (R-PACK-032), real logos with trademark notices (ADR-16 revised), whole-screen frames keep the device size (R-DEV-001.C4) |
| 0.15.0 | 2026-11-28 | SRC-22: C10 and TC-2: a full-desktop example and two application mimics for gsos and each pack of C8 |
| 0.12.13 | 2026-11-27 | as built (#61): C4 a hidden pack's reference file has group null; C5 the conformance corpus holds hidden packs' own-element cases; TC-1 names the egg-page test and gains step 4 |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.12.11 | 2026-11-27 | re-checked against R-PACK-012: unaffected (#81) |
| 0.12.10 | 2026-11-27 | test cases backfilled (#59); as built: V1 base lists 134 elements, the 90 core ones and the 44 other requirements add; TC-1 verifies C1-C3 (#59); as built: C1 reads hidden (R-PACK-010) and attrs (R-PACK-011); TC-1 verifies C1-C10 (#59); as built: C3 merges attrs too; TC-1 verifies C1-C7 (#59) |
| 0.12.0 | 2026-11-27 | SRC-19: import map replaces import_paths; library names and qualified references; page library blocks; templates with slots; User guide |
| 0.11.0 | 2026-11-27 | re-checked against A-PACK-2, R-PACK-013 (SRC-18): unaffected; re-checked against A-PACK-2 (SRC-18): unaffected; SRC-18: further retro and handheld packs by their own requirements (C8), Retro and Mobile group order (C9); TC-1 covers every clause; SRC-18: hidden packs get reference data listed under hidden in the index (C2); the shipped hidden packs and their egg pages (C3); TC-1 |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.7 | 2026-11-27 | re-checked after the renderer split and the gallery spec split: unaffected (#53) |
| 0.10.6 | 2026-11-27 | test cases name the split gallery specs (#50) (#53) |
| 0.10.3 | 2026-11-26 | re-stamped with the items it cites after the audit's prose clarifications; no obligation changes (audit #51) |
| 0.10.2 | 2026-11-26 | checked against the changed item it cites; no obligation changes (audit #51) |
| 0.10.0 | 2026-11-26 | six header tabs with Gallery next to Demo (SRC-17): C6, TC-1 (ING-1) |
| 0.8.13 | 2026-11-25 | as built: a selected Table row is accent with white text also on a striped desktop row (C14, #15) |
| 0.8.9 | 2026-11-25 | as built: Form .automatic is grouped on phone, tablet and fit and columns on desktop and wide, per R-DEV-010.C5 (#13); as built: on a phone the split view follows R-DEV-010.C5 (collapsed to its sidebar) (#13) |
| 0.8.8 | 2026-11-25 | C7: hairline columns only at fit/iOS; iPadOS and macOS use the floating sidebar (R-DEV-010.C3, C6) — review of #12 |
| 0.8.7 | 2026-11-25 | as built (#12): Button children of alert and action-sheet dialogs are their actions in every pack (C9), a lone popover has a placeholder anchor (C10), a lone Tab is a one-item tab bar (C11); C7 column titles from .navigationTitle, 320 points at fit, .balanced side by side, .prominentDetail floating sidebar |
| 0.8.6 | 2026-11-25 | as built: ControlGroup menu label and icon, field time, gauge labels when given; date components and wheel columns, tagged picker options, List selection, columns labels for text fields (C9-C13) |
| 0.8.5 | 2026-11-25 | re-based on R-PACK-013@0.8.4: variants built from declared samples; C3 defers to R-PACK-013.C2 for declared samples (#10); re-based on R-PACK-013@0.8.4: elements rendered from declared samples |
| 0.8.4 | 2026-11-25 | as built: a declared sample of an element with variants is a call of it, varied with .variant (C6); declared samples are inherited and checked in every extending pack (C7); generic samples give pickers, radio groups and segmented controls options and a selection, date pickers a date, charts values, table rows cells and tabs a TabView (C8) (#10) |
| 0.8.2 | 2026-11-25 | re-based on R-REND-013@0.8.1: joined capsules are a deliberate overlap (C5); re-based on R-DEV-008@0.8.1: sheet geometry also per C9 |
| 0.8.1 | 2026-11-25 | as built (#8): the attrs maps also apply to the parameter receiving a positional argument (C3), so Dialog("Edit") in prime keeps its title |
| 0.5.0 | 2026-11-24 | Wireframe group (sketch) between Core and Desktop; Ships the vuetify, prime and sketch packs |
| 0.4.1 | 2026-11-24 | Reference and Demo menus group framework packs as Desktop, Web, Mobile; header tabs stay visible at every width and while scrolling |
| 0.4.0 | 2026-11-24 | Ships the antd, tailwind, carbon and primer packs and the nls, win1, nextstep, win95 and aqua retro packs; retro pages in chronological order; Ships the avalonia pack (Avalonia UI 11, Fluent theme) |
| 0.3.0 | 2026-11-24 | Ships the Android, GTK, Qt and KDE Plasma packs, ten retro packs and three hidden easter-egg packs |
| 0.2.0 | 2026-11-24 | Page created |
| 0.31.0 | 2026-12-19 | OS/2 Warp 4, Xerox GlobalView 2.1 and Microsoft Bob (Retro) and Magic Cap (Retro Mobile) as new packs (SRC-37) |
| 0.30.6 | 2026-12-18 | as built (#236): the avalonia pack follows Avalonia UI 12 (12.2) with the Fluent theme |
| 0.30.5 | 2026-12-18 | as built (#233): pickerStyle on a container styles its Pickers, the container keeps its style (R-PACK-009.C2); a Button labelled only by symbols is icon-only (R-PACK-014.C21); swiftui's button badge after its content or over a drawn box's corner, covering neither symbol nor words (C22); the Mac alert's generic app icon (R-PACK-048.C17) and no destination text for a form's NavigationLink (C18); catalyst's UIColorWell takes its stack's alignment (R-PACK-041.C8); riscos's bell without the alarm's red marks (R-PACK-024.C12) |
| 0.30.4 | 2026-12-18 | as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label |
| 0.30.0 | 2026-12-17 | Psion Series 3a (Retro Mobile), Apple II DeskTop 1.1 and QNX 6.2.1 Photon (Retro) as new packs (SRC-36) |
| 0.28.0 | 2026-12-17 | the final, colour release of NeXTSTEP as a new Retro pack openstep (SRC-34) |
| 0.27.5 | 2026-12-16 | as built (#223): the header tabs are eight, History after Gallery on both sites; the History's checks cover the pages written so far, the timeline leaves out the Core and Wireframe packs, which imitate no system, and links an era section once its page exists |
| 0.27.4 | 2026-12-16 | as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10) |
| 0.27.3 | 2026-12-16 | as built (#217): names and values on a chart's colours read in every pack, light and dark, tinted or not, in the design system's pairing or white or black; android's third text colour reads on every surface, light and dark |
| 0.27.1 | 2026-12-16 | as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos |
| 0.27.0 | 2026-12-16 | define and specify (#222): pack group order (Web alphabetical, Desktop by market share), Retro Mobile group, History section with cited pages (SRC-33) |
| 0.26.27 | 2026-12-16 | as built (#220): three key figures in a phone's row are drawn smaller in every pack, and the tests over every pack use a Linux reader's letters |
| 0.26.26 | 2026-12-16 | audit #218: as built — swiftui's six systems and later examples (R-PACK-008.C1, C39), the markup contract and partials (R-PACK-007.C1-C3), designer choice written <pack>/<platform> (R-PACK-047.C9), swiftui-mac-controls and role families watch and windows (A-PACK-2, A-REND-1); R-PACK-008 move recorded as not safe |
| 0.26.25 | 2026-12-16 | as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos |
| 0.26.24 | 2026-12-16 | as built (#201): text of every element sample at AA, inks for named colours, label colours on charts and callouts, grey disabled buttons in android and flutter; the current page in vuetify; as built (#201): the white clock and date over the home screen's wallpaper named as the exception to AA |
| 0.26.23 | 2026-12-16 | as built (#215): the rest of the Mac's controls, boxes and labels: grouped ground, GroupBox label, month with clock, labels beside controls, gauges, progress, small parts |
| 0.26.22 | 2026-12-16 | as built (#200): content past its card or screen in admin-console, data-table and dashboard; minDevice of a table column; compact variants in small retro packs |
| 0.26.20 | 2026-12-16 | as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version |
| 0.26.18 | 2026-12-16 | as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.16 | 2026-12-15 | as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform |
| 0.26.15 | 2026-12-15 | as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform |
| 0.26.14 | 2026-12-15 | `sharedExamples` of a platform (R-PACK-047, #194) |
| 0.26.13 | 2026-12-15 | `platforms` of a pack, `platforms` and `variantPlatforms` of an element (R-PACK-047, #193) |
| 0.26.9 | 2026-12-15 | as built (#204): the test cases name the spec files the browser tests moved to (forms-watch, -vision, -tv; modern-packs-fluent, -apple, -android, -gtk, -plasma) |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.26.3 | 2026-12-15 | as built (#189): a button in a Form is sized to its title on the Mac and stands in the controls column (C17, TC-1) |
| 0.26.2 | 2026-12-15 | as built (#183): the figures of the shared examples inside their cards in swiftui and win95 (R-PACK-008.C46, TC-2); C15 of R-PACK-014 tested in a narrow card of its own, the iPad example's stepper clear of the padding (TC-1) |
| 0.26.1 | 2026-12-15 | as built (#188): the shared examples readable and on their screen in every pack (R-PACK-008.C45, TC-2); a chart grows at most 1.3 times (R-REND-012.C5); win1's short events on one line (R-PACK-020.C12) |
| 0.25.28 | 2026-12-15 | as built (#187): android's readable text, coloured and destructive buttons and the sides of a sheet's content (C44, TC-2) |
| 0.25.18 | 2026-12-15 | as built (#176): C1 and C12 the key formIdioms, an idiom drawn at the device's own form (null); TC-1 names its test |
| 0.25.15 | 2026-12-14 | as built (#173): C1 and C12 to C14 the keys idioms, idiom, variantNames and windowToolbar; C9 a size null drops the parent's form; TC-1 names their test; as built (#173): C7 a figure carries the class of every pack in its lineage below the root, so a child's figures take its parent's scoped rules; TC-1 names the test |
| 0.25.10 | 2026-12-14 | as built (#168): the watch form — the title under the time (C2), the examples' ids with the swiftui- prefix (C10), the places of C11 named, darkForms (C12), formVariants and the labelled wheel (C13), .verticalPage (C14); R-PACK-002 reads darkForms and formVariants; packs --json gives devices; TC-1 and TC-2 name the watch's tests |
| 0.25.5 | 2026-12-14 | as built (#159): a stepper and a title too wide for their card stay inside it, in fonts wider than San Francisco (C15, C16); as built (#159): a desktop icon's name wider than its icon hangs over both sides (C26) |
| 0.25.1 | 2026-12-14 | TC-1 verifies C43 (SRC-31) |
| 0.25.0 | 2026-12-14 | the packs of the roadmap page (SRC-31): C43 new ships and places them; C9, C12 and C13 name them |
| 0.24.6 | 2026-12-14 | recorded gap (audit 2026-12-14): per-pack clauses C14 to C42 |
| 0.24.3 | 2026-12-14 | as built (#158): an AppIcon's name never moves its icon and the room beside the status bar's texts gives way, for fonts wider than the imitated one (C40, C42) |
| 0.23.23 | 2026-12-14 | as built (#151): TC-2 lists every pack of C12 as built, news the last |
| 0.23.21 | 2026-12-14 | as built (#149): TC-2 lists visi-on among the built packs |
| 0.23.19 | 2026-12-14 | as built (#147): TC-2 lists perq among the built packs |
| 0.23.17 | 2026-12-14 | as built (#145): TC-2 lists xerox-alto among the built packs |
| 0.23.8 | 2026-12-14 | as built (#128): the kde-plasma system examples for KDE Plasma 6 (C42), their tests (TC-2 step 22), the notice by hand (TC-3), and the packs of C12 not built yet (TC-2 step 1) |
| 0.23.7 | 2026-12-14 | as built (#127): gtk's system examples (C41): GNOME 48 and 49 themselves, the Activities overview with the dash, the desktop with running applications, Calendar and Text Editor, the GNOME foot |
| 0.23.6 | 2026-12-14 | as built (#126): android's system examples — C40 (new: the Android 16 home screen, the Recents overview with Chrome and Google Maps, Gmail, Google Maps and Messages; the drawn wallpaper and street map, the real Android robot on android, own colour icons under android.* aliases, Google's blue scheme in GoogleApp, no period), TC-2 step 20, TC-3 (android's notice by hand) |
| 0.23.5 | 2026-12-14 | as built (#125): swiftui's system examples — C39 (new: the macOS 26 desktop with the Finder, with Safari, Mail and the Finder running, and Mail; the iPhone Home Screen, Messages and Safari; the iPad Home Screen; the drawn wallpapers, the real Apple logo on apple.logo, own colour icons under apple.* aliases, no period), TC-2 step 19, TC-3 (swiftui's notice by hand) |
| 0.23.1 | 2026-12-14 | test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152) |
| 0.23.0 | 2026-12-14 | SRC-30 (#150): ships news (R-PACK-039) in the Retro group after geos, with a trademarks notice: C8, C9, C13 |
| 0.22.0 | 2026-12-09 | SRC-29 (#144, #146, #148): ships xerox-alto (R-PACK-036), perq (R-PACK-037) and visi-on (R-PACK-038) in the Retro group after nls, after xerox-alto and after lisa, each with a trademarks notice: C8, C9, C13 |
| 0.21.0 | 2026-11-29 | as built (#124): fluent's system examples — C38 (new: fluent-desktop, fluent-running, fluent-file-explorer, fluent-edge, fluent-outlook on the 1280 x 800 desktop, the drawn Bloom, the centred taskbar, the Start menu, the Windows 11 logo on Start, own colour icons under aliases of their own, no period), TC-2 step 18, TC-3 (fluent draws a logo, its notice by hand); ships slds (Salesforce Lightning Design System 2) and atlassian (Atlassian Design System) in the Web group, both with trademark notices: C1, C13 (#140, #142; SRC-28) |
| 0.19.34 | 2026-11-29 | as built (#123): vista's examples and period — C36 (new: vista-desktop, vista-running, vista-media-player, vista-photo-gallery, vista-mail on the 1024 x 768 screen, the drawn aurora, the Sidebar, the Windows flag on the Start orb), C37 (new: 32-bit colour, the graphite dark set, own icons in colour), TC-2 step 17, TC-3 |
| 0.19.33 | 2026-11-29 | as built (#122): winxp's examples and period — C34 (new: winxp-desktop, winxp-running, winxp-media-player, winxp-outlook-express, winxp-paint on the 800 x 600 screen, the drawn Bliss-like hill, the XP flag), C35 (new: 32-bit colour, the Luna Noir dark set, own icons in colour), TC-2 step 16, TC-3 |
| 0.19.32 | 2026-11-29 | as built (#121): aqua's examples and period — C32 (new: aqua-desktop, aqua-running, aqua-itunes, aqua-safari on the 1024 x 768 screen, the blue gel Apple logo), C33 (new: millions of colours, the Graphite dark set, own icons in colour), TC-2 step 15, TC-3 |
| 0.19.31 | 2026-11-29 | as built (#120): cde's examples and period — C13 (cde declares a notice), C30 (new: cde-desktop, cde-running, cde-calendar on the 1152 x 900 screen, the embossed Solaris logo backdrop), C31 (new: the colour-set palette model in 256 colours, CDE's static icon colours, own icons), TC-2 step 14, TC-3 |
| 0.19.30 | 2026-11-29 | as built (#119): macos9's examples and period — C28 (new: macos9-desktop, macos9-running, macos9-quicktime, the six-colour Apple logo on the Apple menu), C29 (new: millions of colours, own icons), TC-2 step 13, TC-3 |
| 0.19.29 | 2026-11-29 | as built (#118): win95's examples and period — C26 (new: win95-desktop, win95-running, win95-paint, the Windows logo on the Start button), C27 (new: the twenty static colours of a 256-colour screen, own icons), TC-2 step 12, TC-3 |
| 0.19.28 | 2026-11-29 | as built (#134): TC-2 step 1 — no pack is built desktop-only any more; irix has its running desktop and mimics |
| 0.19.27 | 2026-11-29 | as built (#133): TC-2 step 1 checks a pack whose desktop is built ahead of its other examples (irix); TC-3 lists irix among the packs drawing a logo with a hand-written notice |
| 0.19.26 | 2026-11-29 | as built (#117): the win31 system examples (Program Manager, File Manager with Paintbrush and Solitaire, Write's About box with the Windows logo) and the pack's VGA period (C24, C25 new); TC-2 step 11 and manual comparison, TC-3 (win31 draws a logo) |
| 0.19.25 | 2026-11-29 | as built (#116): C22 (new), the nextstep examples nextstep-desktop, nextstep-running and nextstep-improv with the NeXT logo; C23 (new), its period in the four greys; TC-2 step 10 and manual, TC-3 (nextstep draws a logo, its notice by hand) |
| 0.19.24 | 2026-11-29 | as built (#115): TC-2 step 9, amiga checked by R-PACK-019 TC-1 and TC-2 |
| 0.19.23 | 2026-11-29 | as built (#114): TC-2 step 8 names R-PACK-021.TC-2 for gsos; TC-3 lists the gsos notice among those written by hand |
| 0.19.22 | 2026-11-29 | as built (#113): C20 (new) the win2 examples win2-desktop (the MS-DOS Executive in front of the Clock, Calendar and Cardfile iconised), win2-running (Microsoft Excel 2 in front of Windows Write, the MS-DOS Executive and Paint iconised) and win2-pagemaker (Aldus PageMaker 1.0 with its Toolbox), the Windows 2.03 default colours, title boxes, dithered frames and scroll shafts, icons without names, no logo and no notice, ClockFace, SizeBox and Worksheet, the conformance case win2-screen; C21 (new) its period, the sixteen EGA colours, its own icons replacing the aliases, dithered pictures, every shared example in its own forms; TC-2 step 7 and the manual reference; TC-3 lists win2 among the packs without a notice |
| 0.19.21 | 2026-11-29 | as built (#112): C18 (new) the mac-classic examples mac-classic-desktop (the System 6 Finder, the Apple menu pulled down), mac-classic-running (MacWrite over MacPaint under MultiFinder), mac-classic-paint (MacPaint) and mac-classic-hypercard (the HyperCard Home card), every menu bar starting with the Apple menu titled with the real Apple logo, the notice naming the applications, Ruler, MultiFinderIcon, StackIcon and CardArrow, the conformance case mac-classic-screen; C19 (new) its period, black and white, its own icons, dithered pictures and charts, every shared example in its own forms; TC-2 step 6 and the manual reference; TC-3 verifies C18 |
| 0.19.20 | 2026-11-29 | as built (#111): C16 (new) the lisa examples lisa-desktop (the Office System 1.0 Desktop Manager), lisa-running (LisaWrite over LisaCalc) and lisa-draw (LisaDraw), icons along the bottom of the grey desktop, the active title reversed between stripes, white silhouettes, no Apple menu, the Apple logo in shortcuts and LisaCalc with the notice, the conformance case lisa-screen; C17 (new) its period, black and white, its own icons, dithered pictures and charts, every shared example in its own forms; TC-2 step 5 and the manual reference; TC-3 lists lisa |
| 0.19.19 | 2026-11-29 | as built (#110): C14 (new) the xerox-star examples xerox-star-desktop, xerox-star-running (the document editor) and xerox-star-records (records processing), tiled windows left of the icons, the two-line striped header, ghosts, no waste basket and no logo, the conformance case xerox-star-screen; C15 (new) its period, black and white, its own pictograms, dithered pictures and charts, every shared example in its own forms; TC-2 step 4 and the manual reference |
| 0.19.17 | 2026-11-29 | as built (#79): C5 names the example site's first menu User guide (formerly Demo); as built (#79): TC-1 with the hand-written option and attribute lists, the four import map blocks sharing vendor/acme/ and the first-site configuration as a subset of the site's; TC-2 with the blocks it extracts and the routed reader folder |
| 0.19.11 | 2026-11-29 | as built (#74): blackberry draws the BlackBerry logo and joins the packs of C13; TC-3 |
| 0.19.10 | 2026-11-29 | as built (#73): wince draws the Windows logo and joins the packs of C13; TC-3 |
| 0.19.9 | 2026-11-29 | as built (#72): palm draws the Palm logo and joins the packs of C13; TC-3 |
| 0.19.8 | 2026-11-29 | as built (#71): newton draws the Newton logo and joins the packs of C13; TC-3 |
| 0.19.7 | 2026-11-29 | as built (#70): beos draws the BeOS logo and joins the packs of C13; TC-3 |
| 0.19.6 | 2026-11-29 | as built (#69): riscos draws the Acorn logo and joins the packs of C13; TC-3 |
| 0.19.5 | 2026-11-29 | as built (#68): geos draws the Commodore logo and carries a trademark notice (C13, TC-3) |
| 0.19.4 | 2026-11-29 | as built (#67): gem draws the Atari logo and carries a trademark notice (C13, TC-3) |
| 0.19.0 | 2026-11-29 | SRC-26 (#133): an SGI IRIX pack — IRIX 6.5 Interactive Desktop (Indigo Magic) in the Retro group after win31, an operating-system pack with its trademark notice (R-PACK-033) |
| 0.17.3 | 2026-11-28 | as built (#107): C11 the notice is one string, shown under a closing Trademarks heading of the Reference page; C13 the sixteen packs carrying a notice; TC-3 names the tests; as built (#107): C1 lists glyphs, period and trademarks; C11 a pack without a notice takes its parent's; TC-1 the trademarks tests |
| 0.17.0 | 2026-11-28 | SRC-24 (#129): a Designer header tab after the first tab, with the designer demo and its help page (F-22, R-WEB-008): C6 seven top-level sections, Designer second, TC-1 |
| 0.16.0 | 2026-11-28 | SRC-23 (#105): faithful operating-system examples — full desktop and running applications, degrading by pack period rules (ADR-25, R-PACK-031), NLS limited to the 1968 system (R-PACK-032), real logos with trademark notices (ADR-16 revised), whole-screen frames keep the device size (R-DEV-001.C4) |
| 0.15.0 | 2026-11-28 | SRC-22: C10 and TC-2: a full-desktop example and two application mimics for gsos and each pack of C8 |
| 0.12.13 | 2026-11-27 | as built (#61): C4 a hidden pack's reference file has group null; C5 the conformance corpus holds hidden packs' own-element cases; TC-1 names the egg-page test and gains step 4 |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.12.11 | 2026-11-27 | re-checked against R-PACK-012: unaffected (#81) |
| 0.12.10 | 2026-11-27 | test cases backfilled (#59); as built: V1 base lists 134 elements, the 90 core ones and the 44 other requirements add; TC-1 verifies C1-C3 (#59); as built: C1 reads hidden (R-PACK-010) and attrs (R-PACK-011); TC-1 verifies C1-C10 (#59); as built: C3 merges attrs too; TC-1 verifies C1-C7 (#59) |
| 0.12.0 | 2026-11-27 | SRC-19: import map replaces import_paths; library names and qualified references; page library blocks; templates with slots; User guide |
| 0.11.0 | 2026-11-27 | re-checked against A-PACK-2, R-PACK-013 (SRC-18): unaffected; re-checked against A-PACK-2 (SRC-18): unaffected; SRC-18: further retro and handheld packs by their own requirements (C8), Retro and Mobile group order (C9); TC-1 covers every clause; SRC-18: hidden packs get reference data listed under hidden in the index (C2); the shipped hidden packs and their egg pages (C3); TC-1 |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.7 | 2026-11-27 | re-checked after the renderer split and the gallery spec split: unaffected (#53) |
| 0.10.6 | 2026-11-27 | test cases name the split gallery specs (#50) (#53) |
| 0.10.3 | 2026-11-26 | re-stamped with the items it cites after the audit's prose clarifications; no obligation changes (audit #51) |
| 0.10.2 | 2026-11-26 | checked against the changed item it cites; no obligation changes (audit #51) |
| 0.10.0 | 2026-11-26 | six header tabs with Gallery next to Demo (SRC-17): C6, TC-1 (ING-1) |
| 0.8.13 | 2026-11-25 | as built: a selected Table row is accent with white text also on a striped desktop row (C14, #15) |
| 0.8.9 | 2026-11-25 | as built: Form .automatic is grouped on phone, tablet and fit and columns on desktop and wide, per R-DEV-010.C5 (#13); as built: on a phone the split view follows R-DEV-010.C5 (collapsed to its sidebar) (#13) |
| 0.8.8 | 2026-11-25 | C7: hairline columns only at fit/iOS; iPadOS and macOS use the floating sidebar (R-DEV-010.C3, C6) — review of #12 |
| 0.8.7 | 2026-11-25 | as built (#12): Button children of alert and action-sheet dialogs are their actions in every pack (C9), a lone popover has a placeholder anchor (C10), a lone Tab is a one-item tab bar (C11); C7 column titles from .navigationTitle, 320 points at fit, .balanced side by side, .prominentDetail floating sidebar |
| 0.8.6 | 2026-11-25 | as built: ControlGroup menu label and icon, field time, gauge labels when given; date components and wheel columns, tagged picker options, List selection, columns labels for text fields (C9-C13) |
| 0.8.5 | 2026-11-25 | re-based on R-PACK-013@0.8.4: variants built from declared samples; C3 defers to R-PACK-013.C2 for declared samples (#10); re-based on R-PACK-013@0.8.4: elements rendered from declared samples |
| 0.8.4 | 2026-11-25 | as built: a declared sample of an element with variants is a call of it, varied with .variant (C6); declared samples are inherited and checked in every extending pack (C7); generic samples give pickers, radio groups and segmented controls options and a selection, date pickers a date, charts values, table rows cells and tabs a TabView (C8) (#10) |
| 0.8.2 | 2026-11-25 | re-based on R-REND-013@0.8.1: joined capsules are a deliberate overlap (C5); re-based on R-DEV-008@0.8.1: sheet geometry also per C9 |
| 0.8.1 | 2026-11-25 | as built (#8): the attrs maps also apply to the parameter receiving a positional argument (C3), so Dialog("Edit") in prime keeps its title |
| 0.5.0 | 2026-11-24 | Wireframe group (sketch) between Core and Desktop; Ships the vuetify, prime and sketch packs |
| 0.4.1 | 2026-11-24 | Reference and Demo menus group framework packs as Desktop, Web, Mobile; header tabs stay visible at every width and while scrolling |
| 0.4.0 | 2026-11-24 | Ships the antd, tailwind, carbon and primer packs and the nls, win1, nextstep, win95 and aqua retro packs; retro pages in chronological order; Ships the avalonia pack (Avalonia UI 11, Fluent theme) |
| 0.3.0 | 2026-11-24 | Ships the Android, GTK, Qt and KDE Plasma packs, ten retro packs and three hidden easter-egg packs |
| 0.2.0 | 2026-11-24 | Page created |
