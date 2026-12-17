---
title: Rendering
impl_version: 0.3.209
status: draft
updated: 2026-12-16
page_id: IMPL.REND
---

# Rendering

Realizes **A-REND-1** (HTML renderer), **A-REND-2** (figure assembly and chrome) and **A-REND-3**
(style builder); requirements R-REND-001 – R-REND-010, R-APP-001, R-APP-003, R-DEV-001, R-DEV-002,
R-DEV-005, R-DEV-008, R-DEV-009, R-DEV-010, R-REND-012, R-REND-013, R-REND-014, R-ASSET-004.

## Figure assembly — `render/__init__.py`, `render/chrome.py`

`render_screen(screen, renderer, options, diagnostics, source)`:

1. `_resolve_platform` (`resolvePlatform`) — the pack's platform the option `platform` names, or a warning (code
   `platform`) and none. `_resolve_device` — option `device` → `@Screen(device:)` → the platform's default →
   `default_device` → pack default; `fit`; `width`/`height` overrides; pack `sizes` then `options.DEVICES`.
   A `fit` figure with a platform is drawn as the platform's default form: that form is what `screen_idiom` starts
   from and what becomes `data-device` and `renderer.device`, while size and chrome stay those of `fit`. The frame
   also gets `data-platform="<id>"`, the hook for rules a stylesheet otherwise keys on the chrome, which a `fit`
   figure has not (R-PACK-047.C4).
2. Appearance (option → `@Screen` → `default_appearance`), chrome (option unless `auto` →
   `@Screen` → `pack.chrome_for(device)`), title, id, url.
3. `anchor_prefix(pack.id, source)` sets the figure's CSS anchor prefix: the first six hex digits of
   the SHA-1 of `"<pack id>\n<source>"` (R-ANN-003.C5). It used to hash `repr(screen.views)`, which
   no other variant can reproduce and which carried file paths through import locations.
   `renderer.views(screen.views)` renders the body once; `renderer.overlays` collects the
   presentation layers; `chrome.top`/`chrome.bottom` wrap the screen.
4. One `mkd-cell`/`mkd-frame` per appearance (`both` → light and dark from the same HTML), the
   caption and `elements_table` (walks `model.walk` for `.id()` modifiers).

`chrome.CHROME_KINDS` lists the kinds; each kind is a fixed markup snippet with built-in icons.

### Platform chrome (R-DEV-010)

- `windowed` (option → `@Screen(windowed:)` via `parse_bool`, default off): with `ipados` chrome the
  frame carries `data-windowed="true"` and `chrome.top` adds `.mkd-chrome--lights` (the app window's
  traffic lights) after the status bar; with any other chrome it is ignored with the warning
  "windowed needs iPadOS chrome; ignored" (code `chrome`, C10).
- `titlebar_mode(views, renderer)` (only with `macos` chrome) puts `data-titlebar` on the frame:
  `unified` when the first top-level view is a `NavigationSplitView`, a `.sidebarAdaptable` `TabView`
  or a `NavigationStack` whose content has `.navigationTitle`/`.toolbar` (found as `r_navstack` finds
  them, `_find_mod`), so the content draws the toolbar row and CSS floats the lights over it (C7);
  `toolbar` when another root carries `.navigationTitle`/`.toolbar` — `_title_toolbar` renders the
  title and the leading and trailing items (`_toolbar_items`) **before** the body, in document order,
  and `chrome.top(..., toolbar=…)` draws them in the title bar (C13); otherwise nothing (a centred
  window title).
- `chrome.bottom("ipados")` draws the home indicator (C1).

```mermaid
flowchart LR
  O["options.windowed / @Screen(windowed:)"] --> W{"chrome == ipados?"}
  W -- yes --> WA["data-windowed + .mkd-chrome--lights"]
  W -- no --> WW["warning: chrome"]
  C["chrome == macos"] --> T["titlebar_mode(root)"]
  T -- unified --> U["data-titlebar=unified<br/>root draws the toolbar row"]
  T -- toolbar --> TB["_title_toolbar → chrome.top(toolbar=…)"]
```

### The macOS menu bar — `render/menubar.py` (R-DEV-009)

- `menubar.option(value)` reads the option (`RenderOptions.menubar`, else `@Screen(menubar:)`):
  `True`/`"true"`/`""` → the bar, no menu open; `False`/`"false"` → none; any other text → the bar
  with that menu open. With chrome other than `macos` it is ignored with the warning
  "menubar needs macOS chrome" (code `chrome`, C2).
- When shown, the frame carries `data-menubar="true"` and `frame_inner` becomes
  `div.mkd-menubar` + `div.mkd-window[data-titlebar]`, the window wrapping the top chrome, the screen
  and the bottom chrome (C9). The bar is rendered **first** (document order: anchors number alike in
  both variants), then the title bar's toolbar, then the body. Without the option the markup is
  unchanged, so no other conformance case moved.
- The app name (C4): `RenderOptions.app` → `@Screen(app:)` → the title → `App`.
- `build` merges the menus: the standard menus are data — `vocabulary.MENUBAR`, the `menubar` key of
  `shared/language/vocabulary.json` (menus → entries: `"-"` separators and groups of items, each group
  at a SwiftUI placement or fixed); `.commands` is found with `_find_mod` on the root (through
  `WindowGroup`/`Group`), its `CommandGroup(replacing:|before:|after:)` edit the group at that placement
  (last `replacing` wins; `before`/`after` accumulate), `CommandMenu` (and a bare `Menu`) are inserted
  before the menu with `id: "window"`. Separators are tidied (none first, last or doubled). An unknown
  or missing placement warns and is skipped (C11).
