---
id: R-PACK-055
title: Xerox GlobalView pack
status: active
version: 0.31.0
rev: 0
page: PACK.5
slot: reqs
order: 999
source: [SRC-37]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049]
hash: 00e70cf1083f
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-018, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `globalview` MUST imitate Xerox GlobalView 2.1, the Star's ViewPoint desktop as Xerox shipped it for PCs, with `framework` naming it, `version` "GlobalView 2.1", the import modules `GlobalView` and `ViewPoint`, and the menu label "Xerox GlobalView 2.1 (<year>)" with the year of 2.1's release confirmed at a primary source; it MUST stand in the Retro group in its year's place, after `cde` and before `openstep` (R-PACK-008.C9, R-PACK-012.C9).
C2: Its default device MUST be the 800 × 600 desktop window the other desktop packs use, and its `screen` device the screen GlobalView 2.1 filled on a PC, stated on the pack page with its source.
C3: The pack MUST draw GlobalView's look as it differs from the original Star: colour (the purple desktop it showed by default, and its coloured icons and windows), the message area always present across the top of the screen in place of alert boxes, a resize box in each corner of a window, the command buttons (such as Save, Apply, Done, Close and Edit) in the window's title bar, property and option sheets, choices drawn as buttons rather than check boxes or radio buttons, and documents that open read-only until Edit is pressed; each colour a token names MUST be stated on the pack page with its source, and its own names for these forms MUST be accepted as element names.
C4: `appearance: dark` MUST turn the pack's greys round, keeping its accent colours, and the pack page MUST say GlobalView had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): colour as GlobalView drew it, the pack's own glyphs for the desktop's icons (the in- and out-baskets, file drawers, folders, documents, printers and the PC's drives), other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["globalview"]`, device `screen`, chrome `none` and a title starting "Xerox GlobalView 2.1: ": `globalview-desktop`, the GlobalView desktop with its icons and the message area and a folder open; `globalview-running`, a document open for editing beside another window, with a property sheet over them; and one more mimic of a well-known GlobalView application (a spreadsheet, the record files or the mail in-basket), every document, person and address invented; the conformance corpus MUST hold a case `globalview-screen` generated from `globalview-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the trademark notice for Xerox and GlobalView with their current owner as a source states it (R-PACK-008.C11), and MUST draw no Xerox logo it cannot draw as its own glyph (ADR-16).
C8: The pack MUST have its page, Reference page and gallery entry like every Retro pack; rules it shares with `xerox-star` because their looks are related MAY live in a shared partial (R-PACK-018.C9); the History MUST give it a timeline row on the overview and a passage in the Star's section, or a section of its own, that tells of ViewPoint and GlobalView carrying the Star into colour and onto PCs, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `globalview` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import GlobalView` selects it; `xerox-star` renders as before; and the History's checks pass with its timeline row and passage.
<!-- file: prose.md -->
**Requirement.** Xerox GlobalView pack: GlobalView 2.1, the Star's ViewPoint desktop in colour on a PC (F-3.C8, SRC-37#reading).

**Why this version.** The screenshots the developer pointed to show GlobalView 2.1; it keeps the Star's way of
working but adds colour, PC drives and its own window forms, so it is a pack of its own beside `xerox-star`.

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of GlobalView 2.1).
