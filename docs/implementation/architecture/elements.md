---
title: The mockup element
impl_version: 0.3.155
status: draft
updated: 2026-12-14
page_id: IMPL.ELEMENTS
---

# The mockup element

Realizes **A-WEB-2** (P1, K1, K3–K6) and implements **R-WEB-002**: `<mockitdown-mockup>`, the custom
element that renders one mockup in a web page, over the TypeScript core (A-WEB-1, see
[TypeScript core](typescript.md)) and the browser asset loader (see
[Web development](web-dev.md)).

## Files

| File (`typescript/`) | What |
|---|---|
| `src/elements/mockup.ts` | `MockupElement`, `MOCKUP_TAG`, `MOCKUP_ATTRIBUTES`, `SCRIPT_TYPE`, `DIAGNOSTICS_EVENT`, `scriptCode(text)`, `shadowCss(css)`, `clearImportCache()`, and the helpers the editor and the outline share: `baseUrls(el)`, `renderWithImports(…)`, `evaluateWithImports(…)`, `showInShadow(…)` |
| `src/elements/library.ts` | `LibraryElement`, `LIBRARY_ATTRIBUTES` (`name`, `source`, `import-base`, `imports`); `LIBRARY_TAG` and `LIBRARY_EVENT` come from `mockup.ts`, which also has `pageLibraries(el)`, `scriptChild(el)`, the accessors both elements call (`codeOf(el)`, `setCodeOf(el, value, observer, scheduler)`, `renderedOf(observer, scheduler)`), `libraryChangeConcerns(e, el)` and `checkLibraryWithImports(…)` (R-IMP-008.C8, C10, C11) |
| `src/elements/scheduler.ts` | `RenderScheduler` (`schedule()`, `stale(generation)`, `done()`, `rendered`, `generation`), the render coalescing shared by the mockup, the editor, the outline and the gallery, and `renderFailure(e)`, the `cannot render: …` diagnostic and its error box (mockup and editor) |
| `src/elements/session-link.ts` | `findDesignerSession(node)` (the session of the nearest `mockitdown-designer` around a node, walking parents and out of shadow roots) and `SessionLink` (`attach()`, `give(value)`, `current`, `own`, `isOwn`, `forward(n)`; options `own`, `notified`, `leaving`, `joined`): the session choice, the subscription and the own-session events shared by the canvas, the editor, the outline, the gallery, the inspector and the diagnostics list |
| `src/elements/define.ts` | `defineElements()` and `ELEMENT_TAGS` for every element (see [The editor element](editor.md), [The outline element](outline.md), [The designer element](designer.md)) |
| `src/mockitdown.ts` | the package entry: re-exports the core, the asset loader and the element modules, and calls `defineElements()` |
| `pages/mockup.html` | "Mockup element": the demo and test page (markup characters, pack switch, live editor, imports, diagnostics) |
| `tests/browser/mockup.spec.mjs` | IT-14, browser part (Playwright) |
| `tests/browser/fixtures/markup-characters.html` | the Python variant's HTML for the TC-1 source |
| `tests/unit/elements.test.ts` | IT-14, unit part (`node:test`) |
| `tests/browser/library.spec.mjs` | IT-83, the library element (R-IMP-008.TC-2) |

`tsconfig.json` now includes the `DOM` and `DOM.Iterable` libraries for `src/elements/`; the core
stays DOM-free by test (A-WEB-1.K1), and `src/types/node-shim.d.ts` no longer declares `URL`.

## Use

```html
<script type="module" src="../dist/mockitdown.js"></script>

<mockitdown-mockup pack="mui" device="fit" import-base="mockups/" asset-base="images/">
  <script type="text/mockitdown">
    import "components/pill"
    VStack { Text("a < b && c > d"); StatusPill(text: "Online") }
  </script>
</mockitdown-mockup>
```

```js
const m = document.querySelector("mockitdown-mockup");
m.setAttribute("pack", "swiftui");
await m.rendered;                      // after the render that change scheduled
m.code = 'Text("</script> is fine here")';
await m.rendered;
m.diagnostics;                         // Diagnostic[] of the last render
document.addEventListener("mockitdown-diagnostics", (e) => console.log(e.target, e.detail.diagnostics));
```

!!! warning "`</script` cannot appear in the script child (R-WEB-002.C9)"
    The HTML parser ends the `<script type="text/mockitdown">` element at the first `</script`, even
    inside a string of the mockup. Set such code from a script with the `code` property; the DOM
    carries it unchanged.

