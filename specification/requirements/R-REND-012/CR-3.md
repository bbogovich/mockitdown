---
id: R-REND-012.CR-3
target: R-REND-012
kind: revision
version: 0.26.1
date: 2026-12-15
issue: "#188"
summary: "as built (#188): the shared examples readable and on their screen in every pack (R-PACK-008.C45, TC-2); a chart grows at most 1.3 times (R-REND-012.C5); win1's short events on one line (R-PACK-020.C12)"
from: 68b974bf502c
to: ab328f950814
---

## Clauses

@ C5 edit
~ The chart MUST be drawn in a fixed logical canvas (`chartWidth`, `chartHeight`; default 360 × 200) that scales uniformly with its [-container.-]{+container, up to 1.3 times its size and then centred in it; a sparkline, and a chart whose frame has a height, MUST scale without that limit.+}

## Files

(none)
