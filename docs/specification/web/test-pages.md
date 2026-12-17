---
title: "Web test pages and tests"
spec_version: 0.6.0
status: draft
updated: 2026-11-25
page_id: WEB.2
---

# Web test pages and tests

The TypeScript project serves its test pages with a development server built on `node:http` and
tests them with Playwright (F-18, ADR-20). The first page is the pack gallery: packs on the left,
the selected pack's elements and design patterns on the right.

### R-WEB-003 — Development server

**Requires:** R-WEB-001

Development only; the package itself has no server part (F-17.C6).

The server is `typescript/scripts/serve.mjs`. Because it mirrors the folders' relative positions
(`/pages/` beside `/dist/` and `/shared/`), a test page imports the package as
`../dist/mockitdown.js` and loads the shared assets from `../dist/shared/` with `loadAssetsFromUrl`
(A-WEB-2), and the gallery reads `../shared/reference/<pack>.json` the same way. The index is
generated on each request, so a new page in `pages/` is linked without editing anything; it is not a
file in `pages/`. Responses carry `Cache-Control: no-store`, so a rebuild shows on reload.

Checked at 0.10.1 after R-WEB-001.C13 and C17 (reference data in `dist/shared/reference/`): the server already serves `dist/` and `shared/` as they are (C5), so it needs no change.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items ADR-20, R-WEB-001 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.10.** Re-read against R-WEB-001 (changed at 0.12.0: SRC-19 import map (0.12.0), which changes how imports are found and nothing this item obliges). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-WEB-003.TC-1 — Static server**

Automated by `typescript/tests/unit/serve.test.ts`.

**R-WEB-003.TC-2 — Development server**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C6: `typescript/tests/unit/serve.test.ts` (port, the index of `pages/` by `<title>`).

**R-WEB-003.TC-3 — The server's content type for .mockitdown and its refusal of other methods**

Recorded by the audit follow-up of issue #210; no test was added for it, because the clauses are tested already. `typescript/tests/unit/serve.test.ts` starts the server on a free port: "pages, modules, pack stylesheets, JSON and .mockitdown with their content types" asserts `text/plain; charset=utf-8` for a `.mockitdown` file (C7), and "methods other than GET and HEAD are 405" asserts the status (C8).

**Realizes.** F-18

| | Statement |
|---|---|
| C1 | `npm run serve` MUST build the package and start a static file server built on `node:http`, serving `pages/`, `dist/` and `shared/` on `http://127.0.0.1:8173/` (port overridable by `PORT`). |
| C2 | The server MUST serve correct content types for HTML, JavaScript modules, CSS, JSON, SVG, PNG and `.mockitdown` files. |
| C3 | The server MUST refuse any path that resolves outside the served folders with status 404. |
| C4 | The server's root MUST be an index page linking every test page. |
| C5 | The server MUST map the URL paths `/pages/`, `/dist/` and `/shared/` to `typescript/pages/`, `typescript/dist/` and the repository's `shared/`, so that a test page reaches the package and the shared files by the relative paths `../dist/` and `../shared/`. |
| C6 | The server MUST generate the index from the `.html` files in `pages/`, each linked with the text of its `<title>`. |
| C7 | The server MUST serve `.mockitdown` files as `text/plain; charset=utf-8`. |
| C8 | The server MUST answer a method other than `GET` and `HEAD` with status 405. |
| V1 | A unit test starts the server on a free port, fetches the index, a module and a pack stylesheet, and checks that `/../package.json` is refused. |

---

### R-WEB-004 — Pack gallery test page

**Requires:** R-WEB-002, R-WEB-003, R-REPO-003

The web counterpart of the example site's Reference section (R-PACK-012). Element samples come from the same generator, so both show the same thing.

The page is `typescript/pages/packs.html` with `packs.js` and `packs.css` beside it, a plain module script
over `dist/mockitdown.js` — no framework. The side panel is built from `shared/reference/index.json`
and shows each pack's name from its reference file; the main area shows the pack's facts (id,
version, import modules, default device and chrome, group), its own elements, then the core
vocabulary, each as a card with the element's sample and, when the pack has variants for it, the
variants sample. The Examples tab shows the design patterns (sign-in form, list and detail, settings, dashboard with
charts, data table with toolbar and filters, wizard): ordinary mockitdown sources without an
`import`, rendered with `pack="<id>"`, so a phone pack shows them on a phone and a desktop pack in its
window or browser chrome.

Mockups are created as their cards approach the viewport (an `IntersectionObserver`), which keeps a
pack of 300 elements and more (the largest, `flutter`, has 322) quick to open; `window.packGallery.renderAll()` renders everything for tests.
The appearance choice applies to every mockup and is remembered in `localStorage`.

Open it with `cd typescript && npm run serve`, then `http://127.0.0.1:8173/pages/packs.html`.

