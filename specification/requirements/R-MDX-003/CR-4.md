---
id: R-MDX-003.CR-4
target: R-MDX-003
kind: correction
version: 0.26.13
date: 2026-12-15
issue: "#193"
summary: "as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform"
from: ba8ec43f4427
to: 2f3252a83ce1
---

## Clauses

@ C1 edit
~ The fence MUST accept these attributes, with these types: `pack`, `device`, `appearance`, `chrome`, `title`, `id`, `url`, `library`, `window`, `menubar`, [-`app`-]{+`app`, `platform` (R-PACK-047.C4)+} (text); `width`, `height` (integer); `caption`, `elements`, `source`, `windowed` (boolean).

## Files

(none)
