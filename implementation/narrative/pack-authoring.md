---
title: Pack authoring guide
impl_version: 0.3.194
status: draft
updated: 2026-12-15
page_id: IMPL.PACKAUTH
---

# Pack authoring guide

How to write a design pack — a new framework for mockitdown, or a site's own design system. The
rules are in the specification ([Pack format](../specification/packs/format.md),
[Markup and CSS contract](../specification/rendering/css-contract.md)); this page is the workflow.

## 1. Create the directory

```text
packs/acme/
  pack.json
  pack.css
```

Built-in packs live in `shared/packs/<id>/` (copied into the Python package at build time); a site pack lives in any directory listed in
the extension's `pack_paths` (or `-P` on the CLI).

## 2. Describe the framework in `pack.json`

Start from identity, inheritance and platform:

```json
{
  "id": "acme", "name": "Acme", "framework": "Acme Design System", "version": "3.2",
  "extends": "base", "modules": ["AcmeUI"],
  "device": "desktop", "chrome": {"desktop": "browser", "phone": "ios"}
}
```

A pack for a platform with forms of its own (a watch, a television) adds them to `sizes` and `chrome`; a form
drawn dark in both appearances is listed in `darkForms`, and an element drawn otherwise at a form (a Picker as a
wheel on a watch) in `formVariants`: `{"watch": {"Picker": {"menu": "wheel"}}}` (R-DEV-011.C12, C13). A size
set to `null` drops a form the parent offers.

