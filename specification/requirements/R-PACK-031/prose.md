**Requirement.** An operating-system pack shows shared examples as its system would have: the pack
declares its period once — palette, icons, how pictures look (C1) — and the renderer applies it to every
mockup in the pack (C2, C3); the pack's stylesheet paints only period colours (C4) and draws controls the
system lacked as its nearest control (C5). A shared pattern that cannot be made faithful this way gets a
per-pack variant or is not offered for the pack (C6). The pack's own examples are faithful by
construction (C7).

**Rationale.** SRC-23 asks that calendars, chats and the other shared examples be "degraded" to the
system, and that all examples be faithful to the original. ADR-25 chose pack-level period rules over a
copy of every pattern per pack. The modern systems need no degrading.

**Verification.** TC-1 checks palette and icons in a browser for every example a period pack shows;
TC-2 the index keys; TC-M1 is the side-by-side look.
