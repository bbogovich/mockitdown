---
title: "Packs: the web component libraries"
impl_version: 0.3.246
status: draft
updated: 2026-12-21
page_id: IMPL.PACKS.WEB
---

# Packs: the web component libraries

Part of [Packs](packs.md) (A-PACK-2): the ten packs that imitate a web component library in its default theme, which had no section of their own: `angular-material`, `antd`, `bootstrap`, `carbon`, `mui`, `prime`, `primer`, `shadcn`, `tailwind` and `vuetify`. They realize R-PACK-008.C1 (the packs shipped) and, for the number of components, C4. The toolkit packs with a page of their own are [Mantine](mantine.md), [Chakra](chakra.md), [Fluent UI React](fluent-web.md), [Ionic](ionic.md), [Atlassian](atlassian.md) and [Salesforce Lightning](slds.md).

What the ten have in common, from `shared/packs/<id>/pack.json` and `pack.css`:

- None has an `extends`: each sits on `base` alone. Only `angular-material` imports a partial, `material3.css` (73 rules it shares with `android`, R-PACK-018.C9, #244); the others import none.
- None declares `glyphs`, `trademarks` or keyframes. The marks they draw are the shared icons, which `icons` renames: each library's icon names (Material names, Octicons, Lucide, Heroicons, Bootstrap Icons, PrimeIcons, Ant's `*Outlined` and so on) are aliases onto the names of `shared/icons/icons.json`; every alias target exists there.
- The pack page is `python/examples/site/docs/packs/<id>.md`, the Reference page `python/examples/site/docs/reference/<id>.md` with its data in `shared/reference/<id>.json` (group "Web").
- Conformance: `shared/conformance/pack-<id>.mockitdown` renders the pack's gallery; `pack-<id>-own-<n>.mockitdown` are its own cases, with their `.html` and `.diag.json` (counts below). The pack contract (IT-3, `python/tests/test_packs.py`), the Reference data (IT-7), the conformance runs (IT-8 Python, IT-10 TypeScript) and the gallery's element samples and geometry (IT-15, IT-16, `gallery-packs.spec.mjs`) cover each of them as they cover every pack. Each also has a test file of its own (IT-129, #253): `python/tests/test_web_<pack>.py` (with `sapui5`'s, eleven), which names by hand from the library's documentation what is particular to the pack (its identity, its import modules, its theme's light and dark tokens, its elements under the library's names with their roles, its type scale's aliases, its prop names as attribute and modifier aliases) and checks them through the mixin `PackParticularChecks` in `python/tests/pack_particulars.py`. Every element has a doc line (R-PACK-008.C4); 246 were added in #253.
- Every pack's `pack.css` scopes its rules under the pack's own class (see [Packs](packs.md)); a `variants` entry on an element maps a value of its first argument onto a look.

## Angular Material — `shared/packs/angular-material/` (R-PACK-008.C1)

`angular-material` imitates Angular Material 20 with Material 3 in the azure theme (`framework` "Angular Material · Material 3 (azure theme)", `version` "Angular Material 20"); `import AngularMaterial` or `Angular` selects it. Chrome: a browser on `desktop`, `wide` and `tablet`, Android on `phone`.

- **Tokens.** 118 light and 78 dark, named after the M3 roles (`primary`, `secondary-container`, `surface-container-*`, `on-surface`, `outline` and the rest), `shadow-1` to `shadow-4`, radii `s`/`m`/`l`/`xl`/`pill` of 4, 8, 12, 28 and 9999. Roboto at 14 px, line-height 1.43. `fonts` has the 30 names of the M3 type scale (`displayLarge` to `labelSmall`, each also in kebab case).
- **Arguments.** Modifiers `appearance`, `matButton`, `matBadge`, `activated`, `checked`, `required`, `hint`, `matError`, `orientation`. 81 icon aliases (`arrow_drop_down` onto `chevron.down`).
- **Elements.** 93, from `MatToolbar` to `MatIcon`, 6 of them with variants.
- **pack.css** (647 lines): `@import "../_partials/material3.css"`, then the rest in sections: buttons, slide toggle, checkbox and radio, button toggle group, form fields (fill and outline), chips and badges, progress and slider, toolbar, sidenav, lists, cards (raised, outlined, filled), table, tabs, stepper, expansion panel, the overlays (dialog, bottom sheet, menu, tooltip, snack bar), calendar, the rest and the workarounds.
- **Page.** `packs/angular-material.md` (9 fences: sign in, admin dashboard, orders table, registration stepper, settings, a phone's contacts, and the row menu, tooltip and snack bar). 8 own conformance cases.

## Ant Design — `shared/packs/antd/` (R-PACK-008.C1)

`antd` imitates Ant Design v5 with ProComponents on React, the default token theme (`framework` "Ant Design (antd) + ProComponents · React, default token theme", `version` "v5"); `import Antd`, `AntDesign` or `ProComponents`. A browser on every form.

- **Tokens.** 168 light and 122 dark, from the seed tokens `colorPrimary` #1677ff, `borderRadius` 6 (SM 4, LG 8), control height 32, 14 px text at line-height 1.5715; the `tag-<hue>-fg/bg/bd` and solid tokens of the preset colours, `sider-dark`, `rate` and `ribbon`. 17 `fonts` (`h1` to `h5`, base, sm, lg, xl and others).
- **Arguments.** 9 `attrs` (`subTitle`, `defaultValue`, `defaultChecked`, `checkedChildren`, `unCheckedChildren`, `allowClear`, `addonBefore`, `addonAfter`, `help`); 16 modifiers (`danger`, `ghost`, `block`, `strong`, `mark`, `code`, `keyboard`, `delete`, `type`, `status`, `theme`, `shape`, `bordered`, `hoverable`, `layout`, `direction`); 660 icon aliases (`UserOutlined` and the other Outlined, Filled and TwoTone names) onto 109 shared icons.
- **Elements.** 150, 30 with variants, among them the ProComponents (`ProLayout`, `ProTable`, `ProForm`, `ProCard`, `ProList`, the `ProForm*` fields, `QueryFilter`, `StepsForm`). 23 have no `doc` line.
- **pack.css** (976 lines): frame, chrome and text, layout, divider, buttons, tags, badges and avatars, fields, forms, selection controls, upload, transfer, navigation (menus, header, sider), containers, overlays, the rest.
- **Page.** `packs/antd.md` (9 fences). 13 own cases.

## Bootstrap — `shared/packs/bootstrap/` (R-PACK-008.C1)

`bootstrap` imitates Bootstrap 5.3 as used directly or through React-Bootstrap and ng-bootstrap, in the default theme (`version` "5.3"); `import Bootstrap` or `ReactBootstrap`. A browser on every form but `phone`, which has none.

- **Tokens.** 122 light and 63 dark: accent #0d6efd, text #212529 on #fff (dark #dee2e6 on #212529), 16 px, control height 38, radii 4, 6 and 8. 21 `fonts` (`h1` to `h6`, `lead`, `small`, `muted`, `display1` to `display5` and others).
- **Arguments.** 40 modifiers, the utilities of the library: `bg`, `text`, `pill`, `active`, `striped`, `hover`, `bordered`, `responsive`, `flush`, `xs` to `xxl`, `fluid`, `rounded`, `isInvalid`, `isValid`, `dismissible`, `placement` and others. 270 icon aliases (Bootstrap Icons names; `three-dots` onto `ellipsis`).
- **Elements.** 85 (`Container`, `Row`, `Col`, `Navbar*`, `Nav*`, `Tabs`, `Form*`, `Card*`, `ListGroup`, `Table`, `Modal`, `Offcanvas` and the rest), 7 with variants.
- **pack.css** (974 lines, no import): the colours of `btn-*`, `text-bg-*` and the dark navbar are literals, as in the library. A section of utility classes works through `.class("…")`. Then layout, media, buttons, dropdowns, forms, badges, spinners and placeholders, alerts, cards, list groups, tables, progress, navs, tabs and pills, navbar, accordion, the overlays (modal, offcanvas, toasts, tooltips, popovers) and the rest.
- **Page.** `packs/bootstrap.md` (9 fences). 8 own cases.

**A title and a message (#259).** `Alert`'s params are `["message", "title"]`: `Alert("Saved")` is a message, and `Alert("Heads up", message: …)` takes the first argument as the title, since positional arguments fill only the parameters no label gives (R-EVAL-004.C2, C14). Before, the first argument replaced the message.

## IBM Carbon — `shared/packs/carbon/` (R-PACK-008.C1)

`carbon` imitates IBM Carbon Design System v11 with `@carbon/react`: the White theme in light, g100 in dark, and the g10 and g90 zones through `Theme` (`version` "11"); `import Carbon` or `CarbonReact`. Chrome: a browser on `tablet`, `tablet-portrait`, `desktop` and `wide`, none on `phone` and `phone-landscape`.

- **Tokens.** 184 light and 140 dark: accent #0f62fe (dark #4589ff), page #fff and #161616, surface #f4f4f4 and #262626, square corners, IBM Plex Sans at 14 px, control height 40, icon stroke 1.6. 50 `fonts`, the type scale (`heading07` and on).
- **Arguments.** Modifiers `lowContrast`, `condensed`, `narrow`, `kind`, `zebra`, `contained`, `light`, `isRail`, `orientation`, `vertical`; 191 icon aliases (`Add` onto `plus`).
- **Elements.** 148, 10 with variants, among them the UI Shell (`Header*`, `SideNav*`, `Switcher`), `Layer`, `Theme`, `DataTable` and the notifications. 62 have no `doc` line.
- **pack.css** (1014 lines). The head of the file names what is not plain styling: *layer plumbing*, in which `--cds-layer`, `--cds-field` and `--cds-border-subtle` rise one step inside `Layer`, `Tile` and `Modal`; and *zoned themes*, in which `Theme("g10" | "g90" | "g100" | "white")` and the UI Shell `Header` redefine the tokens for their subtree with fixed values (the last section). Corners are square but for tags. The buttons of a row stay in one row (`flex: 0 1 50%`, #235).
- **Page.** `packs/carbon.md` (8 fences). 13 own cases. The gallery's test TC-3 opens `#pack=carbon`.

## Material UI — `shared/packs/mui/` (R-PACK-008.C1)

`mui` imitates Material UI v9 (MUI Core and MUI X) on React in the default theme; `import MaterialUI` or `MUI`. Android chrome on `phone`, a browser elsewhere.

- **Tokens.** 161 light and 93 dark: accent #1976d2 (dark #90caf9), Roboto at 16 px, control height 36, radius 4. 13 `fonts` (`h1` to `h6`, `subtitle1`, `subtitle2`, `body1`, `body2`, `button`, `caption`, `overline`).
- **Arguments.** Modifiers `dense`, `orientation`, `labelPlacement`, `anchor`, `disableElevation`, `square`, `textColor`, `indicatorColor`; 52 icon aliases.
- **Elements.** 116, 24 with variants, among them MUI X's `DatePicker` and `DateCalendar`, `LoadingButton`, `SpeedDial`, `Masonry` and the transitions `Collapse`, `Fade`, `Grow`, `Slide` and `Zoom`. 36 have no `doc` line.
- **pack.css** (871 lines). A `color` argument sets two private properties, `--mui-c` (the main colour) and `--mui-on` (the text on it), and the variants read them. The file uses no `:where()` or `:is()` comma lists, because the scoping test splits a selector at its commas. Two masks: the half star of a rating and the donut chart.
- **Page.** `packs/mui.md` (8 fences). 10 own cases. `python/tests/test_pack_registry.py` builds a pack that extends `mui` (line 237) and lists it in the scoping loop (line 481); the gallery test TC-3 clicks `#pack=mui`.

**A title and a message (#259).** `Alert`'s params are `["message", "title"]`: `Alert("Saved")` is a message, and `Alert("Heads up", message: …)` takes the first argument as the title, since positional arguments fill only the parameters no label gives (R-EVAL-004.C2, C14). Before, the first argument replaced the message. The reference sample is declared as `Alert("Message")`.

## PrimeVue Aura — `shared/packs/prime/` (R-PACK-008.C1)

`prime` imitates PrimeVue 4, PrimeNG 18+ and PrimeReact in styled mode with the Aura preset (`version` "PrimeVue 4 · @primeuix/themes Aura"); `import PrimeVue`, `PrimeNG`, `PrimeReact` or `Prime`. A browser on every form but `phone`.

- **Tokens.** 187 light and 142 dark: emerald accent #10b981 (dark #34d399), the slate scale on #f8fafc in light and zinc on #09090b in dark, Inter at 14 px, control height 34, radii 4, 6 and 8. `font-feature-settings: "cv11" 1, "ss01" 1`.
- **Arguments.** `attrs` map `header` and `legend` onto `title`, `invalid` onto `error`, `showClear` onto `clearable`, `visible` onto `open`, `model` onto `items`. Modifiers `raised`, `rounded`, `invalid`, `outlined`, `fluid`, `layout`. 705 icon aliases (PrimeIcons, `pi-check` and the rest) onto 113 shared icons.
- **Elements.** 123, 9 with variants (`DataTable`, `TreeTable`, `PickList`, `OrderList`, `Dialog` and others).
- **pack.css** (745 lines). **Page.** `packs/prime.md` (9 fences). 11 own cases.

## GitHub Primer — `shared/packs/primer/` (R-PACK-008.C1)

`primer` imitates Primer React and Primer CSS with the default light and dark primitives (`version` "Primer React 37 · Primer Primitives 10"); `import Primer`, `PrimerReact` or `GitHub`. A browser on every form but `phone`.

- **Tokens.** 185 light and 142 dark, named after the Primer functional variables (`bgColor-muted` is `--mkd-bg-muted`): accent #0969da (dark #4493f8), #fff and #0d1117, the system font stack at 14 px, control height 32, radii 3, 6 and 12, icon stroke 1.75.
- **Arguments.** `attrs` `leadingVisual` onto `systemImage` and `ariaLabel` onto `label`; modifiers `scheme`, `direction`, `status`; 186 icon aliases (Octicons).
- **Elements.** 140, 14 with variants: `PageLayout*`, `PageHeader*`, `UnderlineNav`, `SegmentedControl`, `NavList`, `ActionList`, `TreeView`, diff rows and the blob and code views. 35 have no `doc` line.
- **pack.css** (830 lines). **Page.** `packs/primer.md` (9 fences). 12 own cases.

## shadcn/ui — `shared/packs/shadcn/` (R-PACK-008.C1)

`shadcn` imitates shadcn/ui in the new-york style on the neutral base, Radix primitives under Tailwind CSS v4 (`version` "shadcn 3 · Tailwind CSS 4"); `import Shadcn`, `ShadcnUI` or `Radix`. A browser on every form but `phone`.

- **Tokens.** 119 light and 79 dark: accent #171717 (dark #e5e5e5), #fff and #0a0a0a, Geist or Inter at 14 px, control height 36 (`h-9`), radii 6, 8 and 10 with `rounded-xl` at 14 px, icon stroke 2. 17 `fonts` (`h1` to `h4`, `p`, `lead`, `large`, `small`, `muted` and the sizes).
- **Arguments.** Modifiers `side`, `orientation`, `position`; 146 icon aliases (Lucide names; `settings` onto `gear`).
- **Elements.** 154, 4 with variants: `Dialog`, `Sheet`, `Drawer`, `DropdownMenu`, `ContextMenu`, `Menubar`, `Command`, `Field*`, `InputGroup` and the rest. 90 have no `doc` line.
- **pack.css** (713 lines), one mask (the donut chart); the last section holds the blocks of the example site, custom components by name. **Page.** `packs/shadcn.md` (9 fences). 13 own cases.

## Tailwind Catalyst — `shared/packs/tailwind/` (R-PACK-008.C1)

`tailwind` imitates Catalyst, the Tailwind Plus application UI kit (Headless UI and Tailwind CSS v4, zinc neutrals), and Tailwind Plus's marketing sections (`version` "Catalyst 2025 · Tailwind CSS 4.1"); `import Tailwind`, `TailwindPlus` or `TailwindCatalyst`. A browser on every form but `phone`.

- **Tokens.** 201 light and 157 dark: accent #18181b (dark #fff), #fff and #18181b, Inter at 14 px, control height 36, radii 6, 8 and 12, icon stroke 1.75. 11 `fonts` (`xs` to `7xl`).
- **Arguments.** Modifiers `outline`, `plain`, `current`, `dense`, `striped`; 128 icon aliases (Heroicons; `cog-6-tooth` onto `gear`).
- **Elements.** 107, 5 with variants: `SidebarLayout`, `StackedLayout`, `AuthLayout`, `Navbar*`, `Sidebar*`, `Listbox`, `Combobox`, `DescriptionList`, `Stat`, `Dialog*` and the application and marketing sections of Tailwind Plus.
- **pack.css** (567 lines). The metrics are Catalyst's at the `sm:` breakpoint and a 1px ring stands where a border would. The last section is the generated Tailwind colour set: `color: .<hue>` maps onto `--c-solid`, `--c-on`, `--c-soft` and `--c-text`.
- **Page.** `packs/tailwind.md` (9 fences). 9 own cases. The gallery test opens `#pack=tailwind` (`gallery-packs.spec.mjs`, line 44).

## Vuetify — `shared/packs/vuetify/` (R-PACK-008.C1, C48)

`vuetify` imitates Vuetify 3 on Vue 3 in the default theme, the Material Design 2 blueprint (`version` "3.x"); `import Vuetify` or `Vue`. Android chrome on `phone`, a browser elsewhere.

- **Tokens.** 137 light and 71 dark: accent #1867C0 (dark #2196F3), #FFFFFF and #121212, surface #FFFFFF and #212121, Roboto at 16 px, control height 36, radius 4. 26 `fonts` (`h1` to `h6`, `subtitle1`, `subtitle2`, `body1`, `body2`, `button`, `caption`, `overline`, `textH1` and on).
- **Arguments.** 11 `attrs` (`prependIcon` and `appendInnerIcon` onto `icon` or `trailingIcon`, `rounded` onto `shape`, `modelValue` onto `value`, `errorMessages` onto `error`, `prepend` and `append` onto `leading` and `trailing`, `onClick` onto `action`, `to` onto `href`); modifiers `density`, `rounded`, `flat`, `location`, `active`; 336 icon aliases (`mdi-home` and the rest).
- **Elements.** 141, from `VApp` to `VTreeview`, 23 with variants.
- **pack.css** (1026 lines). A component's `color` argument sets `--v-c` and `--v-on`; the six variants (elevated, flat, tonal, outlined, text, plain) are painted from them. `letter-spacing: 0.009375em`. The pagination's current page reads on its ground in light and dark (R-PACK-008.C48, described in [the system shells](packs-systems.md)).
- **Page.** `packs/vuetify.md` (8 fences). 12 own cases. Test: `typescript/tests/browser/web-packs.spec.mjs`, "vuetify pagination current page reads on its ground in light and dark".

`VChip`'s doc line no longer offers `label: true` (#259): Vuetify's label shape was never drawn, and the label would now replace the chip's text given positionally (R-EVAL-004.C14).

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.237 | 2026-12-18 | New page: sections for `angular-material`, `antd`, `bootstrap`, `carbon`, `mui`, `prime`, `primer`, `shadcn`, `tailwind` and `vuetify` (R-PACK-008.C1, #250) |
| 0.3.245 | 2026-12-21 | Doc lines for every element (`shadcn` 90, `carbon` 62, `mui` 36, `primer` 35, `antd` 23 added; R-PACK-008.C4); one test file per pack, `test_web_<pack>.py` with `pack_particulars.py` (#253) |
| 0.3.246 | 2026-12-21 | `bootstrap`'s and `mui`'s `Alert` take a first argument as the title beside `message:`; `vuetify`'s `VChip` doc without `label: true` (R-EVAL-004.C14, #259) |
