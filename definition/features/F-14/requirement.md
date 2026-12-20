---
id: F-14
title: Example site as user guide and end-to-end test
status: active
version: 0.30.0
rev: 10
page: FEAT.2
slot: features
order: 7
family: rendering
source: [SRC-2, SRC-6, SRC-24, SRC-33]
hash: f794afc5c50b
refs: [F-18, F-22, F-23, F-3, R-PACK-056, UC-2]
requires: [F-3, F-18]
pins: [definition@0.29.0]
---

G1: Users need a working demonstration of every supported framework, and the project needs an end-to-end test that exercises the real documentation toolchain.
C1: The repository contains an example documentation site, built with Zensical, with one page per shipped framework pack.
C2: Each pack page shows user interfaces of varied complexity, from single controls to complete screens, following common UI design patterns of that framework.
C3: The site also demonstrates the language, custom components and imported libraries, images, appearance modes and the Elements table.
C4: Every mockup on the example site renders without errors or warnings, and the site builds; automated tests verify both.
C5: The published documentation has a tab bar in its header with eight sections — User guide (the example site), Designer (the designer demo, F-22), Gallery (the pack gallery, F-18), History (F-23), Definition, Specification, Implementation and Reference — each with its own navigation menu.
C6: The Reference section has one page per shipped pack showing every element the pack offers rendered in its style, with its role, arguments, defaults and variants, generated from the pack definitions.
C7: The retro pages are listed in chronological order of the system they imitate.
C8: The User guide starts with an Installation page covering the Python package and the TypeScript web components: how to install each, and how to build a documentation page with embedded mockups — chiefly a Zensical or MkDocs site with the Python extension, and a plain HTML page with the web components.
C9: Every option, attribute, file or term the User guide uses is defined where it is first used or links to the page that defines it; in particular the guide says where the import map is configured for each integration.
AC1: The test suite converts every example page and fails on any mockitdown error or warning.
AC2: The test suite builds the example site with Zensical when it is installed.
AC3: Each shipped pack has its own page on the example site.
AC4: The test suite fails when a Reference page is out of date with its pack.
AC5: The header tab and the example site's top section are named User guide, and its first page after the home page is Installation. (UC-2)
AC6: Following the Installation page literally in a fresh environment produces a site page and an HTML page that each show a rendered mockup. (UC-2)
AC7: The custom-components page shows the import map configuration, a library block used by a later block, qualified references to two libraries, and a template with slots.
AC9: No term, option, attribute or file name is used on a User guide page without a definition on that page or a link to the page that defines it; a link test over the User guide pages checks this and fails on an undefined term.
AC8: The retro pages of the example site's navigation and of its Reference section are listed in the order of the years in F-3.C8, and then the packs of F-3.C10 and C13 in the order of AC8 of F-3.
C10: The packs of the Web group are listed in alphabetical order of the name shown, wherever the groups are listed (SRC-33#web).
C11: The packs of the Desktop group are listed by the desktop market share of the system they belong to — Windows, macOS, Linux — followed by the toolkits that run on several systems (SRC-33#market-share).
C12: A Retro Mobile group follows the Retro group and lists the handheld systems of the past — the Psion, Magic Cap, Newton, Palm OS, Windows CE and BlackBerry packs — in chronological order, each named with the year of the version it imitates, as the Retro packs are (SRC-33#retro-mobile).
AC10: In the User guide menu, the Reference menu, the gallery's side panel and the designer's pack choice, the Web packs read in alphabetical order, ignoring case.
AC11: In the same places the Desktop packs read Windows first, then the macOS entries, then the Linux desktops, then Qt and Avalonia; the market share figures behind the order and their source are written down with the date checked.
AC12: In the same places a Retro Mobile group follows Retro and lists Psion Series 3a (1993), Magic Cap (its year, R-PACK-056.C1), Newton OS 2.1 (1997), Palm OS 3.5 (2000), Pocket PC 2002 (2001) and BlackBerry OS 5 (2009), in that order, each label showing its year, and the Mobile group no longer lists them; links made before to their pages still open them.