## How a render runs

```mermaid
flowchart TD
  C["attributeChangedCallback · MutationObserver<br/>(child list, character data, subtree) · code setter"] --> S["RenderScheduler.schedule()<br/>generation++, dirty"]
  S -->|"one microtask per burst (K6)"| P["RenderScheduler pump: while dirty → #renderOnce(generation)"]
  P --> A{"assets loaded?"}
  A -->|no| L["await loadAssetsFromUrl()"]
  A -->|yes| O["attributes → coerceFenceOptions<br/>import-base, asset-base"]
  L --> O
  O --> R["render(code, {…, import_resolver, asset_base})"]
  R -->|"resolver missed URLs"| F["fetch them (cache by URL, K3)"] --> R
  R -->|"nothing missing"| H["fence errors box + result.html<br/>adoptedStyleSheets = [host, sheet(packs)] (K4, K5)"]
  H --> E["diagnostics → mockitdown-diagnostics event<br/>(bubbles, composed)"]
  E --> W["resolve rendered waiters"]
```

- **Code** (`scriptCode`): the first `script` child element whose `type` is `text/mockitdown`; a
  whitespace-only first line (after `<script>`) and last line (before `</script>`) are dropped, the
  common indentation is removed character by character and blank lines are emptied, as
  `textwrap.dedent`. The result is the body a Markdown fence with the same lines would hand the
  renderer — no trailing line feed — so the figure's anchor prefix matches the fence's. Other children
  are ignored and, with no `<slot>` in the shadow root, never shown. The `code` property of the mockup and
  of the library element is `codeOf` and `setCodeOf`: the setter writes the script child (created when
  there is none), drops the mutation records of its own write (`takeRecords`) and then schedules, so one
  assignment makes one render.
