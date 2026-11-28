---
id: SRC-23
title: "Prompt: faithful system examples, NLS limited to the 1968 system, degraded shared examples, real logos"
recorded: 2026-11-28
---

The developer's prompt of 2026-11-28, after reviewing the `win1`, `gsos` and `amiga` packs in the gallery, verbatim.

<a id="prompt"></a>

> For NLS - the mockups should not render anything that would not have been possible under the original system (which is majority of examples).  All examples should be faithful to the original.  Examples covering the 1968 demo interfaces should be included (as in the main docs).  Each operating system example page should include a full desktop, and desktop with running applications.  For things like the calendars, chats, the assets need to be "degraded" to align with the operating systems.  Reversal of earlier decision on apple logo for the mac desktops, including the trademark label is ok'd instead of the generic symbol.  Purpose of library is use to design mockups for real world applications; design libraries for figma, sketch, etc use the real icons so this should too.

<a id="reading"></a>

How it is read (recorded with the change, 2026-11-28):

- **NLS** (`#nls`): the `nls` pack shows nothing the 1968 oN-Line System could not have shown — in its
  element rendering and in its gallery examples. The shared examples (sign-in, dashboard, calendar,
  chat …) are not offered for `nls`; its examples are the 1968 demonstration's screens that the example
  site's NLS page already shows (shopping list, one file in three views, following a link, mid-command,
  shared screen, route map, structure as a diagram, video session).
- **Faithful** (`#faithful`): every example of an operating-system pack is faithful to the original system.
- **Operating-system packs** (`#os-packs`): the packs that imitate an operating system's shell, not a UI
  toolkit or a web kit: every retro pack, every handheld pack, and the current desktop and mobile
  systems `swiftui` (macOS, iOS, iPadOS), `android`, `fluent` (Windows 11), `gtk` (GNOME) and
  `kde-plasma`. `qt` and `avalonia` (toolkits), the web kits, `base`, `sketch` and the easter eggs are not.
- **Example page** (`#example-page`): both the gallery's Examples tab for the pack and the pack's page on
  the example site.
- **Full desktop, and desktop with running applications** (`#desktops`): two examples per
  operating-system pack — the empty desktop (a handheld's home screen) with its file manager or launcher,
  and the desktop with applications open on it. On a single-tasking handheld, an application open full
  screen over the system's status bar stands for "running applications".
- **Degraded** (`#degrade`): a shared example shown in an operating-system pack whose period could not
  show it as written is reduced to what the system could show — its colours to the system's palette,
  its icons to the system's icons, photographs dithered or replaced, controls the system lacked drawn
  as the system's nearest control.
- **Logos** (`#logos`): reverses ADR-16.D1 (neutral glyphs in place of trademarked logos). Packs draw
  the real logos and system icons, as Figma and Sketch design libraries do, with a trademark notice. The
  developer's reason: the library is used to design mockups of real-world applications.
