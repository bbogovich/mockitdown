---
id: F-23
title: History of graphical user interfaces
status: active
version: 0.29.1
rev: 1
page: FEAT.2
slot: features
order: 999
family: rendering
source: [SRC-33]
requires: [F-14, F-3]
refs: [UC-1, UC-2]
hash: f7ce7d8219b1
pins: [definition@0.29.0]
---

G1: The packs cover most graphical desktop and mobile systems ever shipped, so the documentation site can also teach how graphical user interfaces developed, with live examples, to readers who come for the history rather than the tool (SRC-33#prompt).
C1: The documentation site has a History section of nine pages: an overview with a timeline, pages by era for desktop systems and for mobile devices, and pages that follow interaction and visual design across the eras (SRC-33#history).
C2: For each system it covers, the History tells when it appeared, the organisation that produced it and the people involved, what that organisation was and became, the hardware it ran on, what it introduced or popularised in visual design and in interaction, the technical limits that shaped it and the advances that made it possible, its influence on later systems, and how it fared.
C3: The History illustrates each system that has a pack with mockups in that pack, showing the contributions the text describes, and compares eras side by side where a change is the subject.
C4: Every fact in the History links to its source beside it, and each page ends with its sources and the date they were checked; disputed facts give each version with its source, and claims to be first are qualified (SRC-33#citations).
C5: Each pack page links to its system's place in the History, and the History links to the pack page.
AC1: The site's header has a History tab, whose nine pages are an overview with a timeline of every system with a pack, four desktop pages (research and first products, personal computers, the mainstream desktop, the modern desktop), two mobile pages (handhelds, touch, the latter reaching the watch, TV and headset), and one page each on interaction and on visual design over time. (UC-1)
AC2: Each system section of the History answers the questions of C2, and each system with a pack shows at least one mockup in that pack illustrating what the section says it contributed. (UC-1)
AC3: No date, figure, name or claim to be first stands in the History without a link to a source; every page ends with a list of its sources, each with its title, publisher, address and the date it was checked; a test fails on a page without one or on a citation that points nowhere. (UC-1)
AC4: Every pack page has a link to its place in the History, and every History section of a system with a pack links to the pack page. (UC-2)
AC5: Every mockup of the History renders without a diagnostic, as on every other page of the site.
N1: The History is written for readers; it does not copy text from its sources beyond short quotations, and shows no pictures other than mockups.
