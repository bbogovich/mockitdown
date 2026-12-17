---
title: "Architecture: web variant modules"
spec_version: 0.6.0
status: draft
updated: 2026-11-25
page_id: ARCH.3
---

# Architecture: web variant modules

The TypeScript variant mirrors the Python core module for module (ARCH.1) and adds the custom
elements, the development server and the test pages. Both read the shared asset tree.

#### A-REPO-1 — Shared asset tree

The single source of everything both variants publish (ADR-17).
**At 0.11.0 (SRC-18).** P1 also names the stylesheet partials, the role rule table and the edit corpus.

**Level.** module

| | Statement |
|---|---|
| P1 | provides: the shared asset tree `shared/` — `packs/<id>/pack.json` and `pack.css`, `packs/_partials/<name>.css` (stylesheet partials, R-PACK-018), `css/page.css`, `icons/icons.json`, `language/vocabulary.json`, `language/roles.json`, `images/`, `patterns/*.mockitdown`, `reference/<pack>.json` and `reference/index.json`, `conformance/` (with the edit corpus `conformance/edit/`) |
| K1 | The shared asset tree MUST hold data and stylesheets only; it MUST NOT hold code of either variant. |

---

#### A-TOOLS-1 — Generation and check tools

The tools keep what is generated in step with what is written by hand: the package copy of `shared/`, the reference pages, the conformance corpus, the role catalogue fixture, the icon partials of the SLDS, fluent-web, ionic, chakra and mantine packs and the own colours of two packs. `gen_conformance.py` was split into the runner and a package of case modules by topic (#153), and the retro packs' tests into one file per pack over `retro_helpers.py` (#152); neither changed what is produced or verified. The tests of the pack colours and of the retro packs are the test cases of R-PACK-031 and R-PACK-034 to R-PACK-039.

The ordered lists of packs stood in four test files and `gen_reference.py` until #165; a new pack is now listed in `pack_groups.py` alone. The trademark sets of `test_pack_registry.py` stay beside their test, so that each logo is reviewed by hand.

The five icon generators carried copies of the same machinery until #207; it is `icon_partial.py` now, so a change to the percent-encoding of a `data:` URI or to the check is made once. The partials they write did not change by a byte.

The four web packs' test files repeated the checks of their copied icons and of their place in the web group; they are `web_pack_helpers.py` now, which each test class sets by class attributes (the pack, the package its icons come from, the needles of its licence, the core icons it does not draw), so a fix to a check is made once. Each test keeps its name and its clause comment, and the set of test ids did not change.

**Level.** module

| | Statement |
|---|---|
| P1 | provides: the Python scripts of `python/tools/`, each run from `python/` and each, but `snapshot.py` and `gen_catalogue.py`, with a `--check` that exits 1 when what it writes is out of date: `sync_shared.py` (the package copy of `shared/`, R-REPO-002, R-PACK-018), `gen_reference.py` (the reference pages and `shared/reference/*.json`, R-PACK-012), `gen_conformance.py` (the conformance corpus, R-REPO-004), `gen_role_catalogue.py` (the role catalogue fixture), `gen_slds_icons.py` (the `slds-icons.css` partial, R-PACK-034.C7), `gen_fluent_web_icons.py`, `gen_ionic_icons.py`, `gen_lucide_icons.py` and `gen_tabler_icons.py` (the icon partials of their packs), `pack_colours.py` (the colours of the packs whose colours are their own, R-PACK-034.C3, R-PACK-035.C3), `gen_catalogue.py` (the pack tables of the specification's catalogue page) and `snapshot.py` (a screenshot of a mockup in headless Chrome, not part of the package) |
| P2 | provides: `gen_conformance.py` as the runner (options, rendering harness, writing, `--check`, `--list`) over the package `python/tools/conformance_cases/`, whose modules hold the cases by topic — `components`, `frames` (appearance, chrome, device, option), `language` (diagnostics, edit, evaluation, import, language, template), `model` (`Case`, `OPTION_KEYS`), `packs` (pack, role, screen) and `views` (annotation, chart, control, image, overlay, period and others) — and whose `build_cases()` fixes the order of `index.json` |
| P3 | provides: `pack_colours.py` with `RECIPES` (pack id → ColourRecipe, M-PACK-4), `STEPS`, `shade`, `colour`, `tokens`, `contrast` (the WCAG 2.2 contrast ratio the pack tests use) and `updated`, which rewrites only the computed tokens of a `pack.json` |
| P4 | provides: the shared test support of `python/tests/`, which test discovery does not collect — `helpers.py` (puts `src/` on the path), `retro_helpers.py` (the pack and pattern readers and the checks every retro pack's TC-1 shares, used by one `test_retro_<pack>.py` per retro pack), `web_pack_helpers.py` (`IconPackChecks`, the checks of a web pack's copied icon files, and `WebPackChecks`, its place in the web group, its icon partial and its conformance case, used by the chakra, mantine, fluent-web and ionic test files), `own_colours.py` (the checks of the packs with their own colours, over `pack_colours.py`) and `role_markup.py` (the parts and data attributes of rendered roles) |
| P5 | provides: `pack_groups.py`, a module the tools and the tests import and nothing runs, where each listed pack is named once, at its place in its group (`RETRO`, `DESKTOP`, `WEB`, `MOBILE`, `WIREFRAME`), in `DESKTOP` and `MOBILE` with what it imitates (a toolkit, a modern system or a period system); from the groups it derives `KITS`, `MODERN`, `PERIOD`, `SYSTEM_PACKS` and `LISTED`, which `gen_reference.py` orders the menus by and the pack tests check |
| P6 | provides: `icon_partial.py`, a module the five icon generators import and nothing runs, which holds what they share: `data_uri`, the check of each file against the SHA-256 of `SOURCES.json`, the partial's header and rules, the copy of an unpacked package (`--import`) and the `--check` / write command line; each generator keeps its package record, attribution, name tables and the file naming of a drawing |
| U1 | uses A-REPO-1 — read and write the shared asset tree |
| U2 | uses A-PACK-2 — the built-in packs whose files they write |
| U3 | uses A-API-1 — render the corpus and the gallery |
| K1 | A tool MUST write only inside the repository, MUST read the packs as data, and MUST produce the same bytes on every run. |
| K2 | No module of `mockitdown` MUST import a tool or a test support module. |

---

#### A-WEB-1 — TypeScript core

The port of the Python core (ADR-18): lexer, parser, evaluator, renderer, style builder, charts, icons, assets and diagnostics.

`stylesheet` takes the pack ids and `{minify}` as the Python `stylesheet(packs, minify=)` does; appearance is chosen per frame by the CSS, not by the stylesheet. `loadAssets` is how the shared assets reach the core as data (K1): `mockitdown/node` and the custom elements call it once.

The renderer is ported module for module: `render/html.ts` (the `Renderer`, its infrastructure and the role dispatch) with the role functions in `render/roles/<family>.ts` (the same seven families as Python's `render/roles/`), `render/style.ts` (modifiers → CSS), `render/charts.ts` (SVG charts), `render/chrome.ts` (device chrome), `render/index.ts` (figure assembly and the anchor prefix), with `icons.ts` reading the shared icon table and `asset-resolver.ts` resolving images against an asset base URL instead of embedding them (R-WEB-001.C7). Python's number formatting (`%.Nf`, `%g`, `round`, ties to even on the exact binary value) is reproduced in `pyformat.ts`, and the anchor prefix's SHA-1 in `sha1.ts`, synchronously and without Node's `crypto` (K1).

The editing core keeps the same constraint (K1): it works on source text and returns text edits.

**Level.** module

| | Statement |
|---|---|
| P1 | provides: `render(source, options)`, `check(source, options)`, `evaluate(source, options)`, `stylesheet(packIds, {minify})`, `loadAssets(assets)`, `registerPack(json, css)`, `registerComponents(name, source)` and the pack registry (`typescript/src/core/`) |
| P2 | provides: the editing core — `parseTree`, `reparse` and `edit` (R-EDIT-001 to R-EDIT-003), the `edit` render option (R-EDIT-004), `canContain` and `allowedChildren` (R-PACK-016) and `parameterTypes` and `modifierTypes` (R-PACK-017) |
| U1 | uses A-REPO-1 — the packs, icons, vocabulary and page stylesheet, copied into the package at build |
| K1 | The TypeScript core MUST NOT access the DOM, the network or the file system; assets reach it as data. |

---

#### A-WEB-2 — Mockup element

The DOM side of the renderer: reads the script child and attributes, loads packs, renders and reports diagnostics.

The asset loader is the browser counterpart of `mockitdown/node`'s `loadSharedAssets`: the core reads
nothing itself (A-WEB-1.K1), so whoever hosts it fetches `dist/shared/` once. The elements call it
before their first render; a page using the core API directly calls it itself
(`typescript/pages/core.html`). It resolves to the manifest.

The element (`src/elements/mockup.ts`) keeps the core synchronous: it awaits the shared assets once
(`loadAssetsFromUrl()`, unless a page already loaded them), then renders. The core resolves
`import "path"` through a synchronous resolver, so the element answers from a per-page cache of
fetched files and records what the core asked for and did not find; it fetches those URLs (relative to
`import-base`) and renders again, until a render asks for nothing new — nested imports take one more
round per level. Every element shares one constructed stylesheet per pack set; the token rules that
look at the page's `body` are rewritten to `:host` so that `appearance="auto"` still follows the
browser's colour scheme inside the shadow root.

**Level.** module

| | Statement |
|---|---|
| P1 | provides: the custom element `mockitdown-mockup` (`MockupElement`, `typescript/src/elements/mockup.ts`) and the package entry `dist/mockitdown.js`, which defines it with `defineElements()` where the host has `customElements` and exports `MockupElement`, `ELEMENT_TAGS`, `scriptCode` and `shadowCss` |
| P2 | provides: `loadAssetsFromUrl(base, {fetch})` (`typescript/src/elements/assets.ts`, exported by the package entry), which fetches `manifest.json` and the files it lists from `base` (default: the package's `dist/shared/`) and loads them into the core with `loadAssets` |
| U1 | uses A-WEB-1 — render the code and build the stylesheet |
| K1 | The mockup element MUST render into its own shadow root so page styles and pack styles do not leak into each other. |
| K2 | `loadAssetsFromUrl` MUST share one load among calls with the same base, MUST forget a failed load so it can be retried, MUST reject naming the URL and HTTP status of a file it cannot fetch, and MUST keep at most 16 of its requests in flight at once (as built, #239: with 63 packs a load asks for 131 files, and a server's listen queue of 128 on macOS reset the connections beyond it). |
| K3 | The mockup element MUST resolve `import "path"` by rendering, fetching every candidate path the core asked for and did not have from the import base URL, and rendering again until the core asks for nothing new; fetched files MUST be cached by URL for the page, and a failed fetch MUST count as not found. |
| K4 | The mockup elements MUST share one constructed `CSSStyleSheet` per pack set through `adoptedStyleSheets`, and MUST fall back to a `<style>` element in the shadow root where constructed sheets are missing. |
| K5 | The mockup element MUST rewrite the stylesheet's page-scoped appearance selectors (`body:not([data-md-color-scheme])` to `:host`, `[data-md-color-scheme="slate"]` to `:host-context(…)`) so that appearance `auto` follows the page from inside a shadow root. |
| K6 | The mockup element MUST coalesce the changes made in one task into one render and MUST discard a render that a newer change overtook while it awaited assets or imports. |

---

#### A-WEB-3 — Development server and test pages

Development and test only; none of it is part of the published package.

The gallery pages load `chrome.css` before their own stylesheet (`index.css`, `packs.css`), which keeps only
what differs: the body's font size, the pack gallery's `--stage` and `--side`, and each page's layout.

**Level.** module

| | Statement |
|---|---|
| P1 | provides: the development server `typescript/scripts/serve.mjs`, the test pages under `typescript/pages/` (the gallery home page and the pack gallery share the page chrome stylesheet `typescript/pages/chrome.css`: colour tokens, light and dark, and the top bar) and the browser tests under `typescript/tests/browser/` |
| U1 | uses A-WEB-2 — every mockup on a test page |
| U2 | uses A-REPO-1 — reference samples and design patterns |
| K1 | The development server MUST serve files only from the package, its build output and `shared/`, and MUST bind to the loopback interface. |

---

#### A-WEB-4 — Design document and session module

The pure half of the design tools: the `.mkdesign` format and the session every component shares. It is
the part a host uses without a browser, for example to validate and save a document in an Electron main
process.

`DesignSession` (`session.ts`) holds the state and the public methods and hands the work to modules that
never import it: each reads and calls the session through a narrow host object. The command layer is one
of them, `session-commands.ts` with its `CommandHost`, beside the undo history, the mockup operations and
the section operations.

**Level.** module

| | Statement |
|---|---|
| P1 | provides: the module `dist/design.js` (subpath `mockitdown/design`, `typescript/src/design/`): `readDesign`, `writeDesign`, `newDesign`, `mockupOptions` and `DesignSession` with its history and commands, the command layer (the command list, a prompt's choices, running a command by name and applying its plan) in `typescript/src/design/session-commands.ts` |
| U1 | uses A-WEB-1 — parse, re-parse, edit and render the mockups' code, and the role rules |
| K1 | The module MUST NOT access the DOM, the network or the file system, so that a desktop shell's main process can use it in Node. |
| K2 | The session MUST change a mockup's code only through edit operations, commands and code changes it records in its history. |

---

#### A-WEB-5 — Design-tool components

The DOM half of the design tools. Every element renders session state and forwards events, so the same
rules apply whichever components a host composes, and the browser tests drive the components through the
test pages.

The editor, the outline and the gallery, like `mockitdown-mockup`, schedule their renders through one
`RenderScheduler`: changes coalesce into one render per microtask, a render overtaken by a newer change is
dropped, and `rendered` resolves once the element is up to date. `renderFailure` gives the editor and the
mockup the same `cannot render: …` diagnostic.

The canvas, the editor, the outline, the gallery, the inspector and the diagnostics list find their
session in one place, `SessionLink` with `findDesignerSession`: the nearest enclosing designer's session
(walking parents and out of shadow roots), else the one the host set, else one of their own. The link
holds the subscription and dispatches the session's events from the element while the session is its
own; each element keeps its own notification handling and what it resets when the session changes.

**Level.** module

| | Statement |
|---|---|
| P1 | provides: the custom elements `mockitdown-designer`, `mockitdown-canvas`, `mockitdown-editor`, `mockitdown-outline`, `mockitdown-gallery`, `mockitdown-inspector`, `mockitdown-code` and `mockitdown-diagnostics` (`typescript/src/elements/`), defined by the package entry, the editor, the outline and the gallery scheduling their renders through the shared `RenderScheduler` (`typescript/src/elements/scheduler.ts`), the canvas, the editor, the outline, the gallery, the inspector and the diagnostics list joining their design session through the shared `SessionLink` (`typescript/src/elements/session-link.ts`), and the test pages `pages/editor.html` and `pages/designer.html` |
| U1 | uses A-WEB-4 — the session, the document, the history and the commands |
| U2 | uses A-WEB-2 — previews, Preview mode and inactive mockups through `mockitdown-mockup` |
| U3 | uses A-WEB-1 — edit-mode rendering, the lexer, role rules and parameter types |
| K1 | Each component MUST render into its own open shadow root, be styled through custom properties and `::part`, and use no UI framework. |
| K2 | The components MUST hold no editing rule of their own: they render the session's state and forward the user's actions to it. |
