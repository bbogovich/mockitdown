---
id: R-ASSET-005.CR-2
target: R-ASSET-005
kind: revision
version: 0.23.14
date: 2026-12-14
issue: 142
summary: "as built (#142): a pack's own glyph of a built-in icon is drawn under every alias of it"
from: 8ed6b18ce7b7
to: de5fb7f44030
---

## Clauses

@ C7 insert after C6
+ In a pack without period rules (R-PACK-031), an icon MUST be drawn as the pack's own glyph when the pack has one of that name, of the name its `icons` map gives, or of the built-in glyph the name resolves to (C2), so a pack that redraws a built-in icon shows its drawing under every alias of it; else as the built-in glyph.

## Files

(none)