- **Attributes**: the keys of `FENCE_OPTIONS` (the fence's twelve plus `window`) and `import-base`,
  `asset-base` are observed. An empty boolean attribute is `"true"`; then `coerceFenceOptions` types
  them, and its problems become `fence` errors after the render's diagnostics, with their own error box
  above the rendering — what `mockitdown.fence.format` does in Python. Other attributes are not
  observed.
- **Edit** (R-WEB-002.C13): the boolean `edit` attribute is observed too, but is no fence attribute: present
  (empty, or a true value of `parseBool`) it renders with the `edit` option (R-EDIT-004), so every role
  root carries `data-mkd-node` and the derived ones `data-mkd-derived`; removing it re-renders without them.
- **Bases**: `import-base` (made a directory URL) and `asset-base` resolve against `document.baseURI`;
  without them imports resolve against the document URL and images against its directory.
- **Import map** (`elements/import-map.ts`, R-WEB-002.C3, C14, C15): `elementImportMap(el, importBase)`
  reads the document's map from the first `<script type="mockitdown-imports">` at every render, puts the
  element's `imports` attribute (JSON, observed) on top, its keys replacing the document's, resolves
  every target with `new URL(target, importBase)` and adds `""` → `importBase` when no key is empty. A
  map that is not JSON, or not an object of strings and string lists (`importMapProblem`), is left out
  and reported as `invalid import map: <reason>` with code `import`, before the render's diagnostics,
  in an error box above the rendering. `renderWithImports(…, el)` and `evaluateWithImports` pass the map
  as the `imports` option; the design elements (editor, outline, gallery) use the document's map only.
- **Imports** (K3): the core's resolver is synchronous. The element's resolver answers from
  `importTexts` (URL → text, or null for a failed fetch) and records every URL it does not have; the
  element fetches them and renders again, at most 32 rounds. The candidates are absolute URLs under the
  map's targets, each as written, then with `.mockitdown` (R-IMP-002.C3), so an import costs one round
  per candidate and nesting level, and `import "components/pill"` requests `<import-base>components/pill`
  (404) before `components/pill.mockitdown`.
  Registered components (`registerComponents`) are found first and never fetched.
  `clearImportCache()` forgets fetched files.
- **Styles** (K4, K5): one constructed `CSSStyleSheet` per pack set (`packs.join(",")`), replaced in
  place when the CSS text changes, plus a host sheet `:host{display:block}`. `shadowCss` rewrites
  `body:not([data-md-color-scheme]) ` to `:host ` and `[data-md-color-scheme="slate"] ` to
  `:host-context([data-md-color-scheme="slate"]) `, so `appearance="auto"` follows the OS scheme in a
  shadow root (`:host-context` works in Chromium only; elsewhere the Material slate rule is dropped).
  Without constructed sheets the CSS goes into a `<style>` in front of the HTML.
- **Failures** (R-WEB-002.C12): an asset load failure or an exception during rendering becomes one
  error of code `element` (`cannot render: …`) in an error box (`renderFailure`, shared with the editor). Every element renders in its own
  async chain, so nothing one element throws reaches another (C7).
- **`rendered`** (C8; `renderedOf`, shared with the library element): pending observer records are taken first; then it resolves at once when the
  element is connected, rendered and not dirty, else when the pump ends clean. It never rejects. A
  render overtaken by a newer change (the generation moved while awaiting assets or imports) is
  discarded without touching the shadow root. The coalescing, the generation and the waiters are a
  `RenderScheduler` (`scheduler.ts`), the one the editor, the outline and the gallery use too: the
  element passes it its render (`#renderOnce` or `#build`), which asks `stale(generation)` after each
  await and calls `done()` once it has shown its result.

## The library element

`<mockitdown-library name="cards">` (R-IMP-008.C8) holds a library block's code as the mockup holds its
own (the first `<script type="text/mockitdown">` child, or `code`). A mockup's render passes
`pageLibraries(el)` as the `libraries` option: every `mockitdown-library` before it in document order
(`compareDocumentPosition`), read straight from the DOM (so not waiting for the library element's
upgrade), a later one of a name replacing an earlier one, names that are not identifiers left out (C5,
C9). The library element renders nothing, or `libraryHtml(name, code)` with `source` (present or true);
its diagnostics are `checkLibraryWithImports` (the core's `checkLibrary` through its own import map,
`#name` against the libraries before it, fetching as a mockup does), the C5 warning when a library
before it has its name, or "library name 'x' is not an identifier" (code `element`) (C10). After a render
whose name or code differs from the last one announced it dispatches `mockitdown-library-change`
(bubbling, composed); when removed it dispatches one on its old document. Mockups and library elements
listen on their document and render again when the event comes from a library before them or from the
document itself (`libraryChangeConcerns`, C11); a library re-rendered for an earlier one's change
announces nothing, so the chain ends.

## Debugging

- `npm run serve`, open `http://127.0.0.1:8173/pages/mockup.html`; in the console,
  `$0.shadowRoot.innerHTML`, `$0.diagnostics`, `$0.code` on a selected element.
- A mockup that never renders: check that `dist/mockitdown.js` loaded as a module and that
  `dist/shared/manifest.json` is reachable (the error box names the URL and status).
- An import not found: the network panel shows the URLs tried, relative to `import-base`.
- Dark tokens with `appearance="auto"` not applied: the OS scheme drives it inside the shadow root;
  Material's palette toggle is followed in Chromium only.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.7 | 2026-11-25 | Page written: `mockitdown-mockup` element, demo page, IT-14 (#6) |
| 0.3.39 | 2026-11-28 | The `edit` attribute (R-WEB-002.C13, #23) |
| 0.3.41 | 2026-11-28 | The render, import and stylesheet steps factored into `baseUrls`, `renderWithImports` and `showInShadow` for the editor; `defineElements` and `ELEMENT_TAGS` moved to `define.ts` (#25) |
| 0.3.42 | 2026-11-28 | `evaluateWithImports` beside `renderWithImports` (one import loop, `withImports`) for the outline (#26) |
| 0.3.43 | 2026-11-28 | `ELEMENT_TAGS` includes `mockitdown-designer` (#27) |
| 0.3.64 | 2026-11-28 | The render scheduling and the render-failure diagnostic factored into `scheduler.ts` (`RenderScheduler`, `renderFailure`), shared with the editor, the outline and the gallery (#87) |
| 0.3.65 | 2026-11-28 | `session-link.ts`: `findDesignerSession` and `SessionLink`, the session lookup and subscription the six design-tool elements each carried (#89) |
| 0.3.104 | 2026-11-29 | The library element `mockitdown-library`: `pageLibraries`, `checkLibraryWithImports`, `mockitdown-library-change` (R-IMP-008.C8, C10, C11); IT-83 (#78) |
| 0.3.155 | 2026-12-14 | `codeOf`, `setCodeOf` and `renderedOf` in `mockup.ts`, called by the mockup and the library element, which carried a copy each; behaviour and the package entry's exports unchanged (#166) |