A pack whose screens may be drawn as another form inside the same frame (Mac Catalyst's Mac and iPad idioms)
names them in `idioms` (`{"mac": "desktop", "pad": "tablet"}`) with the default in `idiom`, and a modifier setting
the attribute `idiom` on the root view (an idiom mapped to `null` draws at the device's own form, and `formIdioms`
chooses an idiom per device form, as Ionic's `{"phone-android": "md"}` does); `variantNames` renames the variants its element names are written with
(`{"UIButton": {"filled": "borderedProminent"}}`); `windowToolbar` names the element which, written first,
unifies the macOS title bar with the toolbar (R-PACK-002.C12 to C14). A child's figures carry its parent's class
too, so its `pack.css` holds only what it adds (R-PACK-003.C7).

A framework that spans several systems names them in `platforms` (R-PACK-047), the default first:
`{"macos": {"name": "Acme for macOS", "group": "Desktop", "devices": ["desktop"], "omits": ["Chip"]}}`. An element
not on all of them lists its own in `platforms`, a variant in the element's `variantPlatforms`
(`{"link": ["macos"]}`). A platform the gallery's shared examples do not suit writes `"sharedExamples": false`,
and one that imitates a version of its own names it in `version` (`"macOS 26 SDK"`; absent: the pack's). Where an element's `sample` does not suit a platform,
`"samples": {"Chip": "Chip(\"On\")"}` gives the platform its own, for inherited elements too. This
decides only what each platform's Reference page and gallery entry show: every element still renders
everywhere. A child pack does not inherit platforms. Rules of `pack.css` keyed on a chrome kind also need the
frame's `data-platform`, since a `fit` sample has no chrome.

Then, in this order:

1. **Tokens.** Copy the base token names and set the framework's light and dark values — colours,
   radii, shadows, font stack, base size, control height, and the `fs-*`/`fw-*` type ramp. Most of
   a pack's look comes from tokens.
2. **Modifier maps.** Map the framework's style vocabulary onto attributes, for example
   `"appearance": {"attr": "variant"}` so `.appearance(.accent)` becomes `data-variant="accent"`.
3. **Elements.** For each framework component, pick the [render role](../specification/rendering/roles.md)
   whose markup fits, the positional parameters, defaults and documented variants:

    ```json
    "InfoBar": {"role": "alert", "params": ["title", "message"], "defaults": {"variant": "infobar"},
                "variants": ["informational", "success", "warning", "error"],
                "doc": "InfoBar(\"Saved\", message: \"…\", severity: .success)"}
    ```

    Use the framework's own component names; keep the core names working (they are inherited).

    Where the Reference gallery's generic sample cannot show what an element is for (a picker with no
    options, a chart with no data, a tab alone), add `"sample"`: one call in the pack's vocabulary
    (R-PACK-013). The generator uses it verbatim and stops, naming the pack and the element, if it renders
    with a diagnostic; for an element with variants it must be a call of that element, because each
    variant is shown as the sample with `.variant("…")` appended:

    ```json
    "Picker": {"role": "select", "params": ["label"], "variants": ["menu", "segmented", "inline"],
               "sample": "Picker(\"Flavor\", selection: \"Vanilla\") { Text(\"Chocolate\"); Text(\"Vanilla\"); Text(\"Strawberry\") }"}
    ```

    Then run `tools/gen_reference.py` and look at the card.

    An element inherits its role's [role rules](architecture/roles.md) (which children it may hold, in
    the design tools). To tighten them for one element, add `"rules": {"accepts": [...]}` with role
    names or `@category` entries; it replaces the role's list and may only narrow it, unless the
    roles beyond it are also listed in `"widens": [...]` (a test fails otherwise). The sapui5
    `ObjectPageLayout` has `{"accepts": ["section", "card", "tabs"], "widens": ["tabs"]}`: a vertical
    stack holds no tab view, but an object page holds its `AnchorBar`. Rendering ignores it.

    Each argument's type comes from its role too ([types](architecture/types.md)), so an element
    needs none of its own. When one of its parameters differs from its role's, or it takes one its
    role does not read, add `"types": {"<name>": "<type>"}` (`text`, `number`, `bool`, `color`,
    `icon`, or `{"type": "enum", "values": [...]}`, `{"type": "array", "items": ...}`,
    `{"type": "number", "min": 0, "max": 10}`); a label it types is no longer warned as not
    understood. `params` stays the list of positional names. A test fails on an unknown type.
4. **Fonts, sizes, icons** when the framework's type names, device sizes or icon names differ.
   A frame drawn with chrome `none` must keep every point of its device size (R-DEV-001.C4): draw a
   bezel or border around it as an `outline` (with `border: 0`), and spread any `box-shadow` by the
   outline's width, never as a `border`, which `box-sizing: border-box` would take from the screen.
   `base` already draws a 1-point outline in `--mkd-border`.

5. **Period rules**, for a pack that imitates an operating system older than today's (R-PACK-031):
   `glyphs` (the system's own icons, SVG markup in a 16 × 16 box) and a `period` with its `palette`,
   the map from core icon names to those glyphs, an `iconFallback` (a glyph or `"text"`) and its
   `imagery`. Then paint only palette colours in `pack.css` and draw the controls the system lacked as
   its nearest ones; `typescript/tests/browser/period.spec.mjs` checks every example and sample of the
   pack against the palette. See [Packs](architecture/packs-retro.md#period-rules-period-and-glyphs-in-packjson-r-pack-031-adr-25).

6. **Trademarks**, for a pack that draws a real product's logo or icon (the Apple logo, the Windows
   flag, the Amiga key; ADR-16): one sentence in `trademarks` naming each mark and its owner, for
   example `"trademarks": "Apple, the Apple logo and Macintosh are trademarks of Apple Inc."`
   (R-PACK-008.C11). Draw the marks as SVG or CSS in the pack's own files. The notice appears in the
   gallery's pack facts and under a closing "Trademarks" heading of the pack's Reference page; a pack
   extending yours inherits it unless it declares its own. `test_pack_registry.py` fails for a pack
   whose element, icon or glyph names say `logo`, `AppleMenu`, `StartButton` or `StartOrb` without one.

## 3. Style the roles in `pack.css`

- Scope every selector with `.mkd-pack-acme` (the contract test fails otherwise).
- Select role classes, part classes and `data-*` attributes only; use `data-el` for
  framework-native elements that share a role.
- Use tokens for every colour, radius, shadow and font; never branch on appearance.
- Write lengths in px as the framework specifies them; they are scaled automatically.
- In a built-in pack, a block of rules another pack already has belongs in a partial
  (`shared/packs/_partials/<name>.css`, every selector starting with `.mkd-scope`), included by both
  with `@import "../_partials/<name>.css";` at the top of their `pack.css`; the builds resolve it into
  each copy. A site pack (`-P packs`) cannot use partials: its `@import` is refused at load.
- `test_no_duplicated_css_runs` fails when six consecutive lines of a built-in `pack.css` or partial
  appear again, in another stylesheet or the same one. Move the rules into a partial (or into `base`,
  for a rule every pack needs); where the two packs differ in a name, list both names in the partial's
  selector, and where they differ in a value, let the partial read a custom property the pack sets.
  Inside one stylesheet, give the two selectors one rule. Check the move with the migration screenshots
  (`typescript/tests/browser/css-migration.spec.mjs`, see [Testing](testing.md) IT-27).

Inspect the markup a role emits with `mockitdown render`:

```sh
echo 'import AcmeUI
InfoBar("Saved", severity: .success)' | mockitdown render - -P packs --device fit
```

At `fit`, set the screen's padding with the token `--mkd-fit-padding` (not `padding`), so that sheets
bleed to the frame's edges (R-DEV-008.C9). Never give a row child `min-width: 0` to make it fit, and
never position a popup, drawer or label absolutely without leaving it room at `fit`: the gallery's
geometry tests (IT-16) fail on a squeezed control or a frame narrower than its content. A tooltip
arrow drawn as `::after` hides the base `.mkd-tooltip__arrow`.

## 4. Check it

```sh
mockitdown elements acme -P packs --markdown     # the catalogue
mockitdown check examples/*.mockitdown -P packs   # your examples
python -m unittest tests.test_packs               # built-in packs: the contract
```

For a built-in pack, add a page to `python/examples/site/docs/packs/` with simple controls, forms, lists,
navigation and at least one complete screen following the framework's common patterns, in light and
dark (`appearance="both"`), and add it to the example site's navigation. Then generate the pack's
element catalogue into the specification's [Pack catalogue](../specification/packs/catalogue.md).

List a built-in pack once in `python/tools/pack_groups.py`, at its place in its group: `RETRO` or `RETRO_MOBILE`
(every one a period system, by year), `WEB` (every one a toolkit, in any order: the Web group is sorted by the label
each entry shows, case ignored, `BY_LABEL` and `label_key`), or `_DESKTOP` (by the desktop market share of its system,
the figures and their source in the comment) or `_MOBILE`, where the id is followed by what the pack imitates —
`TOOLKIT`, `MODERN_SYSTEM` (today's, no `period`) or `PERIOD_SYSTEM` (a `period` is due). `GROUPS` is the order of the
groups, `LABELS` a menu label other than the pack's name (the handhelds' years). Everything else is
derived: `gen_reference.py` orders the Reference menus, the Reference page and `shared/reference/index.json` by it
(the index carries a `LABELS` entry as the pack's `name`), the gallery's side panel and the designer's pack choice
read that index, and the hand-written User guide menu is checked against it (`test_site_nav.py`,
`test_group_order.py`); the tests take from it which packs must be shipped, owe a `period`, owe a desktop and
application examples, and the order of both navigations. Until a
system pack's examples are complete, name it in `DESKTOP_ONLY` or `NOT_RUNNING` of `test_retro_packs.py`.

A pack with platforms is listed at the place of its default platform; the others go to the end of the group they
name, or after the pack `PLATFORM_AFTER` gives.

The trademark lists of `test_pack_registry.py` are separate on purpose: each logo and notice is reviewed by hand.

## Fidelity checklist

- Typography: font stack, base size, the type ramp, weights.
- Density: control heights, paddings, list row heights.
- Shape: radii per component, borders vs. elevation.
- Colour: accent and its on-colour, surfaces, status colours — in light and dark.
- States: hover is not shown; selected, disabled, error, on/off, progress must be.
- Chrome: the platform's window or device frame.


## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Page written |
| 0.3.2 | 2026-11-25 | Built-in packs in shared/packs (#1) |
| 0.3.9 | 2026-11-25 | Fit padding token, rows and popups at fit, tooltip arrows (#8) |
| 0.3.11 | 2026-11-25 | Declared element samples (`sample`) (#10) |
| 0.3.23 | 2026-11-27 | Stylesheet partials for built-in packs (R-PACK-018) (#54) |
| 0.3.24 | 2026-11-27 | The duplicate check and how to resolve it (R-PACK-018.C9) (#55) |
| 0.3.44 | 2026-11-28 | Element `rules` narrowing the role rules (#28) |
| 0.3.49 | 2026-11-28 | Element `types` (#33) |
| 0.3.83 | 2026-11-28 | A bezel around a chrome-`none` frame is an outline, never a border (R-DEV-001.C4, #105) |
| 0.3.84 | 2026-11-28 | Step 5: period rules for an operating-system pack (R-PACK-031, #106) |
| 0.3.85 | 2026-11-28 | Step 6: a trademark notice for a pack drawing real logos (R-PACK-008.C11, #107) |
| 0.3.128 | 2026-12-14 | Element `rules` may widen the role by the roles `widens` lists (#85) |
| 0.3.154 | 2026-12-14 | Where a built-in pack is listed: `tools/pack_groups.py` (#165) |
| 0.3.161 | 2026-12-14 | A pack's own device forms, `darkForms` and `formVariants` (R-DEV-011, #168) |
| 0.3.166 | 2026-12-14 | `idioms`, `idiom`, `variantNames`, `windowToolbar`, a size `null`; the figure's lineage classes (#173) |
| 0.3.169 | 2026-12-15 | `formIdioms` and an idiom drawn at the device's own form (#176) |
| 0.3.191 | 2026-12-15 | `platforms`, an element's `platforms` and `variantPlatforms`, `PLATFORM_AFTER` (R-PACK-047, #193) |
| 0.3.192 | 2026-12-15 | A platform's `sharedExamples` (R-PACK-047, #194) |
| 0.3.193 | 2026-12-15 | A platform's `version` (R-PACK-047.C1, #195) |
| 0.3.194 | 2026-12-15 | A platform's `samples` (R-PACK-048.C5) (#196) |
