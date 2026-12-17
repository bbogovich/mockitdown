---
id: TC-1
title: Pages, timeline and links of the History
verifies: [C1, C2, C8, C9, C10]
---

1. Python test (`test_history.py`): the example site's menu has a History tab after Gallery whose entries are the
   pages of C1 written so far, in that order, and no other page is in `docs/history/`; once all nine exist, all nine.
2. The timeline table of `history/index.md` names every shipped, non-hidden pack outside the
   Core, Wireframe and Web groups (`base` and `sketch` imitate no system) once, with a year, a link to an existing
   section of its era page once that page is written, and a link to the pack page.
3. Every era section about a system with a pack contains a `mockitdown` block in that pack and a link to the pack page.
4. `interaction.md` and `visual-design.md` each contain at least one group of four or more blocks in different packs
   side by side.
5. Every pack page of a system in the timeline links to an existing section of the History.
6. The site builds, and every History block renders without a diagnostic (as for every page, R-PACK-012).
