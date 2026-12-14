---
title: Atlassian (atlassian)
impl_version: 0.3.150
status: draft
updated: 2026-12-14
page_id: IMPL.ATL
---

# Atlassian — `shared/packs/atlassian/`

Implements **R-PACK-035** (#142, #143, #155) over [the packs](packs.md) (A-PACK-2): the Atlassian Design System in its visual
refresh, as Jira and Confluence Cloud show it, with three examples of its own: a Scrum board, a Confluence page and a Jira
work item.

Nothing here is copied from ADS (ADR-26.D3): its licence (<https://atlassian.design/license>, read 2026-12-14) allows use
for Atlassian add-ons only and counts the documentation as part of ADS. So the icons and logos are drawn anew, and the
colours and shadows are the pack's own approximations (ADR-26.D5).

## Files

| File | What |
|---|---|
| `shared/packs/atlassian/pack.json` | the elements over existing roles, the tokens below, the icon names, the `glyphs`, the trademark notice |
| `shared/packs/atlassian/pack.css` | the components; `--mkd-atlassian-logo`, `--mkd-jira-logo`, `--mkd-confluence-logo`; the `--mkd-mark-*` masks of the issue cards |
| `shared/packs/_partials/own-palette.css` | the rules shared with [slds](slds.md): ink for named colours, stars, accent text and a treemap's names |
| `python/tools/pack_colours.py` | `RECIPES["atlassian"]`: the base hues, the step each token takes and the rule that computes the colours; writes them into `pack.json` (`--check` reports a difference) |
| `shared/patterns/atlassian-board.mockitdown` | a Scrum board; also the conformance case of that name |
| `shared/patterns/atlassian-page.mockitdown` | a Confluence page: the page tree, byline, panel, ruled table, comments |
| `shared/patterns/atlassian-issue.mockitdown` | a Jira work item: summary, description, children and activity beside its details |
| `python/examples/site/docs/packs/atlassian.md` | the example site's page, with the board and the Confluence page |

## Icons and logos (C7, C8)

Every glyph is drawn for this pack, on a 16-point grid with 1.5-point strokes, rounded joins and square ends, after the
description in [ADS's iconography guidance](https://atlassian.design/foundations/iconography); none was copied or traced. A glyph's shapes
carry no colour: `pack.css` turns the renderer's filled glyph into an outline (`fill: none; stroke: currentColor`), and
a filled part says so itself. The glyphs redraw the built-in icons under their own names, so every alias of a built-in
icon draws the pack's (R-ASSET-005.C7: `Renderer.icon` tries the pack's glyphs with the name `icons.resolve` gives, in
`render/html.py` and `render/html.ts`); `apple.logo` keeps the shared glyph. The `space.*` glyphs are invented project
tiles in the palette's colours.

A space's picture (`space.blue` and five more) is a white drawing on a tile in the token `tile-*`, the only glyphs with a
colour of their own; the logos' colours are written in `pack.css`, as they belong to the marks.

The logos are the glyphs `atlassian`, `jira` and `confluence`, an empty `<g/>` whose `svg` gets the logo as its
background: `TopNavigation`'s `product:` is the role's `logo`, an icon name.

An `IssueCard` is a grid: the summary, the labels, then a row made of `::before` (the type's mark), the key, the points,
`::after` (the priority's mark) and the assignee; `.mkd-kanbancard__footer` is `display: contents`. The marks are the
glyphs' paths again as masks; `AtlassianArtworkTests` fails when the two differ. `points:` is the role's `comments`,
its icon hidden.

## Colours (C3, ADR-26.D5)

The colours are the pack's own. They come close to the look of the refreshed Jira and Confluence and are none of ADS's
values; #155 replaced the documented ones. Edit `RECIPES["atlassian"]` in `python/tools/pack_colours.py`, never a colour in
`pack.json`, then run it, `tools/sync_shared.py` and the tests.

**The rule** is the one of [slds](slds.md#colours-c3-adr-26d5): an OKLCH hue and chroma, one ladder of lightness (20, 25, 30, 36, 44,
50, 55, 64, 72, 80, 88, 93, 97 %), `/15` for 15 % opacity. The thirteen hues are chosen by eye for this pack on its three
examples. `navy`, `wine` and `plum` are `blue`, `red` and `purple` with less chroma, for the dark appearance's filled
grounds, which were glaring in the full hue; `yellow` has a high chroma because the rule takes a third of it away at 80 %.
The shadow of level n is `0 n 3n` over `0 0 n` (pixels) in one colour: light `neutral-20` at 18 % and 24 %, dark `black` at
45 % and 55 %; cards take level 1, everything that floats level 4.

| Hue | Angle | Chroma | At 55 % |
|---|---|---|---|
| `neutral` | 270 | 0.006 | `#707175` |
| `blue` | 258 | 0.18 | `#1f6dd8` |
| `navy` | 258 | 0.07 | `#58739b` |
| `teal` | 218 | 0.12 | `#047f97` |
| `green` | 158 | 0.14 | `#038754` |
| `lime` | 126 | 0.19 | `#5d7f00` |
| `yellow` | 88 | 0.25 | `#8d6d01` |
| `orange` | 56 | 0.18 | `#ab5902` |
| `red` | 29 | 0.19 | `#c93126` |
| `magenta` | 348 | 0.18 | `#b73884` |
| `purple` | 310 | 0.18 | `#914bbe` |
| `wine` | 25 | 0.08 | `#9b5f5a` |
| `plum` | 310 | 0.08 | `#806495` |

**The tokens**, light / dark; one value where both are the same.

| Token | Step | Value |
|---|---|---|
| `bg` | `white` / `neutral-25` | `#ffffff` / `#202225` |
| `surface` | `white` / `neutral-25` | `#ffffff` / `#202225` |
| `surface-2` | `neutral-97` / `neutral-20` | `#f5f5f5` / `#151619` |
| `surface-3` | `neutral-93` / `neutral-36` | `#e7e8e9` / `#3c3d40` |
| `raised` | `white` / `neutral-30` | `#ffffff` / `#2d2e31` |
| `overlay` | `white` / `neutral-30` | `#ffffff` / `#2d2e31` |
| `fg` | `neutral-30` / `neutral-88` | `#2d2e31` / `#d7d7d9` |
| `fg-2` | `neutral-44` / `neutral-80` | `#515256` / `#bdbec0` |
| `fg-3` | `neutral-50` / `neutral-72` | `#626367` / `#a3a4a8` |
| `fg-disabled` | `neutral-20/35` / `neutral-97/30` | `rgba(21, 22, 25, 0.35)` / `rgba(245, 245, 245, 0.3)` |
| `border` | `neutral-20/15` / `neutral-97/15` | `rgba(21, 22, 25, 0.15)` / `rgba(245, 245, 245, 0.15)` |
| `divider` | `neutral-20/15` / `neutral-97/15` | `rgba(21, 22, 25, 0.15)` / `rgba(245, 245, 245, 0.15)` |
| `border-strong` | `neutral-55` / `neutral-64` | `#707175` / `#8b8c90` |
| `accent` | `blue-55` / `blue-72` | `#1f6dd8` / `#68a5ff` |
| `on-accent` | `white` / `neutral-20` | `#ffffff` / `#151619` |
| `accent-soft` | `blue-93` / `navy-30` | `#dbe9fe` / `#162e50` |
| `selected-fg` | `blue-50` / `blue-72` | `#085dc7` / `#68a5ff` |
| `selected-line` | `blue-50` / `blue-72` | `#085dc7` / `#68a5ff` |
| `link` | `blue-50` / `blue-72` | `#085dc7` / `#68a5ff` |
| `focus` | `blue-64` / `blue-80` | `#3e89f7` / `#95c0ff` |
| `neutral` | `neutral-20/5` / `neutral-97/8` | `rgba(21, 22, 25, 0.05)` / `rgba(245, 245, 245, 0.08)` |
| `neutral-hover` | `neutral-20/12` / `neutral-97/15` | `rgba(21, 22, 25, 0.12)` / `rgba(245, 245, 245, 0.15)` |
| `neutral-bold` | `neutral-30` / `neutral-88` | `#2d2e31` / `#d7d7d9` |
| `disabled-bg` | `neutral-20/5` / `neutral-97/8` | `rgba(21, 22, 25, 0.05)` / `rgba(245, 245, 245, 0.08)` |
| `field-bg` | `white` / `neutral-25` | `#ffffff` / `#202225` |
| `field-border` | `neutral-64` | `#8b8c90` |
| `danger` | `red-50` / `red-72` | `#b71b14` / `#ff7362` |
| `danger-bg` | `red-93` / `wine-30` | `#ffe0db` / `#4f1a18` |
| `danger-soft` | `red-88` / `wine-36` | `#ffc9c0` / `#602a27` |
| `danger-fill` | `red-55` / `red-72` | `#c93126` / `#ff7362` |
| `danger-line` | `red-72` / `red-50` | `#ff7362` / `#b71b14` |
| `danger-strong` | `red-36` / `red-88` | `#780101` / `#ffc9c0` |
| `danger-icon` | `red-55` / `red-64` | `#c93126` / `#e95142` |
| `warning` | `orange-50` / `yellow-80` | `#964d01` / `#e9b606` |
| `warning-bg` | `yellow-97` / `orange-30` | `#fcf5e3` / `#482200` |
| `warning-soft` | `yellow-88` / `orange-36` | `#f3d489` / `#5f2e00` |
| `warning-fill` | `yellow-80` | `#e9b606` |
| `warning-line` | `yellow-80` / `orange-50` | `#e9b606` / `#964d01` |
| `warning-strong` | `orange-36` / `yellow-88` | `#5f2e00` / `#f3d489` |
| `warning-icon` | `orange-64` / `yellow-80` | `#d16e02` / `#e9b606` |
| `on-warning` | `neutral-25` / `neutral-20` | `#202225` / `#151619` |
| `success` | `lime-44` / `lime-80` | `#435d00` / `#a9cc6f` |
| `success-bg` | `lime-93` / `lime-30` | `#e0eece` / `#243400` |
| `success-soft` | `lime-88` / `lime-36` | `#cbe1ab` / `#314501` |
| `success-fill` | `lime-55` / `lime-72` | `#5d7f00` / `#89b718` |
| `success-line` | `lime-72` / `lime-50` | `#89b718` / `#516f01` |
| `success-strong` | `lime-36` / `lime-88` | `#314501` / `#cbe1ab` |
| `success-icon` | `lime-55` / `lime-72` | `#5d7f00` / `#89b718` |
| `discovery` | `purple-50` / `purple-80` | `#823bae` / `#d5a8f8` |
| `discovery-bg` | `purple-93` / `plum-30` | `#f1e1fd` / `#3a204b` |
| `discovery-soft` | `purple-88` / `plum-36` | `#e6cbfc` / `#4a305c` |
| `discovery-fill` | `purple-55` / `purple-72` | `#914bbe` / `#c583f2` |
| `discovery-line` | `purple-72` / `purple-50` | `#c583f2` / `#823bae` |
| `discovery-strong` | `purple-36` / `purple-88` | `#590281` / `#e6cbfc` |
| `discovery-icon` | `purple-55` / `purple-64` | `#914bbe` / `#ad67dc` |
| `info` | `blue-50` / `blue-80` | `#085dc7` / `#95c0ff` |
| `info-bg` | `blue-93` / `navy-30` | `#dbe9fe` / `#162e50` |
| `info-soft` | `blue-88` / `navy-36` | `#c0d9fe` / `#253d61` |
| `info-fill` | `blue-55` / `blue-72` | `#1f6dd8` / `#68a5ff` |
| `info-line` | `blue-72` / `blue-50` | `#68a5ff` / `#085dc7` |
| `info-strong` | `blue-36` / `blue-88` | `#003981` / `#c0d9fe` |
| `info-icon` | `blue-55` / `blue-64` | `#1f6dd8` / `#3e89f7` |
| `gray-line` | `neutral-80` / `neutral-50` | `#bdbec0` / `#626367` |
| `gray-strong` | `neutral-25` / `neutral-93` | `#202225` / `#e7e8e9` |
| `scrim` | `neutral-20/50` / `black/60` | `rgba(21, 22, 25, 0.5)` / `rgba(0, 0, 0, 0.6)` |
| `chrome-bg` | `neutral-93` / `neutral-30` | `#e7e8e9` / `#2d2e31` |
| `chrome-fg` | `neutral-30` / `neutral-88` | `#2d2e31` / `#d7d7d9` |
| `grid-line` | `neutral-20/15` / `neutral-97/15` | `rgba(21, 22, 25, 0.15)` / `rgba(245, 245, 245, 0.15)` |
| `marquee` | `blue-64` / `blue-80` | `#3e89f7` / `#95c0ff` |
| `color-red` | `red-55` / `red-64` | `#c93126` / `#e95142` |
| `color-orange` | `orange-64` / `orange-72` | `#d16e02` / `#f1841d` |
| `color-yellow` | `yellow-72` / `yellow-80` | `#cb9e05` / `#e9b606` |
| `color-green` | `green-64` / `green-72` | `#22a56a` / `#50bd85` |
| `color-mint` | `lime-64` / `lime-72` | `#749c04` / `#89b718` |
| `color-teal` | `teal-64` / `teal-72` | `#079cba` / `#3db5d3` |
| `color-cyan` | `teal-72` / `teal-80` | `#3db5d3` / `#80cbe0` |
| `color-blue` | `blue-64` | `#3e89f7` |
| `color-indigo` | `blue-50` / `blue-72` | `#085dc7` / `#68a5ff` |
| `color-purple` | `purple-64` | `#ad67dc` |
| `color-pink` | `magenta-64` | `#d6559f` |
| `color-brown` | `orange-50` / `orange-64` | `#964d01` / `#d16e02` |
| `color-gray` | `neutral-64` | `#8b8c90` |
| `ink-red` | `red-50` / `red-72` | `#b71b14` / `#ff7362` |
| `ink-orange` | `orange-50` / `orange-72` | `#964d01` / `#f1841d` |
| `ink-yellow` | `yellow-50` / `yellow-80` | `#7b5f01` / `#e9b606` |
| `ink-green` | `green-50` / `green-72` | `#037649` / `#50bd85` |
| `ink-mint` | `lime-44` / `lime-72` | `#435d00` / `#89b718` |
| `ink-teal` | `teal-44` / `teal-80` | `#005d6f` / `#80cbe0` |
| `ink-cyan` | `teal-50` / `teal-72` | `#046f85` / `#3db5d3` |
| `ink-blue` | `blue-50` / `blue-72` | `#085dc7` / `#68a5ff` |
| `ink-indigo` | `blue-44` / `blue-80` | `#014da9` / `#95c0ff` |
| `ink-purple` | `purple-50` / `purple-72` | `#823bae` / `#c583f2` |
| `ink-pink` | `magenta-50` / `magenta-72` | `#a62675` / `#ee74b7` |
| `ink-brown` | `orange-44` / `orange-80` | `#7e4001` / `#f9a96f` |
| `ink-gray` | `neutral-44` / `neutral-80` | `#515256` / `#bdbec0` |
| `ink-star` | `yellow-64` / `yellow-80` | `#ad8604` / `#e9b606` |
| `bold-blue` | `blue-55` / `blue-72` | `#1f6dd8` / `#68a5ff` |
| `bold-green` | `green-50` / `green-72` | `#037649` / `#50bd85` |
| `bold-orange` | `orange-55` / `orange-72` | `#ab5902` / `#f1841d` |
| `bold-purple` | `purple-55` / `purple-72` | `#914bbe` / `#c583f2` |
| `bold-red` | `red-55` / `red-72` | `#c93126` / `#ff7362` |
| `bold-teal` | `teal-50` / `teal-72` | `#046f85` / `#3db5d3` |
| `bold-magenta` | `magenta-55` / `magenta-72` | `#b73884` / `#ee74b7` |
| `bold-gray` | `neutral-55` / `neutral-72` | `#707175` / `#a3a4a8` |
| `tile-fg` | `white` / `neutral-20` | `#ffffff` / `#151619` |
| `tile-blue` | `blue-64` | `#3e89f7` |
| `tile-green` | `green-64` | `#22a56a` |
| `tile-orange` | `orange-64` | `#d16e02` |
| `tile-purple` | `purple-64` | `#ad67dc` |
| `tile-teal` | `teal-64` | `#079cba` |
| `tile-red` | `red-64` | `#e95142` |
| `chart-1` | `blue-55` / `blue-64` | `#1f6dd8` / `#3e89f7` |
| `chart-2` | `lime-55` / `lime-72` | `#5d7f00` / `#89b718` |
| `chart-3` | `purple-55` / `purple-72` | `#914bbe` / `#c583f2` |
| `chart-4` | `orange-55` / `orange-72` | `#ab5902` / `#f1841d` |
| `chart-5` | `blue-36` / `blue-80` | `#003981` / `#95c0ff` |
| `chart-6` | `purple-36` / `purple-64` | `#590281` / `#ad67dc` |
| `code-bg` | `neutral-97` / `neutral-20` | `#f5f5f5` / `#151619` |
| `code-fg` | `neutral-30` / `neutral-88` | `#2d2e31` / `#d7d7d9` |
| `code-kw` | `red-50` / `red-72` | `#b71b14` / `#ff7362` |
| `code-str` | `lime-44` / `lime-80` | `#435d00` / `#a9cc6f` |
| `code-num` | `yellow-44` / `yellow-80` | `#674f02` / `#e9b606` |
| `code-comment` | `neutral-50` / `neutral-72` | `#626367` / `#a3a4a8` |
| `code-fn` | `green-44` / `green-80` | `#02633c` / `#89d0a7` |
| `code-type` | `blue-50` / `blue-80` | `#085dc7` / `#95c0ff` |
| `callout` | `magenta-55` / `magenta-72` | `#b73884` / `#ee74b7` |
| `on-callout` | `white` / `neutral-20` | `#ffffff` / `#151619` |
| `note` | `yellow-88` / `yellow-36` | `#f3d489` / `#4d3a01` |
| `term-bg` | `neutral-25` / `neutral-20` | `#202225` / `#151619` |
| `term-fg` | `neutral-88` | `#d7d7d9` |
| `term-prompt` | `lime-80` | `#a9cc6f` |
| `map-land` | `neutral-93` / `neutral-30` | `#e7e8e9` / `#2d2e31` |
| `map-water` | `teal-88` / `teal-36` | `#b5e0ed` / `#014553` |
| `map-park` | `lime-88` / `lime-36` | `#cbe1ab` / `#314501` |
| `map-road` | `white` / `neutral-50` | `#ffffff` / `#626367` |

**Contrast.** Text has 4.5:1; the outline of a field, a checkbox and a radio button, a status icon and a chart's mark 3:1 on
the grounds they are drawn on, in light and dark, disabled parts excepted. `AtlassianPackTests` checks the pairs of tokens the stylesheet puts
together, and `web-packs.spec.mjs` measures every text of every element and example as rendered. What that decided:

- The search field of `TopNavigation` has the outline of every other field instead of a faint one. Buttons, segmented
  controls and steppers keep the faint `border`: their labels and icons show them.
- Text in a named colour takes `ink-*`, a rating's stars `ink-star`, text in the accent colour `link` (it would fail on a
  selected ground), a treemap's names `tile-fg`, so the chart colours are at 55 % or darker in light and at 64 % or
  lighter in dark.
- Fills that carry white text in light (`danger-fill`, `success-fill`, the avatars' `bold-*`) are at 55 % or darker, and at 72 %
  under dark text in dark.

**Compared** once with the original's value for the same role, outside the repository (#155): 276 colours, light and
dark, each shadow layer and the tiles of the spaces' pictures included; none is equal, pure white apart.

## Sizes and type (C3)

| Tokens | Scale |
|---|---|
| `radius-xs`, `-s`, `-m`, `-l`, `-xl`, `-pill` | 2, 4, 6, 8, 12 px, and 9999 px for round ends |
| `gap`, `pad`, `control-h`, `icon-size` | 8, 16, 32, 16 px |
| `fs-*` | whole pixels: 11, 12, 14 (the body), 16, 20, 24, 28 and 32 |
| `fw-*` | 400; titles, headline and overline 650 |
| `line-height`, `icon-stroke` | 1.4286; 1.5 |
| `font` | `"Atlassian Sans"`, `"Charlie Text"`, then the system's sans-serif |
| `font-mono` | `"Atlassian Mono"`, then the system's monospace |

The top navigation is 56 px high and the side navigation 320 px wide.

## Comments and page tables (C13)

`Comment` is the shared element (role `message`, variant `comment`), not one of the pack's own. `pack.css` lays its
`.mkd-message__stack` out as a grid: the author and the time, which the renderer writes last, share the first row by
`order`; the bubble spans the second, without fill or padding. The actions are the comment's children, a `ButtonGroup` of
`subtle-link` buttons; the dots are `::before` of every button but the first. A `Comment` among the children is a reply.

`DynamicTable(variant: "bordered")` sets `data-variant` on `.mkd-table-wrap`, which rules the cells and fills the header
with `surface-3`. Neither part needed a new token.

## Shared examples

All twelve were looked at in light and dark. What that changed in `pack.css`: words in a named colour take `ink-*`
while charts and dots keep `color-*`; a list inside a card is transparent, as a card is
lighter than the page in dark; picture placeholders take `surface-3`; counts are neutral, only a notification count and
a dot are red.

Looked at again in both appearances with #143, none needing a variant or omission. What the two new examples changed for
them: a `Label`'s icon takes the text's colour instead of the accent's, unless it is a work item type or priority; the
items of a `SegmentedControl` are as wide as their text before they share what is left; the reviews of `product-page` are
drawn as comments.

In the fonts of macOS both examples end within the screen's 754 px. In DejaVu Sans (Linux) the summary of
`atlassian-issue` takes a second line and the page is 9 px longer, as a page in a browser may be; what the window then
cuts off is part of the empty padding below the last comment. The browser test fails when more than that padding is cut
or the page is wider than the screen.

## Compared with

Own renders in Chromium, light and dark, beside pages fetched 2026-12-14: ADS's component pages under
<https://atlassian.design/components> (button, lozenge, badge, tag, avatar, flag, section message, inline message,
banner, modal dialog, tabs, dynamic table, text field, select, checkbox, toggle, progress bar, breadcrumbs, page
header, empty state, navigation system), its [logos page](https://atlassian.design/foundations/logos) and Jira's
[new navigation](https://support.atlassian.com/jira-software-cloud/docs/what-is-the-new-navigation-in-jira/). The
columns and cards of a board after the refresh were compared with the small pictures there and with the pre-refresh board on
[Atlassian's product page](https://www.atlassian.com/software/jira/features/scrum-boards). The dark appearance of
whole pages and the phone frame were compared only with their known layout.

`atlassian-page` (#143): the side navigation and page tree beside the screens in Confluence's
[new navigation](https://support.atlassian.com/confluence-cloud/docs/what-is-the-new-navigation-in-confluence/), the page's
actions, title, byline and headings beside those on [its product page](https://www.atlassian.com/software/confluence), the
comments beside ADS's [comment](https://atlassian.design/components/comment/examples). The ruled table's fill and
the place of the comments below the page are known layout. `atlassian-issue` (#143): the arrangement beside the
annotated picture in [Update a work item's details](https://support.atlassian.com/jira-software-cloud/docs/update-a-work-items-details/),
which shows Jira before the refresh; the refreshed status button beside the pictures on
[Jira's features page](https://www.atlassian.com/software/jira/features). No picture of a whole refreshed work item was found.

ADS's documentation mentions a feature flag that makes selected items neutral; the pack keeps them blue.

## Debugging

- `test_colours_are_the_rules` fails: a colour was edited in `pack.json`, or a new colour token is not in the recipe.
- An icon shows as a black blob: its glyph relies on the outline rule, and the svg's `data-icon` does not start with
  `atlassian:`.
- A card's mark is blank: the type or priority has no `--mkd-mark-*` rule.

Tests: IT-87, IT-78.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.138 | 2026-12-14 | Page written: the atlassian pack, its icons, logos, token values and Scrum board (#142) |
| 0.3.139 | 2026-12-14 | The Confluence page and the work item; comments and page tables; the shared examples again (#143) |
| 0.3.149 | 2026-12-14 | Colours and shadows of the pack's own in place of the documented ones: the base hues, the rule and the tokens; contrast; the partial shared with slds (#155) |
| 0.3.150 | 2026-12-14 | What the browser test asks of the two examples' height in a wider font (#158) |
