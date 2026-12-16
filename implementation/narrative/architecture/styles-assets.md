---
title: Styles and assets
impl_version: 0.3.204
status: draft
updated: 2026-12-16
page_id: IMPL.STYLE
---

# Styles and assets

Realizes **A-STYLE-1** (stylesheet assembly), **A-ASSET-1** (asset resolver) and **A-ASSET-2**
(icon set); requirements R-PACK-006, R-APP-002, R-DEV-003, R-DEV-004, R-DEV-006, R-MDX-004,
R-ASSET-001 – R-ASSET-005.

## Stylesheet assembly — `styles.py`, `page.css`

`stylesheet(pack_ids, registry, minify=True)` concatenates `page.css` and, for each requested pack's
lineage (root first, each pack once), `pack_css(pack)` then `token_css(pack)`, and minifies with
`minify_css` (comment removal and whitespace collapsing — no dependency).

- `scale_px(css)` rewrites `N px` with |N| > 1 to `calc(N * var(--u))` (regex `_PX`, which skips
  numbers inside identifiers and hex colours) — R-DEV-004.
- `token_css(pack)` emits the four appearance rule sets (R-APP-002); `_decls` drops unsafe token
  names and values.
- `_pack_css_cached(directory, mtime, id)` caches scaled pack CSS by modification time.

`page.css` (unscaled) holds the figure and cell layout, the frame unit
(`--u: min(1px, calc(100cqw / var(--mkd-w, 1280)))`), `fit` mode, host-typography isolation, the
caption, the error box, the Elements table and the source disclosure.

The frame is `box-sizing: border-box` at the device size, so a border would be taken from the
screen. A frame with chrome `none` therefore has no border: `base` draws `outline: 1px solid
var(--mkd-border)` (`.mkd-frame:where([data-chrome="none"])`), and every pack with a bezel draws it as
an outline with its box-shadow spread by the same width — `amiga` and `gsos` 6 points, `nls` 12 and
`phosphor` 10 (their corner radius lowered by the width, so the outer corner is unchanged), `macos9`,
`nextstep`, `hologram` and `xerox-star` 1, the `lisa` dialog 3, and the `mac-1bit` partial (`lisa`,
`mac-classic`) 1 with its 3-point dark ring as a 4-point shadow (R-DEV-001.C4, #105). The client
width and height of every such frame equal its device size (IT-35).

Isolation (R-DEV-006) has three parts. `.mkd-frame` sets every inherited text property no pack sets
on it (letter and word spacing, text transform, indent, shadow, font style and weight, white space,
word break), so nothing reaches the frame from the theme's `.md-typeset`. `.mkd-frame :where(div,
span, …, code, kbd, i)` resets margins, padding, borders, font, colour, background, maximum width and
box shadow at the lowest specificity, so every pack rule overrides it. A theme's element rules
(`.md-typeset kbd`, specificity 0,1,1) outrank that reset; packs set the properties they draw by
class, and `.mkd-figure .mkd-frame kbd { box-shadow: none }` (0,2,1) removes the key shadow Zensical
adds, below every scoped pack rule (0,3,0). `typescript/tests/browser/devices.spec.mjs` compares a
mockup on a bare page and inside Zensical's stylesheet (IT-35).

## Asset resolver — `assets.py`

`AssetResolver(search_paths, base_dir, diagnostics, embed=, max_bytes=)`; `resolve(ref, loc)`
classifies the reference (`_REMOTE`, `_DATA`, other schemes), finds local files with `_find`
(query and fragment stripped; resolved path must be inside a root), and returns a base64 `data:`
URI (MIME from `_MIME`, then `mimetypes`), the reference as written (embedding off, or over the
cap), or `None` with a warning. Results are cached per resolver (one rendering).

## Icons — `icons.py`

- `ICONS`: ~120 original 24×24 line glyphs (SVG path bodies), loaded from the packaged
  `icons.json` (`glyphs`).
- `ALIASES`: ~400 names from SF Symbols, Material Symbols, Fluent UI System Icons and SAP icons
  mapped to glyphs (`aliases` in `icons.json`).

The table is written only in `shared/icons/icons.json` (R-REPO-002.C3) and copied into the package
at build time; `page.css` likewise lives in `shared/css/page.css`.
- `normalize(name)` (`ChevronRight24Regular` → `chevron.right`, `sap-icon://x` → `x`),
  `resolve(name)` (exact, alias, normalised, suffix-stripped, head segment), `svg(name, cls)` →
  `(markup, found)`; the renderer applies the pack's `icons` map first and warns when not found.

Adding an icon: draw a 24×24 stroke glyph (round caps/joins, `currentColor`), add it to `glyphs` in
`shared/icons/icons.json`, and add `aliases` for the framework names that should reach it.


`questionmark` is the mark alone, without a circle (`questionmark.circle` has one), and also the placeholder of an unknown name
(R-ASSET-005.C5). `drop` and `drop.fill` are glyphs of the `swiftui` pack (`glyphs` in its `pack.json`, 16×16, inherited by
`catalyst`), not of this table: a name added here is one every pack with artwork of its own must draw too (`atlassian`, `chakra`,
`fluent-web`, `ionic`, `mantine` and `slds` check it in their tests). In the other packs the name stays unknown, or a word.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Page written |
| 0.3.2 | 2026-11-25 | Icon table and page.css in shared/ (#1) |
| 0.3.27 | 2026-11-27 | Frame isolation: inherited text properties set on the frame, `kbd` and box shadow in the reset (R-DEV-006.C1); IT-35 (#58) |
| 0.3.83 | 2026-11-28 | A chrome-`none` frame's border is an outline outside its device size, in `base` and every pack with a bezel (R-DEV-001.C4, #105) |
| 0.3.204 | 2026-12-16 | The glyph `questionmark`; `drop` and `drop.fill` in the `swiftui` pack (#213) |
