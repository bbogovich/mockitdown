---
id: TC-1
title: The Apple II DeskTop pack, its screen and its place
verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
---

1. Python test (`test_retro_apple2_desktop.py`): the pack's `framework`, `version` "Apple II DeskTop 1.1", the
   modules `AppleIIDeskTop`, `MouseDesk` and `A2Desktop` and the menu label "Apple II DeskTop (1986)"; `import
   MouseDesk` selects `apple2-desktop`; the pack stands in the Retro group after `news` and before `win2`.
2. Every form of the device is the 560 × 192 screen drawn at 560 × 384 points with chrome `none`.
3. The light tokens are black on white, the dark tokens the same two swapped, and no other colour is named in the
   tokens or the stylesheet; the period is one bit, the pack's own glyphs for the volumes, folders, ProDOS files,
   applications and the Trash, other icons as words, pictures dithered to black and white.
4. The menu bar with the Apple menu and File, View, Special, Startup and Selector, the disk windows with their
   striped title bars (plain when inactive), the line of counts under the title, the volumes down the right and the
   Trash at the bottom right, and every other element declare a sample that renders without a diagnostic; the
   letters are a font stand-in; the Apple logo is the pack's own glyph and the trademark notice is declared.
5. The three examples `apple2-desktop-desktop`, `apple2-desktop-running` and `apple2-desktop-calculator` are shared
   patterns for `apple2-desktop` only, with device `screen`, chrome `none` and a title starting "Apple II DeskTop: ",
   rendering without a diagnostic in light and dark; no shared example omits `apple2-desktop`; the Reference page,
   the gallery entry and the conformance case `apple2-desktop-screen` are generated.
6. The pack page states the screen and its aspect, the menus, every token colour with its source and that DeskTop
   had no dark mode; the History's timeline row and its section on the personal computers page link to the pack
   page and back, and `check_history_links.py` passes.
7. Browser test (`retro-apple2-desktop.spec.mjs`): in the gallery, the examples open on the 560 × 384 screen in
   light and dark, black on white and swapped, with the menu bar across the top in DeskTop's order, the volumes down
   the right edge, the Trash at the bottom right, the active window striped and the inactive one plain, and the File
   menu pulled down with its open-apple letters; every shared example renders in the pack without a diagnostic and
   with nothing past the screen's right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs`
   audits the palette, the icons and the period's own controls.
