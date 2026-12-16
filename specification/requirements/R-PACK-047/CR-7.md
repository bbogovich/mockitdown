---
id: R-PACK-047.CR-7
target: R-PACK-047
kind: correction
version: 0.26.26
date: 2026-12-16
issue: "#218"
summary: "audit #218: as built — swiftui's six systems and later examples (R-PACK-008.C1, C39), the markup contract and partials (R-PACK-007.C1-C3), designer choice written <pack>/<platform> (R-PACK-047.C9), swiftui-mac-controls and role families watch and windows (A-PACK-2, A-REND-1); R-PACK-008 move recorded as not safe"
from: bf0a94fdb64f
to: e9a57f2b4b7c
---

## Clauses

@ C9 edit
~ Where the designer lets its user choose the pack, it MUST offer one choice per platform in the groups of [-C5,-]{+C5 (written `<pack>/<platform>`, a pack without platforms by its id),+} choosing one setting the pack and the platform's default device; its gallery of elements (R-TOOL-004) MUST list the elements available on the platform of the mockup's device, drawn with that `platform`.

## Files

(none)
