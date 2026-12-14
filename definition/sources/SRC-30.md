---
id: SRC-30
title: "Prompt: Visi On, PERQ, Xerox Alto and NeWS packs"
recorded: 2026-12-14
---

The developer's prompt of 2026-12-14, verbatim.

<a id="prompt"></a>

> New Packs.  Add "Visi On", PERQ, Xerox Alto, NeWS

<a id="reading"></a>

How it is read (recorded with the change, 2026-12-14):

- **Already defined** (`#existing`): Visi On (`visi-on`, R-PACK-038, #148 and #149), the PERQ (`perq`, R-PACK-037,
  #146 and #147) and the Xerox Alto (`xerox-alto`, R-PACK-036, #144 and #145) were defined, specified and queued
  from the prompt of 2026-12-09 (SRC-29) and are not built yet. They are not changed and not filed again. NeWS is new.
- **Which NeWS** (`#version`): `news` is Sun's NeWS, the Network extensible Window System (October 1986), as its
  own unbundled server, NeWS 1.1 (January 1988), with the Lite toolkit, on a Sun-3's 1152 × 900 eight-bit colour
  screen: the look that belongs to NeWS alone. The merged X11/NeWS server of OpenWindows (1989) is the
  alternative; it is not chosen because its desktop is OPEN LOOK, a look it shares with X11 and XView.
- **Rules it follows** (`#rules`): those of every operating-system pack (SRC-23), as SRC-29#rules says. NeWS had no
  file manager: its launcher is the root menu. The reference shows no Sun logo, so none is drawn (ADR-16).
- **Order** (`#order`): the Retro group lists packs by the year each system first appeared: `news` (October 1986)
  after `geos` (1986) and before `win2` (1987).
- **Delivery** (`#issues`): two issues, as for the packs of SRC-29: the pack with its full desktop, then the desktop
  with applications running and the application mimics.

<a id="refs"></a>

References, read 2026-12-14:

- The main reference, a screen capture of NeWS 1.1 on a Sun 3/60 under SunOS 3.5, 1152 × 900 in colour, from
  Typewritten Software's Retrotechnology Media: `https://mail.typewritten.org/Media/Images/sun-news-1.1.png`
  (listed at `https://mail.typewritten.org/Media/`). It shows the blue-green desktop, Backgammon, a terminal
  ("sun terminal emulator"), the Console with its scroll bars, the Color Cube, a scanned image, the load average,
  the fancy clock, a closed window's icon and the root menu with two nested pull-right menus. The colours and
  sizes of R-PACK-039 were read from its pixels. Its colour map is, but for a few greys, a cube of five levels of
  red, nine of green and five of blue.
- The *NeWS 1.1 Manual*, Sun Microsystems, 15 January 1988 (bitsavers:
  `https://ftp.mirrorservice.org/sites/www.bitsavers.org/pdf/sun/NeWS/NeWS_1.1_Manual_198801.pdf`): the root menu
  with every submenu (`news_server(1)`, PDF pages 237 to 240) and the Demos menu (`newsdemos(6)`, PDF pages 245 to 247).
- *The NeWS Book*, Springer, 1989 (bitsavers: `The_NeWS_Book_1989.pdf` in the same folder): figures 5.1 and 6.3 to 6.7,
  the parts of a LiteWindow, its icon, and its icon and frame menus.
- `https://en.wikipedia.org/wiki/NeWS`: first released October 1986.
- The GUI Gallery has no page on NeWS.
