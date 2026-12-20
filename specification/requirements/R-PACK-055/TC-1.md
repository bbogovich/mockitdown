---
id: TC-1
title: The Xerox GlobalView 2.1 pack, its screen and its place
verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
---

1. Python test (`test_retro_globalview.py`): the pack's `framework`, `version` "GlobalView 2.1", the modules
   `GlobalView` and `ViewPoint` and the menu label "Xerox GlobalView 2.1 (1996)"; `import GlobalView` selects
   `globalview`; the pack stands in the Retro group after `cde` and before `os2` and `openstep`.
2. The default device is the 800 × 600 desktop window, `wide` and `tablet` the 1024 × 768 window, and the `screen`
   and `phone` devices the 1024 × 768 screen with chrome `none`.
3. The light tokens hold the violet desktop, black and white, and the icon and window colours measured in
   Toastytech's GlobalView 2.1 screenshots; the dark tokens turn every grey round and keep the colours; the period
   is colour, with the pack's own glyphs for the desktop's icons (in- and out-baskets, file drawers, folders,
   documents, printers, drives) and other icons as words; the letters are a font stand-in.
4. The message area with the free disk pages and the Help tab, desktop icons and their colours, the window with its
   title box, command buttons in the header and a resize box in each corner, property and option sheets with
   choices as buttons, folder lists, documents, pop-up menus and the scroll bars are elements, each sampled one
   rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
5. The three examples `globalview-desktop`, `globalview-running` and `globalview-mail` are shared patterns for
   `globalview` only, with device `screen`, chrome `none` and a title starting "Xerox GlobalView 2.1: ", rendering
   without a diagnostic in light and dark; no shared example omits `globalview`; the Reference page, the gallery
   entry and the conformance case `globalview-screen` are generated; `xerox-star`'s files are unchanged.
6. The pack page states the release date, the screen sizes, every token colour with its source and that GlobalView
   had no dark mode; the History's timeline row and its passage "ViewPoint and GlobalView" in the Star's section
   link to the pack page and back, and `check_history_links.py` passes.
7. Browser test (`retro-globalview.spec.mjs`): in the gallery, the examples open on the 1024 × 768 screen in light
   and dark, with the violet desktop, the message area across the top, a window's header in its colour and the
   commands in it; every shared example renders in the pack without a diagnostic and with nothing past the right
   edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the icons and the pack's own
   controls.
