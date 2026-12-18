---
id: R-PACK-049
title: History section of the example site
status: active
version: 0.30.4
rev: 2
page: PACK.1
slot: reqs
order: 999
hash: 567c493011cf
source: [SRC-33]
realizes: [F-23]
requires: [R-PACK-012]
refs: [R-PACK-012]
pins: [specification@0.30.3]
---

C1: The example site MUST have a History section, reached by its own header tab (R-PACK-012.C6), with these pages under `docs/history/`: `index.md` (overview and timeline), `research.md` (1963 to 1983, the research systems and the first commercial interfaces), `personal-computers.md` (1984 to 1992), `mainstream-desktop.md` (1993 to 2007), `modern-desktop.md` (2007 to today), `handhelds.md` (mobile devices from 1993 to the iPhone), `touch.md` (2007 to today: phones, tablets, watch, TV and headset), `interaction.md` and `visual-design.md` (each change across the eras).
C2: The overview MUST hold a timeline of every system a shipped, non-hidden pack imitates other than the web frameworks, with its year, its name, the organisation that made it, and links to its section of the History and to its pack page.
C3: Each era page MUST give every system it covers a section of its own that states when it appeared, who made it and what that organisation was and became, the hardware it ran on, what it introduced or popularised in visual design and in interaction, the technical limits that shaped it and the advances that made it possible, its influence, and how it fared.
C4: Every date, figure, name and claim to be first in the History MUST be followed by a footnote reference whose footnote names the source: its title, its author or publisher, its address as an absolute `https` URL, and the date it was checked.
C5: Each History page MUST end with a section headed Sources in which its footnotes are listed, and every footnote MUST be referenced and every reference defined; a footnote label MUST name the same source on every History page that uses it.
C6: A source cited MUST be the most authoritative one found: the maker's own documents and announcements, papers, period publications, museum collections and interviews before encyclopedias; an encyclopedia MUST NOT be the only source of a disputed fact.
C7: Where sources disagree, the History MUST give each version with its source, and a claim to be first MUST be qualified (for example "the first commercial", "one of the first") or attributed to whoever makes it.
C8: Each system section whose system has a shipped pack MUST show at least one mockup in that pack, captioned with what it shows of the system's contribution, and MUST link to the pack's page.
C9: `interaction.md` and `visual-design.md` MUST each show the same task or element in at least four packs of different eras side by side, so that a change can be seen, and link each to the era section that explains it.
C10: Each pack page of the example site whose system the History covers MUST link to its system's section of the History.
C11: The History MUST NOT copy text from a source beyond a quotation of one sentence at most, marked as a quotation and cited, and MUST NOT show pictures other than mockups.
V1: `python/tests/test_history.py` fails when a page of C1 is missing from the menu or the folder, a footnote is unreferenced or undefined or lacks an `https` address or a checked date, a page lacks its Sources section, a section of a system with a pack has no mockup in that pack or no link to the pack page, or a pack page lacks its link into the History.
