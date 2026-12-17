---
title: "Web components"
spec_version: 0.29.3
status: draft
updated: 2026-12-17
page_id: WEB.1
---

# Web components

The TypeScript variant (F-17) is an NPM package of web components whose tags begin with
`mockitdown-`. Its core is a port of the Python language, evaluation and rendering modules, held to
the same output by the conformance corpus (ADR-18). The renderer element carries its code in a
script child (ADR-19):

```html
<script type="module" src="node_modules/mockitdown/dist/mockitdown.js"></script>

<mockitdown-mockup pack="fluent" device="desktop" appearance="auto" title="Settings">
  <script type="text/mockitdown">
    import Fluent
    NavigationView { Text("Settings").font(.title) }
  </script>
</mockitdown-mockup>
```

The design-tool components (F-19, F-20) and the editing core they stand on (F-21) are specified on
[Editing core](editing.md), [Design-tool components](design-tools.md) and
[Canvas of named mockups](canvas.md).

### R-WEB-001 — TypeScript package and core

**Requires:** R-REPO-004

The library side of the web variant. Embedding assets as data URIs, the command line and the Markdown extension stay Python-only.

The core reads no files and fetches nothing (A-WEB-1.K1), so everything reaches it as data: the built-in packs, the vocabulary, the icon table and the page stylesheet once, through `loadAssets`, from `dist/shared/` (`mockitdown/node` reads them from disk; a browser host fetches the files `manifest.json` lists); an application's packs through `registerPack`; component files through `registerComponents` or an `import_resolver` option that returns a candidate path's text.

Imports try the same candidates as the Python variant (R-IMP-002) — the importing file's directory, then the targets of the longest matching key of the import map, each as written and then with `.mockitdown` — as POSIX paths and URLs, after the registered components. Where the Python variant would find no candidate at all (no source path, an empty map), the TypeScript one tries the path as written, so registered components need no map; the error then lists that path's two forms (`(tried pill, pill.mockitdown)`). A component's diagnostics name its normalised path where the Python variant names the file's absolute path; the corpus holds no such diagnostic (R-REPO-004.C10).

Options keep the Python field names (`default_pack`, `show_warnings`, `imports`, `source_path` …); those that name files on disk (`asset_paths`, `pack_paths`, `embed_assets`, `max_embed_bytes`) have no TypeScript counterpart.

The corpus's `<name>.diag.json` (R-REPO-004.C7) is part of the expected result: the harness compares the pack lineage and every diagnostic, in order, as the Python suite does.

Images are never embedded (C7): a local path such as `Image("team.jpg")` becomes the `asset_base` URL joined with the path (C14), for the browser to load. With no `asset_base` there is nowhere to look, and the result is the one the Python renderer gives when none of its asset paths holds the file — the same warning and the photo placeholder (C15) — so the conformance case for a missing image holds in both variants.

`render` returns what the Python `render` returns (C16): the HTML (the error box first when there are errors, or warnings with `show_warnings`), every diagnostic, the pack lineage for `stylesheet`, and the evaluated screen.

The package also publishes the reference data (`dist/shared/reference/`), which the design-tool gallery
reads for every element's role, parameters and sample (R-TOOL-004). The manifest lists it apart from the
files a host loads into the core, because a browser host fetches every file of `files` at start-up and the
reference data is large.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items ADR-18, ADR-20, R-REPO-004 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-WEB-001.TC-1 — Conformance corpus in TypeScript**

Automated by `typescript/tests/unit/conformance.test.ts` (node:test).

**R-WEB-001.TC-2 — No runtime dependencies**

Automated by `typescript/tests/unit/package.test.ts`: `package.json` has no `dependencies` and exactly the `devDependencies` of ADR-20.

**R-WEB-001.TC-3 — Application pack**

Automated by `typescript/tests/unit/packs.test.ts`: a pack registered with `registerPack` that extends `mui` is selected by its module name and its tokens appear in `stylesheet`.

**R-WEB-001.TC-4 — Render API and images by base URL**

Automated by `typescript/tests/unit/render.test.ts`: `render` returns html, diagnostics, packs and screen; the error box, `show_warnings` and `source`; `check`; a local image resolved against `asset_base`, reported as not found without one, remote and `data:image` references passed through; `stylesheet` with ancestors once; the anchor prefix's SHA-1; icon names; Python number formatting.