**Natural size and per-platform examples (SRC-9).** Cards scroll sideways rather than squeeze their mockups (SRC-9#scroll); multi-platform packs add example applications per platform; the browser tests check geometry, not only the absence of diagnostics.

**Tabs (SRC-10).** Elements and examples are separate tabs so the examples are one click away; six complex layouts join the six simple patterns.
The tab list stays under the top bar while a tab scrolls, and the name filter belongs to the Elements tab. A pack change is a
history entry (Back returns to the previous pack); a tab change replaces the current entry. The complex layouts (mail
client, admin console, kanban board, chat, product page, calendar) are desktop layouts: their index entries name
`device: "desktop"`, so the phone-first packs (`swiftui`, `android`) show them in their desktop form rather than squeezed
onto a phone.

**Show source (SRC-11).** Every example has a Show source button. The block it opens is the snippet a
reader would paste into a page to get the same example in the same pack: the `mockitdown-mockup` tag
with `pack` (and, for the platform examples, `device`, `chrome`, `menubar`, `app`, `windowed`) around a
`<script type="text/mockitdown">` child holding the pattern file verbatim. Attributes that only serve the
gallery (`caption`, `label`, `appearance`) are left out. The block has a Copy button and scrolls sideways
for long lines; opening it never re-renders the example. A Copy the browser refuses (no permission,
an insecure page) falls back to selecting the text, as a missing clipboard does.

**Published (SRC-17).** The Pages workflow builds the package and copies the test pages, the built
package and the shared `reference/` and `patterns/` folders under `/gallery/` in the same layout as
the development server, so `packs.js` reaches `../dist/` and `../shared/` unchanged. The workflow opens
the published copy in a browser before it deploys, so a gallery that would not load is never published.
Test pages added later (the designer test page) are published by the same copy.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Home page and easter eggs (SRC-18#gallery).** `/gallery/` now opens the gallery home page
(R-WEB-006) rather than the pack gallery itself. The science-fiction packs are reachable by address —
the home page links to each — but stay out of the side panel. The device and chrome rules of C9 and the
720 px boundary of C7 gain automated tests (TC-11, audit question 6).


**Re-checked at specification 0.12.10.** Re-read against R-REPO-003, R-WEB-002 (changed at 0.12.0, 0.12.4: SRC-19 import map (0.12.0), which changes how imports are found and nothing this item obliges; test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**Faithful examples (SRC-23).** A pattern can name a per-pack variant or omit packs (C34), so a system
pack shows only examples its system could show (R-PACK-031); a pack that draws real logos shows its
trademark notice in its facts (C35).

**One entry per platform (SRC-32).** A pack that names platforms is listed once for each, in the group where a reader
looks for that platform: SwiftUI for macOS stands under Desktop. The address always names the platform of such a pack;
`#pack=swiftui`, as older links have it, opens the default one. A change of platform is a history entry, like a change of
pack. As built (#194): the rules of what an entry shows are pure functions in `typescript/pages/platforms.js`. The shared
layouts name `device: "desktop"`, which iOS does not have, so its entry draws them on its widest form, an iPad, and the
snippet says `device="tablet"` (#211, R-PACK-047.C7). An example that names no device has none in its snippet: `platform`
alone gives the mockup the platform's default form.

**R-WEB-004.TC-1 — Every pack renders**

Automated by `typescript/tests/browser/gallery-packs.spec.mjs`: for every entry of the side panel (each pack, or each platform of a pack), select it, render and wait for all mockups (`window.packGallery.renderAll()`), and fail on any error diagnostic, any empty shadow root or zero-sized visible mockup, any element of `shared/reference/<pack>.json` available on the entry's platform or pattern of `shared/patterns/index.json` it shows missing.

**R-WEB-004.TC-10 — Gallery page behaviour**

Automated, in the files named; no step is new behaviour, the case only ties the clauses to their tests.

1. `typescript/tests/unit/patterns.test.ts`: `shared/patterns/index.json` lists, in order, the patterns of
   C3 (sign-in form, list and detail, settings, dashboard with charts, data table with toolbar and
   filters, wizard), each entry with `id`, `title` and `file`, and each file imports no module (C8).
2. `gallery-packs.spec.mjs`, "light and dark appearance, and the element-name filter": choosing dark sets the
   page and every mockup to dark, and typing `chart` in the filter hides every element card whose name
   does not contain it, and clearing it shows all (C6).
3. `gallery-packs.spec.mjs`, "under 720 px the side panel collapses into a menu": at 600 px wide the side panel
   is hidden behind the menu button, which opens it, and choosing a pack closes it; at 1200 px the panel
   is shown and the button hidden (C7). The 720 px boundary itself is not tested.
4. `gallery-packs.spec.mjs`, "a missing or unknown #pack= selects the first pack of the side panel" (C12).
5. `gallery-packs.spec.mjs`, TC-1 uses `window.packGallery.state`, `select(id)` and `renderAll()` for every
   pack (C11).

Not covered by an automated test at 0.10.1: C9 (render with `device="fit"`; patterns with the device and
chrome of their index entry, partly through TC-5) and C10 (lazy creation, a SHOULD).

**R-WEB-004.TC-11 — Device fit, the 720 px boundary and hidden packs**

New browser tests in `typescript/tests/browser/gallery-packs.spec.mjs` (C7, C32) and
`gallery-render.spec.mjs` (C9, C10):

1. At a window width of 720 CSS pixels the side panel is shown and the menu button hidden; at 719 the
   panel is hidden behind the menu button (C7, the boundary TC-10 step 3 leaves out).
2. For `base`, `swiftui` on iOS and on macOS, and `win95`, after `renderAll()`, every element card's `mockitdown-mockup`
   (sample and variants sample) has `device="fit"`; every Examples mockup has the `device` and `chrome`
   of its `shared/patterns/index.json` entry when the entry names them, and otherwise neither attribute,
   so that the selected pack's default device and chrome apply; on a platform's entry the `device` is the one R-PACK-047.C7
   names, always one of the platform's (C9).
3. On opening `#pack=base&tab=elements` without scrolling, the number of `mockitdown-mockup` elements in
   the page is smaller than the number of element cards, and it grows after scrolling to the end (C10).
4. Opening `#pack=lcars` shows the LCARS facts and its element cards; the side panel holds no entry for
   `lcars`, `phosphor` or `hologram` and none marked selected; `packGallery.select("phosphor")` and
   `renderAll()` resolve with no error diagnostic and no mockup without rendered content, also for
   `hologram`; `#pack=nope` still selects the first pack (C32, C12).

**R-WEB-004.TC-12 — Variants, omissions and trademark notices**

`typescript/tests/unit/gallery-helpers.test.ts` (`patternsFor`) with a hand-written index: an entry with
`"variants": {"win1": "x-win1.mockitdown"}` yields `x-win1.mockitdown` for `win1` and the shared file for
`win95`; an entry with `"omit": ["nls"]` is absent for `nls` and present for `win1` (C34).
`typescript/tests/browser/gallery-examples.spec.mjs` ("TC-12: an entry's variant file …"), on an index
served with the calendar entry naming a variant for `win1` and the chat entry omitting `nls`: `win1`
shows the variant's text under the calendar's id, in its Show source block and through `source()`;
`win95` shows the shared calendar; `nls` lists no chat example and `source("chat")` is null (C34). The
same file, "TC-12: the facts of a pack drawing real logos …": the facts of `mac-classic` and of `winxp`
show their notices (written in the test by hand) in `.pack-head .trademarks`, and those of `base` show no
notice and no text saying "trademark" (C35).

**R-WEB-004.TC-2 — Patterns in every pack**

Automated by `typescript/tests/unit/patterns.test.ts`: `render` each pattern under each shipped pack (listed or hidden), light and dark, has no error and a figure; `python/tests/test_patterns.py` checks the same in the Python variant.

**R-WEB-004.TC-3 — Deep link**

Automated by `typescript/tests/browser/gallery-packs.spec.mjs`: opening `packs.html#pack=carbon` shows Carbon selected; selecting MUI from the side panel sets `#pack=mui`, survives a reload, and Back returns to Carbon. The platform in the address: R-PACK-047.TC-2 step 2.

**R-WEB-004.TC-4 — Variants seen whole**

`gallery-packs.spec.mjs`: for every entry of the side panel, after `renderAll()`, no two variant cells intersect, every `fit` frame's width ≥ its scrollWidth, a card whose mockup is wider than the card scrolls (scrollWidth > clientWidth), presentation surfaces meet the minimum size. The same samples in a 320-point phone frame are checked once per pack.

**R-WEB-004.TC-5 — SwiftUI per-platform examples**

`gallery-examples.spec.mjs`: each of `swiftui`'s own examples is shown on exactly one of its platforms' entries, the phone and tablet ones on iOS and iPadOS and the desktop ones on macOS, the Mac app showing a menu bar with an open menu; patterns with `packs` are not shown for other packs; `patterns.test.ts` and `test_patterns.py` render each pack-specific pattern in its packs without an error diagnostic.

**R-WEB-004.TC-6 — Elements and Examples tabs**

`gallery-examples.spec.mjs`: default tab Elements; `#pack=carbon&tab=examples` opens Examples with the first example in the viewport and no element card visible; switching pack keeps the tab; the index links scroll to each example; `packGallery.tab()` resolves. With `#pack=gsos&tab=examples` the examples whose entry names `gsos` come first, in index order, then the shared examples, and the in-tab index lists them in the same order; with `#pack=carbon` the order is the index's (C33).

**R-WEB-004.TC-7 — Complex layout examples render everywhere**

`patterns.test.ts` and `test_patterns.py`: each of the twelve core patterns renders in every shipped pack without an error diagnostic; the gallery geometry checks (TC-4) apply to them at their device size in every entry that offers them.

**R-WEB-004.TC-8 — Show source on every example**

Browser test (Chromium, `gallery-examples.spec.mjs`), for the `base` pack (core patterns) and for `swiftui`
on iOS and on macOS (including the Mac example with `device`, `chrome`, `menubar` and `app`):

1. On the Examples tab every `.pattern` has one Show source button with `aria-expanded="false"`, and its
   source block is hidden.
2. Activating the button of each example sets `aria-expanded="true"`, the label to Hide source, and shows
   the block; the block's text equals `packGallery.source(id)`, which equals the expected snippet built
   from `shared/patterns/index.json` and the pattern file (C22 attribute order, `platform` on a platform's entry, file text unchanged, no
   `caption`, `label` or `appearance`).
3. The example's `mockitdown-mockup` is the same element before and after, its `rendered` event does not
   fire again and its bounding box is unchanged (C25).
4. The block's computed `white-space` keeps line breaks and its `overflow-x` scrolls; its colours differ
   between light and dark appearance (C23).
5. With a stubbed clipboard, Copy writes exactly the snippet and the live region reads Copied; with the
   clipboard removed, Copy selects the block's text (C24).
6. Activating the button again hides the block and restores `aria-expanded="false"`.
7. `packGallery.source(id)` resolves `null` for a swiftui-only example while `base` is selected (C26).

A unit test of the snippet builder (pure function, both a core and a pack-specific entry) runs under
`npm test` without a browser.

**R-WEB-004.TC-9 — Published gallery**

Run by the Pages workflow after the site is assembled (`typescript/tests/browser/published.spec.mjs`,
pointed at a static file server over the assembled `public/` folder through `GALLERY_URL`):

1. `/gallery/` redirects to `/gallery/pages/index.html` (the home page, R-WEB-006); its gallery link
   opens `/gallery/pages/packs.html`, and `packGallery.state` becomes `ready`.
2. `renderAll()` for `base` and for `swiftui` on iOS and on macOS (Elements and Examples) resolves with no error
   diagnostic and no mockup without rendered content.
3. No request fails, and every request URL starts with the server's `/gallery/`.
4. The assembled `public/gallery/` holds `pages/index.html`, `pages/packs.html`, `dist/mockitdown.js`,
   `dist/shared/manifest.json`, `shared/reference/index.json` and `shared/patterns/index.json`.
5. The header tabs of `/definition/` (the first page of the documentation site, which has no page at
   `/`: the published root only redirects to `/demos/`) and of `/demos/` (example site) read User guide,
   Designer, Gallery, History, Definition, Specification, Implementation, Reference; both Designer tabs link to
   `/designer/`, both Gallery tabs to `/gallery/` and both History tabs to `/demos/history/` (R-PACK-012.C6).

The workflow fails, and nothing is deployed, when the test fails.

**R-WEB-004.TC-M1 — Manual review**

TC-M: open `npm run serve` → Pack gallery, step through the groups, compare a few packs with the example site's Reference pages.

**Realizes.** F-18

| | Statement |
|---|---|
| C1 | The pack gallery page `pages/packs.html` MUST have a master-detail layout: a side panel listing every shipped, non-hidden pack, or one entry per platform of a pack that names platforms (R-PACK-047.C7), grouped and ordered as the example site's Reference menu (R-PACK-012.C5), and a main area showing the selected entry. |
| C2 | Selecting a pack MUST show, for each element the pack offers (its own first, then the inherited core vocabulary; on a platform's entry the elements available on that platform, those of no other platform before both), a `mockitdown-mockup` of the element's sample with the element's name, role, positional arguments, defaults, variants and `doc` line, from `shared/reference/<pack>.json`. |
| C3 | The Examples tab (C16) MUST show the design patterns of `shared/patterns/` rendered in the selected pack: at least sign-in form, list and detail, settings, dashboard with charts, data table with toolbar and filters, and wizard or multi-step form. |
| C4 | Each design pattern MUST be written in the core vocabulary and render in every shipped pack without an error diagnostic. |
| C5 | The selected pack MUST be reflected in the URL fragment (`#pack=<id>`, for a pack with platforms `#pack=<id>&platform=<id>`, R-PACK-047.C8) so a pack and its platform can be linked and reloaded. |
| C6 | The page MUST offer light and dark appearance and a filter on element name. |
| C7 | The side panel MUST collapse into a menu on windows narrower than 720 CSS pixels. |
| C8 | `shared/patterns/index.json` MUST list the design patterns in display order as `{"patterns": [{"id", "title", "file"}, …]}`, each `file` a `.mockitdown` source in `shared/patterns/` that imports no module, so that the gallery chooses the pack. |
| C9 | The gallery MUST render each element sample with `device="fit"`, and each design pattern with the device and chrome its index entry names (C14), else with the selected pack's default device and chrome; on a platform's entry every mockup MUST carry that `platform`, and a device the platform does not have MUST give way to the one R-PACK-047.C7 names. |
| C10 | The gallery SHOULD create a card's `mockitdown-mockup` only when the card comes near the viewport. |
| C11 | The gallery MUST expose `window.packGallery` with `state` (`ready` once the side panel and the first pack are shown), `select(id, platform)` (the platform optional) and `renderAll()`, which creates every mockup of the selected entry, waits for each one's `rendered`, and resolves with the pack, the platform (`null` for a pack without platforms), its element names, its pattern ids, the number of mockups, those without rendered content and the error diagnostics. |
| C12 | An unknown or missing `#pack=` fragment MUST select the first entry of the side panel. |
| C13 | Each element card MUST show its sample and its variants sample at their natural `fit` size (R-DEV-008.C1); a mockup wider than its card MUST scroll horizontally within the card rather than be squeezed or scaled. |
| C14 | An entry of `shared/patterns/index.json` MAY carry `packs` (pack ids; the pattern is shown only for those packs and MAY import their module), `device`, `chrome`, `menubar`, `app` and `windowed`, passed to the `mockitdown-mockup` as the attributes of the same name (R-WEB-002.C3); for `swiftui` the gallery MUST show at least, on its iOS and iPadOS entry, an iPhone app (TabView with a NavigationStack list and detail) and an iPad app (three-column NavigationSplitView) and, on its macOS entry, a Mac app (NavigationSplitView with toolbar, `.commands` and `menubar` naming an open menu). |
| C15 | The browser tests MUST fail, for any pack, when two captioned variant cells of an element card intersect, when a `fit` frame is narrower than its content's scroll width, or when a presentation surface of an element sample is smaller than 200 × 80 points (a toast: than its text). |
| C16 | The main area MUST show the selected pack's facts, on a platform's entry the platform's name, id, version (the SDK it imitates), device forms, default device with its chrome, and group, above two tabs, Elements and Examples, with exactly one tab's content shown; Elements (the element cards and the name filter) MUST be the default. |
| C17 | The selected tab MUST be reflected in the fragment as `#pack=<id>&tab=elements&#124;examples`, after `platform=<id>` for a pack with platforms, kept when another entry is selected, and restored on reload; an unknown tab MUST select Elements. |
| C18 | `window.packGallery` MUST also offer `tab(name)`, which selects a tab and resolves when its content is shown; `renderAll()` MUST render both tabs' mockups. |
| C19 | `shared/patterns/` MUST hold, in addition to the six patterns of C3, at least these complex layouts in the core vocabulary: a three-pane mail client (folder sidebar, message list, reading pane), an admin console (sidebar navigation, header with search and avatar, KPI cards, chart and table), a kanban board (columns of cards), a chat application (conversation list, message thread with bubbles, composer), a product page (gallery, details, options, purchase panel, reviews) and a calendar or scheduler (week grid with events and a side panel). |
| C20 | The Examples tab MUST list the examples in the order of `shared/patterns/index.json`, with an in-tab index linking to each example. |
| C21 | Each example of the Examples tab MUST have a Show source toggle button, with `aria-expanded` and `aria-controls`, that shows or hides a source block below the example's mockup; the source block MUST be hidden by default and the button's label MUST read Hide source while it is shown. |
| C22 | The source block MUST show the snippet that reproduces the example in the selected pack: a `<mockitdown-mockup>` opening tag carrying `pack`, on a platform's entry `platform`, and every attribute the gallery passes from the index entry (C14; on a platform's entry `device` is the one R-PACK-047.C7 gives, and is left out where that clause falls back on the platform's default device), in the order `pack`, `platform`, `device`, `chrome`, `menubar`, `app`, `windowed`, then a `<script type="text/mockitdown">` child (R-WEB-002) holding the pattern file's text unchanged (its indentation and line breaks kept, without a trailing newline), then the closing tags; the gallery-only attributes `caption`, `label` and `appearance` MUST NOT appear. |
| C23 | The source block MUST be monospaced, keep its line breaks, scroll horizontally rather than wrap, and follow the page's light or dark appearance. |
| C24 | The source block MUST have a Copy button that writes the snippet to the clipboard and announces Copied through a polite live region; where the clipboard is unavailable or refuses the write it MUST select the snippet's text instead. |
| C25 | Showing or hiding an example's source MUST NOT re-create, re-render or resize that example's mockup. |
| C26 | `window.packGallery` MUST offer `source(patternId)`, which resolves with the snippet of C22 for that example in the selected entry, or `null` when the selected entry does not show that example. |
| V1 | The browser tests select every entry of the side panel and fail on any error diagnostic, any mockup without rendered content, or any pattern missing. |
| C27 | The Pages workflow `.github/workflows/pages.yml`, on both branches, MUST install the TypeScript package's development dependencies with `npm ci`, build it with `npm run build` in `typescript/` of `main`, and publish the pack gallery at `/gallery/` of the site. |
| C28 | The published `/gallery/` MUST reproduce the development server's URL layout (R-WEB-003.C5): `gallery/pages/` holding the files of `typescript/pages/`, `gallery/dist/` the built package, and `gallery/shared/` the `reference/` and `patterns/` folders of `shared/`, so that every test page works unchanged as static files. |
| C29 | `/gallery/index.html` MUST redirect to `pages/index.html`, the gallery home page (R-WEB-006), with a meta refresh and a link. |
| C30 | Every request a published test page makes MUST be for a file under `/gallery/`. |
| C31 | The Pages workflow MUST serve the assembled site with a static file server before uploading it, open `/gallery/` in Chromium, and fail when the gallery does not reach `packGallery.state` `ready`, when `renderAll()` for `base` or for `swiftui` on iOS or macOS reports an error diagnostic or a mockup without rendered content, or when a request fails. |
| C32 | A `#pack=<id>` naming a pack listed under `hidden` in `shared/reference/index.json` (R-PACK-010.C2) MUST select that pack and show its facts and both tabs as for any pack, while the side panel lists no hidden pack and marks none of its entries as selected; `window.packGallery.select(id)` and `renderAll()` MUST accept a hidden pack. |
| C33 | The Examples tab MUST show the examples whose index entry names the selected pack (C14), on a platform's entry those of them whose device is one of the platform's, before the shared examples, which a platform may not offer (R-PACK-047.C7), each group in the order of `shared/patterns/index.json` (C20), so that a pack's own system examples come first. |
| C34 | The Examples tab MUST show, for a pack an entry's `variants` names, that variant file in place of the entry's pattern, and MUST NOT list an entry whose `omit` names the selected pack (R-PACK-031.C6). |
| C35 | The pack's facts MUST show the pack's `trademarks` notice (R-PACK-008.C11) when it declares one, and nothing in its place when it does not. |

---

### R-WEB-005 — Web test suites

**Requires:** R-WEB-003

One command for the web variant's tests, as the Python variant has `unittest discover`.

The browser tests live in `typescript/tests/browser/*.spec.mjs` and the configuration in
`typescript/playwright.config.mjs` (plain JavaScript, so neither needs type declarations). The CI
workflow is `.github/workflows/ci.yml`, with one job per variant; it publishes nothing, so it does not
overlap `pages.yml` and `release.yml`.

No pack bundles its font, so a mockup is drawn in the reader's own. On the CI runner, as on many Linux systems, that is
DejaVu Sans, about a tenth wider than the fonts of macOS and Windows; four tests that passed on a Mac failed there
(#158). C7's second run finds such a fault before it is pushed.

The tests over every pack first only set the machine's own letters .06em apart. On a Mac that is still narrower than DejaVu
Sans without any spacing, so a figure past its card passed there and failed on the runner, where the same spacing came on top
of the wider letters (#220). They now use the wide letters too, and keep the spacing as a margin.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items ADR-20, R-WEB-003 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-WEB-005.TC-1 — Browser smoke test**

Automated by `typescript/tests/browser/core.spec.mjs` (Playwright, started by `npm test`): the index
links `pages/core.html`; the page loads `dist/shared/` with `loadAssetsFromUrl`, renders a SwiftUI
mockup styled by its pack stylesheet with no failed request, page error or diagnostic; an edited
source with a syntax error reports it, and a corrected one renders in the MUI pack.

**R-WEB-005.TC-2 — The examples in a Linux reader's letters**

Automated by the tests "TC-2: android …" of `typescript/tests/browser/modern-packs-android.spec.mjs`, "TC-2: kde-plasma …" of
`modern-packs-plasma.spec.mjs` and "TC-1: swiftui keeps the stepper …" of `modern-packs-apple.spec.mjs`, the second "TC-1: atlassian …" of `web-packs.spec.mjs`, "TC-2: win95 …" of
`retro-win95.spec.mjs` and "TC-1: wince shows applications running …" of `retro-wince.spec.mjs`, each run twice: as it is, and, with its title ending "in a Linux
reader's wider letters", with the pack's first family (`Roboto`, `Noto Sans`, `-apple-system`, `Atlassian Sans`, `MS Sans Serif`, `Tahoma`) declared by
`tests/browser/wide-fonts.mjs` as a `FontFace` from the local DejaVu Sans or Verdana, regular and bold. Every check of the
first run holds in the second. Without the rules of R-PACK-008.C40 and C42 on wider fonts the second run fails on macOS:
Calendar's icon lies 1.9 pixels right of the hotseat's, and the last text of Kate's status bar ends 24 pixels past its window. Without those of
R-PACK-014.C15 and R-PACK-028.C7 and C8 the buttons of the iPad's Servings stepper end 6 pixels past their card's edge, the
input-panel button of Pocket Word 15 pixels past the command bar, and the second button of `sign-in` 25 pixels past its column.

The tests over every pack, "TC-2: … (R-PACK-008 C45 to C47)" of `shared-examples.spec.mjs` for `calendar`, `list-detail`,
`wizard`, `admin-console`, `data-table` and `dashboard`, draw each example a second time with `allWide` and `window.widen` of
`wide-fonts.mjs`: every family in those letters but a stack that ends in a fixed-width or serif one, and .06em between the
letters. Without the rules of R-PACK-008.C49 this run fails on macOS as it did on Linux: "1,284" of `dashboard` ends up to 6
pixels past its card in twelve packs, among them `carbon`, `gtk`, `android`, `flutter`, `slds` and `atlassian`.

**R-WEB-005.TC-3 — Test commands**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C4: `typescript/tests/unit/package.test.ts` (the `npm test` script runs the `chromium` project).

**R-WEB-005.TC-4 — The CI workflow**

Automated by "R-WEB-005 TC-4: the CI workflow runs Node 22 with Playwright's Chromium and Python with Zensical" in `typescript/tests/unit/clause-gaps.test.ts` and by `PackAndWorkflowFileTests.test_the_ci_workflow_runs_node_22_with_chromium_and_python_with_zensical` in `python/tests/test_clause_gaps.py`, which read `.github/workflows/ci.yml`.

**R-WEB-005.TC-M1 — CI runs both suites**

Manual: a push shows the Python and the TypeScript jobs in the CI workflow run.

**Realizes.** F-18

| | Statement |
|---|---|
| C1 | `npm test` MUST build the package, run the unit tests with `node --test` and the browser tests with Playwright. |
| C2 | The Playwright configuration MUST start the development server itself and run the browser tests in Chromium; Firefox and WebKit MUST be selectable by project name. |
| C3 | The repository's CI workflow MUST run the Python and the TypeScript test suites on every push and pull request. |
| C4 | `npm test` MUST run the browser tests in the `chromium` project only, so that it needs no other browser installed. |
| C5 | The CI workflow MUST run the TypeScript suite on Node 22 with the Chromium of Playwright, and the Python suite with Zensical installed so that the example site's real build runs. |
| C6 | The browser tests MUST include a smoke test that loads a test page, loads the shared assets as a browser host does, renders a mockup through the core and fails on any failed request, page error or error diagnostic. |
| C7 | The browser tests that measure the pack's own examples of `android`, `kde-plasma`, `win95` and `atlassian` (R-PACK-008.C26, C40, C42, R-PACK-035.C10), the running applications of `wince` with the shared `sign-in` (R-PACK-028.C7, C8, C11) and the cards of `swiftui`'s iPad and iPhone examples (R-PACK-014.C15, C16) MUST also run in wider letters, and so MUST those that measure the shared examples in every pack where a width depends on the text (R-PACK-008.C45 to C47); wider letters show on any machine what a Linux reader sees: the family the pack names first, or in a test over every pack each family but the fixed-width and serif ones, drawn in DejaVu Sans, which Chromium takes for `system-ui` on the CI runner, or in Verdana, nearly as wide, where DejaVu Sans is not installed. Spacing the machine's own letters MUST NOT stand in for them. The run MUST be skipped, not passed, where neither font is installed. |
| V1 | `npm test` from a clean checkout after `npm ci` and `npx playwright install chromium` passes. |

---

### R-WEB-006 — Gallery home page

**Requires:** R-WEB-004, R-PACK-010

**Requirement.** The gallery's address opens a short home page rather than the pack gallery itself. It
explains the gallery, names the renderer, shows how to use the library in a project, links to the
releases, and ends with links to the science-fiction easter eggs.

**Rationale.** SRC-18#gallery: a reader arriving from the documentation's Gallery tab needs to know what
they are looking at and how to use what they see; the easter eggs are rewards for readers who read to
the end, so their links sit at the end of the page, generated from the index so the page never falls
behind the packs.

A missing reference file or an empty `hidden` list degrades the section rather than the page (C10, C11).

Installing (C4) follows `typescript/README.md`: no TypeScript release has been made, so the page sends the reader to the build and names a release only as the same archive, where one is listed (#221).

**Verification.** TC-1.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-WEB-006.TC-1 — Home page content, links and easter eggs**

Browser test `typescript/tests/browser/gallery-home.spec.mjs` (IT-45) against the development server, and
step 1 of R-WEB-004.TC-9 against the published copy:

1. `/pages/index.html` loads with no failed request and no console error; the assembled gallery holds
   `pages/index.html`, `pages/index.js` and `pages/index.css` (C1).
2. The page text contains the phrases "pack gallery", "TypeScript renderer", `mockitdown-mockup` and
   `pip install mockitdown` (C2, C3).
3. A code block contains `loadAssetsFromUrl`, `<mockitdown-mockup pack=` and
   `<script type="text/mockitdown">`, and has at most fifteen lines; the usage section names
   `npm run build`, `npm pack`, `npm install` and `ts-vX.Y.Z`, and does not tell the reader to download
   an archive attached to a release; a link's `href` is
   `https://github.com/bbogovich/mockitdown/releases` and another's ends with `typescript/README.md`
   (C4, C5).
4. Links to `packs.html`, `../../definition/` and `../../demos/` exist; following `packs.html` reaches
   `packGallery.state` `ready` (C6).
5. The easter-egg section is the last section and holds exactly one link per id of `hidden` in
   `shared/reference/index.json`, labelled with the pack's name; following each opens the gallery with
   that pack selected and its elements shown (C7).
6. With the gallery's appearance set to dark, the home page's `color-scheme` is dark; with no choice
   and an emulated dark system scheme it is dark too; every request URL stays under the served root
   (C8).
7. With `shared/reference/index.json` answered by HTTP 404 (`page.route`), the page still shows its text
   and gallery link and the sentence that the easter eggs could not be loaded (C9).
8. With the first hidden pack's reference file answered by HTTP 404, its link is labelled with its id and
   the others with their names; with `index.json` answered with an empty `hidden`, the section holds no
   link and the sentence that there are none (C10, C11).

**Realizes.** F-18

| | Statement |
|---|---|
| C1 | `typescript/pages/index.html` (with its script `index.js` and stylesheet `index.css` beside it) MUST be the gallery home page; the published `/gallery/index.html` redirects to it (R-WEB-004.C29), and the development server serves it at `/pages/index.html`. |
| C2 | The home page MUST say what the gallery is for: reviewing every shipped pack's elements and design examples as the web components render them, and serving as the end-to-end test page of the TypeScript variant. |
| C3 | The home page MUST say that every mockup in the gallery is rendered in the browser by the TypeScript renderer through the `mockitdown-mockup` web component, and that Markdown sites use the Python package (`pip install mockitdown`) instead. |
| C4 | The home page MUST give a short note on using the TypeScript library in a project: installing it as the archive `npm pack` writes from a build of the repository, with a GitHub release (R-WEB-007, a tag `ts-vX.Y.Z`) named as the same archive only where the releases page lists one, loading the shared assets with `loadAssetsFromUrl`, and a `<mockitdown-mockup pack="…">` element holding a `<script type="text/mockitdown">` child, shown as a code block of at most fifteen lines. |
| C5 | The home page MUST link to the project's GitHub releases page, `https://github.com/bbogovich/mockitdown/releases`, and to the TypeScript package's README on GitHub. |
| C6 | The home page MUST link prominently to the pack gallery (`packs.html`), and to the documentation site (`../../definition/`) and the example site (`../../demos/`). |
| C7 | Below the other sections, the home page MUST have an easter-egg section with one link per pack listed under `hidden` in `shared/reference/index.json`, read at load time, each to `packs.html#pack=<id>` and labelled with the pack's name from its reference file, so that a new hidden pack is linked without editing the page. |
| C8 | The home page MUST follow the light or dark appearance chosen in the pack gallery (the same `localStorage` key) and, without a choice, the system's; it MUST use no framework and no script or stylesheet from outside `/gallery/` (R-WEB-004.C30). |
| C9 | When `shared/reference/index.json` cannot be loaded, the home page MUST still show its text and the gallery link, and show in place of the easter-egg links a sentence saying they could not be loaded. |
| C10 | When a hidden pack's `shared/reference/<id>.json` cannot be loaded, the home page MUST still link that pack, labelled with its id. |
| C11 | When `hidden` in `shared/reference/index.json` is missing or empty, the home page MUST show in place of the easter-egg links a sentence saying there are none. |
| V1 | The browser test opens the home page and fails when a required section or link is missing, or when an easter-egg link does not open its pack in the gallery. |

---

### R-WEB-008 — Designer demo and help pages

**Requires:** R-TOOL-003, R-WEB-003, R-WEB-004

The designer demo is the published face of the design tools (F-22): `pages/designer-demo.html` runs
the complete `mockitdown-designer` on a sample document chosen to show sections, several packs, a
reusable component, data-driven lists and a form. The visitor's work stays in their own browser
(`localStorage`, never a server), with Open, Save and Reset in the top bar. The help page walks through
every part of the tools; its command table is checked against the session's own command list, so it
cannot fall behind the commands. It is written for someone who has never used the tools, opens
with an annotated screenshot of the designer's parts, and shows the Commands menu, its inline prompt, the template
picker and a gallery drag as screenshots of the demo. The Pages workflow assembles both pages at `/designer/` exactly as it
assembles the gallery at `/gallery/`.

The sample, "Trailhead", has two sections: "Phone app" holds a sign-in form ("Sign in") and a list of
trails built with `ForEach` over a `let` of tuples ("Trails"), both in `swiftui` on a phone; "Web
console" holds a dashboard whose `StatTile` struct is used three times ("Dashboard", `mui`) and a
settings page in the default pack ("Team settings", `base`). It opens at 35 % so that both sections are
in view. Saving waits 300 ms after the last change, so a burst of edits is written once.

**R-WEB-008.TC-1 — The demo page on the development server**

Browser tests (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-1 steps 1, 2, 6", "TC-1 step 3",
"TC-1 step 4" and "TC-1 step 5") on `pages/designer-demo.html`, expected values written by hand:

1. The designer's `rendered` resolves; the document has at least four mockups, two sections and two
   packs, a `struct` used twice, a `ForEach` and a form; the active mockup has no error diagnostic; the
   designer's box ends at the bottom of the viewport at 1280 × 720 and at 800 × 600 (C1, C2).
2. No request leaves the served folders and no script comes from another origin (C8).
3. Delete the selected element, wait 600 ms, reload: the element is still gone; the stored text equals
   `writeDesign(designer.toJSON())`; a stored text that is not JSON opens the sample instead (C3).
4. With `localStorage` throwing on access (an init script), the page opens the sample without an error
   (C3).
5. Save downloads `design.mkdesign`, whose text equals the stored document; Reset, dismissing the
   dialog, changes nothing, and confirming it opens the sample and clears the key; Open with the saved
   file restores the edited document and stores it; Open with a file of invalid JSON shows the file's
   name and the reason in the `alert` and keeps the document, and a file that opens clears it (C3, C4).
6. The designer's `help-href` is `designer-help.html` (C5).
7. New Mockup offers Blank and the twelve shared patterns of `shared/patterns/index.json`, read from the
   served folder (C12; `typescript/tests/browser/templates.spec.mjs`, "TC-1 step 2").

**R-WEB-008.TC-2 — The help page and its command table**

Browser test (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-2") on `pages/designer-help.html`:
the page loads `chrome.css` and has a link to `designer-demo.html`; its sections with an `id` are, in order,
the fifteen ids of C6 (`parts` … `saving`, written by hand in the test), each with an `h2`; its command table's
rows (`#commands tbody tr`, `data-command` the name) equal, in order, the label and shortcut of
every entry of a `DesignSession`'s `commands` ("—" where there is none); the page makes no request
outside the served folders, and every image has loaded and has an `alt` text (C11). Pressing Help in the demo opens the help page, and following its link back
shows the visitor's edit made before (C6, C7, C8, C11).

**R-WEB-008.TC-3 — Published at /designer/**

1. A unit test of the assemble script (`typescript/tests/unit/assemble-gallery.test.ts` or beside it)
   assembles into a temporary folder and finds `index.html` redirecting to `pages/designer-demo.html`,
   `pages/designer-demo.html`, `pages/designer-help.html`, `pages/designer-demo.mkdesign` and
   `dist/mockitdown.js` (C9).
2. A unit test reads `.github/workflows/pages.yml` and finds the designer assembled into
   `public/designer` after `npm run build` (C9).
3. The published-site check (`playwright.published.config.mjs`) opens `/designer/`, waits for
   `rendered`, and fails on a failed request, an error diagnostic or a help page that does not load;
   run by the Pages workflow on the push of the issue (C10).

**Realizes.** F-22

| | Statement |
|---|---|
| C1 | The TypeScript project MUST include the designer demo page `pages/designer-demo.html`, which opens a `mockitdown-designer` on the sample design document `pages/designer-demo.mkdesign`, below a top bar using `pages/chrome.css`, the designer filling the rest of the window's height (`100dvh` less the bar) at every window width. |
| C2 | The sample `pages/designer-demo.mkdesign` MUST hold at least four mockups in at least two sections, in at least two packs, among them a `struct` component used in two places, a `ForEach` over data and a form with text fields and a button, and MUST open with no error diagnostic; it is separate from the test sample `pages/designer-sample.mkdesign` (R-TOOL-003.C14), which stays unchanged. |
| C3 | The demo MUST save `writeDesign(designer.toJSON())` to `localStorage` under the key `mockitdown.designer-demo` within 500 ms after each `mockitdown-change`, at once after Open opens a file, and when the page is hidden with a save pending; on load it MUST open the stored document when there is one and it opens without throwing, else the sample; every storage access MUST be guarded so that the demo works, without keeping edits, when storage is unavailable. |
| C4 | The top bar MUST hold the buttons Open, Save and Reset: Open MUST read a file chosen in a file field accepting `.mkdesign` and `.json` and open it, showing the reason in an element with `role="alert"` in the bar and keeping the current document when it does not open; Save MUST download the current document as `design.mkdesign`; Reset MUST, after the visitor confirms, remove the stored document and open the sample. |
| C5 | The demo MUST set the designer's `help-href` (R-TOOL-003.C18) to `designer-help.html`. |
| C6 | The TypeScript project MUST include the help page `pages/designer-help.html`, using `pages/chrome.css`, with a link back to the demo and one section, each with an `id` and an `h2`, in this order, for: the designer's parts, the panels' resizers and the split between the outline and the gallery (`parts`); the canvas, its panning, zooming and minimap (`canvas`); mockups and frames, the Add button and the template picker, new, duplicate, delete, rename, move (`mockups`); sections, new, delete, rename, move, resize, the current section (`sections`); selecting, by click, range and toggle selection, the outline and the breadcrumb (`selecting`); editing in the inspector, its arguments, variant and state, modifiers, identity and the mockup's options (`inspector`); editing the structure, delete, duplicate, cut, copy, paste, move, wrap, unwrap, convert and extract (`editing`); adding elements from the gallery, search, Add, dragging onto the canvas or the outline, the first-text field (`gallery`); the Commands menu and the right-click menu with their inline prompt, R-TOOL-003.C19-C22 (`commands-menu`); commands and shortcuts (`commands`); undo and redo (`undo`); Preview (`preview`); the code view (`code-view`); diagnostics (`diagnostics`); and saving work, the browser keeping edits, Save, Open, Reset (`saving`). |
| C7 | The commands section of the help page MUST hold a table with one row per entry of the designer session's `commands`, in that order, giving its label and its shortcut as the session reports it ("—" for none). |
| C8 | The demo and help pages MUST make no request outside the folder that holds them and the built package beside it, and load no third-party script. |
| C9 | The Pages workflow MUST publish the demo at `/designer/` in the development server's layout (`designer/pages/`, `designer/dist/`, `designer/shared/`), assembled by `scripts/assemble-gallery.mjs` (or a script beside it) after `npm run build`, with `/designer/index.html` redirecting to `pages/designer-demo.html` by a meta refresh and a link. |
| C10 | The published-site check of the Pages workflow (R-WEB-004.C31) MUST also open `/designer/`, and fail when the designer's `rendered` does not resolve, when a request fails, when the active mockup has an error diagnostic, or when `designer-help.html` does not load. |
| C11 | The help page MAY illustrate its topics with screenshots of the demo kept in `pages/help/`, each image with an `alt` text. |
| V1 | Opening `/designer/` on the published site shows the sample in the designer; dragging a card onto a mockup, reloading, and finding the card still there; pressing Help and coming back finds it too. |
| C12 | The demo's `mockitdown-designer` MUST set `templates-href` to the published patterns index (`../shared/patterns/index.json` from `pages/`), so that its template picker (R-TOOL-015) offers the gallery's example patterns, served from the same folder as the demo (C8). |