- `view_rows` maps views to rows: `divider` → separator, `button`/`menuitem`/`link` → item (label,
  `.keyboardShortcut` → `shortcut()`: ⌃⌥⇧⌘ in that order then the key, ⌘ by default, `KEY_GLYPHS` for
  `KeyEquivalent` members, none for `.defaultAction`/`.cancelAction`; `systemImage` icon; `.disabled`),
  `toggle` → checkmark item, `menu` → submenu (chevron), `section` → header + rows, `group` → its rows.
  `keyboardShortcut` moved from the vocabulary's `ignored` list to `rendered`, and `commands` joined it,
  so both reach the renderer as modifiers.
- Outside the bar, a `menuitem` drawn by `r_menuitem` (a `CommandMenu`'s buttons in a figure of their own) shows the same
  glyphs from its `.keyboardShortcut` when it has no `shortcut:` of its own (`containers.py` / `containers.ts`, #216).
- One menu opens (C8): the first in bar order that the title names, that carries
  `.open()`/`isPresented:`, or that holds an open submenu; it is drawn inside its
  `.mkd-menubar__menu` as `.mkd-menubar__dropdown`, so CSS places it under its title without
  measuring. An open submenu cascades (`.mkd-menubar__dropdown--sub`). A title naming no menu warns
  (C10).
- Status items, in macOS's order: battery, Wi-Fi, Control Center (`switch.2`), then the fixed clock
  from the data (`Mon Nov 23  9:41 AM`, `white-space: pre`).

```mermaid
flowchart LR
  O["options.menubar / @Screen(menubar:)"] --> M{"chrome == macos?"}
  M -- no --> MW["warning: chrome"]
  M -- yes --> B["build: MENUBAR data + .commands"]
  B --> R["render: bar + one dropdown"]
  R --> F["frame: .mkd-menubar + .mkd-window(top + screen + bottom)"]
```

Debugging: render with `mockitdown render x.mockitdown --device desktop --menubar File --standalone`;
a dropdown that does not blur the window under it means an ancestor has `backdrop-filter` (it becomes
the backdrop root) — the bar deliberately has none.

## Renderer — `render/html.py`, `render/roles/`, `render/_util.py`

`Renderer(pack, diagnostics, assets)` dispatches `view(v)` to `r_<role>` (`getattr`), falling back
to `r_unknown` with a `role` error. `html.py` holds the dispatch and the infrastructure every role
family uses; the `r_<role>` methods are in one mixin class per role family, which `Renderer`
inherits, so a change to one family's markup stays in one file:

| Module | Mixin | Roles, and the helpers only that family uses |
|---|---|---|
| `roles/layout.py` | `LayoutRoles` | stacks, scroll, grid, spacer, divider, shape, colour; `_stack` |
| `roles/content.py` | `ContentRoles` | text, label, image, icon, avatar, badge, chip, link, progress, rating, placeholder, chart; `GAUGE_ARC` |
| `roles/controls.py` | `ControlRoles` | button, fab, toggle, checkbox, radio, segmented, text field, select, radio group, slider, stepper, date picker, calendar, drop zone; `_options`, `_option_tags`, `_selected_index`, `_field`, `_wheel`, `_date_style`, `_calendar`, the picker and date constants, `_parse_date`, `_parse_time`, `_format_date` |
| `roles/navigation.py` | `NavigationRoles` | navigation stack, split, tabs, tab, app bar, sidebar, nav item, breadcrumb, pagination, steps; `_find_mod`, `_toolbar_items`, `_PLACEMENT` |
| `roles/containers.py` | `ContainerRoles` | card, section, list, form, list item, labeled, table, toolbar, accordion, dialog, menu, menu item, tooltip, toast, alert; `_rows`, `_tr`, `_cell`, `_table_rows`, `_row_cells`, `_disclosure`, `TOOLTIP_PLACEHOLDER`, `ACTION_DIALOGS` |
| `roles/windows.py` | `WindowRoles` | no role of its own: what `r_card` draws by element name, `file_panel` (`FILE_PANELS`, `PLACES`) and `settings_title` (R-PACK-048.C9, C10) |
| `roles/watch.py` | `WatchRoles` | no role of its own: `watch_screen` (`WATCH_SCREENS`), which `r_card` calls for `NowPlayingView` and `WKNotificationScene`, and `_watch_dates`, which `_date_style` calls for a date wheel at `watch` (R-PACK-048.C13, C14, R-DEV-011.C34) |
| `roles/components.py` | `ComponentRoles` | spreadsheet, sticky note, board, kanban card, code, message, tree, timeline, gantt, schedule, kbd, skeleton, swatches, canvas, media, empty state, stat, map; the cell-range, hour, code-highlighting and map helpers |
| `roles/annotations.py` | `AnnotationRoles` | callout, pointer, marquee |

Shared helpers:

| Helper | Purpose |
|---|---|
| `open(v, role, tag, cls=, data=, style=, attrs=)` | the root tag: `mkd-<role>` class, `data-el`, `data-component`, `PASSTHROUGH` attributes (allow-listed by `_SAFE_TOKEN`), `data-state`, `data-selected`, modifier style/data/classes, `title` from `.help` |
| `text_html`, `esc` (`_util.py`, re-exported by `html.py`) | escaping and the inline Markdown subset (`_INLINE_MD`) |
| `_fmt`, `_num`, `_name`, `_bool`, `initials`, `PH`, `_cursor_svg` (`_util.py`) | value coercion and markup used by several families and by `html.py` |
| `content`, `slot`, `text_or_slot`, `has` | read text-or-views attributes and slots |
| `icon`, `leading_visual`, `avatar_html`, `badge_html` | shared visuals |
| `_decorations`, `_marks`, `_wrap_overlays`, `_collect_presentations` | decoration modifiers and the marks of one view (decorated root, anchored layer); `.overlay`/`.background` content; alert, sheet, … layers |
| `present(v, open_, markup, close=, inner=)` | add an overlay layer: the overlay's own marks decorate `markup` inside the layer, then its anchored mark and the `inner` layers its contents added follow the layer (R-ANN-001.C6, R-ANN-003.C3); used by `r_dialog`, `r_toast`, `r_fab` and the presentations |

A module-level helper lives with the one family that uses it; one that several modules use goes to
`_util.py`, which imports nothing from `html.py` or `roles/`, so the mixins never import `html.py`.
The TypeScript renderer has the same families under `typescript/src/core/render/roles/`, one
`<family>.ts` per Python `<family>.py` ([TypeScript core](typescript.md#rendering)).

The 66 `r_<role>` methods are the [role catalogue](../../specification/rendering/roles.md). A role
method reads attributes leniently (several framework spellings) and emits fixed markup.

`Renderer` state is per mockup: `overlays`, `row_wrap` (rows inside lists/forms), `in_menu`,
`chart_seq` (deterministic chart ids).

**Marks and overlay layers (#46).** A dialog, toast or floating action button that is not `inline` is
lifted into a screen-level `.mkd-layer` and its role method returns `""`, so `_wrap_overlays` has nothing
to decorate; such roles call `present(v, …)`, which decorates the overlay's root inside its layer. Every
layer is followed in `overlays` by the anchored marks (`.mkd-anchored`) of the views inside it: the role
or `_collect_presentations` notes `len(self.overlays)` before rendering the contents and moves what they
added after the layer. Chromium resolves a `position-anchor` only to an anchor earlier in tree order, so a
mark emitted before its dialog's layer (as `.alert` and `.sheet` contents once were) was drawn at the
screen's top-left corner in a device frame. The TypeScript renderer has the same `marks` and `present`.

## Fit frames, presentations and rows — `shared/css/page.css`, `shared/packs/base/pack.css`

R-DEV-008 and R-REND-013 are almost entirely CSS; the renderer's part is the tooltip markup.

- **Natural width (R-DEV-008.C1).** `.mkd-frame[data-fit="true"]` is `width: max-content` with no
  `max-width`; its `.mkd-cell` keeps `max-width: 100%`, scrolls (`overflow-x: auto`) and centres with
  `align-items: safe center`, so the frame's start stays reachable when it is wider than the page.
- **Presentations in flow (C2, C8, C9).** At `fit`, a screen holding a `.mkd-layer` becomes a
  one-column grid of eight `auto` rows: its first seven children take rows 1–7 (`:nth-child`), every
  layer spans `1 / -1`. The layer is `position: static`, so its `.mkd-scrim` (absolute, inset 0) is
  sized by the screen. Dialog surfaces get `min-width: 240px; min-height: 80px`; a sheet layer has
  48 px of padding above (the dimmed band, C4), its surface `min-width: 320px; min-height: 240px`,
  and bleeds over the screen's padding with negative margins of `--mkd-fit-padding` (16 px; nls,
  lisa, mac-classic, phosphor, hologram and lcars set it instead of `padding`).
- **Sheet grabber (C3, C4).** A `Dialog`/`Sheet` element with variant `sheet` draws the grabber as
  `.mkd-dialog::before` (zero specificity: `:where`); `android` and `angular-material` replace it
  with their own `::before`.
- **Tooltips (C5).** `r_tooltip` wraps the content in `.mkd-tooltip__anchor` (or
  `TOOLTIP_PLACEHOLDER`, a placeholder button, when there is none) and starts the bubble with
  `.mkd-tooltip__arrow`, a rotated square with the bubble's background on the anchor's side. At `fit`
  the tooltip is an inline grid: bubble above (`top`), below (`bottom`) or after (`trailing`) the
  anchor, `position: relative; z-index: 1`. Packs that draw their own arrow as `::after` (antd,
  carbon, bootstrap, macos9, prime, shadcn; fluent's TeachingTip, vista's and winxp's Balloon) hide
  the element.
- **Toasts (C6, C10).** The base toast has no `min-width`; packs keep their framework widths.
- **Open menus (C7).** At `fit`, `:where(.mkd-screen, .mkd-vstack) > :is(.mkd-menu, .mkd-select)`
  lays its popup out `position: static`.
- **Rows (R-REND-013.C1–C3).** `:is(.mkd-hstack, .mkd-toolbar, .mkd-labeled) > :not(.mkd-text,
  .mkd-spacer, [data-fill~="x"])` keeps `min-width: min-content` (specificity 0,3,0, above a pack's
  `min-width: 0` on a control); `.mkd-text` and control labels are `overflow-wrap: break-word`.
  Rails (`.mkd-sidebar` `rail`/`compact`) and the lisa/mac-classic tool palettes clip their cells.
- **Crowded rows (R-REND-013.C6, C7; #102).** `:where(.mkd-hstack, .mkd-toolbar):where(:not([style*="height"]))`
  is `flex-wrap: wrap` (a row with a `.frame(height:)` keeps one line). Its `.mkd-text` children, and
  `.mkd-vstack` children with no `.mkd-spacer` or `[data-fill~="x"]` inside, are
  `flex: 10000 1 min-content; max-width: max-content` unless they are fillers or have an inline width:
  the flex line breaks at their longest word, and the large grow factor gives them their natural width
  before a `Spacer` (`flex: 1 1 0`) takes any room. The rule has specificity 0,1,0, so any pack rule on
  the child wins. Other children keep `flex: 0 1 auto` and break the line at their natural width. Before
  this, text was `min-width: 0` in a `nowrap` row and was the only child that could shrink: in a ~600 px
  retro window the calendar toolbar title fell to one character per line. A known side effect: a
  fixed-height bar whose child is taller than the bar (a `Button` in a `MenuBar` sample) now overflows
  at the bottom instead of evenly, since a wrapping flex line takes its content's height.
- **Message bubbles (C4).** `.mkd-message__bubble` wraps (`overflow-wrap: break-word`); at `fit`
  `.mkd-message` is at least 300 px wide, so its 75 % stack has room for a short text.

Debugging: in the gallery, `inspectMockups` of `typescript/tests/browser/geometry.mjs` can be pasted
into the console (it is self-contained) and returns the geometry problems of the open pack.

## Shapes — `r_shape`, `shared/packs/base/pack.css`

R-REND-014. `r_shape` emits one `.mkd-shape` with `data-shape` (`rectangle`, `rounded`, `circle`,
`ellipse`, `capsule`); `.frame()` sizes that element, so the frame is laid out at w × h (C1).

- **Circle (C1, C3).** `.mkd-shape[data-shape="circle"]` is a size container (`container-type: size`,
  `display: grid; place-items: center`, no background, `aspect-ratio: 1` when nothing sizes it). Its
  `::before` is the circle: `min(100cqw, 100cqh)` square, `border-radius: 50%`, background
  `--mkd-shape-fill`, border `--mkd-shape-stroke`.
- **Stroke and shadow on a circle (C5).** `_m_stroke` sets `--mkd-shape-stroke` instead of `border`,
  and `_m_shadow` sets `filter: drop-shadow(…)` instead of `box-shadow`, when the view is a circle
  (`_is_circle`); the drop shadow follows the painted disc because the frame is transparent.
- **Ellipse and capsule (C2, C6).** Ellipse `border-radius: 50%`; capsule `9999px` (the browser
  scales overlapping radii down to half the shorter side). `_shape_radius` / `_enum_radius` give
  `.background(_, in: Ellipse())` and `.clipShape(Ellipse())` 50 %.
- **Place in a stack (C7, C8).** `.mkd-shape` has `align-self: stretch; flex: 1 1 auto`, so a shape without a
  frame fills its stack. The rules after it read the frame from the inline style (`[style^="width:"]`,
  `[style*=";width:"]`, the same for `height`, so `max-width` does not match): with both lengths
  `align-self: auto`, the stack's alignment; with one of them, `auto` where that length lies across the stack
  and `flex: 1 1 auto` where the missing one lies along it (`HStack`, toolbar, `ZStack` and overlay layer for a
  height, `VStack` for a width). In a `ZStack` a shape without a width has `width: 100%`, not
  `justify-self: stretch`, which would put a pack element with a width of its own at the leading edge. Python's
  `StyleBuilder.build` and `build` in `style.ts` leave out the inline `flex`, `flex-shrink` and `flex-grow` of a
  shape with only one length, since the renderer does not know which way the stack runs. The rules have the
  specificity of `.mkd-shape`, below a pack's `.mkd-shape[data-el]`; only a length along the stack is held
  against a pack's `flex` (the `lcars` `Bar`). In any other parent a shape with one length is stretched as before.
- **Thinner than the minimum (C9).** `.mkd-shape` is at least 8 × 8 points (`min-width`, `min-height`), so a shape
  with nothing to fill is still seen. Two rules lift that minimum on each axis the inline style gives a length for
  (`min-width: 0` with `width:`, `min-height: 0` with `height:`), with the specificity of three classes so that they
  hold against a pack's `.mkd-shape[data-el]` as the inline length does. A pack's border still adds to the box: in
  `sketch` (2-point pencil border) a shape is at least 4 points thick. A largest size (`maxHeight: 4`) leaves the
  minimum in place.
- **Through a `Group` (C10).** `r_group` writes `div.mkd-group`, which the base stylesheet makes `display: contents`,
  so its children are laid out by the stack. The stack's rules for its children reach them through a `Group` and a
  `Group` in a `Group`: beside the stack in `:is()` as `.mkd-group:where(.mkd-<stack> > *, .mkd-<stack> > .mkd-group > *)`,
  which keeps the specificity of the stack's class (the `ZStack`'s `grid-area: 1 / 1` that layers its children, the
  fill and shape rules, the rules for text, dividers, fields and cards in a row), or as the two group paths in a
  `:where()` list; a `:has(> .mkd-spacer)` looks through them too. Before #161 the children of a `Group` in a
  `ZStack` were placed in rows of an implicit grid, one below another. A pack's own rules for a stack's children
  (`.mkd-hstack > …`) do not reach through a `Group`.
- **Packs (C4).** No pack sets geometry on circle, ellipse or capsule. Sketch keeps its pencil look by
  setting `--mkd-shape-stroke` and hatching the circle's `::before`.

Debugging: `inspectShapes` in `typescript/tests/browser/geometry.mjs` reads the `::before` size of
each circle (`getComputedStyle(shape, "::before")`) and the radii of the other shapes; `inspectPlacedShapes`
compares a shape's box with the place expected in its stack, also for lines of 1 and 4 points.

## Charts — `render/charts.py`

R-REND-012. `r_chart` collects a `ChartSpec` (series, labels, points, matrix, options) and
`charts.render(spec)` dispatches on the kind. Derivation from `values:` (C6, C8) is in the helpers
the kinds share:

| Helper | Gives |
|---|---|
| `_value_points` | `points:`, else `[index, value, value, series]` for every value of every series (scatter, bubble) |
| `_value_matrix` | `matrix:`, else one row per non-empty series (heatmap) |
| `_value_candles` | `points:` rows of four, else `[prev, max + 10 % range, min − 10 % range, value]` per value after the first, labels shifted by one |
| `has_data` | whether marks can be drawn (C7, C9): a gauge always; pie, donut and treemap need a positive value |
| `_empty` | a chart without data: the axes, the pie/donut outline circles, the sparkline baseline or the heatmap/funnel/treemap frame |
| `_bar_group` | one category's bars for `_bars` in either orientation: the value axis along x (horizontal) or y, grouped bars side by side across the band, stacked bars in one slot (`barGroup` in `charts.ts`) |

`render` calls `_empty` for the kinds whose drawing needs data (scatter, bubble, candlestick,
heatmap, pie, donut, treemap, sparkline, funnel); bar, line, area, combo and radar already draw their
axes or grid with no data. `r_chart` warns `"<Element> has no data"` with code `chart` when
`has_data` is false. A bubble's radius is `17 * sqrt(size / max size)`, so areas are proportional
(C10). With `labels:` and no `points:` of its own, `_scatter` / `scatter` writes the labels at the indexes, every
`ceil(n / 8)`th one, in place of the horizontal ticks (C11). Candle bodies carry `class="mkd-chart__candle"`.

The svg names its logical height, `style="--mkd-plot-h:200"`, and `base`'s `pack.css` limits it to 1.3 times that
(`max-height`, C5): a wider card keeps the plot in its middle and the labels near their own size. Not for a sparkline,
nor for a chart with an inline height, which fills that height.

Text on a chart's colours (C12, #217): a pie's or donut's share and a treemap's name and value carry the class
`mkd-chart__label--on`, a heatmap's value `mkd-chart__label--cell`, and each names the colour under it inline as
`--mkd-series` (`_on` / `on`; for a cell, its `color-mix` with `--mkd-cell-ground` in place of `--mkd-surface-2`).
`base`'s `pack.css` gives them their colour, in two custom properties computed with CSS relative colours inside
`@supports (color: color(from red xyz-d65 x y z))`:

| Property or hook | What it is |
|---|---|
| `--mkd-fill-flat` | the fill as seen: `--mkd-fill-seen` if the pack sets it, else `--mkd-series`, laid over the grey `--mkd-ground-v` (0 to 1) in sRGB by its own alpha, then opaque |
| `--mkd-on-fill` | white where that colour's luminance `y` is below 0.1791, black from there (`clamp(0, (0.1791 - y) * 1e9, 1)` for each of x, y, z), at least 4.58:1 either way |
| `--mkd-on-chart` | the design system's colour for text on its chart colours (`chakra`, `ionic`, `mantine`, `fluent-web` in `pack.json`; `lcars`; the own palettes' `--mkd-tile-fg`); used for areas before `--mkd-on-fill`, but not for a heatmap's cells, nor for the first series of a tinted chart (`[style*="--mkd-chart-1:"]`), which take `--mkd-on-fill` |
| `--mkd-fill-seen` | set by a pack whose slices are see-through or hatched: `phosphor` (14 %), `hologram` (30 %), `nls` (12 %) and `sketch` (60 %) over their surface, `visi-on`'s hatching as its paper |
| `--mkd-cell-ground` | the opaque colour an empty heatmap cell shows, where `--mkd-surface-2` is see-through: `nls`'s surface; visionOS's glass, 6 % white over `--mkd-vision-ground` (`swiftui-vision-tv.css`) |
| `--mkd-ground-v` | the grey behind `nls`'s see-through brown and grey tokens (`pack.json`, 0.1 light, 0.025 dark) |

A browser without relative colours keeps `--mkd-on-chart`, else white. `android`'s per-series `on-chart-n` rules
(packs-systems) still take precedence on untinted areas. Rules of the packs that set `fill` on `.mkd-chart__label--on`
(`chakra`, `ionic`, `mantine`, `fluent-web`, `newton`, `palm`, `phosphor`, `hologram`) were removed in favour of these hooks.

A scatter built from `PointMark`s whose `x` values are all numbers places each point at its `x` (as `points:` would), not at its index, and writes no labels (C20 of R-PACK-014, #216; `content.py` / `content.ts`).

## SwiftUI control markup — `r_select`, `r_datepicker`, `r_progress`, `r_toolbar`, `r_list` (R-PACK-014)

Both renderers (`render/roles/*.py`, `typescript/src/core/render/roles/*.ts`) add markup keyed on the
SwiftUI style names, which no other pack uses:

- `r_select`: options come from children of the option roles or any child with a `tag`
  (`_options`, `_option_tags`); a selection matching a tag selects it; without a selection the
  one-value styles (`PICKER_FIRST`) show the first option. `.segmented`/`.palette` go to
  `r_segmented`, `.inline`/`.radioGroup` to `r_radiogroup` (which
  writes `data-variant="radioGroup"` where `form_variant` maps `.inline` to it), `.wheel` to a `wheel` role root built by
  `_wheel`; an option style without options falls back to the menu field (label, empty value,
  up-down chevron).
- `r_datepicker`: the styles of `DATE_STYLES` go to `_date_style` — default 23 Nov 2026 9:41 AM,
  `_parse_time` for `T14:05`, `displayedComponents` for the parts; capsules (`data-kind="compact"`),
  wheel columns, the numeric field (`data-kind="field"`) with a stepper; `.graphical` to
  `_calendar(v, date)` so the default date is selected (`r_calendar` keeps its own `selection`).
  Where `form_variant` maps `.graphical` to `monthAndClock` (a Mac's forms), the calendar's parts stand in a `__month` and a
  `__clock` follows with `--mkd-hour` and `--mkd-minute` in degrees; `displayedComponents` leaves one of the two out.
- `r_progress`: `minimumValueLabel`/`maximumValueLabel` as `__min`/`__max`; `.accessoryCircular`
  an open arc path (`GAUGE_ARC`, `pathLength="100"`, dash = value × 100); `.accessoryLinear` a
  `__marker` at the value; `.accessoryCircularCapacity` the closed ring.
- `r_toolbar`: `.compactMenu`/`.menu` render one `.mkd-toolbar__menu` instead of the children.
- `r_list`: `selection:` is kept in `list_selection` while the rows render; `_rows` marks the wrapper
  whose child's tag or text equals it.
- `r_textfield`: the root carries `role="textbox"` like every other control's ARIA role (R-REND-007.C1);
  a filled field whose placeholder is its only title carries it as `aria-label`.

## Presentations and navigation markup — `r_dialog`, `r_split`, `r_tab` (R-PACK-015)

Both renderers, for every pack:

- `r_dialog`: a dialog of a variant in `ACTION_DIALOGS` (`alert`, `action-sheet`) without an
  `actions:`/`buttons:` slot renders its `Button` children as `.mkd-dialog__actions` and the others in
  the body (C9). A `popover` dialog draws `.mkd-dialog__arrow` first in the surface and, when written on
  its own, a `.mkd-popover__anchor` holding the tooltip placeholder button before it in the layer
  (C10); `base` `pack.css` lays such a layer out as a column and hides the arrow.
- `_collect_presentations`: a `.popover` presentation draws `.mkd-presented__arrow`.
- `r_split`: unlabelled children are sidebar (first), detail (last), content (a middle second); a
  column that is not a `NavigationStack` gets `.mkd-split__header` with its `.navigationTitle`
  (`.mkd-split__title`) and its `.toolbar` items (`.mkd-split__toolbar`, R-DEV-010.C12) (`_find_mod`).
  The split view ends with `.mkd-split__toggle` (the `sidebar.left` icon, role button): base hides it,
  the SwiftUI pack shows it with `macos` and `ipados` chrome (R-DEV-010.C3, C6).
- `r_tab` (a `Tab` outside a `TabView`): a `tabs` root with `data-standalone="true"`, the placement of
  the pack's `TabView` default (`bottom` in base and SwiftUI), and one selected `.mkd-tabs__tab`.

## Period rules — `render/period.py`, `Renderer.icon`, `Renderer.picture` (R-PACK-031)

A pack with a `period` ([Packs](packs-retro.md#period-rules-period-and-glyphs-in-packjson-r-pack-031-adr-25)) changes three things in the renderer; `render/period.ts` and
the same methods of the TypeScript `Renderer` are the port, and the conformance cases `period-win1-icons`,
`period-win1-imagery` and `period-win1-controls` pin the markup.

**Icons** (C2, C8, C9). `Renderer.icon(name, cls, v, labelled=None, alt="")` draws, in this order: a pack
glyph named `name` (any pack); without a period, the shared glyph as before (a pack glyph an `icons` alias
names included); with one, the glyph `period.icons` maps `name`, its alias or its resolved shared glyph to,
else the `iconFallback` glyph, else text. A glyph is `<svg data-icon="<pack>:<name>" viewBox="0 0 16 16"
fill="currentColor" stroke="none" shape-rendering="crispEdges">`. Text is `<span class="mkd-icon
mkd-icon--text" data-icon="text">`, holding `alt` (an icon-only Button's or Label's label), the view's
`accessibilityLabel`, the `text` map of `shared/icons/icons.json` (`gear` → `Settings`, `chevron.right` →
`►`, `plus` → `+` …) or the glyph's name in words; it is left out when the icon stands beside a visible
label: `labelled` is passed true for field, tab and option icons and the search field's magnifier, and
otherwise inferred from the view's `title`, `label` or `text` (`Renderer.labelled`). An unknown icon name
still warns.

**Pictures** (C3, C10, C11). `Renderer.imagery` is the pack's `imagery` (`photo` without a period, or for
`dither-palette` without a palette list). `Renderer.picture(src, label, cls, alt, style)` builds every
`<img>` the roles draw (thumbnails, card media, Kanban covers, message images, media posters, app-bar
logos); with `placeholder` it returns `span.mkd-picture[data-imagery=placeholder]` holding
`span.mkd-picture__label`, `r_image` does the same on its own root, and avatars fall back to their
initials. The dithers keep the `<img>`: `render_screen` writes `data-period="true"` and `data-imagery` on
the figure and, for a dither, an `svg.mkd-imagery` holding `filter#mkd-imagery-<pack>-<appearance>` for
each appearance rendered (`auto` both); `token_css` adds the token `--mkd-imagery: url(#…)` per appearance,
and the base stylesheet draws `.mkd-frame img` of such a figure with `filter: var(--mkd-imagery)`.

A filter is an ordered dither that keeps the picture's tone (R-PACK-031.C12, C13, #162). For each channel of `n`
levels: a `table` transfer (`result="spread"`) spreads the picture's tone so that the levels lie at the starts of
`n` equal parts of the byte range, part `k` at `ceil(255 k / n)`, in a straight line between two levels; a 4 × 4
Bayer tile (`feImage` of a data-URI SVG, `feTile`) holds per channel the thresholds `floor(w × (v + ½) / 16)`, `w =
floor(255 / n)` one part's width, and is added to the spread (`feComposite arithmetic`, `k2 = k3 = 1`, exact on
bytes); a `discrete` transfer draws the level of the part the sum falls in; the result is cut to the picture's own
alpha. A tone that is a level lies at the start of its part and is drawn alone; a tone between two levels is a mix
of both in the proportion that keeps it. `dither-1bit` first greys the picture and spreads it from 0 to 255 over
the darkest and lightest palette colours; a palette of greys only greys it and spreads it over its greys.

`_spread` (`spread`) chooses the table: the coarsest of the byte spacings `GRIDS` (255, 85, 51, 17, 15, 5, 3, 1)
whose entries, read back as Chromium reads a byte table (linear between entries, `255 × value` truncated;
`_read`, `readTable`), fall within 1 of the straight line at every byte and on the byte at every level. Even
levels take 2 entries (`win1`'s `0 0.753`), levels on multiples of 17 take 16 (`gsos`, `riscos`), `win31`'s 0,
128, 192, 255 take 52, and levels a few bytes apart between unequal gaps (`win95`'s 160 and 166, `cde`) take 256,
about 3 KB more per filter. Every value is written by `milli` and `_fraction` as thousandths just above the byte it
stands for (0 and 1 exactly): `win1`'s levels are `0 0.334 0.667 1`, and a byte table that truncates (Chromium) or
rounds gives back the byte. Until #162 the levels were written to four decimals and `0.7529` came back as 191, not
192. All of it is integer arithmetic, so both variants write the same filter.

## Style builder — `render/style.py`

`StyleBuilder.build(view)` runs one `_m_<modifier>` handler per recorded modifier and returns
`(style, data, classes)`. `u(n)` produces `calc(N * var(--u))`; `css_color` validates colours
(named → `--mkd-color-*`, semantic → tokens, hex, `rgb()/hsl()`, `Color(...)`, opacity via
`color-mix`, a `Color(red:green:blue:)` or `Color(.sRGB, red:…, opacity:)` call as `rgb()` with its alpha); `view_color` /
`viewColor` gives a `Color` view's colour from its arguments, so `r_color` fills it and the arguments are read, not warned (R-REND-004.C6, #216); `FONT_STYLES` and `FONT_ALIASES` canonicalise fonts after the pack's own `fonts` map.

## Adding a role

1. Add `r_<role>` to the mixin of its family in `render/roles/`, and the role function to the record of
   the same family in `typescript/src/core/render/roles/` (and BEM parts) — R-REND-002.
2. Style its structure in `packs/base/pack.css`.
3. Add it to the role catalogue in the specification (REF.2, a specification change), then regenerate
   `python/tests/fixtures/role-catalogue.json` with `python tools/gen_role_catalogue.py` (from `python/`;
   it reads REF.2 from the docs worktree, else from the `docs` branch). `test_markup.py` fails on a role,
   part or data attribute the catalogue does not list (R-REND-002.TC-1, R-REND-003.TC-1);
   `test_role_catalogue.py` and the CI step `gen_role_catalogue.py --check` fail on a stale fixture (IT-43).
4. Map elements onto it in packs; `test_every_element_renders` covers it.


## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Page written |
| 0.3.3 | 2026-11-25 | Portable anchor prefix from pack id and source (#2) |
| 0.3.9 | 2026-11-25 | Fit frames at natural width, presentations in flow, tooltip anchor/arrow, rows without overlap, message bubbles (#8) |
| 0.3.10 | 2026-11-25 | Shapes (circle inside its frame, true ellipse) and charts drawn from values, no-data warning (#9) |
| 0.3.12 | 2026-11-25 | SwiftUI control markup: pickers, date pickers, gauges, control group menus, list selection (#11) |
| 0.3.13 | 2026-11-25 | Presentations and navigation: alert actions from Button children, popover anchor and arrow, split view columns and titles, lone tabs (#12) |
| 0.3.14 | 2026-11-25 | Platform chrome: `windowed`, the macOS title bar modes, the iPadOS home indicator, the split view toggle and column toolbars (#13) |
| 0.3.15 | 2026-11-25 | The macOS menu bar: `render/menubar.py`, `.mkd-window` under the bar (#14) |
| 0.3.20 | 2026-11-27 | `render/html.py` split into role-family mixins under `render/roles/` and shared helpers in `render/_util.py`, no change in output (#48) |
| 0.3.21 | 2026-11-27 | The TypeScript role families under `typescript/src/core/render/roles/` (#49) |
| 0.3.28 | 2026-11-27 | `r_textfield` gives the root `role="textbox"` in both renderers (found by R-REND-007.TC-1); the role catalogue (REF.2) checked against the renderer by `tests/test_markup.py` and its fixture `tests/fixtures/role-catalogue.json`; IT-40, IT-41 (#59) |
| 0.3.30 | 2026-11-27 | `_bar_group` / `barGroup`: one orientation-aware helper draws the bars of horizontal and vertical bar charts, no change in output; a horizontal chart whose only series is the line series no longer raises in Python (#82) |
| 0.3.31 | 2026-11-27 | Adding a role: the role catalogue fixture is generated from REF.2 by `tools/gen_role_catalogue.py`, no longer kept by hand (#83) |
| 0.3.62 | 2026-11-28 | Overlay layers keep their marks: `_marks` and `present` (`marks`, `present` in TypeScript); the anchored marks of a presentation's contents follow its layer (#46) |
| 0.3.81 | 2026-11-28 | Crowded rows: HStacks and toolbars wrap, row text and plain VStacks break the line at their longest word (#102) |
| 0.3.84 | 2026-11-28 | Period rules: `render/period.py`, `Renderer.icon` (own glyphs, the period map, the text fallback), `Renderer.picture` and the figure's picture filters (R-PACK-031, #106) |
| 0.3.151 | 2026-12-14 | Shapes stand where their stack's alignment puts them and fill an axis without a frame (R-REND-014.C7, C8, #157) |
| 0.3.152 | 2026-12-14 | Picture filters dither each channel by its own step: `_steps`, `stepsOf` (R-PACK-031.C12, #156) |
| 0.3.157 | 2026-12-14 | A shape is drawn at its frame's length below the 8-point minimum (R-REND-014.C9, #160) |
| 0.3.158 | 2026-12-14 | The children of a `Group` stand as the stack's own, layered in a `ZStack` (R-REND-014.C10, #161) |
| 0.3.159 | 2026-12-14 | Picture filters keep the picture's tone: the spread table (`_spread`, `spread`), per-channel tile thresholds and levels written to read back exactly; `_steps`, `stepsOf`, `num` and `BAYER_URI` gone (R-PACK-031.C12, C13, #162) |
| 0.3.180 | 2026-12-15 | Charts: the svg names its height in `--mkd-plot-h`, by which the base pack limits its growth (R-REND-012.C5); `r_schedule` marks an event under an hour `data-short` (R-PACK-008.C45, #188) |
| 0.3.191 | 2026-12-15 | `platform`: `_resolve_platform`, the default device, a `fit` figure drawn as the platform's default form, `data-platform` (R-PACK-047.C4, #193) |
| 0.3.193 | 2026-12-15 | `roles/windows.py`: the file panels and the Settings window's title; the Table's `sortOrder` and `DisclosureTableRow` (R-PACK-048.C9, C10, C12, #195) |
| 0.3.194 | 2026-12-15 | `roles/watch.py`: the watch's two whole screens and its date wheels; a slider's `--mkd-steps` at `watch` (R-PACK-048.C13, C14, R-DEV-011.C33, C34) (#196) |
| 0.3.199 | 2026-12-16 | `r_radiogroup` / `radiogroup` writes the variant a form draws as `data-variant` (R-PACK-014.C6, #212) |
| 0.3.202 | 2026-12-16 | The date style `monthAndClock`: `__month`, `__clock`, `__hour`, `__period` (R-PACK-048.C18, #215) |
| 0.3.204 | 2026-12-16 | A scatter chart's labels under its points; `--mkd-well` of a labelled row (R-REND-012.C11, R-PACK-014.C18) (#213) |
| 0.3.209 | 2026-12-16 | A scatter of `PointMark`s by its numeric `x`; a `Color` view from its components; a menu item's `.keyboardShortcut` as glyphs (R-PACK-014.C20, R-REND-004.C6, R-DEV-009, #216) |
| 0.3.210 | 2026-12-16 | Names and values on a chart's colours in the pairing or white or black, as seen; the packs' hooks (R-REND-012.C12, #217) |
