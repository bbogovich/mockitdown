---
id: ADR-25
title: System packs degrade shared examples by period rules, with per-pack variants
status: active
version: 0.16.0
rev: 0
page: ADR.2
slot: decisions
order: 999
source: [SRC-23]
constrains: [R-PACK-031, R-PACK-032, R-WEB-004]
hash: 6ff5a2739574
---

D1: A shared example shown in an operating-system pack is degraded by the pack's own period rules, declared once per pack in its `pack.json` under `period` — the system's palette, the map from core icon names to the system's icons with a fallback, and how photographs are shown — and by the pack drawing every core element as the system's nearest control in its own stylesheet; the renderer applies them to every mockup in that pack, so the shared pattern files stay pack-neutral.
D2: Where period rules alone cannot make a shared example faithful (its content names things the system never had, such as a video call), the pattern's index entry names a per-pack variant file (`variants`) that the gallery shows for that pack instead, or omits the pack (`omit`), so the pattern is not offered there.
D3: Faithfulness is checked by machine where it can be: a browser test compares every colour an example paints in a palette-limited pack with the pack's period palette and every icon with the pack's icon map; whether the result looks like the system stays a side-by-side manual check.
O1: rejected: a hand-written copy of every shared pattern for every system pack (about 12 patterns × 30 packs) — the copies drift from the shared patterns and from each other.
O2: rejected: CSS filters alone (greyscale, posterize, dithering filters over the whole frame) — they blur text, cannot replace a modern control or icon, and do not map colours to a specific system palette.
C1: Adding a system pack means writing its `period` block; a shared pattern needs a variant only for content no rule can degrade.
C2: Modern operating-system packs (`swiftui`, `android`, `fluent`, `gtk`, `kde-plasma`) need no degrading: their period is the present.
