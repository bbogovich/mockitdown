---
id: R-PACK-046.CR-2
target: R-PACK-046
kind: revision
version: 0.25.28
date: 2026-12-15
issue: 187
summary: "as built (#187): the tertiary and green text are android's now, at AA there (C3)"
from: 828ac471b4cf
to: 6e0e32f4e5ab
---

## Clauses

@ C3 edit
~ The pack MUST be thin: it adds Flutter's widget names over the inherited roles and drawing, and its own rules only where Flutter's widget looks different from Compose's; its Material tokens MUST be the inherited ones but for the default seed colour scheme of Flutter [-(`Colors.deepPurple`) and the tertiary and green text, a step darker in light for WCAG 2.2 AA;-]{+(`Colors.deepPurple`);+} the Cupertino widgets read iOS's system colours from tokens of their own.

## Files

(none)
