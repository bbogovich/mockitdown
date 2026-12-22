---
title: Conformance corpus
impl_version: 0.3.246
status: draft
updated: 2026-12-21
page_id: IMPL.CONF
---

# Conformance corpus

Implements R-REPO-004 under ADR-18, and R-ANN-003.C5 (the portable anchor prefix the corpus needs).
`shared/conformance/` defines what "the same rendering" means: for every case, every variant must
produce the expected HTML and result byte for byte. The Python renderer produces them.

## Layout

```text
shared/conformance/
  index.json                  {"cases": [{"name": "role-badge-badge", "area": "role"}, …]}
  components/pill.mockitdown  component libraries the import-* cases import
  components/person.mockitdown
  acme/cards.mockitdown       the libraries of the library cases (R-IMP-007): acme, contoso and my-lib
  contoso/cards.mockitdown
  my-lib/tags.mockitdown
  <name>.mockitdown           the source; line 1 is "// <what the case exercises>"
  <name>.json                 render options, e.g. {"device": "fit", "pack": "mui"}
  <name>.html                 RenderResult.html + "\n"
  <name>.diag.json            {"packs": ["mui", "base"], "diagnostics": [{"severity": "warning",
                                "code": "pack", "message": "…", "line": 2, "col": 1, "source": ""}]}
```

**Options** (`<name>.json`) use the Python `RenderOptions` field names; absent keys take their
defaults: `pack`, `default_pack`, `device`, `default_device`, `appearance`, `default_appearance`,
`chrome`, `title`, `id`, `window`, `url` (strings); `width`, `height` (integers); `caption`,
`elements`, `source`, `show_warnings` (booleans). `OPTION_KEYS` in `python/tools/conformance_cases/model.py` is the list.

**The harness** every variant reproduces: no source path, no asset or pack paths, the import
map `{"": "."}` with `.` resolved against `shared/conformance/`. Hence block diagnostics read `line L:C`,
a missing import says `(tried components/nope, components/nope.mockitdown)`, a `./` import in a block
says `(tried nothing: no importing file is known)`, a local image says `(no asset paths)`, and images in the
corpus are `data:` or remote URLs. Diagnostics inside an imported file carry that file's resolved
(absolute) path, so the corpus has none; the generator refuses any output containing the
repository path.

## Areas

