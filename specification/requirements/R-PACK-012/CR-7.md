---
id: R-PACK-012.CR-7
target: R-PACK-012
kind: correction
version: 0.19.17
date: 2026-11-29
issue: 79
summary: "as built (#79): C5 names the example site's first menu User guide (formerly Demo)"
from: 951b1e78f123
to: f1022d0b3a7e
---

## Clauses

@ C5 edit
~ The generator MUST also maintain the Reference block of the example site's navigation, between the `>>> reference nav` and `<<< reference nav` markers of `mkdocs.yml`, grouping packs as Core, Wireframe (alternative looks of the core vocabulary, such as `sketch`), Desktop, Web, Mobile and Retro — a framework pack is Web when its default device uses browser chrome, Mobile when its default device is a phone or tablet, Desktop otherwise — the retro packs in chronological order; the [-Demo-]{+User guide+} menu of the example site MUST use the same groups.

## Files

(none)
