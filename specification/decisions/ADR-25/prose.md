**Context.** The developer asked that every example of an operating-system pack be faithful to the
original system, and that shared examples such as calendars and chats be "degraded" to what the system
could show (SRC-23#degrade). Most shared patterns use modern icons, colours, photographs and controls.

**Decision.** Degrading is a property of the pack, not of each example: the pack declares its period once
(palette, icons, imagery) and draws the core elements as its own controls, so every shared pattern is
degraded the same way in that pack (D1). Content no rule can degrade gets a per-pack variant or is not
offered for the pack (D2). The palette and the icons are checked by a browser test (D3).

**Consequences.** One `period` block per system pack; variants only where needed; the 1968 NLS, which
could show almost none of the shared patterns, omits them all (R-PACK-032).
