---
id: R-PACK-049
title: History section of the example site
status: active
version: 0.27.0
rev: 0
page: PACK.1
slot: reqs
order: 999
hash: bab4791a439e
source: [SRC-33]
realizes: [F-23]
requires: [R-PACK-012]
refs: [R-PACK-012]
---

C1: The example site MUST have a History section, reached by its own header tab (R-PACK-012.C6), with these pages under `docs/history/`: `index.md` (overview and timeline), `research.md` (1963 to 1983, the research systems and the first commercial interfaces), `personal-computers.md` (1984 to 1992), `mainstream-desktop.md` (1993 to 2007), `modern-desktop.md` (2007 to today), `handhelds.md` (mobile devices from 1993 to the iPhone), `touch.md` (2007 to today: phones, tablets, watch, TV and headset), `interaction.md` and `visual-design.md` (each change across the eras).
C2: The overview MUST hold a timeline of every system a shipped, non-hidden pack imitates other than the web frameworks, with its year, its name, the organisation that made it, and links to its section of the History and to its pack page.
C3: Each era page MUST give every system it covers a section of its own that states when it appeared, who made it and what that organisation was and became, the hardware it ran on, what it introduced or popularised in visual design and in interaction, the technical limits that shaped it and the advances that made it possible, its influence, and how it fared.
C4: Every date, figure, name and claim to be first in the History MUST be followed by a footnote reference whose footnote names the source: its title, its author or publisher, its address as an absolute `https` URL, and the date it was checked.
C5: Each History page MUST end with a section headed Sources in which its footnotes are listed, and every footnote MUST be referenced and every reference defined.
C6: A source cited MUST be the most authoritative one found: the maker's own documents and announcements, papers, period publications, museum collections and interviews before encyclopedias; an encyclopedia MUST NOT be the only source of a disputed fact.
C7: Where sources disagree, the History MUST give each version with its source, and a claim to be first MUST be qualified (for example "the first commercial", "one of the first") or attributed to whoever makes it.
C8: Each system section whose system has a shipped pack MUST show at least one mockup in that pack, captioned with what it shows of the system's contribution, and MUST link to the pack's page.
C9: `interaction.md` and `visual-design.md` MUST each show the same task or element in at least four packs of different eras side by side, so that a change can be seen, and link each to the era section that explains it.
C10: Each pack page of the example site whose system the History covers MUST link to its system's section of the History.
C11: The History MUST NOT copy text from a source beyond a quotation of one sentence at most, marked as a quotation and cited, and MUST NOT show pictures other than mockups.
V1: `python/tests/test_history.py` fails when a page of C1 is missing from the menu or the folder, a footnote is unreferenced or undefined or lacks an `https` address or a checked date, a page lacks its Sources section, a section of a system with a pack has no mockup in that pack or no link to the pack page, or a pack page lacks its link into the History.
<!-- file: TC-1.md -->
---
id: TC-1
title: Pages, timeline and links of the History
verifies: [C1, C2, C8, C9, C10]
---

1. Python test (`test_history.py`): the example site's menu has a History tab after Gallery whose entries are the
   nine pages of C1 in that order, and each file exists.
2. The timeline table of `history/index.md` names every shipped, non-hidden pack outside the Web group, with a year,
   a link to an existing section of an era page and a link to the pack page.
3. Every era section about a system with a pack contains a `mockitdown` block in that pack and a link to the pack page.
4. `interaction.md` and `visual-design.md` each contain at least one group of four or more blocks in different packs
   side by side.
5. Every pack page of a system in the timeline links to an existing section of the History.
6. The site builds, and every History block renders without a diagnostic (as for every page, R-PACK-012).
<!-- file: TC-2.md -->
---
id: TC-2
title: Citations of the History
verifies: [C4, C5, C6, C7, C11]
---

1. Python test (`test_history.py`): on every History page each footnote reference has a definition and each
   definition is referenced; every definition holds an absolute `https` URL and a date in the form
   `checked YYYY-MM-DD`; the page's last level-two heading is Sources and the footnotes follow it.
2. No paragraph of a History page that states a year (four digits from 1940 to the present) lacks a footnote reference.
3. A script in `python/tools/` (run by hand, not in CI, since it needs the network) fetches every cited address and
   lists those that fail, with the page and footnote; its run is reported in the issue that adds or changes a page.
4. Manual (TC-M1, by the issue's builder for each page written): each disputed fact gives each version with its
   source; each claim to be first is qualified; no quotation is longer than one sentence; no encyclopedia is the only
   source of a disputed fact; the page shows no picture other than mockups.
<!-- file: prose.md -->
The History serves readers who come for the history rather than the tool (F-23). It is written from sources, not
from memory: the research notes of 2026-12-16 in the vault are a starting point, and every fact on a page is checked
against the source it cites, preferring the maker's documents, papers, period magazines and museums over
encyclopedias. Its mockups are drawn with the packs, so a reader sees each contribution in the look it had and can
open the pack page to try it.

The tests check the form — every fact cited, every source dated, every system shown in its pack, links both ways —
not the truth of a fact; that rests on the sources, which a script can fetch again to find addresses that have moved.
