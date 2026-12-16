---
id: R-WEB-004
title: Pack gallery test page
status: active
version: 0.26.19
rev: 24
page: WEB.2
slot: reqs
order: 2
hash: 32060c6443ae
source: [SRC-8, SRC-9, SRC-10, SRC-11, SRC-17, SRC-18, SRC-22, SRC-23]
realizes: [F-18]
requires: [R-WEB-002, R-WEB-003, R-REPO-003]
refs: [R-DEV-008, R-PACK-008, R-PACK-010, R-PACK-012, R-PACK-031, R-PACK-047, R-WEB-002, R-WEB-003, R-WEB-006]
---

C1: The pack gallery page `pages/packs.html` MUST have a master-detail layout: a side panel listing every shipped, non-hidden pack, or one entry per platform of a pack that names platforms (R-PACK-047.C7), grouped and ordered as the example site's Reference menu (R-PACK-012.C5), and a main area showing the selected entry.
C2: Selecting a pack MUST show, for each element the pack offers (its own first, then the inherited core vocabulary; on a platform's entry the elements available on that platform, those of no other platform before both), a `mockitdown-mockup` of the element's sample with the element's name, role, positional arguments, defaults, variants and `doc` line, from `shared/reference/<pack>.json`.
C3: The Examples tab (C16) MUST show the design patterns of `shared/patterns/` rendered in the selected pack: at least sign-in form, list and detail, settings, dashboard with charts, data table with toolbar and filters, and wizard or multi-step form.
C4: Each design pattern MUST be written in the core vocabulary and render in every shipped pack without an error diagnostic.
C5: The selected pack MUST be reflected in the URL fragment (`#pack=<id>`, for a pack with platforms `#pack=<id>&platform=<id>`, R-PACK-047.C8) so a pack and its platform can be linked and reloaded.
C6: The page MUST offer light and dark appearance and a filter on element name.
C7: The side panel MUST collapse into a menu on windows narrower than 720 CSS pixels.
C8: `shared/patterns/index.json` MUST list the design patterns in display order as `{"patterns": [{"id", "title", "file"}, …]}`, each `file` a `.mockitdown` source in `shared/patterns/` that imports no module, so that the gallery chooses the pack.
C9: The gallery MUST render each element sample with `device="fit"`, and each design pattern with the device and chrome its index entry names (C14), else with the selected pack's default device and chrome; on a platform's entry every mockup MUST carry that `platform`, and a device the platform does not have MUST give way to the one R-PACK-047.C7 names.
C10: The gallery SHOULD create a card's `mockitdown-mockup` only when the card comes near the viewport.
C11: The gallery MUST expose `window.packGallery` with `state` (`ready` once the side panel and the first pack are shown), `select(id, platform)` (the platform optional) and `renderAll()`, which creates every mockup of the selected entry, waits for each one's `rendered`, and resolves with the pack, the platform (`null` for a pack without platforms), its element names, its pattern ids, the number of mockups, those without rendered content and the error diagnostics.
C12: An unknown or missing `#pack=` fragment MUST select the first entry of the side panel.
C13: Each element card MUST show its sample and its variants sample at their natural `fit` size (R-DEV-008.C1); a mockup wider than its card MUST scroll horizontally within the card rather than be squeezed or scaled.
C14: An entry of `shared/patterns/index.json` MAY carry `packs` (pack ids; the pattern is shown only for those packs and MAY import their module), `device`, `chrome`, `menubar`, `app` and `windowed`, passed to the `mockitdown-mockup` as the attributes of the same name (R-WEB-002.C3); for `swiftui` the gallery MUST show at least, on its iOS and iPadOS entry, an iPhone app (TabView with a NavigationStack list and detail) and an iPad app (three-column NavigationSplitView) and, on its macOS entry, a Mac app (NavigationSplitView with toolbar, `.commands` and `menubar` naming an open menu).
C15: The browser tests MUST fail, for any pack, when two captioned variant cells of an element card intersect, when a `fit` frame is narrower than its content's scroll width, or when a presentation surface of an element sample is smaller than 200 × 80 points (a toast: than its text).
C16: The main area MUST show the selected pack's facts, on a platform's entry the platform's name, id, version (the SDK it imitates), device forms, default device with its chrome, and group, above two tabs, Elements and Examples, with exactly one tab's content shown; Elements (the element cards and the name filter) MUST be the default.
C17: The selected tab MUST be reflected in the fragment as `#pack=<id>&tab=elements|examples`, after `platform=<id>` for a pack with platforms, kept when another entry is selected, and restored on reload; an unknown tab MUST select Elements.
C18: `window.packGallery` MUST also offer `tab(name)`, which selects a tab and resolves when its content is shown; `renderAll()` MUST render both tabs' mockups.
C19: `shared/patterns/` MUST hold, in addition to the six patterns of C3, at least these complex layouts in the core vocabulary: a three-pane mail client (folder sidebar, message list, reading pane), an admin console (sidebar navigation, header with search and avatar, KPI cards, chart and table), a kanban board (columns of cards), a chat application (conversation list, message thread with bubbles, composer), a product page (gallery, details, options, purchase panel, reviews) and a calendar or scheduler (week grid with events and a side panel).
C20: The Examples tab MUST list the examples in the order of `shared/patterns/index.json`, with an in-tab index linking to each example.
C21: Each example of the Examples tab MUST have a Show source toggle button, with `aria-expanded` and `aria-controls`, that shows or hides a source block below the example's mockup; the source block MUST be hidden by default and the button's label MUST read Hide source while it is shown.
C22: The source block MUST show the snippet that reproduces the example in the selected pack: a `<mockitdown-mockup>` opening tag carrying `pack`, on a platform's entry `platform`, and every attribute the gallery passes from the index entry (C14; on a platform's entry `device` is the one R-PACK-047.C7 gives, and is left out where that clause falls back on the platform's default device), in the order `pack`, `platform`, `device`, `chrome`, `menubar`, `app`, `windowed`, then a `<script type="text/mockitdown">` child (R-WEB-002) holding the pattern file's text unchanged (its indentation and line breaks kept, without a trailing newline), then the closing tags; the gallery-only attributes `caption`, `label` and `appearance` MUST NOT appear.
C23: The source block MUST be monospaced, keep its line breaks, scroll horizontally rather than wrap, and follow the page's light or dark appearance.
C24: The source block MUST have a Copy button that writes the snippet to the clipboard and announces Copied through a polite live region; where the clipboard is unavailable or refuses the write it MUST select the snippet's text instead.
C25: Showing or hiding an example's source MUST NOT re-create, re-render or resize that example's mockup.
C26: `window.packGallery` MUST offer `source(patternId)`, which resolves with the snippet of C22 for that example in the selected entry, or `null` when the selected entry does not show that example.
V1: The browser tests select every entry of the side panel and fail on any error diagnostic, any mockup without rendered content, or any pattern missing.
C27: The Pages workflow `.github/workflows/pages.yml`, on both branches, MUST install the TypeScript package's development dependencies with `npm ci`, build it with `npm run build` in `typescript/` of `main`, and publish the pack gallery at `/gallery/` of the site.
C28: The published `/gallery/` MUST reproduce the development server's URL layout (R-WEB-003.C5): `gallery/pages/` holding the files of `typescript/pages/`, `gallery/dist/` the built package, and `gallery/shared/` the `reference/` and `patterns/` folders of `shared/`, so that every test page works unchanged as static files.
C29: `/gallery/index.html` MUST redirect to `pages/index.html`, the gallery home page (R-WEB-006), with a meta refresh and a link.
C30: Every request a published test page makes MUST be for a file under `/gallery/`.
C31: The Pages workflow MUST serve the assembled site with a static file server before uploading it, open `/gallery/` in Chromium, and fail when the gallery does not reach `packGallery.state` `ready`, when `renderAll()` for `base` or for `swiftui` on iOS or macOS reports an error diagnostic or a mockup without rendered content, or when a request fails.
C32: A `#pack=<id>` naming a pack listed under `hidden` in `shared/reference/index.json` (R-PACK-010.C2) MUST select that pack and show its facts and both tabs as for any pack, while the side panel lists no hidden pack and marks none of its entries as selected; `window.packGallery.select(id)` and `renderAll()` MUST accept a hidden pack.
C33: The Examples tab MUST show the examples whose index entry names the selected pack (C14), on a platform's entry those of them whose device is one of the platform's, before the shared examples, which a platform may not offer (R-PACK-047.C7), each group in the order of `shared/patterns/index.json` (C20), so that a pack's own system examples come first.
C34: The Examples tab MUST show, for a pack an entry's `variants` names, that variant file in place of the entry's pattern, and MUST NOT list an entry whose `omit` names the selected pack (R-PACK-031.C6).
C35: The pack's facts MUST show the pack's `trademarks` notice (R-PACK-008.C11) when it declares one, and nothing in its place when it does not.