| Area | What |
|---|---|
| `role-<role>-<element>` | every base element (every role), its Reference sample, device `fit` |
| `pack-<id>` | a small settings screen in every shipped pack, hidden ones included |
| `pack-<id>-own-<n>` | each listed pack's own elements, twelve per case, device `fit` |
| `pack-<id>-variants-<n>` | the themed packs (`hologram`, `lcars`, `phosphor`, `sketch`): the variant samples of their own elements with variants, four elements per case, device `fit` (`themed_cases()`, R-PACK-010.C5, #253) |
| `<pack>-screen` | a pack's complete example of its system, from the gallery pattern `SCREEN_PATTERNS` names, with its index entry's device and chrome (`screen_cases()`); `amiga-screen` is `amiga-desktop` (R-PACK-019.C10), `win1-screen` is `win1-calendar-cardfile` (R-PACK-020.C10), `gsos-screen` is `gsos-desktop` (R-PACK-021.C11; `gsos-finder-desktop` until #114), `nls-screen` is `nls-desktop` (R-PACK-032.C5), `gem-screen` is `gem-desktop` (R-PACK-022.C10), `geos-screen` is `geos-desktop` (R-PACK-023.C10), `riscos-screen` is `riscos-desktop` (R-PACK-024.C10), `beos-screen` is `beos-desktop` (R-PACK-025.C10), `newton-screen` is `newton-desktop` (R-PACK-026.C10, device `phone`), `palm-screen` is `palm-desktop` (R-PACK-027.C10, device `phone`), `wince-screen` is `wince-desktop` (R-PACK-028.C10, device `phone`), `blackberry-screen` is `blackberry-desktop` (R-PACK-029.C10, device `phone`), `psion-screen` is `psion-desktop` (R-PACK-051.C7), `apple2-desktop-screen` is `apple2-desktop-desktop` (R-PACK-052.C6), `xerox-star-screen` is `xerox-star-desktop` (R-PACK-008.C14), `lisa-screen` is `lisa-desktop` (R-PACK-008.C16), `mac-classic-screen` is `mac-classic-desktop` (R-PACK-008.C18), `win2-screen` is `win2-desktop` (R-PACK-008.C20), `nextstep-screen` is `nextstep-desktop` (R-PACK-008.C22), `win31-screen` is `win31-desktop` (R-PACK-008.C24), `win95-screen` is `win95-desktop` (R-PACK-008.C26), `macos9-screen` is `macos9-desktop` (R-PACK-008.C28), `cde-screen` is `cde-desktop` (R-PACK-008.C30), `openstep-screen` is `openstep-desktop` (R-PACK-050.C7), `aqua-screen` is `aqua-desktop` (R-PACK-008.C32), `winxp-screen` is `winxp-desktop` (R-PACK-008.C34), `qnx-photon-screen` is `qnx-photon-desktop` (R-PACK-053.C6), `vista-screen` is `vista-desktop` (R-PACK-008.C36), `fluent-screen` is `fluent-desktop` (R-PACK-008.C38), `swiftui-screen` is `swiftui-mac-desktop` and `swiftui-home-screen` is `swiftui-iphone-desktop` (device `phone`; R-PACK-008.C39), `android-screen` is `android-desktop` (device `phone`; R-PACK-008.C40), `gtk-screen` is `gtk-desktop` (device `wide`; R-PACK-008.C41), `kde-plasma-screen` is `kde-plasma-desktop` (device `wide`; R-PACK-008.C42), `irix-screen` is `irix-desktop` (R-PACK-033.C12); `hologram-screen`, `lcars-screen`, `phosphor-screen` and `sketch-screen` are written by hand in `THEMED_SCREENS`, each using every element of its own, device `fit` (`themed_cases()`, #253) |
| `appearance-` | light, dark, auto, both; from `@Screen`; option over `@Screen`; default |
| `device-` | the six sizes, `fit`, from `@Screen`, default, pack default, width/height |
| `chrome-` | every chrome kind, auto per pack, browser url, `@Screen`, window; SwiftUI split view at phone, tablet and desktop, `windowed` (option, `@Screen`, ignored on a Mac with its warning), the macOS title bar modes (stack, plain root with toolbar, sidebar-adaptable tabs, plain, base pack), a split column toolbar, Form automatic on a Mac; the menu bar (`chrome-menubar-*`: R-DEV-009 V1, `true` with the title as app name, `@Screen(app:, menubar:)`, `.commands` with every row kind in dark, the base pack's Edit menu, ignored on a phone, an unknown title and placement) |
| `option-` | title, id, caption, elements table, source, pack and default pack |
| `import-` | `import <Module>`, component files, nested imports, inline structs; libraries (R-IMP-007): `import-libraries` (`acme/cards` and `contoso/cards` both declaring `Card`, called `acme.Card` and `contoso.Card`, acme's `Row` unqualified, `acme.Panel` using acme's own `Card`) and `import-library-alias` (`import "contoso/cards" as Co`) |
| `annotate-` | callouts, pointers, marquee, highlight, tap, free marks, position, in dialog, on overlays (`annotate-overlay-callouts`), inside a `Dialog` (`annotate-dialog-contents`) |
| `overlay-` | alert, sheet, confirmation dialog, overlay, badge, toast, dialog, FAB, navigation |
| `chart-` | every chart kind and data form, `Chart {}` marks, a dark pack, candlesticks from values, bubble and heatmap from `series:`, charts without data (with the `chart` warning) |
| `shape-` | circle, ellipse and capsule in a 160 × 96 frame; a stroked, shadowed circle; a background in an ellipse; framed shapes in a taller `ZStack`; shapes framed on one axis |
| `control-` | every variant of the SwiftUI ControlGroup, DatePicker, Form, Gauge, List, Picker and Toggle from its declared sample; glass buttons; a labelled menu group; date picker defaults, components and wheels; first and tagged picker options; pickers without options; a macOS columns form; a bordered list selection |
| `present-` | the SwiftUI Alert, ConfirmationDialog, Popover, Sheet, Tab, TabView and NavigationSplitView from their declared samples and every TabView and NavigationSplitView variant; Button children as alert and confirmation actions; a confirmation dialog on a tablet; a lone Tab; unlabelled two- and three-column split views; a content closure on a tablet; the `.popover` arrow |
| `image-` | data URI, remote, protocol-relative, placeholder, icons, avatar, modifiers |
| `lang-` | let/if, ForEach, inline Markdown, fonts, layout modifiers, colours, escaping; operators, a ternary over three lines and the text of values (`lang-expressions`, R-LANG-006, R-EVAL-008) |
| `eval-` | name resolution (R-EVAL-003.TC-2, pack `antd`): `eval-dotted-names` (`Badge.Ribbon` beside `BadgeRibbon`, `Color.red`), `-unknown` (`Nope.Thing` under its dotted name), `-variable` (a `let Badge` makes a member access); `eval-number-stepper` (R-EVAL-004.C13, pack `mantine`): `Stepper` as the number stepper and as a row of steps; `eval-positional-label-clash` (pack `mui`) and `-dropped` (pack `lisa`) (R-EVAL-004.TC-3): positional arguments fill the parameters no label gives, one left over warned |
| `template-` | components as templates (R-IMP-009.C5): `template-slots`, `AppShell` with a `content` slot, a defaulted `sidebar`, an optional `toolbar` and a defaulted `title`, called once filling all of them and once filling only `content` (`template_cases()`, `APP_SHELL`) |
| `edit-` | edit-mode rendering (`edit: true`, R-EDIT-004.C9): nested stacks and a bare identifier, a list of cards, modifier chains with a view in an overlay, labelled closures and a view-valued argument, an alert and a sheet, `ForEach` (with an `if` inside), `if`/`else` and `else if`, a struct with passed content, a string literal and variables, an imported component, marks with the Elements table and the source |
| `period-` | a pack's period rules (R-PACK-031, ADR-25), in `win1`: icons through its map, its own glyphs, pictures drawn through its palette dither, light and dark |
| `diag-` | syntax errors, unknown element/module/pack/device/chrome/appearance/icon, imports, images, shown warnings; a template's slots (`diag-template-slots`: a missing `content`, a labelled trailing closure naming no property, a trailing closure on a struct with no slot); libraries (`diag-import-libraries`: `my-lib/tags`'s name not an identifier, an ambiguous `Card()`, `acme.Nope()`) |

## Regenerating

```sh
cd python
../.venv/bin/python tools/gen_conformance.py           # write the corpus
../.venv/bin/python tools/gen_conformance.py --check   # missing, stale or stray files → exit 1
../.venv/bin/python tools/gen_conformance.py --list    # case names
```

`shared/conformance/edit/` is the edit corpus (R-EDIT-002, [Editing core](architecture/editing.md#the-edit-corpus)), written by hand:
the generator skips that folder (`EDIT_CORPUS`), so `--check` never calls its files stray and a
regeneration never removes them (R-REPO-004.C15).

The cases are defined by topic in the package `python/tools/conformance_cases/`, beside the generator:

| Module | Holds |
|---|---|
| `__init__.py` | `build_cases()`: every area's function, in the order of `index.json` |
| `model.py` | `Case`, `OPTION_KEYS`, the corpus and reference paths, `reference(pack)`, `SVG_URI` |
| `components.py` | `COMPONENTS` (the component files the generator writes), `PAGE_PILL` |
| `packs.py` | `role-`, `pack-`, `<pack>-screen` (`SCREEN_PATTERNS`) |
| `frames.py` | `appearance-`, `device-`, `chrome-`, `option-` |
| `views.py` | `annotate-`, `overlay-`, `chart-`, `shape-`, `control-`, `present-`, `image-`, `period-` |
| `language.py` | `import-`, `lang-`, `eval-`, `template-`, `edit-`, `diag-` |

`gen_conformance.py` holds the command, the harness and the files; it puts `src/` and `tools/` on the path, so it
runs as a script and loads from a test alike. A new `<pack>-screen` case is a line of `SCREEN_PATTERNS` in
`packs.py`; a new area is a function in its topic's module and a term of `build_cases()`. `role-*` and `pack-*-own-*` follow
`shared/reference/*.json`, so run `tools/gen_reference.py` first after a pack change. The hidden packs
have reference data too, so their own elements have `pack-<id>-own-<n>` cases (R-PACK-010.C5). The generator
writes the inputs too, so `--check` also catches a hand-edited source or options file. Regenerate
on purpose after a rendering change — never to make a port's test pass (R-REPO-004 prose).

Key symbols: `build_cases`, `render_case(source, options)` (the harness), `result_json(result)`,
`expected_files(cases)`.

## Debugging

- `<case>: expected no diagnostics, got …` — a non-`diag` case now warns: fix the source or the
  renderer; a `diag` case that stopped reporting fails the same way.
- `output contains a machine path` — the case reaches a code path that prints a file system path
  (an imported file's diagnostic, an asset search root); change the case.
- The same output differs between runs: something hashes a Python object or iterates a set; run
  `--check` under two `PYTHONHASHSEED` values to find it (the 0.3.3 corpus passes under 0, 1 and 12345).

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.3 | 2026-11-25 | Page written (#2) |
| 0.3.10 | 2026-11-25 | `shape-` area; chart cases from values and without data (#9) |
| 0.3.12 | 2026-11-25 | `control-` area (#11) |
| 0.3.13 | 2026-11-25 | `present-` area (#12) |
| 0.3.14 | 2026-11-25 | SwiftUI platform `chrome-` cases, the `windowed` option key (#13) |
| 0.3.15 | 2026-11-25 | `chrome-menubar-*` cases, the `menubar` and `app` option keys (#14) |
| 0.3.27 | 2026-11-27 | `lang-expressions` (#58) |
| 0.3.28 | 2026-11-27 | Every text field's root gains `role="textbox"`: 182 cases regenerated, both variants (#59) |
| 0.3.32 | 2026-11-27 | `pack-hologram-own-*`, `pack-lcars-own-*`, `pack-phosphor-own-*`: the hidden packs' own elements (683 cases) (#61) |
| 0.3.36 | 2026-11-27 | `gen_conformance.py` skips `edit/`, the edit corpus (#21) |
| 0.3.39 | 2026-11-28 | `edit-*` cases and the `edit` option key (694 cases); every case also renders unchanged with `edit: false` in both suites (#23) |
| 0.3.61 | 2026-11-28 | `eval-*` area: the dotted-name cases (698 cases) (#45) |
| 0.3.62 | 2026-11-28 | `annotate-overlay-callouts` and `annotate-dialog-contents` (700 cases); `annotate-in-dialog` regenerated, its anchored mark now after the alert's layer (#46) |
| 0.3.78 | 2026-11-28 | `<pack>-screen` cases from gallery patterns: `win1-screen` (701 cases) (#64) |
| 0.3.79 | 2026-11-28 | `gsos-screen` and a fifth `pack-gsos-own` case (703 cases) (#65) |
| 0.3.80 | 2026-11-28 | `amiga-screen`, `pack-amiga` and two `pack-amiga-own` cases (707 cases) (#66) |
| 0.3.93 | 2026-11-29 | `gem-screen`, `pack-gem` and two `pack-gem-own` cases (715 cases) (#67) |
| 0.3.94 | 2026-11-29 | `geos-screen`, `pack-geos` and two `pack-geos-own` cases (719 cases) (#68) |
| 0.3.95 | 2026-11-29 | `riscos-screen`, `pack-riscos` and two `pack-riscos-own` cases (723 cases) (#69) |
| 0.3.96 | 2026-11-29 | `beos-screen`, `pack-beos` and three `pack-beos-own` cases (728 cases) (#70) |
| 0.3.97 | 2026-11-29 | `newton-screen`, `pack-newton` and two `pack-newton-own` cases (732 cases) (#71) |
| 0.3.99 | 2026-11-29 | `wince-screen`, `pack-wince` and three `pack-wince-own` cases (741 cases) (#73) |
| 0.3.98 | 2026-11-29 | `palm-screen`, `pack-palm` and two `pack-palm-own` cases (736 cases) (#72) |
| 0.3.100 | 2026-11-29 | `blackberry-screen`, `pack-blackberry` and two `pack-blackberry-own` cases (745 cases) (#74) |
| 0.3.102 | 2026-11-29 | `template-` area: `template-slots`; `diag-template-slots` (749 cases) (#76) |
| 0.3.103 | 2026-11-29 | Libraries: `import-libraries`, `import-library-alias`, `diag-import-libraries`, the `acme/`, `contoso/` and `my-lib/` component folders (752 cases) (#77) |
| 0.3.107 | 2026-11-29 | `amiga-screen` follows the renamed pattern `amiga-desktop` (754 cases) (#104) |
| 0.3.108 | 2026-11-29 | `xerox-star-screen` from `xerox-star-desktop`; the xerox-star cases regenerated (755 cases) (#110) |
| 0.3.109 | 2026-11-29 | `lisa-screen` from `lisa-desktop`; the lisa cases regenerated (756 cases) (#111) |
| 0.3.110 | 2026-11-29 | `mac-classic-screen` from `mac-classic-desktop`; the mac-classic cases regenerated (758 cases) (#112) |
| 0.3.111 | 2026-11-29 | `win2-screen` from `win2-desktop`; the win2 cases regenerated (759 cases) (#113) |
| 0.3.112 | 2026-11-29 | `gsos-screen` from `gsos-desktop` (renamed from `gsos-finder-desktop`); the gsos cases regenerated (759 cases) (#114) |
| 0.3.113 | 2026-11-29 | `amiga-screen` and the `pack-amiga` cases regenerated: the desktop's tools name their own icons, the running screen's Calculator gains CE, ← and ÷ (759 cases) (#115) |
| 0.3.114 | 2026-11-29 | `nextstep-screen` from `nextstep-desktop`; the `pack-nextstep` cases regenerated (760 cases) (#116) |
| 0.3.115 | 2026-11-29 | `win31-screen` from `win31-desktop`; the `pack-win31` cases regenerated (761 cases) (#117) |
| 0.3.116 | 2026-11-29 | `irix-screen` from `irix-desktop`, `pack-irix` and its own cases (766 cases) (#133) |
| 0.3.118 | 2026-11-29 | `win95-screen` from `win95-desktop`; the `pack-win95` cases regenerated (768 cases) (#118) |
| 0.3.119 | 2026-11-29 | `macos9-screen` from `macos9-desktop`; the `pack-macos9` cases regenerated (769 cases) (#119) |
| 0.3.120 | 2026-11-29 | `cde-screen` from `cde-desktop`; the `pack-cde` cases regenerated (770 cases) (#120) |
| 0.3.121 | 2026-11-29 | `aqua-screen` from `aqua-desktop`; the `pack-aqua` cases regenerated (771 cases) (#121) |
| 0.3.122 | 2026-11-29 | `winxp-screen` from `winxp-desktop`; the `pack-winxp` cases regenerated (774 cases) (#122) |
| 0.3.123 | 2026-11-29 | `vista-screen` from `vista-desktop`; the `pack-vista` cases regenerated (776 cases) (#123) |
| 0.3.124 | 2026-11-29 | `fluent-screen` from `fluent-desktop`; the `pack-fluent-own` cases regenerated (780 cases) (#124) |
| 0.3.126 | 2026-12-14 | The case definitions moved from `gen_conformance.py` to `tools/conformance_cases/`, by topic; no corpus file changed (780 cases) (#153) |
| 0.3.129 | 2026-12-14 | `swiftui-screen` from `swiftui-mac-desktop`, `swiftui-home-screen` from `swiftui-iphone-desktop`; the `pack-swiftui-own` cases regenerated; the counts of the own and screen cases corrected (784 cases) (#125) |
| 0.3.130 | 2026-12-14 | `android-screen` from `android-desktop`; the `pack-android-own` cases regenerated (787 cases) (#126) |
| 0.3.131 | 2026-12-14 | `gtk-screen` from `gtk-desktop`; the `pack-gtk-own` cases regenerated (790 cases) (#127) |
| 0.3.132 | 2026-12-14 | `kde-plasma-screen` from `kde-plasma-desktop`; three more `pack-kde-plasma-own` cases, the others regenerated (794 cases) (#128) |
| 0.3.136 | 2026-12-14 | `slds-record-page` and the `pack-slds` cases (801 cases) (#140) |
| 0.3.138 | 2026-12-14 | `atlassian-board` and the `pack-atlassian` cases (807 cases) (#142) |
| 0.3.140 | 2026-12-14 | `xerox-alto-screen` and the `pack-xerox-alto` cases (811 cases) (#144) |
| 0.3.142 | 2026-12-14 | `perq-screen` and the `pack-perq` cases (816 cases) (#146) |
| 0.3.144 | 2026-12-14 | `visi-on-screen` and the `pack-visi-on` cases (820 cases) (#148) |
| 0.3.146 | 2026-12-14 | `news-screen` and the `pack-news` cases (824 cases) (#150) |
| 0.3.151 | 2026-12-14 | `shape-frame-zstack`, `shape-frame-one-axis`; `pack-perq-own-2` regenerated, its wire without inline `flex` (826 cases) (#157) |
| 0.3.152 | 2026-12-14 | 36 cases of `amiga`, `cde`, `gsos`, `news`, `riscos` and `win95` regenerated, their picture filters dithering each channel by its own step (826 cases) (#156) |
| 0.3.152 | 2026-12-14 | Audit: the areas without a case count (`gen_conformance.py --list` counts them); the `period-` area; `OPTION_KEYS` in `conformance_cases/model.py` |
| 0.3.159 | 2026-12-14 | 118 cases of every dithering pack regenerated, their picture filters keeping the picture's tone (826 cases) (#162) |
| 0.3.174 | 2026-12-15 | `eval-number-stepper`; `pack-mantine-own-*` regenerated with `DatePicker` (898 cases) (#181) |
| 0.3.175 | 2026-12-15 | `pack-flutter`, `pack-flutter-own-1` to `-7`, `flutter-cupertino` (907 cases) (#182) |
| 0.3.176 | 2026-12-15 | `chrome-swiftui-watch-split`, `chrome-swiftui-watch-selected-tab`, `chrome-swiftui-watch-gauges` (910 cases) (#184) |
| 0.3.191 | 2026-12-15 | `option-platform-fit`, `-fit-watch`, `-device`, `-other-device`, `-unknown` and `-none` (916 cases) (R-PACK-047.C10, #193) |
| 0.3.193 | 2026-12-15 | `pack-swiftui-own-11`, `swiftui-mac-documents`, `-panels`, `-settings`, `-table` (921 cases) (#195) |
| 0.3.194 | 2026-12-15 | `control-list-carousel`, `-elliptical`, `swiftui-watch-controls`, `-screens` (925 cases) (#196) |
| 0.3.197 | 2026-12-16 | Seven cases for clauses no test verified: `annotate-component-views`, `chart-series-colours`, `image-pack-glyph-alias`, `lang-colour-not-accepted`, `lang-modifiers-behaviour-only`, `lang-text-linefeed`, `overlay-background-content` (932 cases) (#210) |
| 0.3.201 | 2026-12-16 | `grid-adaptive`, `table-min-device` (934 cases) (#200) |
| 0.3.202 | 2026-12-16 | `swiftui-mac-dates`, `catalyst-mac-dates` (936 cases) (#215) |
| 0.3.204 | 2026-12-16 | `chart-scatter-labels`, `swiftui-details` (938 cases) (#213) |
| 0.3.205 | 2026-12-16 | Audit: the cases added since 0.3.191 listed; the corpus holds 938 cases |
| 0.3.223 | 2026-12-17 | `openstep-screen` from `openstep-desktop` and the `pack-openstep` cases; `diag-unknown-pack-option` lists `openstep` (949 cases) (#237) |
| 0.3.225 | 2026-12-17 | `psion-screen` from `psion-desktop` and the `pack-psion` cases; `diag-unknown-pack-option` lists `psion` (953 cases) (#239) |
| 0.3.227 | 2026-12-17 | `qnx-photon-screen` from `qnx-photon-desktop`, the `pack-qnx-photon` and `pack-qnx-photon-own-1` to `-3` cases; `diag-unknown-pack-option` lists `qnx-photon` (963 cases) (#241) |
| 0.3.238 | 2026-12-20 | `os2-screen` from `os2-desktop`, the `pack-os2` and `pack-os2-own-1` to `-3` cases; `diag-unknown-pack-option` lists `os2` (971 cases) (#254) |
| 0.3.239 | 2026-12-20 | `globalview-screen` from `globalview-desktop`, the `pack-globalview`, `pack-globalview-own-1` and `-2` cases; `diag-unknown-pack-option` lists `globalview` (975 cases) (#255) |
| 0.3.240 | 2026-12-20 | `magic-cap-screen` from `magic-cap-desktop`, the `pack-magic-cap` and `pack-magic-cap-own-1` to `-3` cases; `diag-unknown-pack-option` lists `magic-cap` (980 cases) (#256) |
| 0.3.241 | 2026-12-20 | `ms-bob-screen` from `ms-bob-desktop`, the `pack-ms-bob`, `pack-ms-bob-own-1` and `-2` cases; `diag-unknown-pack-option` lists `ms-bob` (984 cases) (#257) |
| 0.3.244 | 2026-12-21 | `control-list-row-badge` and `control-toolbar-watch-pinned` (986 cases); no existing case changed (#252) |
| 0.3.245 | 2026-12-21 | `hologram-screen`, `lcars-screen`, `phosphor-screen`, `sketch-screen` and the `pack-<id>-variants-<n>` cases of those four (`themed_cases()`, `THEMED_SCREENS`; 998 cases); no existing case changed (#253) |
| 0.3.246 | 2026-12-21 | `eval-positional-label-clash`, `eval-positional-label-dropped`; `pack-lisa`, `pack-mac-classic` (TextField's text shown) and `pack-fluent-web-own-8` (the Toolbar's Share named) regenerated (1000 cases) (#259) |
