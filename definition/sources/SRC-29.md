---
id: SRC-29
title: "Prompt: retro packs for the Xerox Alto, the PERQ and Visi On"
recorded: 2026-12-09
---

The developer's prompt of 2026-12-09, verbatim.

<a id="prompt"></a>

> Create retro packs for the Xerox Alto, PERQ, and Visi On.

<a id="reading"></a>

How it is read (recorded with the change, 2026-12-09):

- **Which systems** (`#versions`):
    - `xerox-alto`: the Xerox Alto (1973) and its standard software as the Alto disks preserve it — the
      Executive, the Neptune file manager and the Bravo editor — on its 606 × 808 portrait display, black on
      white. Every Alto program took the whole screen, so there is no window manager to imitate: the
      pack's "desktop" is Neptune, and its "applications running" is Bravo with its two windows. Smalltalk-76,
      the Alto's overlapping-window environment, is mimicked as a further application.
    - `perq`: the Three Rivers (ICL) PERQ (1980) running the PERQ Operating System, POS F.1, as the GUI
      Gallery shows it under PERQemu, on its 768 × 1024 portrait display, black on white. POS is single
      tasking: its "desktop" is the POS command screen with its title line and the "Pick a command" pop-up
      menu; its "applications running" is DP, the Drawing Package, with two overlapping windows. Accent with
      the Sapphire window manager (1984) is the alternative; it is not chosen because no reference of it is
      available to compare against (PERQemu does not run it).
    - `visi-on`: VisiCorp Visi On (shown at Fall Comdex 1982, released in December 1983), the first GUI for
      the IBM PC, on the CGA's 640 × 200 monochrome screen shown 640 × 400: the striped desktop, the global
      command line along the bottom (HELP, CLOSE, OPEN, FULL, FRAME, OPTIONS, TRANSFER, STOP), windows
      with their own command lines, the Services window, the Archives file manager and the closed windows
      in the upper right; its applications Visi On Word, Graph and Calc.
- **Rules they follow** (`#rules`): those of every operating-system pack (SRC-23): a full desktop and the
  desktop with running applications, mimics of well-known applications, period rules (ADR-25: two colours,
  own pixel icons, dithered pictures), a screen frame exactly its device size (R-DEV-001.C4) and a
  `trademarks` notice. Real logos are drawn only where the system showed one (ADR-16): Visi On's V on its
  windows and in the Services window; the Alto and POS showed none.
- **Order** (`#order`): the Retro group lists packs by the year each system first appeared: `xerox-alto`
  (1973) after `nls` (1968), `perq` (1980) before `xerox-star` (1981), and `visi-on`, released in December
  1983, after `lisa` (January 1983) and before `mac-classic` (1984).
- **Delivery** (`#issues`): each pack in two issues, as the IRIX pack was built: the pack with its full
  desktop, then the desktop with applications running and the application mimics.

<a id="refs"></a>

References, read 2026-12-09, from the GUI Gallery:

- Xerox Alto: `http://toastytech.com/guis/salto.html` and `salto2.html` (the SALTO simulator: the Executive's
  16-line window at the top of the screen, Neptune with its Start, Quit, Clear and Type buttons and two
  file lists, Bravo with its command and status lines over two document windows, a calculator, DIEX,
  games); Smalltalk-76 from Ken Shirriff's "The Xerox Alto, Smalltalk, and rewriting a running GUI"
  (`https://www.righto.com/2017/10/the-xerox-alto-smalltalk-and-rewriting.html`).
- PERQ: `http://toastytech.com/guis/perq.html` and `pemu.html` to `pemu4.html` (POS F.1 under PERQemu:
  the inverse title line with the user's path, the version and the time, the "Pick a command" pop-up menu
  with its scroll bar, DP's overlapping windows with the resize box at the upper right and the tablet
  buttons' legend at the bottom left, the Font Editor, the cursor editor, the Pepper editor, games).
- Visi On: `http://toastytech.com/guis/vision.html` to `vision4.html` (the Services window, several
  applications at once, closed windows, Archives, help, the installer, Word, Graph, Calc, the manuals'
  diagrams of the window elements).
