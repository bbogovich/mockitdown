---
id: SRC-26
title: "Prompt: an SGI IRIX pack"
recorded: 2026-11-29
---

The developer's prompt of 2026-11-29, verbatim.

<a id="prompt"></a>

> Add a SGI Irix pack to the queue

<a id="reading"></a>

How it is read (recorded with the change, 2026-11-29):

- **Which IRIX** (`#version`): IRIX 6.5 (1998, the last major release) with the IRIX Interactive Desktop,
  the name IRIX 6.5 gave the Indigo Magic desktop that IRIX 5.1 introduced in 1993. It is the look SGI
  workstations are remembered by: 4Dwm window decorations, the Toolchest menu at the top left, the desktop
  icons (the home folder, CD-ROM, the dumpster, the media tools), SGI's Motif with its Schemes and the
  thumbwheel, and the scalable vector icons. The alternative, the plain 4Dwm and Motif desktop of IRIX 4
  (1991), has no Toolchest or desktop icons and too little of its own to tell apart from the `cde` pack, so
  it is not chosen. Decided with the change; no further question.
- **Rules it follows** (`#rules`): those of every operating-system pack (SRC-23): a full desktop and the
  desktop with running applications, mimics of well-known applications, its period rules (ADR-25), the real
  SGI logo — the cube of the IRIX 6.5 era — drawn in the repository with a trademark notice (ADR-16 as
  revised), and a screen frame exactly its device size (R-DEV-001.C4).
- **Applications mimicked** (`#apps`): winterm (the IRIX terminal), jot (the IRIX text editor) and System
  Manager (the configuration tool the GUI Gallery shows), with the Directory View file manager in the full
  desktop. Netscape Navigator, which the reference shows, is left out as another company's product.
- **Order** (`#order`): the Retro group lists packs by the year their system first appeared; the Indigo
  Magic desktop appeared in 1993, so `irix` follows `win31` (1992) and precedes `win95`.

<a id="refs"></a>

Reference, read 2026-11-29: the GUI Gallery's "IRIX Interactive Desktop 6.5" pages,
`http://toastytech.com/guis/irix.html` (the default desktop with the Toolchest, camera and microphone
icons, the home folder, the dumpster and CD-ROM; a minimised application as a square icon; System Manager;
a Directory View with its Content Viewer pane and the icon-size roller; vector icons; the Desktop
Overview; the audio panel) and `http://toastytech.com/guis/irix2.html` (the help viewer, the Confidence
Tests, the Desktop settings and Color Scheme Browser, thumbwheel widgets, Process Manager, Software
Manager).
