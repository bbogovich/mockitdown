---
title: "Appearance and devices"
spec_version: 0.31.7
status: draft
updated: 2026-12-21
page_id: REND.2
---

# Appearance and devices

Light and dark appearance, device sizes, the frame unit that scales a mockup to its column, device chrome and isolation from the host page.

### R-APP-001 — Appearance selection

`auto` is the natural default for a documentation site with a light/dark toggle; `both` is for
reviewing a screen's two modes together.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-APP-001.TC-1 — Appearance selection**

Python unit tests `python/tests/test_appearance.py` `AppearanceSelectionTests`: `APPEARANCES` is
light, dark, auto, both; each is accepted as a fence attribute, `appearance="dim"` is refused with
"appearance must be one of light, dark, auto, both", and `--appearance dim` is a CLI usage error (C1).
`@Screen(appearance: .dark)` renders dark unless the option says `light`; without either the
configured `default_appearance` applies, `light` by default (C2, V1). `@Screen(appearance: "dim")` gives
exactly the warning "unknown appearance 'dim'; using light" with code `appearance` and a light frame, as
does the option `sepia` (C3, V1). `light`, `dark` and `auto` render one frame with that
`data-appearance`; `both` renders two, light then dark (C4).
The conformance cases `appearance-*` and `diag-unknown-appearance` hold the same output in both
variants (IT-8, IT-10).

**Realizes.** F-9 · **Decisions.** ADR-6

| | Statement |
|---|---|
| C1 | The appearance MUST be one of `light`, `dark`, `auto` and `both`. |
| C2 | The figure assembler MUST take the appearance from the `appearance` fence attribute or render option, else from `@Screen(appearance:)`, else from the configured default (`default_appearance`, default `light`). |
| C3 | If the resolved appearance is not one of the four, then the figure assembler MUST warn "unknown appearance 'x'; using light" with code `appearance` and render `light`. |
| C4 | When the appearance is `light`, `dark` or `auto`, the figure assembler MUST render one frame with that `data-appearance`; when it is `both`, two frames, `light` then `dark`. |
| V1 | `@Screen(appearance: .dark)` renders dark unless the fence says `appearance="light"`; `@Screen(appearance: "dim")` warns and renders light. |

---

### R-APP-002 — Token application by appearance

All appearance logic is in four generated rule sets per pack; pack CSS itself never branches on
appearance (R-PACK-007.C2). An `auto` frame on a Material/Zensical page follows the page's own
toggle rather than the operating system, because that is what the reader chose.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**R-APP-002.TC-1 — Token rules per appearance**

Python unit tests `python/tests/test_appearance.py` `TokenTests`, for base, fluent and mui: the
stylesheet declares `color-scheme: light` and every light token on `.mkd-pack-<id> .mkd-frame` (C1);
`color-scheme: dark` and every token of the light set overridden by the dark set on
`…[data-appearance="dark"]` (C2), on `[data-md-color-scheme="slate"] … [data-appearance="auto"]` (C3)
and on `body:not([data-md-color-scheme]) … [data-appearance="auto"]` inside
`@media (prefers-color-scheme: dark)` (C4). An `auto` figure and the stylesheet hold no script (C5).

**R-APP-002.TC-2 — An auto frame follows the page**

Browser tests (Chromium) `typescript/tests/browser/appearance.spec.mjs`: `auto`, `light` and `dark`
frames rendered with the package's Node entry on a page without any script, with the base stylesheet.
With `data-md-color-scheme="default"` on the body the auto frame's `--mkd-bg` is base's light value;
setting the attribute to `slate` turns it to the dark value and its `color-scheme` to dark, while the
light frame stays light, and back (C3, C5, V1). Without the attribute the auto frame follows
`prefers-color-scheme` as the browser emulates light and dark; adding the attribute takes over (C4, C5).

**Realizes.** F-9 · **Decisions.** ADR-6

| | Statement |
|---|---|
| C1 | The stylesheet assembler MUST declare a pack's light tokens, and `color-scheme: light`, on `.mkd-pack-<id> .mkd-frame`. |
| C2 | The stylesheet assembler MUST declare the pack's dark tokens — its light tokens overridden by its dark tokens — and `color-scheme: dark` on `.mkd-pack-<id> .mkd-frame[data-appearance="dark"]`. |
| C3 | The stylesheet assembler MUST declare the same dark tokens on `[data-md-color-scheme="slate"] .mkd-pack-<id> .mkd-frame[data-appearance="auto"]`, so an `auto` frame is dark on a Material or Zensical page whose palette is slate. |
| C4 | The stylesheet assembler MUST declare the same dark tokens on `body:not([data-md-color-scheme]) .mkd-pack-<id> .mkd-frame[data-appearance="auto"]` inside `@media (prefers-color-scheme: dark)`, so an `auto` frame follows the browser on a page without a Material palette attribute. |
| C5 | Appearance switching MUST need no JavaScript and no rebuild. |
| V1 | On a Zensical page, toggling the palette to slate turns an `auto` frame's `--mkd-bg` to the pack's dark value; a `light` frame stays light. |

---

### R-APP-003 — Side-by-side appearances

Both renderings come from one evaluation, so they are guaranteed to show the same state.

**R-APP-003.TC-1 — Two cells from the same views**

Python unit tests `python/tests/test_appearance.py` `SideBySideTests`: a SwiftUI phone mockup with
`appearance="both"` renders a stage of two cells, the light frame labelled `Light` then the dark frame
labelled `Dark`, whose frame contents are identical (C1). `page.css` makes the stage a flex row with a
gap and each cell `flex: 1 1 0`, `min-width: 0` and its own inline-size container, so each frame
shrinks to its half (C2).

**R-APP-003.TC-2 — Side by side in a column**

Browser test (Chromium) `typescript/tests/browser/appearance.spec.mjs`: an `appearance="both"` phone
mockup in a 700 px column shows two frames of equal width and height on one row, light left of dark,
each at most and within 2 px of half the column minus the stage's gap, labelled Light and Dark (V1).

**Realizes.** F-9

| | Statement |
|---|---|
| C1 | When the appearance is `both`, the figure assembler MUST render the screen twice from the same evaluated views, in two cells labelled `Light` and `Dark`. |
| C2 | The page stylesheet MUST lay the cells out side by side, each shrinking its frame to half the column (minus the gap). |
| V1 | An `appearance="both"` phone mockup in a 700px column shows two phone frames of equal size. |

---

### R-DEV-001 — Device forms and sizes

The default sizes are current mainstream devices in points (CSS pixels): an iPhone-class phone, an
iPad-class tablet, a laptop and a wide desktop window. Packs adjust them to their platform.


**The whole screen (C4).** A retro pack's `screen` or `desktop` device is the system's resolution, so
the frame's content keeps every point of it; the bezel is drawn outside, as `gsos` does (R-PACK-021.C14).
The `base` pack draws every chrome-`none` frame's border as a 1-point outline, and a pack with a bezel
(`amiga`, `gsos`, `nls`, `macos9`, `nextstep`, the Mac partial of `lisa` and `mac-classic`, and the
easter eggs) draws it as a wider outline with its box-shadow spread by the same width, so a phone
frame of any pack also measures exactly its device size.

**R-DEV-001.TC-1 — Device forms, pack sizes and fit**

Python unit tests `python/tests/test_devices.py` `DeviceFormTests`: `DEVICES` holds exactly the six forms
of C1 with their sizes, and each renders without diagnostics as `--mkd-w`/`--mkd-h` with `data-device`
(C1). A site pack with `"sizes": {"phone": [390, 844], "watch": [198, 242]}` renders its phone 390 × 844
and its own `watch` form without a warning, while `base` keeps 393 × 852 and warns about `watch`; the
shipped `android` phone is 412 × 915 (C2, V1). `device="fit"` renders `data-fit="true"` and no size (C3).

**R-DEV-001.TC-2 — Whole-screen frames keep the device size**