**R-WEB-001.TC-5 — Reference data in the package**

`node scripts/copy-shared.mjs --check` (run by `npm test`) fails when `dist/shared/reference/` differs
from `shared/reference/`; a unit test reads `dist/shared/manifest.json` and checks that `reference` lists
`reference/index.json` and one `reference/<pack>.json` per pack, that none of them is in `files`, and
that `loadAssetsFromUrl` with a recording `fetch` requests no reference file.

As built (#29): `typescript/tests/unit/reference.test.ts`. The expected `reference` list is read from
the files of `shared/reference/`; each copy equals its source; `copy-shared.mjs --check` passes, fails
(exit 1) after one space is appended to `dist/shared/reference/base.json`, and passes again once it is
restored; `loadAssetsFromUrl` over `dist/shared/` with a recording `fetch` requests `packs/base/pack.json`
and no path containing `/reference/`.

**R-WEB-001.TC-6 — Import map in the TypeScript core**

TypeScript unit tests run the cases of R-IMP-002.TC-1 that need no file system with registered components and a stub fetch: a registered `shared/kpi` wins over the map; `imports` with `acme/` → `https://h/acme/` asks for `https://h/acme/cards` then `https://h/acme/cards.mockitdown` (C6); nested `rows` and `./rows` in the fetched file ask beside its URL; the longest key without fallback, list targets in order and an exact key give the same candidates and messages as R-IMP-002.TC-1; `./pill` with no importing file reports `tried nothing: no importing file is known`; with neither map nor source path, `import "pill"` tries `pill` then `pill.mockitdown` (C10). Automated in `typescript/tests/unit/evaluate.test.ts`.

**R-WEB-001.TC-7 — TypeScript package**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2: `typescript/tests/unit/package.test.ts`, `typescript/tests/unit/serve.test.ts` (the build output `dist/` with its `shared/`).

2. C4, C12: `typescript/tests/unit/conformance.test.ts` (the corpus, with the Python field names of `<name>.json`).

3. C11: `typescript/tests/unit/diagnostics.test.ts`, `typescript/tests/unit/evaluate.test.ts` (a diagnostic in an imported file names that file) and conformance `import-component-extension`.

**R-WEB-001.TC-8 — Images against an asset base URL**

Recorded by the audit follow-up of issue #210; no test was added for it, because the clause is tested already. C7 is exercised by the tests of `describe("images (R-WEB-001.C7, R-ASSET-001)")` in `typescript/tests/unit/render.test.ts`: "resolves a local path against the asset base URL and embeds nothing", "reports a local path as not found without an asset base URL" and "passes remote and data:image references through". C9 (current Chromium, Firefox and WebKit, and Node 22) is not verified by a test: the suite runs in Chromium only (R-WEB-005.C5), and `package.json` states `engines.node >= 22`.

**Realizes.** F-16, F-17

| | Statement |
|---|---|
| C1 | `typescript/` MUST be an NPM package named `mockitdown`, licensed MIT, of type `module`, with no runtime dependencies and only the development dependencies of ADR-20. |
| C2 | `npm run build` MUST compile the TypeScript with `tsc` into `dist/` as ES modules with type declarations, and copy the shared assets the package publishes into `dist/shared/`. |
| C3 | The package MUST export `render`, `check` and `stylesheet` with the semantics of the Python library API (R-API-001, R-API-002), taking a source string and render options and returning HTML strings and diagnostics. |
| C4 | The TypeScript core MUST accept the same language, pack selection by `import <Module>` and by option, options and diagnostics as the Python variant. |
| C5 | Packs MUST be registered from data: the built-in packs from the package's shared assets, an application's own packs by `registerPack(json, css)`; packs MUST extend one another as in the Python variant. |
| C6 | `import "path"` of components MUST resolve first against components registered by `registerComponents(name, source)` — a path not beginning with `./` or `../`, as written and with `.mockitdown` — then as R-IMP-002 says through the import map given by the render option `imports`, each candidate read from the registered components and then from the render option `import_resolver` — in the custom elements, the document's import map (R-WEB-002), whose relative targets resolve against the import base URL. |
| C7 | Image references MUST follow R-ASSET-001; local paths MUST resolve against an asset base URL, and no asset is embedded. |
| C8 | For every case of the conformance corpus (R-REPO-004), `render` MUST return exactly the expected HTML, and its pack lineage and diagnostics MUST equal the case's `<name>.diag.json`. |
| C9 | The TypeScript core MUST run in current Chromium, Firefox and WebKit browsers and in Node 22 or later. |
| C10 | When the render options give neither a source path nor an import map, `import "path"` MUST try the path as written, then with `.mockitdown`. |
| C11 | A diagnostic located in an imported component file MUST name that file's normalised path (the registered or resolved candidate, e.g. `components/pill.mockitdown`) as its source. |
| C12 | The render options MUST use the field names of the Python `RenderOptions` for the options both variants share, so that a conformance case's `<name>.json` applies unchanged. |
| C13 | `npm run build` MUST write `dist/shared/manifest.json`, an object `{"packs": [id, …], "files": [path, …], "reference": [path, …]}` listing the built-in pack ids, the files under `dist/shared/` that a host loads into the core, and the reference files of C17. |
| C14 | The render options MUST name the asset base URL `asset_base`; a local image path MUST resolve to that URL joined with the path. |
| C15 | When the render options name no asset base URL, a local image path MUST be reported as the Python renderer reports an image no asset path holds (`asset '<path>' not found (searched (no asset paths))`, code `asset`) and render as the image placeholder. |
| C16 | `render` MUST return an object with `html`, `diagnostics`, `packs` (the pack lineage, root first, empty after a syntax error) and `screen`, as the Python `RenderResult`, and `check` MUST return the diagnostics of `render`. |
| V1 | `node --test` runs the conformance cases against `dist/` and fails on any difference. |
| C17 | `npm run build` MUST copy `shared/reference/index.json` and every `shared/reference/<pack>.json` into `dist/shared/reference/`, listed under `reference` and not under `files` in the manifest, so that `loadAssetsFromUrl` does not fetch them. |

---

### R-WEB-002 — The mockitdown-mockup element

**Requires:** R-WEB-001

The renderer element of SRC-8, with the script child chosen in place of CDATA (ADR-19).

```html
<script type="module" src="node_modules/mockitdown/dist/mockitdown.js"></script>

<mockitdown-mockup pack="mui" device="phone" import-base="mockups/">
  <script type="text/mockitdown">
    import "components/pill"
    VStack {
      Text("a < b && c > d")
      StatusPill(text: "Online")
    }
  </script>
</mockitdown-mockup>
```

The script's text reaches the element exactly as written, so `<`, `>` and `&` need no escaping. The
line break after `<script …>` and the indentation before `</script>` are dropped, and the indentation
common to the lines is removed, so the code is what a Markdown fence holding the same lines would
contain. The one thing a page cannot put in the script is `</script` — it ends the element. Code that
contains it (in a string, say) is set from a script instead: `element.code = source`.

The attributes are the fence's, with the fence's meanings; as in HTML, a boolean attribute written
without a value (`<mockitdown-mockup elements source>`) is on. Other attributes (`class`, `style`,
`data-*`) belong to the page and are ignored. Note that `id` and `title` are also global HTML
attributes: on a mockup element they name and caption the figure as well as the element.

Every element renders on its own: a syntax error, a bad attribute or a missing import shows the error
box in that element only, and the page hears about it through the `mockitdown-diagnostics` event,
which bubbles out of shadow roots. `await element.rendered` waits for the render a change has
started; it is the hook tests and editors use after setting an attribute or `code`.

Pages that show many mockups can create them on demand: the pack gallery (R-WEB-004) sets `code` on
a new element before inserting it, so each one renders once, and waits on `rendered` to know when a
whole pack is done.

`<mockitdown-mockup edit>` renders the mockup for editing (R-EDIT-004): every element produced from a
call carries `data-mkd-node`. The design tools use it; a page showing a mockup to readers does not.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items ADR-19, R-WEB-001 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-WEB-002.TC-1 — Script child with markup characters**

Automated by `typescript/tests/browser/mockup.spec.mjs`: code with `Text("a < b && c > d")` renders the text verbatim and the HTML equals the conformance output.

**R-WEB-002.TC-2 — Re-render on change**

Automated by `typescript/tests/browser/mockup.spec.mjs`: changing `pack` and then the script text updates the rendering; `rendered` resolves after each.

**R-WEB-002.TC-3 — Diagnostics isolated**

Automated by `typescript/tests/browser/mockup.spec.mjs`: a page with one invalid and one valid mockup shows the error box in the first, renders the second, and fires one `mockitdown-diagnostics` event.

**R-WEB-002.TC-4 — Edit attribute**

Browser test (`mockup.spec.mjs`): a mockup element with `edit` holds, in its shadow root, the HTML that
`render` returns with `edit: true` for the same code; removing the attribute re-renders without any
`data-mkd-node`.

**R-WEB-002.TC-5 — Document import map and imports attribute**

Browser test (Chromium) `typescript/tests/browser/mockup.spec.mjs`, a Playwright route serving `typescript/tests/fixtures/` under `/fixtures/`: a page with `<script type="mockitdown-imports">{"acme/": "libs/acme/"}</script>` and `import-base="/fixtures/"` renders a mockup importing `acme/cards` from `/fixtures/libs/acme/cards.mockitdown` (C3, C14); an element with `imports='{"acme/": "other/"}'` loads from `other/` (C14); a document map holding `{"acme/": 3}` shows the error of C15 (`invalid import map: "acme/" must map to a path, a URL or a list of them`) first, the import then not found, and the mockup still renders its other content; an `imports` attribute that is not JSON is reported the same way while the document's map still applies.

**R-WEB-002.TC-6 — Mockup element**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C6, C8, C11, C12: `typescript/tests/browser/mockup.spec.mjs` and `typescript/tests/unit/elements.test.ts` (the tag, the diagnostics event, `code`, `diagnostics` and `rendered`, a fence error, an element error box).

2. C9: `typescript/tests/browser/library.spec.mjs` and `typescript/tests/browser/gallery-examples.spec.mjs` (a script with `</script` set by `code`).

**R-WEB-002.TC-7 — The open shadow root; a boolean attribute with an empty value**

C4 is automated by "the element renders into an open shadow root holding the stylesheet and the rendered HTML (C4)" in `typescript/tests/browser/mockup.spec.mjs` (`shadowRoot.mode` is `open`, it holds a stylesheet and the rendered figure). C10 is exercised by "boolean attributes: present without a value means true; unknown attributes are ignored" in the same file: `elements` and `source` present with an empty value switch the table and the source on.

**Realizes.** F-17

| | Statement |
|---|---|
| C1 | Loading the package entry `dist/mockitdown.js` MUST define the custom element `mockitdown-mockup`, and every custom element of the package MUST have a tag beginning with `mockitdown-`. |
| C2 | The mockup element MUST take its code from its first child `<script type="text/mockitdown">`, with a first line and a last line holding only whitespace dropped and the common leading indentation of the remaining lines removed; other children MUST be ignored. |
| C3 | The mockup element MUST accept the fence attributes of R-MDX-003 as HTML attributes with the same names and meanings (`pack`, `device`, `appearance`, `chrome`, `title`, `id`, `url`, `width`, `height`, `caption`, `elements`, `source`, `window`, `windowed` and `platform`, which the fence also accepts, but not `library`, R-IMP-008.C8), plus `import-base` and `asset-base` (URLs, default: the document's base URL); `import-base` is the base against which the import map's relative targets resolve, and the root target when the map has no empty key. |
| C4 | The mockup element MUST render into an open shadow root holding the stylesheet for the packs used and the rendered HTML. |
| C5 | The mockup element MUST re-render when an observed attribute changes or the script's text changes. |
| C6 | When rendering produces diagnostics, the mockup element MUST show them as the Python variant's error box does and MUST dispatch a bubbling, composed `mockitdown-diagnostics` event whose `detail.diagnostics` lists them. |
| C7 | An error in one mockup element MUST NOT stop other mockup elements on the page from rendering. |
| C8 | The mockup element MUST expose the properties `code` (get and set the code), `diagnostics` (the last render's diagnostics) and `rendered` (a promise that resolves after the next render, at once when the element is rendered and up to date, and never rejects). |
| C9 | If the script child contains `</script`, the page cannot carry it; the element's documentation MUST say so and SHOULD suggest setting `code` by script. |
| C10 | The mockup element MUST read a boolean attribute that is present with an empty value as true. |
| C11 | If an attribute of C3 has an invalid value, then the mockup element MUST report a fence error (code `fence`) as R-MDX-003.C4 does, after the render's diagnostics, and place an error box listing the fence errors above the rendering; attributes not named in C3 MUST be ignored. |
| C12 | If the mockup element cannot render (the shared assets fail to load, or rendering throws), then it MUST show an error box holding one error of code `element` that names the cause. |
| V1 | The browser tests mount mockup elements with code containing `<`, `>` and `&`, change attributes and code, and compare the shadow root's HTML with the conformance output. |
| C13 | The mockup element MUST accept the boolean attribute `edit`, which renders with the `edit` option (R-EDIT-004.C1); like `import-base` and `asset-base`, it is not a fence attribute. |
| C14 | The mockup element MUST take the document's import map from the first `<script type="mockitdown-imports">` element in the document, whose text is a JSON object of the form of R-IMP-002.C7 and C8, and MUST apply its `imports` attribute, a JSON object of the same form, on top of it for that element, its keys replacing the document's. |
| C15 | If the document's import map or an `imports` attribute is not valid JSON of that form, then the mockup element MUST report the error "invalid import map: <reason>" with code `import`, before the render's diagnostics and in an error box above the rendering, and render with that map ignored. |

---

### R-WEB-007 — TypeScript release builds on GitHub and npm

**Requires:** R-WEB-001, R-WEB-005

**Requirement.** The TypeScript library is released by tagging `ts-vX.Y.Z`: a workflow checks the tag,
tests, packs the package with `npm pack`, attaches the archive to a GitHub release and then publishes
the same archive to the npm registry through trusted publishing.

**Rationale.** SRC-18#gallery asks for release builds of the packaged TypeScript library on GitHub so
projects can use it; F-17.C7. SRC-35 adds the npm registry, F-17.C8. Why its own tags, and why trusted
publishing and no stored token: ADR-23.

**As built (#63).** The notes list only the commits that change `typescript/` or `shared/`, since the
repository's other commits (the Python variant, its tools and site) do not change the archive.

**As built (#238).** The publish job is a second job, `publish`, that `needs` the release job. The
release job uploads `mockitdown-X.Y.Z.tgz` as the workflow artifact `npm-archive`; the publish job
downloads it and runs `npm publish ./mockitdown-X.Y.Z.tgz --provenance --access public`, so it needs no
checkout or `npm ci` and publishes exactly the files of the GitHub release. It pins Node 24.24.0 (which
bundles npm 11.21.3) and installs `npm@11` only when the npm it finds is older than 11.5.1; it writes no
`.npmrc` (no `registry-url`), so no placeholder token stands in for the OIDC exchange. A version the
registry already has is skipped with a `::notice::` annotation and `exit 0`. `typescript/package.json`
names the repository as `git+https://github.com/bbogovich/mockitdown.git` with `directory: typescript`
(provenance checks it against the workflow's repository) and `publishConfig.access: public`. The release
notes give `npm install mockitdown@X.Y.Z` first, then the archive's URL. The top README says the same as
`typescript/README.md`.

**Verification.** TC-1 (the workflow, checked on a real tag), TC-2 (the archive's content and the install
commands, in `npm test`), TC-3 (the maintainer's steps on the Build and publish page).


**Re-checked at specification 0.12.10.** Re-read against R-WEB-001 (changed at 0.12.0: SRC-19 import map (0.12.0), which changes how imports are found and nothing this item obliges). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-WEB-007.TC-1 — A tagged release**

Steps 1 and 2 run in `npm test` and the Python suite. Steps 3 to 5 run at the first TypeScript release, with the release
procedure of `typescript/README.md`:

1. `.github/workflows/release-ts.yml` triggers on `push: tags: ["ts-v*"]` only, and `release.yml`'s
   `v*` does not match `ts-v0.1.0` (checked by reading both files; a unit test in
   `typescript/tests/unit/package.test.ts` parses both workflow files for their tag filters) (C1).
2. The same unit test finds, in order, the version check, `npm ci`, `npm audit --audit-level=high`,
   the Playwright Chromium install, `npm test`, `npm pack`, `gh release create`, then the `publish` job
   (`needs: release`, environment `npm`, `id-token: write`), the registry check
   `npm view "mockitdown@$v" version` and one `npm publish ./mockitdown-$v.tgz --provenance --access public`;
   the permission `contents: write` at the top; no `NPM_TOKEN`, `NODE_AUTH_TOKEN`, `_authToken` or
   `registry-url`, and no secret but `GITHUB_TOKEN` (C2, C3, C5, C7). `python/tests/test_release_ts.py`
   loads the workflow as YAML and checks the publish job: it needs the release job; environment `npm`;
   permissions exactly `id-token: write` and `contents: read`; `ubuntu-latest`; a pinned Node 22.14.0 or
   later; `npm install -g npm@11` when npm is older than 11.5.1; the archive passed from the release job
   by `upload-artifact` and `download-artifact` under one name; the `::notice::` and `exit 0` of a
   version already on the registry before `npm publish`; no npm token and no `vars.`; and the release
   notes' two install commands (C7, C8).
3. Pushing `ts-v0.1.0`: `gh run watch` on the `release-ts` run succeeds; `gh release view ts-v0.1.0`
   shows the title `mockitdown TypeScript 0.1.0`, the asset `mockitdown-0.1.0.tgz` and notes holding the
   install command of C6 (C5, C6).
4. In a fresh folder in the scratchpad, `npm install <the C6 URL>` succeeds, and a Node script that
   imports `mockitdown/node` and renders `Text("Hi")` with `pack: "base"` prints HTML with no diagnostic.
5. The run's `publish` job: for a version already on the registry (the first one, published by hand,
   ADR-23.C3) its log shows the notice and the job succeeds; for a new version it publishes, and
   `npm view mockitdown@X.Y.Z version` prints X.Y.Z, the npm page shows the provenance of the run, and
   `npm install mockitdown@X.Y.Z` in a fresh folder installs the same files as step 4 (C7, V1).

**R-WEB-007.TC-2 — Archive content and README**

Unit test in `typescript/tests/unit/package.test.ts`: `npm pack --dry-run --json` after the build lists
`package.json`, `README.md`, `LICENSE`, `dist/mockitdown.js`, `dist/shared/manifest.json` and every
file of the manifest, and no path under `src/`, `tests/`, `test-build/`, `pages/` or `scripts/` (C4);
`README.md` and the example site's `installation.md` each give `npm install mockitdown` before both
`npm install https://github.com/bbogovich/mockitdown/releases/download/ts-v…` and
`git clone https://github.com/bbogovich/mockitdown` (C8). `python/tests/test_release_ts.py` checks that
`package.json` is named `mockitdown`, is not `private`, publishes with access `public` and names the
repository `github.com/bbogovich/mockitdown` with `directory: typescript` (C7: what provenance needs).

**R-WEB-007.TC-3 — The maintainer's npm steps**

Inspection of the implementation site's Build and publish page (`implementation/narrative/build-publish.md`,
section TypeScript releases), at each audit and whenever the npm procedure changes. It gives, in order:
creating the npm account with two-factor authentication; the first publish from the maintainer's machine
(`npm login`, then `npm publish --access public` in `typescript/` after `npm ci`, `npm run build` and
`npm test`, or `npm stage publish` and `npm stage approve`); adding the trusted publisher on npmjs.com
(user `bbogovich`, repository `mockitdown`, workflow `release-ts.yml`, environment `npm`) no more than
2 days before the next tag; then "Require two-factor authentication and disallow tokens"; the steps of a
release (`git tag -a ts-vX.Y.Z`, push the tag, watch the run); and, when the npm publish fails after the
GitHub release exists, the next patch version (ADR-23.C1). It cites
<https://docs.npmjs.com/trusted-publishers/> and <https://docs.npmjs.com/staged-publishing/>.

**Realizes.** F-17 · **Decisions.** ADR-23

| | Statement |
|---|---|
| C1 | Pushing a tag `ts-vX.Y.Z` MUST run the workflow `.github/workflows/release-ts.yml`, and only such a tag; the Python release workflow (tags `vX.Y.Z`) MUST NOT run for it. |
| C2 | The workflow MUST fail before building when the tag's version differs from `version` in `typescript/package.json`. |
| C3 | The workflow MUST install with `npm ci` in `typescript/`, run `npm audit --audit-level=high` and `npm test` (with Chromium installed for the browser tests), and stop at the first failure. |
| C4 | The workflow MUST build the package archive with `npm pack` in `typescript/`, giving `mockitdown-X.Y.Z.tgz`, which holds `package.json`, `README.md`, `LICENSE` and `dist/` with `dist/shared/` and its `manifest.json`, and no test, source or page file. |
| C5 | The workflow MUST create a GitHub release for the tag, titled `mockitdown TypeScript X.Y.Z`, with the archive attached, using only the workflow's own `GITHUB_TOKEN` (permission `contents: write`). |
| C6 | The release notes MUST give the install command `npm install https://github.com/bbogovich/mockitdown/releases/download/ts-vX.Y.Z/mockitdown-X.Y.Z.tgz` and list the commits since the previous `ts-v` tag (every earlier commit for the first release) that change `typescript/` or `shared/`. |
| C7 | After the GitHub release of C5, the workflow MUST publish the archive of C4 to the npm registry as `mockitdown` with `npm publish --provenance` through npm trusted publishing: in a job with the GitHub environment `npm` and the permission `id-token: write`, on a GitHub-hosted runner, with Node 22.14.0 or later and npm 11.5.1 or later, and with no npm token in any secret or variable; when the registry already has that version (`npm view mockitdown@X.Y.Z version`), it MUST skip the publish and say so in the log instead of failing. |
| C8 | `typescript/README.md` and the example site's Installation page MUST give `npm install mockitdown` as the way to install a release, and keep installing from a GitHub release archive (the command of C6) and from the repository as alternatives; the release notes of C6 MUST give both install commands. |
| C9 | The implementation's build-and-publish page MUST give a maintainer's one-time steps — the npm account with two-factor authentication, the first publish from their own machine (`npm publish`, or `npm stage publish` and `npm stage approve`), adding the trusted publisher (user `bbogovich`, repository `mockitdown`, workflow `release-ts.yml`, environment `npm`) no more than 2 days before the next tag, and then requiring two-factor authentication and disallowing tokens — and the steps of a release, with what to do when the npm publish fails after the GitHub release exists (the next patch version, ADR-23.C1). |
| V1 | A tag `ts-v0.1.0` on a commit whose `typescript/package.json` says 0.1.0 produces a release with `mockitdown-0.1.0.tgz`; installing that archive into an empty project and importing `mockitdown` works; the workflow skips the npm publish for a version already on the registry and publishes a new one with provenance, and `npm install mockitdown@X.Y.Z` then installs the same files as the archive. |

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.29.3 | 2026-12-17 | as built (#238): the publish job gets the release job's archive as a workflow artifact and publishes it with npm publish --provenance --access public on a pinned Node 24.24.0, no registry-url; TC-1 and TC-2 check the publish job and the npm install commands, TC-3 the maintainer's steps; ADR-23.C2 install from npm or the archive |
| 0.29.0 | 2026-12-17 | TypeScript releases also published to the npm registry through trusted publishing (#238, SRC-35) |
| 0.26.18 | 2026-12-16 | as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.13 | 2026-12-15 | as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.23.3 | 2026-12-14 | as built (#63): TC-1 steps 3 and 4 run at the first TypeScript release, with the README's release procedure |
| 0.19.12 | 2026-11-29 | as built (#75): C15 the invalid-map error comes before the render's diagnostics, in an error box above the rendering; TC-5 served by a Playwright route, the attribute case added; as built (#75): C6 the registered components are looked up first for a path not beginning with ./ or ../, each candidate read from them and then import_resolver; TC-6 automated in evaluate.test.ts; prose on the import map |
| 0.13.8 | 2026-11-28 | as built (#29): TC-5 names reference.test.ts |
| 0.12.15 | 2026-11-27 | as built (#63): C6 release notes list the commits since the previous ts-v tag that change typescript/ or shared/ |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.12.11 | 2026-11-27 | re-checked against R-WEB-001: unaffected (#81) |
| 0.12.0 | 2026-11-27 | SRC-19: import map replaces import_paths; library names and qualified references; page library blocks; templates with slots; User guide |
| 0.11.0 | 2026-11-27 | re-checked against ADR-19, R-WEB-001 (SRC-18): unaffected; re-checked against ADR-18, ADR-20, R-REPO-004 (SRC-18): unaffected |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.3 | 2026-11-26 | re-stamped with the items it cites after the audit's prose clarifications; no obligation changes (audit #51) |
| 0.10.0 | 2026-11-26 | Design-tool components now specified on their own pages (ING-1) |
| 0.8.9 | 2026-11-25 | as built: the windowed attribute (R-DEV-010.C4) (#13) |
| 0.6.7 | 2026-11-25 | reviewed against ADR-19 as clarified (#7); prose: elements created on demand by the pack gallery (R-WEB-004) |
| 0.6.6 | 2026-11-25 | as built (#6): C2 drops the script's first and last blank lines before dedenting; C3 adds window; C6 bubbling composed event with detail.diagnostics; C8 rendered resolves at once when up to date and never rejects; C10 empty boolean attribute is true; C11 fence errors for invalid attributes, other attributes ignored; C12 error box of code element when the element cannot render; TCs name mockup.spec.mjs; reviewed against R-WEB-001@0.6.4 |
| 0.6.4 | 2026-11-25 | as built (#4): C14 asset_base option joins local image paths; C15 no asset base reports the Python not-found warning and the placeholder; C16 RenderResult (html, diagnostics, packs, screen) and check; TC-4 |
| 0.6.3 | 2026-11-25 | as built (#3): C8 includes <name>.diag.json (R-REPO-004.C7, 0.6.2 reviewed); C10 imports with no paths try the path as written; C11 imported diagnostics name the normalised path; C12 Python option names; C13 dist/shared/manifest.json |
| 0.29.0 | 2026-12-17 | TypeScript releases also published to the npm registry through trusted publishing (#238, SRC-35) |
| 0.26.18 | 2026-12-16 | as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.13 | 2026-12-15 | as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.23.3 | 2026-12-14 | as built (#63): TC-1 steps 3 and 4 run at the first TypeScript release, with the README's release procedure |
| 0.19.12 | 2026-11-29 | as built (#75): C15 the invalid-map error comes before the render's diagnostics, in an error box above the rendering; TC-5 served by a Playwright route, the attribute case added; as built (#75): C6 the registered components are looked up first for a path not beginning with ./ or ../, each candidate read from them and then import_resolver; TC-6 automated in evaluate.test.ts; prose on the import map |
| 0.13.8 | 2026-11-28 | as built (#29): TC-5 names reference.test.ts |
| 0.12.15 | 2026-11-27 | as built (#63): C6 release notes list the commits since the previous ts-v tag that change typescript/ or shared/ |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.12.11 | 2026-11-27 | re-checked against R-WEB-001: unaffected (#81) |
| 0.12.0 | 2026-11-27 | SRC-19: import map replaces import_paths; library names and qualified references; page library blocks; templates with slots; User guide |
| 0.11.0 | 2026-11-27 | re-checked against ADR-19, R-WEB-001 (SRC-18): unaffected; re-checked against ADR-18, ADR-20, R-REPO-004 (SRC-18): unaffected |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.3 | 2026-11-26 | re-stamped with the items it cites after the audit's prose clarifications; no obligation changes (audit #51) |
| 0.10.0 | 2026-11-26 | Design-tool components now specified on their own pages (ING-1) |
| 0.8.9 | 2026-11-25 | as built: the windowed attribute (R-DEV-010.C4) (#13) |
| 0.6.7 | 2026-11-25 | reviewed against ADR-19 as clarified (#7); prose: elements created on demand by the pack gallery (R-WEB-004) |
| 0.6.6 | 2026-11-25 | as built (#6): C2 drops the script's first and last blank lines before dedenting; C3 adds window; C6 bubbling composed event with detail.diagnostics; C8 rendered resolves at once when up to date and never rejects; C10 empty boolean attribute is true; C11 fence errors for invalid attributes, other attributes ignored; C12 error box of code element when the element cannot render; TCs name mockup.spec.mjs; reviewed against R-WEB-001@0.6.4 |
| 0.6.4 | 2026-11-25 | as built (#4): C14 asset_base option joins local image paths; C15 no asset base reports the Python not-found warning and the placeholder; C16 RenderResult (html, diagnostics, packs, screen) and check; TC-4 |
| 0.6.3 | 2026-11-25 | as built (#3): C8 includes <name>.diag.json (R-REPO-004.C7, 0.6.2 reviewed); C10 imports with no paths try the path as written; C11 imported diagnostics name the normalised path; C12 Python option names; C13 dist/shared/manifest.json |
