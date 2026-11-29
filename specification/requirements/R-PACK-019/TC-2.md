---
id: TC-2
title: Workbench period, icons and Amiga key
verifies: [C3, C5, C6, C11, C12, C13]
---

Automated, written by #115 (values by hand):

1. `python/tests/test_retro_packs.py` (`AmigaPackTests`): the window-part tokens of C3 with the title and menu items
   `#0055aa` and the highlight `#ff8800` on `#000000`, in both appearances; `test_period`: the palette is the four
   pens and `#ff0000`, `iconFallback` `"text"`, `imagery` `"dither-palette"`, the core icons of C12 mapped to the
   pack's icons and `magnifyingglass` not mapped, the glyphs of C13 in that order, no `icons` aliases;
   `test_glyphs_are_drawn_in_the_pens`: every glyph is path markup filled only with the four pens (or the current
   colour); `test_tokens_are_period_colours`: every colour token of both appearances is one of the palette's,
   every colour token base sets is set by the pack, the stylesheet filters pictures through `--mkd-imagery` and has
   no `data-appearance` rule; `test_amiga_key_and_trademarks`: the notice "Amiga and the Amiga logo are
   trademarks of Amiga Corporation.", `Image(systemName: "command")` drawing `amiga:amigaKey`, `--mkd-amiga-key`
   an SVG data URL masking the shortcut's `::before` painted in `currentColor`, no "neutral" and no `content: "A"`
   in the stylesheet or `MenuItem`'s doc; `test_icons_draw_the_own_glyphs`: the six icon elements' default icons of
   C13, each rendering its `amiga:` glyph, the tools of C13 named with their own icons in `amiga-desktop` and
   `amiga-running`, which render no icon as words and no icon outside the pack's, no CSS drawing of an icon kind
   left; `test_calculator_keys` (C11); `test_one_active_window` on the desktop, the running screen and the BASIC
   interpreter (C5, C11); `test_no_shared_example_is_left_out` (C12). `test_period.py` no longer lists `amiga` as
   pending (C3, C5, C6, C11, C12, C13).
2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: amiga …"), light and dark: both desktops are the
   whole 640 × 512 screen; every icon draws a shown `amiga:` glyph at least 32 points wide, the disks, RAM disk,
   drawers, Trashcan and the Clock, Notepad, Calculator and Shell their own, and no icon is written as words;
   exactly one window is active and drawn on top, its title bar white with a blue title and blue lines, the others
   blue with white titles and lines, every window inside the screen; on the running screen the active window is
   Notepad - Letter; in the `Menu` sample a shortcut's `::before` is painted in its item's pen (blue, orange when
   highlighted) through an SVG mask at least 12 × 12, with no text; the `MenuStrip` sample's open title is orange on
   black (C5, C6, C13). `period.spec.mjs` (R-PACK-031.TC-1 steps 2 and 3) checks the palette, icons, pictures and
   controls of C12 for the pack (C12).
