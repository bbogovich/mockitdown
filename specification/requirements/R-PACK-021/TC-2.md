---
id: TC-2
title: GS/OS system examples and period
verifies: [C3, C4, C8, C10, C15, C16]
---

Automated, written by #114 (values by hand):

1. `python/tests/test_retro_gsos.py` (`GsosPackTests`): the logo tokens are `#11dd00`, `#ffff00`, `#ff6600`,
   `#dd0033`, `#dd22dd` and `#2222ff` (C3); `test_period`: the palette is the sixteen colours of C3, `iconFallback`
   `"text"`, `imagery` `"dither-palette"`, the core icons of C16 mapped to the pack's icons, `magnifyingglass` and
   `search` not mapped, every icon C16 names among the `glyphs`, no `icons` aliases; `test_tokens_are_color_menu_colours`:
   every colour token of both appearances is one of the sixteen, every colour token base sets is set by the pack,
   the desktop a dither of `#2222ff` and `#66aaff` (black and `#000099` in dark), the stylesheet filters pictures
   through `--mkd-imagery`; `test_apple_logo_and_trademarks`: the notice of C15, `Image(systemName: "apple.logo")`
   drawing `gsos:appleLogo`, `AppleMenu`'s default icon `appleLogo`, no "neutral" or "striped glyph" in the
   `AppleMenu` and `BootScreen` docs or the stylesheet, the Apple menu, boot screen and About box painting
   `--mkd-logo-stripes` through the mask `--mkd-apple-logo`, an SVG data URL (C3, C4, C8, C16);
   `test_system_examples`, `test_desktop_menus`, `test_running_applications`, `test_examples_name_only_color_menu_colours`,
   `test_tools_draw_own_icons`, `test_no_shared_example_is_left_out` and `test_example_site_page_shows_both_desktops`:
   the examples of C15 in order with their entries, menus and parts, Teach and Find File inactive behind the
   Calculator, no Finder volume, Trash or window in `gsos-running`, no colour outside C3, the tools drawing the
   pack's icons, no shared pattern omitting the pack or giving it a variant but a compact one (R-PACK-008.C47), both desktops' bodies on
   `python/examples/site/docs/retro/gsos.md` (C10, C15, C16). `SystemExamplesTests` lists `gsos` among the packs
   with a `-running` example (R-PACK-008.TC-2 step 1); `test_period.py` no longer lists `gsos` as pending.
2. `typescript/tests/browser/retro-gsos.spec.mjs` (test "TC-2: gsos …"), light and dark: both desktops are the
   whole 640 × 400 screen with the dithered desktop and the menu bar across its top, the Apple menu first, its
   title at least 12 × 14 painted with the six logo colours through an SVG mask; every window lies inside the
   screen below the menu bar and exactly one is active and drawn on top; the Finder's menus are those of C15 with
   at least five volumes and the Trash; Teach's menus are File, Edit, Font, Style and Size, Harbour.Notes and
   Find File inactive behind the active Calculator, no volume on the desktop; the `BootScreen` and `AboutBox`
   samples draw the same logo, the boot screen's at least 40 points tall (C3, C4, C8, C15).
   `period.spec.mjs` (R-PACK-031.TC-1 steps 2 and 3) checks the palette, icons, pictures and controls of C16 for
   the pack, and `gallery-examples.spec.mjs` the Examples tab's order with `gsos-desktop` and `gsos-running` first
   (C16).