`typescript/tests/browser/devices.spec.mjs`, test "R-DEV-001 TC-2": for every shipped pack (hidden packs included) and
every device form its `chrome` map draws as `none`, render `Text("x")` on that device and assert the
frame's `clientWidth` × `clientHeight` equal the pack's size for the device (C2), or the base size (C1)
when the pack sizes it not. Expected values by hand for `amiga` desktop 640 × 512, `nls` desktop
880 × 660, `lisa` desktop 720 × 364, `mac-classic` desktop 512 × 342, `nextstep` screen 1120 × 832,
`macos9` screen 800 × 600, `aqua` screen 1024 × 768, `gtk` phone 360 × 760, `gsos` screen 640 × 400 and `base` phone 393 × 852; the test also checks
that this table agrees with the packs' `sizes`.
Before the fix (#105) it failed for 70 frames (all but `gsos` `screen`): 2 points short
each way where the base 1-point border applied, 12 for `amiga` and `gsos` `phone`, 20 for `phosphor`,
24 for `nls`, 6 for the `lisa` dialog (C4).

**Realizes.** F-10

| | Statement |
|---|---|
| C1 | mockitdown MUST define these device forms with sizes in logical points (width × height): `phone` 393 × 852, `phone-landscape` 852 × 393, `tablet` 1180 × 820, `tablet-portrait` 820 × 1180, `desktop` 1280 × 800, `wide` 1440 × 900. |
| C2 | A pack's `sizes` MUST override these sizes, and MAY define further device forms, for that pack. |
| C3 | The device form `fit` MUST size the frame to its content instead of a fixed size. |
| C4 | A frame drawn with chrome `none` MUST give its content exactly the device size of C1 and C2 (its client width and height equal the size); a bezel, border or shadow a pack draws around such a frame MUST lie outside that size (an outline or box-shadow), never inside it. |
| V1 | `device="phone"` renders `--mkd-w:393;--mkd-h:852`; a pack with `"sizes": {"phone": [390, 844]}` renders `--mkd-w:390;--mkd-h:844`. |

---

### R-DEV-002 — Device selection

The site default sits between the block's own metadata and the pack's platform default.

With both `width` and `height` the size is fully given, so an unknown form name is kept as written
(it appears in `data-device`) and draws no warning.

**R-DEV-002.TC-1 — Device precedence, unknown forms, width and height**

Python unit tests `python/tests/test_devices.py` `DeviceSelectionTests`: the `device` option wins over
`@Screen(device: .phone)`, which wins over `default_device: tablet`, which wins over the pack's `device`
(`base` desktop, `android` phone, a site pack's `phone-landscape`) (C1, V1). `@Screen(device: .tv)`
warns "unknown device 'tv'; using desktop (known: phone, phone-landscape, tablet, tablet-portrait,
desktop, wide, fit)" with code `device` and renders a desktop, in the pack's own desktop size for `lisa`
(C2). `width=600` on a phone gives 600 × 852, `height=500` 393 × 500, both 600 × 500; with both given,
an unknown form is kept as named and not warned about (C2, C3, V1).

**Realizes.** F-10

| | Statement |
|---|---|
| C1 | The figure assembler MUST take the device form from the `device` fence attribute or render option, else from `@Screen(device:)`, else from the figure's `platform` (its default device, R-PACK-047.C4), else from the configured default device (`default_device`), else from the pack's default `device`. |
| C2 | If the device form is neither `fit`, a pack size nor a default size, and `width` and `height` are not both given, then the figure assembler MUST warn "unknown device 'x'; using desktop (known: …)" with code `device` and use `desktop`. |
| C3 | When both `width` and `height` are given, the frame MUST have exactly that size; when only one is given, it MUST replace that dimension of the device size. |
| V1 | A site with `default_device: tablet` renders a block with `@Screen(device: .phone)` as a phone and a block without any device as a tablet; `width=600` on a phone gives 600 × 852. |

---

### R-DEV-003 — Frame unit scaling

Scaling the whole frame with one unit keeps proportions exact: text, padding, radii and borders
shrink together, the way a screenshot would. The unit is capped at 1px so mockups are never
blown up beyond their real size.

**R-DEV-003.TC-1 — The frame unit rules**

Python unit tests `python/tests/test_devices.py` `FrameUnitTests`, on `shared/css/page.css`: the
`.mkd-frame` rule defines `--u: min(1px, calc(100cqw / var(--mkd-w, 1280)))` and sizes the frame
`var(--mkd-w) × var(--u)` by `var(--mkd-h) × var(--u)`, unscaled in the assembled stylesheet (C1, C2);
`[data-fit="true"]` sets `--u: 1px`, `max-content` width and automatic height, and the cell holding it
`max-width: 100%`, `overflow-x: auto` and no size container (C3); `.mkd-figure` and `.mkd-cell` are
`container-type: inline-size`, and a figure holds its frames in cells (C4).

**R-DEV-003.TC-2 — Frame scaling in a browser**

Chromium test `typescript/tests/browser/devices.spec.mjs`, mockups rendered by the package's Node entry
on a page without script: a desktop frame in a 640 px column measures 640 × 400 px and in a 1600 px or
1280 px column 1280 × 800 px, its text's padding and font size scaled by the same factor (C1, C2, V1);
with `appearance="both"` each phone frame fills its own cell at the phone's aspect ratio (C4); a `fit`
frame has `--u: 1px`, holds its content without overflow and keeps the same width in a 700 px and a
120 px column, the cell scrolling sideways (C3).

**Realizes.** F-10 · **Decisions.** ADR-7

| | Statement |
|---|---|
| C1 | The page stylesheet MUST define, on every frame with a device size, the frame unit `--u: min(1px, calc(100cqw / var(--mkd-w)))`, where `100cqw` is the width of the frame's cell, and MUST size the frame `var(--mkd-w) × var(--u)` wide and `var(--mkd-h) × var(--u)` tall. |
| C2 | A frame MUST therefore never be larger than its logical size and MUST shrink proportionally, as one picture, to fit a narrower column. |
| C3 | In `fit` mode the page stylesheet MUST set `--u: 1px` and size the frame to its content (`max-content`) with automatic height; a narrower column scrolls the cell (R-DEV-008.C1). |
| C4 | The figure and each cell MUST be CSS size containers (`container-type: inline-size`) so that `cqw` refers to the available column width, except a cell holding a `fit` frame, which sizes to its frame. |
| V1 | A desktop frame (1280 points) in a 640px column renders 640px wide and 400px tall with all text and spacing halved; in a 1600px column it renders 1280px wide. |

---

### R-DEV-004 — Length rewriting

Pack authors write ordinary CSS in pixels — easy to compare with a framework's own specifications —
and the assembler makes it scale. Inline lengths from modifiers use the same unit (R-REND-004.C2).

**R-DEV-004.TC-1 — Stylesheet scales and scopes**

Automated by `tests/test_render.py::EvaluateRenderTests::test_stylesheet_scales_and_scopes`.

**R-DEV-004.TC-2 — Numbers that are not lengths, and the page stylesheet**

Automated by `python/tests/test_clause_gaps.py` `StylesheetTests` (`test_a_number_in_an_identifier_a_colour_or_another_unit_is_left_alone`, `test_the_page_stylesheet_is_not_rewritten`) and by "R-DEV-004 TC-2" in `typescript/tests/unit/clause-gaps.test.ts`: `.w16px`, `--gap-16px`, `#16px`, `16rem`, `10vh` and `16.5em` are left as they are, `16px` becomes `calc(16 * var(--u))`, and the assembled stylesheet begins with `shared/css/page.css` byte for byte.

**Realizes.** F-10 · **Decisions.** ADR-7

| | Statement |
|---|---|
| C1 | When assembling the stylesheet, the stylesheet assembler MUST rewrite every `px` length in pack CSS and in token values whose absolute value exceeds 1 to `calc(N * var(--u))`, keeping N as written. |
| C2 | The stylesheet assembler MUST keep lengths of 1px or less unchanged, so hairlines stay crisp at every scale. |
| C3 | The stylesheet assembler MUST NOT rewrite a number that is part of an identifier, a hex colour or another unit. |
| C4 | The page stylesheet (`page.css`) MUST NOT be rewritten; its lengths are page lengths. |
| V1 | `padding: 12px 1px; border: 0.5px solid; width: 2.5px` becomes `padding: calc(12 * var(--u)) 1px; border: 0.5px solid; width: calc(2.5 * var(--u))`. |

---

### R-DEV-005 — Device chrome

Chrome puts the screen in context — a phone, a Windows app, a web page — without the author
drawing it. The fixed time and status icons make renderings reproducible.

**R-DEV-005.TC-1 — Chrome kinds, selection and markup**

Python unit tests `python/tests/test_devices.py` `ChromeTests`: every kind of C1 renders without
diagnostics (C1). The `chrome` option wins over `@Screen(chrome:)`, `auto` in either falls through, and
the pack's map gives `ios` for a SwiftUI phone, `ipados` for its tablet and `none` for an unmapped form
or an Android desktop (C2). `chrome="bogus"` and `@Screen(chrome: .bogus)` warn "unknown chrome 'bogus'
(known: …)" with code `chrome` and draw no chrome (C3). The parts of each kind: 9:41, the island,
cellular, Wi-Fi and battery icons and the home indicator for `ios`; the date, 100% and the home
indicator for `ipados`; status bar and handle for `android`; three traffic lights and the title for
`macos`; app icon, title and minimise, maximise, close for `windows`; lights, back, forward, reload, the
address (default `https://app.example.com`, the `url` option or `@Screen(url:)`) and the menu for
`browser` (C4, V1). Each kind's markup carries `mkd-chrome`, its part classes and its `data-chrome`, and
the base stylesheet styles the four part classes (C5).

**Realizes.** F-10

| | Statement |
|---|---|
| C1 | The chrome kinds MUST be `none`, `ios`, `ipados`, `macos`, `windows`, `android` and `browser`. |
| C2 | The figure assembler MUST take the chrome from the `chrome` option when it is not `auto`, else from `@Screen(chrome:)` when given and not `auto`, else from the pack's `chrome` map for the resolved device (none when unmapped). |
| C3 | If the chrome kind is unknown, then the figure assembler MUST warn "unknown chrome 'x' (known: …)" with code `chrome` and draw none. |
| C4 | `ios` MUST draw a status bar (time 9:41, dynamic island, cellular, Wi-Fi and battery icons) and a home indicator; `ipados` a status bar with date and battery percentage and a home indicator; `android` a status bar and a navigation handle; `macos` a title bar with traffic lights and the title (unified with the root's toolbar as R-DEV-010.C2 and C7 say); `windows` a title bar with app icon, title and minimise/maximise/close controls; `browser` a window bar with traffic lights, navigation buttons, an address field showing the `url` option, else `@Screen(url:)` (default `https://app.example.com`) and a menu button. |
| C5 | Chrome MUST be static markup with classes `mkd-chrome` and one of `mkd-chrome--status`, `mkd-chrome--titlebar`, `mkd-chrome--browser`, `mkd-chrome--home` (or a part class another requirement names, R-DEV-007, R-DEV-010) and `data-chrome=<kind>`, styled by the base pack and restyled by packs. |
| V1 | A SwiftUI phone mockup shows the iOS status bar and home indicator; `chrome="browser" url="https://shop.example.com"` shows that address. |

---

### R-DEV-006 — Isolation from the host page

Documentation themes style every `ul`, `table` and `code` in the content area; without isolation,
a list inside a mockup would gain the theme's bullets and margins.

**R-DEV-006.TC-1 — Isolation rules**

Python unit tests `python/tests/test_devices.py` `IsolationTests`, on `shared/css/page.css`: the frame
reset sets margin, padding, border, font, letter spacing, colour, background, maximum width and box
shadow for every HTML element the renderer writes inside a frame (the conformance corpus, SVG drawing
elements, table columns and line breaks aside), boxes are `border-box` and tables collapse (C1); `.mkd-frame` is
`isolation: isolate`, `overflow: hidden` and `position: relative` (C2); every selector of `page.css` and
of the base, SwiftUI and Fluent stylesheets names a mockitdown class (C3).

**R-DEV-006.TC-2 — A mockup in a documentation page**

Chromium test `typescript/tests/browser/devices.spec.mjs`: a SwiftUI mockup with a label, text, code
block, keys, a table, a spreadsheet, a list, an icon, a toggle and a button, at `desktop` and at `fit`,
placed once on a bare page and once inside `<article class="md-typeset">` under host rules modelled on
Material's and Zensical's (typography, letter spacing, margins, list, table, code and key styling) and,
when the repository's `.venv` holds Zensical, under Zensical's own stylesheet: every element in the
frame has the same box (within half a pixel) and the same font, line height, letter spacing, colours,
box shadow, margin, padding, list style and text transform (C1, V1). An alert's layer lies inside the
frame, which is isolated and clips, and the page below the figure is not covered (C2).

**Realizes.** F-8

| | Statement |
|---|---|
| C1 | The page stylesheet MUST reset, inside frames, the host typography and box model that documentation themes apply (for example Material's and Zensical's `.md-typeset` margins, list styles, table and code styling), so that a mockup renders the same on any site. |
| C2 | Every frame MUST establish its own stacking context and clip its content (`isolation: isolate`, `overflow: hidden`), so presentations and overlays stay inside the screen. |
| C3 | All mockitdown CSS MUST be scoped to mockitdown classes, so it never restyles the host page. |
| V1 | A mockup inside a Zensical page and the same mockup in `mockitdown render --standalone` output look the same. |

---

### R-DEV-008 — Fit frames: natural width and presentations

**Requires:** R-DEV-001

**Why.** A `fit` frame was squeezed to its host's width, so wide content (a row of variants) was
drawn over itself, and presentation layers — absolutely positioned over a screen that had no size of
its own — collapsed to a small square (SRC-9#images, SRC-9#scroll).

**What changes.** A `fit` frame is exactly as large as its content, presentations included; when the
page column is narrower, the reader scrolls sideways instead of seeing a squeezed picture.

**As built.** At `fit` the screen that holds a presentation layer becomes a one-column grid: its
content takes the first rows and every layer spans all of them, so the grid — and the frame — is as
large as the larger of the two. The layer is not positioned there, which makes the screen the scrim's
containing block, so the scrim covers the whole screen. A sheet bleeds over the fit screen's padding
(the `--mkd-fit-padding` token, 16 points unless a pack sets it) to reach the frame's edges. A
tooltip's bubble is laid out beside its anchor in a small grid at `fit` (above it for `top`, below for
`bottom`, after it for `trailing`); elsewhere it stays positioned over the content. The arrow is an
element of the bubble (`mkd-tooltip__arrow`); a pack that draws its own (`::after`) hides it. Toasts
keep a pack's framework width where it has one (Material snackbars' 288 or 344 points, Bootstrap's
350) — never narrower than the text.


**Re-checked at specification 0.12.10.** Re-read against R-DEV-001 (changed at 0.12.9: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).

**R-DEV-008.TC-1 — Fit frames keep their width and hold presentations**

Python and TypeScript: render `Alert`, `Dialog`, `Sheet`, `Popover`, `Toast`, `Tooltip` and `ConfirmationDialog` alone at `fit` in every shipped pack; browser test (Playwright) asserts the surface box is at least 200 × 80 (toast: at least its text width) and inside the frame. A `fit` mockup of eight captioned toggles in a 300 px wide host: frame width equals its scroll width, the cell's scrollWidth exceeds its clientWidth. Every element sample and variant of the gallery (R-WEB-004 TC-4) is checked the same way, open menus and pickers included. (`python/tests/test_fit.py`, `typescript/tests/browser/gallery-render.spec.mjs`.)

**R-DEV-008.TC-2 — Sheet and tooltip at fit**

Browser test: a lone `Sheet` at `fit` is ≥ 240 points tall with a grabber and ≥ 48 points of scrim above, and the Mac's sheet of `swiftui` and `catalyst` a card without a grabber with ≥ 16 points of scrim on every side, and the watch's the whole display with its close button (`geometry.mjs`, `swiftui-mac.spec.mjs`, `swiftui-watch.spec.mjs`); a lone `Tooltip` shows anchor and bubble, the bubble's box not clipped by the frame and the arrow on the anchor's side.

**R-DEV-008.TC-3 — A three-button alert in a narrow frame**

Browser test (`typescript/tests/browser/gallery-render.spec.mjs`, "R-DEV-008 TC-3"): `Alert` with a title, a message, an
icon and the three buttons "Don't Save", "Cancel" and "Save" in a 320 × 400 frame without chrome, in every shipped pack:
`geometry.mjs` finds the title, the message and every button inside the dialog's panel. The check is part of every
`inspectMockups` run, so the gallery's samples and examples are held to it too.

**Realizes.** F-8, F-10

| | Statement |
|---|---|
| C1 | At device `fit`, the frame MUST take the max-content width and height of its content and MUST NOT be squeezed or scaled by a narrower host; the figure cell MUST then scroll horizontally (`overflow-x: auto`). |
| C2 | At device `fit`, a presentation layer (`alert`, `action-sheet`, `dialog`, `sheet`, `popover`, `inspector`, `cover`, `toast`, `tooltip`) MUST contribute to the frame's size, so that the frame is at least the presented surface plus the layer's padding, and its scrim MUST cover the whole frame. |
| C3 | An element whose role presents a surface (dialog, alert, sheet, popover, toast, tooltip), written on its own rather than as a presentation modifier, MUST render the same surface as its presented form, with title, content and actions. |
| C4 | At device `fit`, a sheet MUST be drawn at least 240 points tall with its grabber, its content, and a band of dimmed backdrop at least 48 points tall above it, except the Mac's sheet (`swiftui` and `catalyst` drawn at `desktop` or `wide`), which is a card without a grabber, as tall as its content, with dimmed backdrop on every side, and the watch's (drawn at `watch`), which covers the display with a round close button in place of the grabber (R-DEV-011.C36). |
| C5 | A tooltip MUST render its anchor (the element's content, or a placeholder button when it has none) with the tooltip bubble beside it, the bubble's arrow pointing at the anchor, neither clipped by the frame. |
| C6 | A toast MUST be drawn at least as wide as its text's natural width (up to the frame's width) and at least one line tall. |
| C7 | At device `fit`, an open menu or picker written directly in the screen or in a vertical stack MUST lay out its popup in flow, so that the frame holds it. |
| C8 | At device `fit`, a dialog surface MUST be at least 240 points wide and 80 points tall. |
| C9 | At device `fit`, a sheet MUST reach the frame's sides and bottom, the Mac's card (C4) excepted; the watch's MUST be the whole display. |
| C10 | A toast in a pack that sets no toast width MUST be drawn at its text's natural width; a pack MAY keep its framework's minimum or fixed toast width. |
| C11 | A dialog or alert MUST hold its parts in every frame, whatever its width: its title, its message, its fields and every one of its buttons MUST lie inside its panel, the buttons wrapping onto a further row, or giving way, when one row is too narrow for them. |
| V1 | In every shipped pack whose `Alert` presents a dialog (a pack's own `Alert` that is its framework's inline banner, as in antd, bootstrap, mui and shadcn, is an `alert` role and exempt), `Alert("Title") { Text("Content"); Button("Action") }` at `fit` renders a dialog at least 200 × 80 points containing the title and the action; a `fit` HStack of eight `Toggle("Label")` in a 300-pixel host keeps its natural width and the host scrolls. |

---

### R-DEV-009 — The macOS menu bar

**Requires:** R-DEV-010

On the Mac, the menu bar's titles and commands are designed text and part of the application's
interface (SRC-9). It is an option because most screens are reviewed without it. Menus are declared
the SwiftUI way, with `.commands`, so the mockup reads like the app's own code.

```swift
import SwiftUI
@Screen(app: "Notes", menubar: "File")
NavigationSplitView { … } detail: { … }
  .commands {
    CommandGroup(after: .newItem) { Button("New Folder").keyboardShortcut("n", modifiers: [.shift, .command]) }
    CommandMenu("Format") { Button("Bold").keyboardShortcut("b"); Divider(); Toggle("Show Ruler", isOn: true) }
  }
```

The status items follow macOS's own order (battery, Wi-Fi, Control Center, then the clock), and the
standard menus carry the items a SwiftUI app gets on macOS 26 for each placement, so a `CommandGroup`
edits exactly the group it names; an empty `CommandGroup(replacing:)` removes that group without
leaving a doubled separator. Only one menu is drawn open, because macOS shows only one at a time;
the title highlighted in the bar tells the reader which. A mistyped menu title or placement draws the
bar anyway, with a warning, so the mistake is visible rather than silently dropped.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**Shortcuts in a `CommandMenu` (#216).** An open `CommandMenu` drew its buttons without their `.keyboardShortcut`; its items now
show the glyphs as the menu bar's other menus do (C7, unchanged).

**R-DEV-009.TC-1 — Menu bar and open menu**

Python and TypeScript render tests (conformance cases added to `shared/conformance/`): V1 source; assert the bar's items in order, the clock text, the open File menu's rows, shortcut glyphs, separator, disabled row and submenu chevron. Also: the option's spellings (`true`, empty, a title, `@Screen`, fence, CLI, element attribute) and the app name's defaults; `CommandGroup` replacing, before and after; `.open()` on a menu and on a submenu (cascading); a title naming no menu and an unknown placement warn with code `chrome`.

`python/tests/test_swiftui_mac_details.py` `MenuShortcuts` and the conformance case `swiftui-mac-menu-keys`: the items of an open
`CommandMenu` show their shortcuts, ⌘B and ⇧⌘I, and an item without one none (C7).

**R-DEV-009.TC-2 — Menu bar only with macOS chrome**

`menubar=true` with `device=phone` warns code `chrome` and draws no bar; with `device=desktop` the window's top edge is 24 points below the frame's top.

**Realizes.** F-10

| | Statement |
|---|---|
| C1 | The render option `menubar` (fence attribute `menubar`, CLI `--menubar`, `mockitdown-mockup` attribute `menubar`, `@Screen(menubar:)`) MUST accept `true`, `false` (default) or the title of a menu; any value other than `false` (an empty value, such as the attribute or the CLI flag given without one, included) MUST draw the macOS menu bar, and a title MUST additionally draw that menu open. |
| C2 | The menu bar MUST be drawn only with `macos` chrome; with any other chrome the renderer MUST ignore it and warn "menubar needs macOS chrome" with code `chrome`. |
| C3 | The menu bar MUST span the full width of the frame above the window, 24 points tall, translucent (`--mkd-menubar-bg`), and MUST hold, left to right: the Apple menu glyph, the application name in bold, the application's menus, a flexible gap, and the status items in macOS's order — battery, Wi-Fi, Control Center — and the clock `Mon Nov 23  9:41 AM` (fixed text, for deterministic output). |
| C4 | The application name MUST be the `app` option (fence attribute `app`, `@Screen(app:)`), defaulting to the window title, then `App`. |
| C5 | The application's menus MUST come from `.commands { … }` on the root view: `CommandMenu("T") { … }` adds menu T before Window; `CommandGroup(replacing:&#124;before:&#124;after: <placement>) { … }` edits a standard menu at the SwiftUI placement (`.appInfo`, `.appSettings`, `.systemServices`, `.appVisibility`, `.appTermination`, `.newItem`, `.saveItem`, `.importExport`, `.printItem`, `.undoRedo`, `.pasteboard`, `.textEditing`, `.textFormatting`, `.toolbar`, `.sidebar`, `.windowSize`, `.singleWindowList`, `.windowList`, `.windowArrangement`, `.help`). |
| C6 | Without `.commands`, and around its additions, the menu bar MUST show the standard menus App, File, Edit, View, Window and Help with macOS's standard items for each placement (for example File: New ⌘N, Open… ⌘O, Close ⌘W, Save ⌘S; Edit: Undo ⌘Z, Redo ⇧⌘Z, Cut ⌘X, Copy ⌘C, Paste ⌘V, Select All ⌘A; App: About <App>, Settings… ⌘,, Hide <App> ⌘H, Quit <App> ⌘Q). |
| C7 | An open menu MUST be drawn as a dropdown under its title (the title highlighted), overlapping the window, as a translucent rounded panel holding one row per item: `Button` (title; `.keyboardShortcut("k", modifiers: …)` drawn right-aligned as ⌃⌥⇧⌘ glyphs then the key, default modifier ⌘), `Divider` (separator), `Menu` (submenu: title and a trailing chevron), `Toggle` (checkmark when on), and `.disabled(true)` items greyed. |
| C8 | A `CommandMenu` or `Menu` inside `.commands` MAY carry `.open()` (or `isPresented: true`), which opens it like naming it in `menubar`; at most one menu bar menu MUST be drawn open (the first). |
| C9 | The menu bar MUST be part of the frame's height: at a fixed device the window MUST fill the frame below it, keeping its macOS 26 window form (R-DEV-010.C2: rounded corners, shadow, traffic lights, unified title bar) under the bar rather than on the frame's own edge. |
| C10 | A `menubar` title that names no menu MUST draw the bar with no menu open and warn "menubar names no menu" with the title and code `chrome`. |
| C11 | A `CommandGroup` without `replacing:`, `before:` or `after:`, or naming a placement not listed in C5, MUST be ignored with a warning of code `chrome`. |
| C12 | An open menu MAY draw a `Button`'s or `Menu`'s `systemImage` as an icon before its title, a `Section`'s title as a header row, and an open submenu (`.open()` on a `Menu` inside it) cascading beside its highlighted row. |
| V1 | `menubar="File"` on a desktop SwiftUI mockup with `.commands { CommandMenu("Shapes") { Button("Circle").keyboardShortcut("c", modifiers: [.shift, .command]) } }` renders the bar with App…File, Edit, View, Shapes, Window, Help, the clock, and an open File menu whose first row is New with ⌘N. |

---

### R-DEV-010 — Multi-platform chrome for SwiftUI

**Requires:** R-DEV-001

SwiftUI runs on iPhone, iPad and Mac, and one source often serves all three (SRC-9). Each form gets
its platform's chrome, and the shared containers adapt as SwiftUI adapts them.

On a Mac the window's title bar becomes the root view's toolbar row, as in macOS 26: a navigation stack's bar, a
split view's columns or a sidebar-adaptable tab view run up to the top edge with the traffic lights floating over
their leading end; a plain view's `.navigationTitle` and `.toolbar` are drawn in the title bar itself. A view without
either keeps the classic centred window title. The sidebar's own title is the window's: macOS shows it in the
toolbar, not in the sidebar.

`windowed` shows how an iPad app looks in iPadOS 26's windowing: the app's window, with its traffic lights, over
the wallpaper. It means nothing for other chrome, so the renderer warns rather than guessing.


**Re-checked at specification 0.12.10.** Re-read against R-DEV-001 (changed at 0.12.9: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).

**R-DEV-010.TC-1 — Chrome per form**

Python and TypeScript render tests: the V1 source at phone, tablet and desktop; assert `data-chrome` ios/ipados/macos, the floating sidebar at desktop and tablet (C6) and the collapsed stack at phone; browser screenshot reviewed manually (TC-M1).

**R-DEV-010.TC-2 — Windowed iPad app**

`windowed=true device=tablet` renders the window with traffic lights inset over the wallpaper.

**R-DEV-010.TC-3 — Window chrome of SwiftUI per form**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C6, C11: `python/tests/test_swiftui_chrome.py` `FloatingSidebarTests.floating_sidebar_rules` and `WindowedTests`, `typescript/tests/unit/render.test.ts` "multi-platform chrome for SwiftUI", `typescript/tests/browser/gallery-chrome.spec.mjs`; conformance `chrome-ipados`, `chrome-swiftui-windowed`, `chrome-swiftui-windowed-mac`.

2. C7, C8, C9, C13, C14, C15, C16: `python/tests/test_swiftui_chrome.py` `MacWindowTests` (`navigation_stack_with_title_is_unified`, `split_view_and_sidebar_adaptable_tab_view_are_unified`, `plain_root_with_title_and_toolbar_draws_them_in_the_title_bar`) and the same suite in `typescript/tests/unit/render.test.ts`; conformance `chrome-macos-stack`, `chrome-macos-tabs`, `chrome-macos-toolbar`, `chrome-macos-plain`.

3. C10: `WindowedTests.windowed_needs_ipados_chrome` and `title_bar_modes_only_with_macos_chrome` of `python/tests/test_swiftui_chrome.py`, the same in `typescript/tests/unit/render.test.ts`.

4. C12: `MacWindowTests.split_column_toolbar_items_in_its_header` and conformance `chrome-split-toolbar`.

5. C17: `typescript/tests/browser/swiftui-mac.spec.mjs`, the tabs of a window at `desktop` and `wide`.

**R-DEV-010.TC-M1 — Visual comparison with Apple's platforms**

TC-M: compare phone, tablet and desktop renders with iOS 26, iPadOS 26 and macOS 26 screenshots from Apple's Human Interface Guidelines.

**Realizes.** F-10

| | Statement |
|---|---|
| C1 | The `swiftui` pack MUST draw `phone` forms in iOS 26 chrome (status bar with time, Dynamic Island, cellular, Wi-Fi and battery; home indicator), `tablet` forms in iPadOS 26 chrome (status bar with time and date, Wi-Fi, battery percentage; home indicator) and `desktop` and `wide` forms in macOS 26 chrome. |
| C2 | macOS 26 chrome MUST draw a window with rounded corners (`--mkd-window-radius`, 16 points), a shadow, and traffic lights 12 points in diameter; when the root view has a toolbar or navigation title, the title bar MUST be unified with it — title leading after the traffic lights, toolbar items trailing as Liquid Glass capsules — otherwise a centred title. |
| C3 | With `macos` chrome, a `NavigationSplitView`'s sidebar MUST be drawn as the macOS 26 floating sidebar (an inset rounded translucent panel running under the title bar, the traffic lights over it) with a sidebar toggle button in the toolbar. |
| C4 | The render option `windowed` (fence attribute `windowed`, CLI `--windowed`, `mockitdown-mockup` attribute `windowed`, `@Screen(windowed:)`) with `ipados` chrome MUST draw an iPadOS 26 app window — rounded corners, traffic lights at its top leading corner — over a wallpaper (`--mkd-wallpaper`), inset from the frame, the status bar and home indicator drawn over the wallpaper. |
| C5 | The `swiftui` pack SHOULD adapt shared elements to the form: `NavigationSplitView` collapses to its sidebar in a `NavigationStack` on a phone; `TabView(.sidebarAdaptable)` shows a sidebar on tablet and desktop; any other `TabView` but a `.page` one is a segmented control at the top on desktop and wide; `Form` (automatic) uses the grouped style on phone and tablet and the columns style on desktop. |
| C6 | With `ipados` chrome, a `NavigationSplitView`'s sidebar MUST be drawn as the iPadOS 26 floating sidebar: an inset, rounded Liquid Glass panel over the detail's background, with the sidebar's title and rows inside it and a sidebar toggle button in the toolbar. |
| C7 | The title bar MUST be unified with the root's own toolbar row — the traffic lights drawn over its leading end — when the root view is a `NavigationStack` whose content has a `.navigationTitle` or `.toolbar`, a `NavigationSplitView`, or a `.sidebarAdaptable` `TabView`. |
| C8 | With `macos` or `ipados` chrome, a toolbar button that has an icon MUST show only its icon. |
| C9 | With `macos` chrome, the sidebar toggle MUST stand at the trailing end of the sidebar's part of the toolbar row. |
| C10 | With any chrome other than `ipados`, the renderer MUST ignore `windowed` and warn "windowed needs iPadOS chrome; ignored" with code `chrome`. |
| C11 | With `ipados` chrome, the sidebar toggle MUST be a Liquid Glass circle at the sidebar's top leading corner, beside the traffic lights when `windowed`. |
| C12 | A `NavigationSplitView` column that is not a `NavigationStack` MUST draw its `.toolbar` items in its header, trailing its title. |
| C13 | For any other root view carrying `.navigationTitle` or `.toolbar`, the macOS title bar MUST be 52 points tall and draw that title leading after the traffic lights, in place of the window title, and the toolbar items trailing. |
| C14 | With `macos` or `ipados` chrome, adjacent toolbar buttons MUST share one Liquid Glass capsule. |
| C15 | With `macos` chrome, the sidebar's own navigation title MUST be drawn leading in the toolbar row beside the sidebar when no other column has a title, and not inside the sidebar. |
| C16 | With `macos` chrome, the titles of the columns after the sidebar MUST be drawn leading in the toolbar row. |
| C17 | With `macos` chrome, when the root view is a `TabView` drawn as a segmented control (C5), the title bar MUST be 52 points tall with the title leading after the traffic lights and the tabs centred in the same row. |
| V1 | The same `NavigationSplitView` source renders with an iOS status bar at `phone`, an iPadOS status bar at `tablet` and a macOS window with a floating sidebar at `desktop`. |

---

### R-DEV-011 — watchOS, visionOS and tvOS forms

**Requires:** R-DEV-001, R-DEV-005, R-DEV-010

**Requirement.** watchOS, visionOS and tvOS forms of the `swiftui` pack (F-10.C7, SRC-31).

**Rationale.** SwiftUI is one vocabulary for all of Apple's platforms, so these are device forms of the same pack rather
than packs. A watch, a headset and a television each change what a control looks like: platters and the Digital
Crown, glass and ornaments, focus instead of a pointer.

**Sizes.** SRC-31#refs gives the sources. The watch's size in points is its pixel size divided by two.

**Not in scope.** Immersive spaces and volumes beyond a framed placeholder, Always On and Lock Screen forms of the
watch, and the tvOS remote.

Built in three issues, one per platform; the first adds what all three need (C1, C9, C11).

As built (#168): the watch form. The status corner follows the HIG's watchOS 26 pictures, the time trailing and the
navigation title under it in blue (C2 said beside it); the clock reads 10:09, Apple's own picture time. The case,
the Digital Crown and the side button are a chrome part, `mkd-chrome--case`, drawn around the display outside the
watch size. Text takes the HIG's watchOS sizes at the 46 mm watch's default Dynamic Type size (xLarge: Body and
Headline 17, Title3 20, Title2 30, Title1 38, Large Title 40, Caption 16, Caption2 15, Footnote 14). The watch is
dark in both appearances through the pack's new `darkForms` key (C12), and the Picker a wheel through `formVariants`
(C13): watchOS has no pop-up menus, and its wheel carries its label as a green tag on the frame, as the HIG's picker
picture does. The vertical pages of a TabView are written `.tabViewStyle(.verticalPage)`, as in SwiftUI (C14). The
examples' ids carry the `swiftui-` prefix, as every pack's own examples do (`swiftui-ipad-desktop`), so C10 names
them so. A form not built yet (`vision`, `tv`) is offered and draws without chrome in the iOS style until its issue.

As built (#169): the visionOS form. The frame is the window: its content box has the vision size and its glass, a
translucent warm grey blurring what is behind it, is the frame's `::after`; the room is a chrome part,
`mkd-chrome--room`, drawn behind the glass and around it (150 points at the leading side for the tab bar, 120 at the
trailing side, 70 above, 140 below for the bottom ornament and the window bar), and the close button and the window
bar are a part below the window, `mkd-chrome--windowbar`, moved down below a bottom ornament. The `swiftui` pack draws
the room as a living room in its stylesheet (`--mkd-vision-room`, an SVG drawn anew); another pack using `visionos`
chrome gets a plain room of gradients. Dark appearance is the same room in the evening and slightly darker glass. The
window is in `darkForms` (C12), so its text is white in both appearances. Raised glass is white at 16 % (buttons,
the selected row, toolbar circles), recessed glass black at 14 % with an inner shadow (text and search fields, a
list's rows, the segmented control's track); a toolbar button with a symbol shows the symbol alone, as visionOS
toolbars do. Text takes visionOS's sizes at the default size (Large Title 29 bold, Title 26, Title 2 22, Title 3 19,
Body and Headline 17, Callout 16, Subheadline 15, Footnote 13, Caption 12, Caption 2 11). The ornaments are positioned
against the window and the containers between are static, so the window's clipping does not cut them. visionOS
draws `.bottomBar` items as a bottom ornament too, so both placements are drawn alike (C6, C15); on other forms
`.bottomOrnament` is a bottom bar. `Ornament` takes the edge as its variant (`.bottom`, the default, `.top`,
`.leading`, `.trailing`) and is a glass capsule in the flow outside a visionOS window; `VolumeView` is the framed
placeholder this requirement allows: a glass box on a glowing baseplate with its title. The Home View (C16) is
written with `HomeScreen` and `HomeGrid`, as the iPhone's and iPad's are.

As built (#170): the tvOS form. `tvos` chrome draws no markup: the frame is the whole screen, without corners or a
border, the TV's thin bezel a box-shadow outside the tv size, and the screen is padded by the safe area, which the
chrome sets as `--mkd-safe-y` and `--mkd-safe-x` so that full-bleed parts (the Top Shelf, a shelf's trailing end)
can reach the screen's edges. The form follows the mockup's appearance, as tvOS does (C19): a light grey ground in
light, near black in dark, both from the pack's `tv-*` tokens. The tab bar's height and place are the HIG's (68
points, 46 from the top); the selected tab is opaque. The type sizes are the HIG's tvOS text
styles (C7); there is no Large Title on tvOS, so `.largeTitle` takes Title 1 and a navigation title is drawn centred
in Title 3. Every control is focusable, so unfocused ones are drawn on a translucent fill, flat; the one view
carrying `.focused()` is enlarged by a tenth with its shadow, and a focused control turns white with dark text, as
the HIG's focus pictures show. `.focused()` is the state `focused` (C17), the same as `.state(.focused)`, so a focused
text field on a phone shows its caret; its look on the TV comes from the form. tvOS has no switch: a `Toggle` row
reads On or Off (C18). A `Shelf` is a title over a row of cards that, like a horizontal `ScrollView`, runs on past
the screen's trailing edge; a `PosterCard`'s artwork is its content (shapes, symbols, text) layered over a gradient in
its tint colour, never a photograph (C23), and its title moves down with the enlarged artwork when focused. The Home
Screen is written with `HomeScreen`, a `TopShelf` (full bleed, fading into the wallpaper, C20), a `HomeDock` (the top
row on its glass shelf, C21) and a `HomeGrid` of five columns; an app's tile is 5:3, and only the focused app is named (C22).

As built (#184): the watch brought closer to the HIG's watchOS 26 pictures (buttons, toolbars, split views, page controls,
pickers and complications; they are 364 pixels wide for the display's 208 points). The toolbar's circles are 35 points,
as the pictures measure. The time and the title are 17 points, 15 from the trailing side, and the content starts 60
points down under them. A stack without padding of its own stands 15 points from the sides, where the pictures' buttons
stand. Green is the prominent default because the pictures fill the primary button with it, while the title keeps the
accent. Apple writes the display's tint with `.containerBackground(.blue.gradient, for: .navigation)`; black stays the
default, as in most of the pictures, and the title is white on a tint. The HIG says a split view shows its list or a
detail full screen; a mockup shows the list, and a detail is written as a `NavigationStack(back: true)` of its own.
The root `TabView`'s selected page gives the title and the tint. The pictures show no long title, so the ellipsis is
drawn from knowledge of watchOS, not from a picture.

The renderer gives a gauge its value and its gradient's colours as custom properties at `watch` alone, so every other form
keeps its markup; a `WatchFace` or `Complication` drawn in another form looks as before. CSS cannot bend text: the
corner's text is straight, turned to the dial. A `.primaryAction` item is a circle in the trailing corner, where watchOS
hides it above the scrolling content.

As built (#191): the TV compared with the HIG's tvOS pictures (checked 2026-12-15). An app's artwork is wide, as in the
pictures of the app icons page: the ground fills the tile and the glyph is not cropped (C22). tvOS's layers, which move
apart on focus, are not drawn: a mockup stands still. A tab's symbol stands beside its title, as the HIG's search tab
shows it; its other tab bars are text only, which a tab without `systemImage` stays (C7). A poster's title always shows
(C23): the HIG's text on lockups says a title may wait for the focus, but its picture of posters shows one under each.
The HIG describes the focus as elevation and illumination; its pictures show the focused artwork lighter, and the exact
gradient is drawn anew (C30). No picture of the Home Screen's wallpaper was found: the light and the dark one are drawn
anew, because the HIG says that tvOS has both appearances. No picture of a toggle was found either: On and Off stay the
words, and a mockup in another language gives its own (C18).

As built (#194): the gallery's visionOS and tvOS entries draw every sample at `fit` in the platform's form, which showed two
faults. The ornaments were placed against a window a `fit` figure does not have, and were cut off (C31); the rows' layout
broke the grid of a `.columns` form, at the `tv` device too (C32).

As built (#196): the watch's controls and presentations, compared with the pictures of the guidelines' pages on sliders, pickers,
alerts, action sheets, sheets and progress indicators (checked 2026-12-15). Before, they were the phone's, some wider than the
display: a thumb on the slider, a compact date button, a bottom sheet with a grabber. No picture shows a watch's stepper or text
field: the stepper takes the slider's platter, the field a list row's (C33, C35). The pictures of a date and of a time are two
screens, so a picker of both shows the first with its Next button (C34). A sheet's `actions:` are written as they stand in a
phone's bar, Cancel first, so the watch takes the last one as the primary (C36).

**R-DEV-011.TC-1 — The three forms, automated**

1. Python and TypeScript unit tests: `swiftui` resolves `watch`, `vision` and `tv` to the sizes of C1 and the chrome kinds
   `watchos`, `visionos` and `tvos`; a pack without them warns as R-DEV-002.C2 says; the existing conformance cases are
   unchanged except as C9 allows (C1, C9).
2. Every place of C11 offers the three forms for `swiftui` and not for `mui` (C11).
3. Each element of C8 is listed with a sample that renders without a diagnostic in every device form (C8).
4. Browser test, light and dark: one `NavigationStack` with a `List`, a `Button`, a `Toggle` and a `Picker` has C5's
   platters and capsule at `watch`, C6's glass at `vision` and C7's large type at `tv`; with three cards and
   `.focused()` on the second, the second alone is enlarged and shadowed; content at `tv` lies inside the safe
   area; a toolbar ornament overlaps the window's bottom edge and is not clipped (C4, C5, C6, C7).

The watch (#168): `python/tests/test_swiftui_forms.py` (steps 1 to 3 for every form, and the watch's chrome
markup, the labelled wheel and the dark watch rule of C12 to C14) and `typescript/tests/unit/forms.test.ts` (steps
1 to 3 in the TypeScript variant, the designer's choices for `swiftui` and `mui`); step 4 for the watch in
`typescript/tests/browser/forms-watch.spec.mjs` (TC-1.4: platters, capsule, toggle, wheel and type size on black in light
and dark; vertical pages beside the Digital Crown). Conformance cases `device-swiftui-watch`,
`chrome-swiftui-watch-tabs`, `chrome-swiftui-watch-face`, `chrome-watchos`, `diag-unknown-device-pack`,
`present-tabview-verticalpage`.

The watch closer to watchOS 26 (#184): `typescript/tests/browser/forms-watch.spec.mjs` (TC-1.4, one test each: the prominent
Button, C24; the back button and the toolbar's circles, C25; the container background, C26; the page indicator, C27; the
collapsed split view, C28; gauges in complications and the two faces, C29; a long title, C2, in two runs, the second in a Linux reader's wider
letters: one too long ends in an ellipsis in the whole row without a back button and in the rest of it beside one, and
titles cut by their measured width show that the same title can be whole in the first and cut in the second, and a
shorter one whole beside the button) and the markup in both variants' unit tests (`test_the_title_and_background_of_the_page_shown`, `test_gauges_and_hands_only_at_watch`).
Conformance cases `chrome-swiftui-watch-split`, `chrome-swiftui-watch-selected-tab`, `chrome-swiftui-watch-gauges`.

C25's pinned item (#252): `python/tests/test_swiftui_leftovers.py` `WatchToolbar` (of two `.automatic` items, of bare items and of
`.primaryAction` items only the first, beneath the navigation bar; the corner placements stay in the corners; no pinned item on the
other forms) and the conformance case `control-toolbar-watch-pinned`; `typescript/tests/browser/swiftui-leftovers.spec.mjs`, in both
letters and both appearances: one button, below the time and the title, inside the screen and above the list's rows, its badge inside it.

visionOS (#169): `python/tests/test_swiftui_forms.py` (`VisionElements`: Ornament and VolumeView with their samples in
every form, step 3; `VisionForm`: the room before the screen and the window bar after it, `.bottomOrnament` in the
bottom toolbar (C15), the vision frame dark in both appearances (C12)) and `typescript/tests/unit/forms.test.ts` (the
same in the TypeScript variant); step 4 for visionOS in `typescript/tests/browser/forms-vision.spec.mjs` (TC-1.4: the glass
window and white text in light and dark, a Button raised glass, a TextField and a list's rows recessed glass, the
tab bar ornament outside the leading edge, the bottom ornament overlapping the bottom edge and not clipped, the
split view's sidebar darker than its detail). Conformance cases `device-swiftui-vision`,
`chrome-swiftui-vision-split`, `chrome-swiftui-vision-home`, `chrome-swiftui-vision-ornaments`.

tvOS (#170): `python/tests/test_swiftui_forms.py` (`TvElements`: Shelf, PosterCard and TopShelf with their samples in
every form and PosterCard's variants, step 3, C23; `TvForm`: no chrome markup at `tv`, `.focused()` marking exactly
its view as state `focused` at `tv` and on a phone (C17), the TV following the appearance (C19), the tv styles) and
`typescript/tests/unit/forms.test.ts` (the same in the TypeScript variant, the safe-area padding of the `tvos`
chrome); step 4 for the TV in `typescript/tests/browser/forms-tv.spec.mjs` (TC-1.4: in light and dark the TV's ground,
Body 29 and the title in Title 3, a list's rows separate rounded rows on a fill without separators, the Toggle
reading On without a switch (C18); three posters and three buttons with `.focused()` on the second of each, the
focused poster's artwork and the focused button a tenth larger, shadowed, the button white with dark text, the
others flat; the tab bar 68 points tall, 46 points from the top, centred, a symbol beside a tab's title only where the source gives one, and every text inside the safe
area, exactly at its inset at the corners). Conformance cases `device-swiftui-tv`, `chrome-swiftui-tv-shelf`,
`chrome-swiftui-tv-home`, `chrome-tvos`.

The TV against Apple's pictures (#191): `typescript/tests/browser/forms-tv.spec.mjs` (TC-1.4, one test each: an app's wide
artwork, its ground from edge to edge and its glyph whole, C22; the wallpaper, the top row and the focused app's name in
both appearances, the name at 4.5:1 or more on every part of the wallpaper, C30; the light on the focused poster and app
alone, and none on a phone, with every poster's title shown, C23, C30; a Toggle's words, C18) and
`python/tests/test_swiftui_forms.py` (`test_tv_styles`).

The watch's controls and presentations (#196): `typescript/tests/browser/swiftui-watch.spec.mjs` (TC-1.4, at `watch` and at `fit`
with `platform="watchos"`: the slider, the stepper and the wheels of a date, C33, C34; a sheet's buttons and the wheels in it, C36;
a `.columns` form and a watch face, C38, C39; every sample of the watchOS entry, text fields, alerts and progress views among them,
within the display, C35 to C37), the sheet at `fit` in `geometry.mjs`, and the markup in `python/tests/test_swiftui_watch.py`.
Conformance cases `swiftui-watch-controls` and `swiftui-watch-screens`.

**R-DEV-011.TC-2 — Chrome and examples of the three forms**

1. Browser test: each chrome of C2 and C3 draws its parts; the content box has exactly the form's size, the case, the
   window bar and the room lie outside it, and nothing is requested from the network (C2, C3).
2. The Examples tab of `swiftui`'s watchOS, visionOS and tvOS entries lists the examples of C10 for that platform, each rendering without a
   diagnostic and without overflow in light and dark; the example site's page shows one of each form; the
   conformance corpus holds one case per form (C10).
3. On the visionOS entry the tab bar and the `Ornament` of the `fit` samples are whole inside their figures (C31); on the
   tvOS entry a `.columns` form has its labels beside its controls, inside the figure (C32):
   `typescript/tests/browser/gallery-platforms.spec.mjs`.

The watch (#168): `typescript/tests/browser/forms-watch.spec.mjs` (TC-2.1: the time and the title under it, the
208 × 248 content box, the case and crown outside it, no request; TC-2.2: the two watch examples on the watchOS
entry, without a diagnostic, overflow or view outside the screen in light and dark) and
`python/tests/test_swiftui_forms.py` (the example site's Apple Watch section; the corpus's watch cases).

visionOS (#169): `typescript/tests/browser/forms-vision.spec.mjs` (TC-2.1: the 1280 × 720 content box at full size and
scaled down in a narrow column, the large corner radius, the drawn room around the window on every side and not cut
by the column, the window bar centred below the window with the close button leading it, no request; TC-2.2: the two
visionOS examples on the visionOS entry, without a diagnostic, overflow or view outside the window but for the
ornaments, in light and dark; the Home View without glass or window bar, its icons round in staggered rows, C16) and
`python/tests/test_swiftui_forms.py` (the example site's Apple Vision Pro section; the corpus's vision cases).

tvOS (#170): `typescript/tests/browser/forms-tv.spec.mjs` (TC-2.1 for `tvos` (C4): the 1920 × 1080 content box at full
size and scaled down in a narrow column, the screen filling the frame without a window, corners or chrome markup, the
bezel drawn outside within the column, no request; TC-2.2: the two tvOS examples on the tvOS entry, without
problems, each with one focused view, every view inside the screen in light and dark but for a shelf running on past
the trailing edge (an app's artwork measured by its tile, which crops it); the Home Screen's Top Shelf at the
screen's top, leading and trailing edges (C20), its top row on a glass shelf (C21), 5:3 rounded tiles named only when
focused (C22); the library's posters 2:3 and landscape cards 16:9 (C23)) and `python/tests/test_swiftui_forms.py`
(`TvExamples`: the gallery entries, one `.focused()` each, the example site's Apple TV section, the corpus's tv cases,
the roadmap without the forms' row).

**R-DEV-011.TC-M1 — The three forms look like Apple's platforms**

Manual, once per issue that builds a form: compare the form's examples and the shared elements, light and dark, with the
Human Interface Guidelines' pictures of that platform, and record the differences on the issue as findings.

**Realizes.** F-10, F-3

| | Statement |
|---|---|
| C1 | The `swiftui` pack MUST define the device forms `watch` (208 × 248 points, the 46 mm Apple Watch), `vision` (1280 × 720, visionOS's default window) and `tv` (1920 × 1080) through its `sizes` (R-DEV-001.C2), and map them in its `chrome` to the chrome kinds `watchos`, `visionos` and `tvos`, which the figure assembler MUST know besides those of R-DEV-005.C1 and R-DEV-007.C1. |
| C2 | `watchos` chrome MUST draw, on the black ground of the display with its rounded corners, the time at the top trailing corner and the navigation title of the page shown under it in the accent colour, as watchOS 26 draws them, inside the `watch` size, a title too long for the row ending in an ellipsis; the case and the Digital Crown MUST lie outside that size (R-DEV-001.C4). |
| C3 | `visionos` chrome MUST draw the window as a glass panel with large rounded corners and, below it, the window bar and the close button, over a drawn room (never a fetched photograph); the window itself MUST have the `vision` size, and what lies around it MUST be part of the figure without being clipped. |
| C4 | `tvos` chrome MUST draw the full screen without a window or status bar, its content inset by the safe area of 60 points at the top and bottom and 80 points at the sides (`--mkd-safe-y`, `--mkd-safe-x`); the TV's bezel MUST lie outside the `tv` size (R-DEV-001.C4). |
| C5 | At `watch`, the shared SwiftUI elements MUST take watchOS's forms: a `List`'s rows as separate rounded platters, a `TabView` as pages with a vertical page indicator beside the Digital Crown, a `Button` as a full-width capsule, a `Toggle` as a platter with the switch trailing, a `Picker` as a wheel, text in watchOS's type sizes, on black in both appearances. |
| C6 | At `vision`, they MUST take visionOS's forms: controls as recessed or raised glass with white vibrant text in both appearances, a root `TabView` as the vertical tab bar ornament outside the window's leading edge, the bottom toolbar (`.toolbar` items of placement `.bottomOrnament` or `.bottomBar`) as an ornament overlapping the window's bottom edge, and a `NavigationSplitView` with its sidebar on darker glass. |
| C7 | At `tv`, they MUST take tvOS's forms: a `TabView` as the tab bar at the top centre, 68 points tall with its top edge 46 points from the screen's, a tab's symbol, when the source gives one, beside its title; a horizontal `ScrollView` as a shelf of cards running on past the screen's trailing edge; a `Button` as a capsule and a `List`'s rows as separate rounded rows on a translucent fill; text in tvOS's type styles (Title 1 76, Title 2 57, Title 3 48, Headline 38, Body 29, Caption 1 25 points); exactly the element carrying the new modifier `.focused()` MUST be drawn focused, raised and enlarged by a tenth, white with dark text where it is a control, with its shadow, and an unfocused one flat. |
| C8 | The pack MUST offer the elements that belong to one of these forms alone, at least `WatchFace`, `Complication` (circular, rectangular, corner and inline families) and `SmartStack` for the watch, `Ornament` and `VolumeView` for visionOS, and `Shelf`, `PosterCard` and `TopShelf` for the TV, each with a `sample`, rendering without a diagnostic in every device form. |
| C9 | Frames of the existing forms (`phone`, `tablet`, `desktop`, `wide` and their variants) MUST stay as they were; the conformance corpus's existing cases MUST NOT change except where they list the known devices, chrome kinds or elements. |
| C10 | The gallery MUST show for `swiftui`, each on the entry of its platform (R-PACK-047.C7), at least two per form, each a pattern with `"packs": ["swiftui"]` and its device: `swiftui-watch-face` (a watch face with complications) and `swiftui-watch-workout` (a workout app's metrics), `swiftui-vision-browser` (a photo library with a tab ornament and a toolbar ornament) and `swiftui-vision-home` (the Home View's circular app icons in rows), `swiftui-tv-home` (the Home Screen with its top shelf and app rows) and `swiftui-tv-player-library` (a film library of shelves with one poster focused); content is invented (ADR-16.C2), and the example site's SwiftUI page MUST show one of each form. |
| C11 | Every place that lists the device forms of a pack (the command line's help, `mockitdown packs --json`'s `devices`, the attribute's documentation, each pack's Reference page and `shared/reference/<pack>.json`, the gallery's facts, which on a platform's entry list that platform's of them, and the designer's Device choices) MUST take the forms from the pack — the default forms, then the pack's own `sizes` keys, then `fit` — so `watch`, `vision` and `tv` are offered for `swiftui` and not for a pack that does not define them. |
| C12 | A pack's `darkForms` MUST list the device forms drawn dark in both appearances: the stylesheet MUST give a frame of such a form, in that pack's scope, `color-scheme: dark` and the pack's dark tokens whatever its `appearance`; `swiftui` lists `watch` and `vision`. A pack without `darkForms` MUST take its parent's. |
| C13 | A pack's `formVariants` MUST map a device form to elements and, for each, a written variant to the variant drawn at that form; `swiftui` draws a `Picker` of style `.menu` or `.automatic` and a `DatePicker` of style `.automatic` as `.wheel` at `watch`, and a wheel drawn so carries its label; at `desktop` and `wide` it draws a `Picker` of style `.inline` as `.radioGroup` and a `DatePicker` of style `.automatic` or `.compact` as `.stepperField` and one of style `.graphical` as a month with a clock (`monthAndClock`). A child's `formVariants` MUST be merged over its parent's per form. |
| C14 | `.tabViewStyle(.verticalPage)` MUST be a variant of `TabView` in `swiftui`, drawn as pages with the vertical page indicator of C5 at `watch`. |
| C15 | The toolbar placement `.bottomOrnament` MUST be drawn as `.bottomBar` is, in every device form. |
| C16 | At `vision`, a `HomeScreen` MUST be drawn as visionOS's Home View: without the glass window and the window bar, its `AppIcon`s round, in rows each offset from the one before. |
| C17 | In `swiftui`, `.focused()` MUST set the view's state to `focused`, as `.state(.focused)` does, in every device form. |
| C18 | At `tv`, a `Toggle` MUST be drawn without a switch, its row reading On or Off, or the text of its `onText` or `offText` when the source gives them. |
| C19 | The `tv` form MUST follow the mockup's appearance: `swiftui` does not list it in `darkForms`. |
| C20 | At `tv`, a `TopShelf` that is a child of a `HomeScreen` or of the screen MUST run to the screen's top, leading and trailing edges. |
| C21 | At `tv`, a `HomeDock` MUST be drawn as the Home Screen's top row of apps on a glass shelf. |
| C22 | At `tv`, an `AppIcon` MUST be a 5:3 tile with rounded corners whose name is shown only when it is focused, its artwork's ground running from edge to edge and its glyph whole in the middle; a symbol without artwork of its own MUST be drawn white, four fifths of the tile's height. |
| C23 | `PosterCard` MUST have the variants `poster` (2:3, the default) and `landscape` (16:9), its artwork drawn from its content over a gradient in its tint colour, its title and subtitle always shown under it. |
| C24 | At `watch`, a `Button` of style `.borderedProminent` or `.glassProminent` MUST be a capsule filled with its tint, the pack's green when no `.tint(…)` applies, its text black on a light tint and white on a dark one; in a `List` it MUST stand without a platter; with the role `.destructive` it MUST be filled with the danger colour. |
| C25 | At `watch`, the back button and the items of the toolbar MUST be drawn as Liquid Glass circles 35 points in diameter, 15 points from the display's side and 18 from its top, in the leading and trailing corners, an item with an icon showing only its icon; items of the bottom bar MUST stand in the bottom corners, the middle one of three 46 points; the time and title MUST stand trailing beside a leading circle and centred when there is a trailing one. Of the toolbar's items placed `.automatic` (and items without a placement) or `.primaryAction`, only the first MUST be drawn, pinned beneath the navigation bar as a watch button across the screen, above the content. |
| C26 | At `watch`, `.containerBackground(_:for:)` on the page shown MUST tint the whole display behind the content with its colour as a gradient darkening downwards, platters and buttons translucent over it; without it the display MUST stay black. In the other forms the modifier MUST be accepted and drawn as nothing. |
| C27 | At `watch`, the page indicator's dots MUST be 6 points, the selected one white; when the page shown scrolls (a `List`, `Form` or `ScrollView`), the selected one MUST be a track 21 points tall in the other dots' grey with a white thumb at its top. |
| C28 | At `watch`, a `NavigationSplitView` MUST be drawn as its sidebar alone in a navigation stack, the sidebar's title in the status row and its rows as platters. |
| C29 | At `watch`, a `Gauge` in a `Complication` MUST be drawn without the family's disc: `.accessoryCircular` as an open arc with a marker at the value, `.accessoryCircularCapacity` as a ring over a darker track, a linear style as a bar, and in a `.corner` complication of an infograph face as an arc along the dial; its colours MUST be its `.tint(…)`, a `Gradient(colors:)` running along the arc. `WatchFace` MUST have the variants `modular` (the large time, drawn when none is given) and `infograph` (an analogue dial with hands at the face's time, up to four circular complications on it and four in the corners). |
| C30 | At `tv`, the Home Screen's wallpaper, its `HomeDock` and the focused app's name MUST follow the mockup's appearance, and the artwork of a focused `PosterCard` or `AppIcon` MUST be lit from above, an unfocused one not. |
| C31 | In a `fit` figure drawn as `vision`, which has no window, the tab bar, the bottom toolbar and an `Ornament` MUST stand in the flow, whole inside the figure: the tab bar before its page, the toolbar after its content. |
| C32 | At `tv`, a `Form` of style `.columns` MUST keep its two columns, labels beside controls, without the platters of a list's rows. |
| C33 | At `watch`, a `Slider` MUST be one platter 52 points tall in three parts, parted by the display's black: minus, a thin track in the watch's green without a thumb, and plus; a slider of 2 to 12 steps MUST show them as gaps in its track. A `Stepper` MUST be the same platter with its label and value between the two keys. |
| C34 | At `watch`, a `DatePicker` MUST be a row of framed wheels, one for each part: month, day and year, or hours, minutes and the seconds or AM and PM, hours, minutes and seconds parted by colons; the middle one of a date and the minutes of a time MUST be focused, framed in green with its name on a tag; a picker of a date and a time MUST show its date with a green Next button under it. |
| C35 | At `watch`, a text field MUST be a platter at least 50 points tall with its text or prompt. |
| C36 | At `watch`, an alert, an action sheet or confirmation dialog and a sheet MUST cover the display, the time staying over them: the title and message centred, the buttons full-width capsules at the bottom, one under the other, the primary one first and filled green, a cancelling one last, a destructive one's text red; an action sheet and a sheet MUST have a round close button in the leading corner, unless the sheet's content puts its own there, and no grabber. Of a `Sheet`'s `actions:` the last one without a role is the primary one. |
| C37 | At `watch`, an indeterminate `ProgressView` MUST be a ring of six dots fading clockwise, a determinate one a white bar or ring on grey. |
| C38 | At `watch`, a `Form` of style `.columns` MUST be drawn as the watch's other forms are, without columns. |
| C39 | A `fit` figure drawn as `watch` MUST NOT be wider than its content needs because of a least width made for a larger form, and a `WatchFace` in it MUST be the whole display, 208 × 248 points. |
| V1 | The same `NavigationStack` with a `List` renders as platters on a watch, as glass in a visionOS window and as focusable rows on a TV, and unchanged on a phone. |

---

### R-REND-011 — Non-standard component roles

Real applications are full of components no UI kit ships — spreadsheets, boards, editors, chat threads, schedules. They are part of the core vocabulary so a mockup of any app can show them, styled by whichever pack is in use. The example site's *Beyond the framework kits* page exercises every one.

Some things keep their own colour whatever the theme — a terminal is dark, a video frame black, a sticky note's ink near-black on its paper — so those few declarations are fixed; everything else follows the pack's tokens. Corner radii are written once in the base stylesheet, and a pack that rounds differently overrides the rule.

**R-REND-011.TC-1 — The component roles**

Python unit tests `python/tests/test_component_roles.py` `ComponentRoleTests`: each role of C1 exists, `base` defines
its elements on it and every pack inherits them (C1); a spreadsheet draws column letters and row numbers, its values
with numbers marked for right alignment, the `A1:B1` selection with its border and its headers marked, the active cell,
the formula bar, a fill and sheet tabs, and no formula bar without `formula:` (C2, V1); a code block numbers its lines,
marks a highlighted line, and draws keyword, string, number, comment, function and type spans for swift, js, ts,
python, go, rust, json, sql, shell and html, and a terminal draws a window with prompts and commands apart from output
(C3); a gantt chart places bars on its scale, a zero-length task as a milestone, progress and today, and a schedule
places events in their day columns between its hours and draws now (C4, V2); a canvas places positioned children
absolutely (C5); the components' markup is the same in base, Fluent, Material UI, Carbon and Windows 95, and the base
stylesheet gives them colours only through tokens except the fixed colours C6 allows, and type only through tokens
except the formula bar's fx glyph (C6).

**Realizes.** F-8

| | Statement |
|---|---|
| C1 | The renderer MUST provide the roles spreadsheet, stickynote, board, boardcolumn, kanbancard, code, message, tree, treeitem, timeline, timelineitem, gantt, schedule, kbd, skeleton, swatches, canvas, media, emptystate, stat and map, and the base pack MUST name them Spreadsheet, StickyNote, Board, BoardColumn, KanbanCard, CodeEditor, CodeBlock, Terminal, MessageBubble, Comment, Tree, TreeItem, Timeline, TimelineItem, Gantt, Schedule, Kbd, Skeleton, ColorSwatches, Canvas, Whiteboard, VideoPlayer, EmptyState, Stat and Map, so every pack inherits them. |
| C2 | The spreadsheet role MUST draw column letters and row numbers, cell values from `rows:` (numbers right-aligned), the range named by `selection:` (A1 notation) with a border and tint and its row and column headers marked, the cell named by `active:`, a formula bar when `formula:` is given, cell fills from `highlight:` and sheet tabs from `sheets:`. |
| C3 | The code role MUST draw one line per source line with optional line numbers, the lines listed in `highlight:` marked, and keyword, string, number, comment, function and type spans for the languages swift, js/ts, python, go, rust, json, sql, shell and html; with `variant: terminal` it MUST draw a terminal window in which lines starting with a prompt are shown as commands. |
| C4 | The gantt role MUST place each task `(name, start, length[, progress])` on a scale of `scale:` columns, draw a zero-length task as a milestone and draw `today:` as a vertical line; the schedule role MUST place each event `(title, day, start hour, end hour[, colour])` in its day column between `startHour` and `endHour` and draw `now:` as a horizontal line. |
| C5 | The canvas role MUST be a positioned container in which children placed with `.position(x:y:)` (R-ANN-003) are laid out absolutely. |
| C6 | Component roles MUST take their colours and type from pack tokens so that every pack restyles them without new markup; a fixed colour is allowed only where the real thing does not follow the theme (the terminal and video surfaces, the sticky note's ink, avatar hues, white marks on a coloured ground, shadows), and radii are fixed in the base stylesheet, which a pack overrides. |
| V1 | `Spreadsheet(rows: [[1, 2]], selection: "A1:B1")` renders column headers A and B, row header 1, and both cells inside the selection. |
| V2 | `Gantt(scale: ["W1","W2"], tasks: [("A", 0, 1), ("M", 1, 0)])` renders one bar and one milestone. |

---

### R-REND-012 — Charts

Dashboards are among the most common mockup subjects. The chart engine draws the common chart types directly, so a mockup needs neither a chart library nor JavaScript, and charts follow the pack's palette in light and dark.

**Charts never empty (SRC-9).** Scatter, bubble, heatmap and candlestick charts drew nothing when given the one-dimensional `values:` that every other kind accepts; they now derive their marks from it.

As built, a chart with no data draws the axes of a cartesian chart (bar, line, area, combo, scatter, bubble, candlestick), the outline circle of a pie or donut, the baseline of a sparkline, the frame of a heatmap, funnel or treemap, and the empty grid of a radar chart. A candlestick chart derived from values labels each candle with the label of its closing value.

**Labels under points (#213).** A `PointMark` with a category for its `x`, the usual SwiftUI source, had its names dropped and showed 0, 1, 2
(C11).

**Text on a chart's colours (#217).** The shares of a pie, a treemap's names and a heatmap's values were drawn in white,
or in the default text colour, whatever they stood on: below 3:1 on most packs' lighter series, on a heatmap's strong
cells and on a light tint (C12). Where a design system names a colour for text on its chart colours (Chakra, Ionic,
Mantine, Fluent, the pairs `android` takes from Material for its six series, LCARS's ink, the own palettes' tile text) it is kept; elsewhere the stylesheet
works the colour out from the fill itself, with CSS relative colours: the fill is laid over the ground behind it when it
is see-through, and its luminance picks white below 0.1791 and black above, the point where both read equally, so the
choice is at least 4.58:1. A browser without relative colours keeps white. A pack whose fills let something through
names it (`--mkd-fill-seen`, `--mkd-cell-ground`, `--mkd-ground-v`); a heatmap's cell in visionOS shows the glass over the
room, so its value is judged on that.

**R-REND-012.TC-3 — Every kind draws marks from values**

Python and TypeScript render tests: for every kind of C1, `values: [3, 5, 2, 6, 4]` yields an SVG with at least one mark (`circle`, `rect`, `path`, `polygon` or `polyline` besides grid lines, axes and the gauge track); a chart with no data emits the `chart` warning (a gauge without a value does not); a bubble four times the size of another has twice its radius; the conformance cases `chart-bubble-series` and `chart-heatmap-series` cover `series:` (C8), and `chart-scatter-labels` the labels under the points, against the numbers of a chart of `points:` (C11).

**R-REND-012.TC-4 — Charts by the corpus**

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C2, C3: conformance `chart-bar-series`, `chart-bar-horizontal`, `chart-bar-stacked`, `chart-line`, `chart-area-stacked`, `chart-combo`, `chart-pie`, `chart-donut`, `chart-radar`, `chart-scatter`, `chart-bubble`, `chart-candlestick`, `chart-heatmap`, `chart-funnel`, `chart-gauge`, `chart-treemap`, `chart-sparkline` and the `chart-empty-*` cases; `python/tests/test_shapes_charts.py`; `role-chart-*` cases.

2. C5: `typescript/tests/browser/shared-examples.spec.mjs` (a chart grows at most 1.3 times with its card) and `python/tests/test_shapes_charts.py`.

**R-REND-012.TC-5 — Series colours**

Automated by the conformance case `chart-series-colours` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_series_colours_cycle_through_six_and_a_tint_sets_the_first`: seven series use `--mkd-chart-1` to `--mkd-chart-6` and the seventh returns to the first; `.tint(.red)` sets `--mkd-chart-1` on the chart.

**R-REND-012.TC-6 — Text on a chart's colours**

`typescript/tests/browser/chart-labels.spec.mjs`, in every pack, the hidden ones too, light and dark: a `Heatmap` with
`showValues`, a `PieChart`, a `DonutChart` and a `Treemap`, untinted and with each of fifteen tints (the thirteen named
colours, white and black), draw no diagnostic and at least 192 texts on a chart's colours, and none of them is
below 4.5:1 against the colour beneath it as the browser draws it (`contrast-helpers.mjs`, which composes see-through
fills over the ground behind them, the glass over the room in visionOS, and leaves hatching out as a picture).

**Realizes.** F-8

| | Statement |
|---|---|
| C1 | The chart role MUST render inline SVG for the kinds bar (vertical, `horizontal`, grouped for several series, `stacked`), histogram, line, area (`stacked`), combo (bars with the last series as a line), sparkline, pie, donut, scatter, bubble, radar, heatmap, funnel, treemap, gauge and candlestick, selected by `kind:` or by the base elements BarChart, LineChart, AreaChart, PieChart, DonutChart, ScatterChart, BubbleChart, RadarChart, Heatmap, FunnelChart, Treemap, GaugeChart, CandlestickChart, Histogram, ComboChart and Sparkline. |
| C2 | Data MUST be accepted as `values:` (one series), `series:` (several; with `seriesNames:` for the legend), `labels:` (categories), `points:` (scatter/bubble `[x, y, size]`, candlestick `[open, high, low, close]`) and `matrix:` (heatmap rows, with `yLabels:`); SwiftUI `Chart { BarMark(x: .value(…), y: .value(…)) … }` MUST be read as the equivalent bar, line, area, pie or scatter data. |
| C3 | Cartesian charts MUST draw value-axis ticks at rounded intervals, grid lines (unless `grid: false`), category labels and optional axis titles (`xLabel:`, `yLabel:`); a legend MUST be drawn when there are several named series. |
| C4 | Each series MUST be coloured with the pack token `--mkd-chart-<n>` (n = 1…6, cycling), and every mark MUST expose its colour as `--mkd-series` so packs can restyle strokes per series; `.tint()` on a chart MUST recolour its first series. |
| C5 | The chart MUST be drawn in a fixed logical canvas (`chartWidth`, `chartHeight`; default 360 × 200) that scales uniformly with its container, up to 1.3 times its size and then centred in it; a sparkline, and a chart whose frame has a height, MUST scale without that limit. |
| C6 | Given only `values:`, a scatter chart MUST plot the points (index, value), a bubble chart the same points with areas proportional to the values, a heatmap one row of cells shaded by value, and a candlestick chart one candle per value after the first (open = the previous value, close = the value, high and low 10% of the value range beyond them). |
| C7 | A chart with no usable data MUST draw its axes or outline and warn "<Element> has no data" with code `chart`; it MUST NOT render an empty SVG silently. |
| C8 | Given `series:` instead of `values:`, a scatter or bubble chart MUST plot each series as in C6 in its own colour, and a heatmap MUST draw one row of cells per series. |
| C9 | A gauge chart without `value:` MUST draw its minimum and MUST NOT be treated as a chart with no data; a pie, donut or treemap whose values are all zero or negative has no usable data. |
| C10 | A bubble's area MUST be proportional to its size (the third element of a point, or the value under C6). |
| C11 | A scatter or bubble chart of `values:` or `series:` (C6, C8) with `labels:` MUST write the labels under the points' places on the horizontal axis, at most eight evenly spaced ones, in place of the index numbers; one of `points:` keeps the numbers of its own horizontal values. |
| C12 | A name or value written on a chart's colour (a pie's or donut's share, a treemap's name and value, a heatmap's value under `showValues`) MUST be drawn at 4.5:1 or more on that colour as the reader sees it, light and dark, tinted or not: in the colour the pack's design system pairs with its chart colours, where it has one, and otherwise in white or black, whichever reads better; a see-through colour MUST be judged over the ground behind it, and a tint MUST take white or black. The colours of the slices, tiles and cells MUST stay the pack's. |
| V1 | `BarChart(values: [1, 2], labels: ["a", "b"])` renders an SVG with two bars and the labels a and b. |
| V2 | `PieChart(values: [3, 1])` renders two slices whose angles are 270° and 90°. |

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.31.7 | 2026-12-21 | as built (#252): a Text's or Label's badge in a List row is the row's grey trailing count (R-PACK-014.C5); a badge on an item of the Mac and iPad toolbar capsule stands inside the item, and on a Mac a badged box keeps clear of a following view (C22); on watchOS only the first automatic or primary-action toolbar item is drawn, pinned beneath the navigation bar (R-DEV-011.C25) |
| 0.30.4 | 2026-12-18 | as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label |
| 0.27.3 | 2026-12-16 | as built (#217): names and values on a chart's colours read in every pack, light and dark, tinted or not, in the design system's pairing or white or black; android's third text colour reads on every surface, light and dark |
| 0.27.2 | 2026-12-16 | as built (#216): the conformance case of a CommandMenu's shortcuts is named swiftui-mac-menu-keys, as a case naming a platform must be |
| 0.27.1 | 2026-12-16 | as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos |
| 0.26.25 | 2026-12-16 | as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos |
| 0.26.23 | 2026-12-16 | as built (#215): the rest of the Mac's controls, boxes and labels: grouped ground, GroupBox label, month with clock, labels beside controls, gauges, progress, small parts |
| 0.26.20 | 2026-12-16 | as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version |
| 0.26.18 | 2026-12-16 | as built (#210): the isolation test leaves out the line break, which the corpus now holds (a linefeed in text) and which draws no box; as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.16 | 2026-12-15 | as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform |
| 0.26.15 | 2026-12-15 | as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform |
| 0.26.14 | 2026-12-15 | as built (#194): one gallery entry per platform of a pack, its address, examples and snippet; visionOS ornaments and .columns forms at fit |
| 0.26.13 | 2026-12-15 | as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform |
| 0.26.9 | 2026-12-15 | as built (#204): the test cases name the spec files the browser tests moved to (forms-watch, -vision, -tv; modern-packs-fluent, -apple, -android, -gtk, -plasma) |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.26.6 | 2026-12-15 | as built (#192): TC-1 verifies C2's long title by titles cut to the letters' measured width, also in a Linux reader's wider letters |
| 0.26.5 | 2026-12-15 | as built (#191): the TV closer to Apple's pictures: a tab's symbol (C7), a Toggle's own words (C18), wide app artwork (C22), a poster's title always shown (C23), the Home Screen in both appearances and the light on the focused artwork (C30) |
| 0.26.1 | 2026-12-15 | as built (#188): the shared examples readable and on their screen in every pack (R-PACK-008.C45, TC-2); a chart grows at most 1.3 times (R-REND-012.C5); win1's short events on one line (R-PACK-020.C12) |
| 0.25.25 | 2026-12-15 | as built (#184): the watch form closer to Apple's watchOS 26 pictures: the page shown gives the title (C2), prominent buttons (C24), glass circles for back and toolbar (C25), the container background (C26), the page indicator's track (C27), the collapsed split view (C28), gauges and the infograph face (C29) |
| 0.25.12 | 2026-12-14 | as built (#170): the tvOS form — C4 and C7 as built (no chrome markup, the bezel outside, the safe area, the tab bar's size and place, capsules, rows, tvOS's type styles, focus a tenth larger and white); C17–C23 discovered: .focused() as state focused, the Toggle reading On or Off, the form following the appearance, the Home Screen's Top Shelf, top row and tiles, PosterCard's variants; TC-1, TC-2 |
| 0.25.11 | 2026-12-14 | as built (#169): the visionOS form — a root TabView and the bottom toolbar (.bottomBar too) as ornaments (C6), swiftui's darkForms lists vision (C12), .bottomOrnament drawn as .bottomBar in every form (C15), the Home View at vision (C16); TC-1, TC-2 and TC-M1 name the vision tests and clauses |
| 0.25.10 | 2026-12-14 | as built (#168): the watch form — the title under the time (C2), the examples' ids with the swiftui- prefix (C10), the places of C11 named, darkForms (C12), formVariants and the labelled wheel (C13), .verticalPage (C14); R-PACK-002 reads darkForms and formVariants; packs --json gives devices; TC-1 and TC-2 name the watch's tests |
| 0.17.1 | 2026-11-28 | as built (#105): TC-2 is a test in devices.spec.mjs, adds base phone and the measured failures; prose says how packs draw the border outside |
| 0.16.0 | 2026-11-28 | SRC-23 (#105): faithful operating-system examples — full desktop and running applications, degrading by pack period rules (ADR-25, R-PACK-031), NLS limited to the 1968 system (R-PACK-032), real logos with trademark notices (ADR-16 revised), whole-screen frames keep the device size (R-DEV-001.C4) |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.12.11 | 2026-11-27 | re-checked against R-DEV-001: unaffected (#81) |
| 0.12.10 | 2026-11-27 | as built: C6 fixed colours where the real thing keeps its colour, radii fixed in base; TC-1 verifies C1-C6 (#59) |
| 0.12.9 | 2026-11-27 | test cases backfilled: TC-1 verifies C1-C3 (#58); test cases backfilled: TC-1 rules, TC-2 a mockup in a documentation page, Chromium (#58); as built: C4 browser address also from @Screen(url:); C5 part classes of R-DEV-007 and R-DEV-010; TC-1 verifies C1-C5 (#58); as built: C2 warns only when width and height are not both given; TC-1 verifies C1-C3 (#58); as built: C3 a fit frame is not capped, its cell scrolls (R-DEV-008.C1); C4 a fit frame's cell is no size container; TC-1 rules, TC-2 Chromium measurements (#58) |
| 0.12.7 | 2026-11-27 | test cases backfilled: every C clause verified by a TC naming its tests (#56) |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.6 | 2026-11-27 | test cases name the split gallery specs (#50) (#53) |
| 0.8.11 | 2026-11-25 | as built (#14): empty menubar value draws the bar; status items in macOS order (battery, Wi-Fi, Control Center, clock); every SwiftUI command placement; warnings for an unknown menu title (C10) and placement (C11); icons, section headers and cascading submenus (C12) |
| 0.8.10 | 2026-11-25 | re-based on R-DEV-010@0.8.9: the window keeps its form below the menu bar |
| 0.8.9 | 2026-11-25 | as built: unified title bar rules (C7, C13), icon-only toolbar buttons sharing a glass capsule (C8, C14), macOS sidebar toggle and titles in the toolbar row (C9, C15, C16), windowed ignored without iPadOS chrome (C10), iPad toggle (C11), split column toolbar (C12), windowed on CLI and element (C4) (#13); as built: ipados draws a home indicator; macos title bar unified per R-DEV-010 (#13) |
| 0.8.8 | 2026-11-25 | C6: iPadOS 26 floating glass sidebar (review of #12) |
| 0.8.3 | 2026-11-25 | as built (#9): series: for scatter, bubble and heatmap (C8), gauge and all-zero pies (C9), bubble area proportional to size (C10); TC-3 counts polygons and polylines as marks |
| 0.8.1 | 2026-11-25 | as built (#8): toast at least its text's width, natural width unless the pack sets one (C6, C10); open menus and pickers in flow at fit (C7); fit dialog at least 240 x 80 (C8); sheet reaches the frame's sides and bottom (C9); V1 exempts packs whose own Alert is the framework's inline banner (antd, bootstrap, mui, shadcn) |
| 0.7.0 | 2026-11-25 | SRC-9: scatter, bubble, heatmap and candlestick derive marks from values; no silent empty chart |
| 0.2.1 | 2026-11-24 | As built: the implementation now matches the clauses; known-deviation note removed |
| 0.2.0 | 2026-11-24 | Page created |
| 0.30.4 | 2026-12-18 | as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label |
| 0.27.3 | 2026-12-16 | as built (#217): names and values on a chart's colours read in every pack, light and dark, tinted or not, in the design system's pairing or white or black; android's third text colour reads on every surface, light and dark |
| 0.27.2 | 2026-12-16 | as built (#216): the conformance case of a CommandMenu's shortcuts is named swiftui-mac-menu-keys, as a case naming a platform must be |
| 0.27.1 | 2026-12-16 | as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos |
| 0.26.25 | 2026-12-16 | as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos |
| 0.26.23 | 2026-12-16 | as built (#215): the rest of the Mac's controls, boxes and labels: grouped ground, GroupBox label, month with clock, labels beside controls, gauges, progress, small parts |
| 0.26.20 | 2026-12-16 | as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version |
| 0.26.18 | 2026-12-16 | as built (#210): the isolation test leaves out the line break, which the corpus now holds (a linefeed in text) and which draws no box; as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested |
| 0.26.16 | 2026-12-15 | as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform |
| 0.26.15 | 2026-12-15 | as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform |
| 0.26.14 | 2026-12-15 | as built (#194): one gallery entry per platform of a pack, its address, examples and snippet; visionOS ornaments and .columns forms at fit |
| 0.26.13 | 2026-12-15 | as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform |
| 0.26.9 | 2026-12-15 | as built (#204): the test cases name the spec files the browser tests moved to (forms-watch, -vision, -tv; modern-packs-fluent, -apple, -android, -gtk, -plasma) |
| 0.26.7 | 2026-12-15 | audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count |
| 0.26.6 | 2026-12-15 | as built (#192): TC-1 verifies C2's long title by titles cut to the letters' measured width, also in a Linux reader's wider letters |
| 0.26.5 | 2026-12-15 | as built (#191): the TV closer to Apple's pictures: a tab's symbol (C7), a Toggle's own words (C18), wide app artwork (C22), a poster's title always shown (C23), the Home Screen in both appearances and the light on the focused artwork (C30) |
| 0.26.1 | 2026-12-15 | as built (#188): the shared examples readable and on their screen in every pack (R-PACK-008.C45, TC-2); a chart grows at most 1.3 times (R-REND-012.C5); win1's short events on one line (R-PACK-020.C12) |
| 0.25.25 | 2026-12-15 | as built (#184): the watch form closer to Apple's watchOS 26 pictures: the page shown gives the title (C2), prominent buttons (C24), glass circles for back and toolbar (C25), the container background (C26), the page indicator's track (C27), the collapsed split view (C28), gauges and the infograph face (C29) |
| 0.25.12 | 2026-12-14 | as built (#170): the tvOS form — C4 and C7 as built (no chrome markup, the bezel outside, the safe area, the tab bar's size and place, capsules, rows, tvOS's type styles, focus a tenth larger and white); C17–C23 discovered: .focused() as state focused, the Toggle reading On or Off, the form following the appearance, the Home Screen's Top Shelf, top row and tiles, PosterCard's variants; TC-1, TC-2 |
| 0.25.11 | 2026-12-14 | as built (#169): the visionOS form — a root TabView and the bottom toolbar (.bottomBar too) as ornaments (C6), swiftui's darkForms lists vision (C12), .bottomOrnament drawn as .bottomBar in every form (C15), the Home View at vision (C16); TC-1, TC-2 and TC-M1 name the vision tests and clauses |
| 0.25.10 | 2026-12-14 | as built (#168): the watch form — the title under the time (C2), the examples' ids with the swiftui- prefix (C10), the places of C11 named, darkForms (C12), formVariants and the labelled wheel (C13), .verticalPage (C14); R-PACK-002 reads darkForms and formVariants; packs --json gives devices; TC-1 and TC-2 name the watch's tests |
| 0.17.1 | 2026-11-28 | as built (#105): TC-2 is a test in devices.spec.mjs, adds base phone and the measured failures; prose says how packs draw the border outside |
| 0.16.0 | 2026-11-28 | SRC-23 (#105): faithful operating-system examples — full desktop and running applications, degrading by pack period rules (ADR-25, R-PACK-031), NLS limited to the 1968 system (R-PACK-032), real logos with trademark notices (ADR-16 revised), whole-screen frames keep the device size (R-DEV-001.C4) |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.12.11 | 2026-11-27 | re-checked against R-DEV-001: unaffected (#81) |
| 0.12.10 | 2026-11-27 | as built: C6 fixed colours where the real thing keeps its colour, radii fixed in base; TC-1 verifies C1-C6 (#59) |
| 0.12.9 | 2026-11-27 | test cases backfilled: TC-1 verifies C1-C3 (#58); test cases backfilled: TC-1 rules, TC-2 a mockup in a documentation page, Chromium (#58); as built: C4 browser address also from @Screen(url:); C5 part classes of R-DEV-007 and R-DEV-010; TC-1 verifies C1-C5 (#58); as built: C2 warns only when width and height are not both given; TC-1 verifies C1-C3 (#58); as built: C3 a fit frame is not capped, its cell scrolls (R-DEV-008.C1); C4 a fit frame's cell is no size container; TC-1 rules, TC-2 Chromium measurements (#58) |
| 0.12.7 | 2026-11-27 | test cases backfilled: every C clause verified by a TC naming its tests (#56) |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.6 | 2026-11-27 | test cases name the split gallery specs (#50) (#53) |
| 0.8.11 | 2026-11-25 | as built (#14): empty menubar value draws the bar; status items in macOS order (battery, Wi-Fi, Control Center, clock); every SwiftUI command placement; warnings for an unknown menu title (C10) and placement (C11); icons, section headers and cascading submenus (C12) |
| 0.8.10 | 2026-11-25 | re-based on R-DEV-010@0.8.9: the window keeps its form below the menu bar |
| 0.8.9 | 2026-11-25 | as built: unified title bar rules (C7, C13), icon-only toolbar buttons sharing a glass capsule (C8, C14), macOS sidebar toggle and titles in the toolbar row (C9, C15, C16), windowed ignored without iPadOS chrome (C10), iPad toggle (C11), split column toolbar (C12), windowed on CLI and element (C4) (#13); as built: ipados draws a home indicator; macos title bar unified per R-DEV-010 (#13) |
| 0.8.8 | 2026-11-25 | C6: iPadOS 26 floating glass sidebar (review of #12) |
| 0.8.3 | 2026-11-25 | as built (#9): series: for scatter, bubble and heatmap (C8), gauge and all-zero pies (C9), bubble area proportional to size (C10); TC-3 counts polygons and polylines as marks |
| 0.8.1 | 2026-11-25 | as built (#8): toast at least its text's width, natural width unless the pack sets one (C6, C10); open menus and pickers in flow at fit (C7); fit dialog at least 240 x 80 (C8); sheet reaches the frame's sides and bottom (C9); V1 exempts packs whose own Alert is the framework's inline banner (antd, bootstrap, mui, shadcn) |
| 0.7.0 | 2026-11-25 | SRC-9: scatter, bubble, heatmap and candlestick derive marks from values; no silent empty chart |
| 0.2.1 | 2026-11-24 | As built: the implementation now matches the clauses; known-deviation note removed |
| 0.2.0 | 2026-11-24 | Page created |
