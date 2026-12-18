---
id: F-23
title: History of graphical user interfaces
status: active
version: 0.26.0
rev: 0
page: FEAT.2
slot: features
order: 999
family: rendering
source: [SRC-33]
requires: [F-14, F-3]
refs: [UC-1, UC-2]
hash: a373a0ed0da8
---

G1: The packs cover most graphical desktop and mobile systems ever shipped, so the documentation site can also teach how graphical user interfaces developed, with live examples, to readers who come for the history rather than the tool (SRC-33#prompt).
C1: The documentation site has a History section of several pages: an overview with a timeline, pages by era for desktop systems and for mobile devices, and pages that follow interaction and visual design across the eras (SRC-33#history).
C2: For each system it covers, the History tells when it appeared, the organisation that produced it and the people involved, what that organisation was and became, the hardware it ran on, what it introduced or popularised in visual design and in interaction, the technical limits that shaped it and the advances that made it possible, its influence on later systems, and how it fared.
C3: The History illustrates each system that has a pack with mockups in that pack, showing the contributions the text describes, and compares eras side by side where a change is the subject.
C4: Every fact in the History links to its source beside it, and each page ends with its sources and the date they were checked; disputed facts give each version with its source, and claims to be first are qualified (SRC-33#citations).
C5: Each pack page links to its system's place in the History, and the History links to the pack page.
AC1: The site's header has a History tab, whose pages are an overview with a timeline of every system with a pack, desktop eras from the research systems to today, mobile from the first handhelds to the watch, TV and headset, and one page each on interaction and on visual design over time. (UC-1)
AC2: Each system section of the History answers the questions of C2, and each system with a pack shows at least one mockup in that pack illustrating what the section says it contributed. (UC-1)
AC3: No date, figure, name or claim to be first stands in the History without a link to a source; every page ends with a list of its sources, each with its title, publisher, address and the date it was checked; a test fails on a page without one or on a citation that points nowhere. (UC-1)
AC4: Every pack page has a link to its place in the History, and every History section of a system with a pack links to the pack page. (UC-2)
AC5: Every mockup of the History renders without a diagnostic, as on every other page of the site.
N1: The History is written for readers; it does not copy text from its sources beyond short quotations, and shows no pictures other than mockups.
<!-- file: prose.md -->
**Problem.** mockitdown imitates most of the graphical interfaces that shipped, from Engelbart's NLS to visionOS, but its
pages describe each look on its own. A reader cannot see how one system led to the next, why a look changed, or what
held a system back (SRC-33).

**Change.** A History section tells the story in eras for desktops and for mobile devices, and follows interaction
and visual design across them. Each system is shown in its own pack, so the reader sees what it introduced, and every
fact links to its source so the reader can check it.
<!-- file: usecases/UC-1.md -->
---
id: UC-1
title: Learn how graphical interfaces developed
---

**Actor:** a reader interested in computing history — a student, a teacher, a designer or a developer.

1. The reader opens the History tab of the documentation site and reads the overview and its timeline.
2. The reader follows an era or a theme, reads how a system came about and what it changed, and looks at the
   mockups that show it.
3. The reader follows a citation to its source, or a link to the pack's own page to try the look.

**Outcome:** the reader knows what each system introduced in look and in interaction, who made it and why, what
held it back and what made it possible, and can check every fact at its source.
<!-- file: usecases/UC-2.md -->
---
id: UC-2
title: Find the history behind a pack
---

**Actor:** a mockitdown user on a pack's page.

1. The user follows the pack page's link to the history.

**Outcome:** the user reads where the system the pack imitates came from and what it contributed, and can return to
the pack page from there.
