---
id: R-PACK-056
title: Magic Cap pack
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
hash: e2c4c6dfc586
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `magic-cap` MUST imitate General Magic's Magic Cap as it shipped on the first communicators, with `framework` naming it, `version` the release it imitates, the import modules `MagicCap` and `GeneralMagic`, and the menu label "Magic Cap <version> (<year>)" with the version and the year of its first device's release confirmed at a primary source; it MUST stand in the Retro Mobile group in its year's place, after `psion` and before `newton` (R-PACK-008.C9, R-PACK-012.C10).
C2: Its default device MUST show the communicator's whole screen at a whole-number scale, with chrome `none`; the screen's size and its colours or greys MUST be confirmed at a source and stated on the pack page.
C3: The pack MUST draw Magic Cap's look: its places as pictured rooms and streets (`Desk`, `Hallway`, `Downtown`, with the objects that open each application); the top line with the scene's name, the date or status and the circled question mark; the row of tools along the bottom (the stamper, the magic lamp, the tote bag, the keyboard, the tools and the out box, as a source confirms them); cards, stamps, the lesson boxes with their buttons, and Magic Cap's own buttons, switches, lists and fields in their forms; each colour a token names MUST be stated on the pack page with its source, and the names MUST be accepted as element names.
C4: `appearance: dark` MUST give an inverted screen, and the pack page MUST say Magic Cap had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): the communicator's colours or greys, the pack's own drawings for the rooms, objects and tools (none traced from Magic Cap's pictures, ADR-16), other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["magic-cap"]`, chrome `none` and a title starting "Magic Cap: ": `magic-cap-desktop`, the desk with its objects and the tools along the bottom; `magic-cap-running`, an application open (the in box with a message or the datebook) with a tool's drawer open; and one more mimic of a well-known place or application (the hallway or downtown, the name card file or the telephone), every person, message and address invented; the conformance corpus MUST hold a case `magic-cap-screen` generated from `magic-cap-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the trademark notice for Magic Cap and General Magic with their current owner as a source states it (R-PACK-008.C11), and MUST draw no General Magic or device maker's logo it cannot draw as its own glyph (ADR-16).
C8: The pack MUST have its page (in the Retro Mobile section), Reference page and gallery entry like every Retro Mobile pack; the History MUST give it a timeline row on the overview and a section on the handhelds era page that tells of General Magic, its spin-out from Apple, the room metaphor and Telescript, and the communicators that carried it, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `magic-cap` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro Mobile group; `import MagicCap` selects it; and the History's checks pass with its timeline row and section.
<!-- file: prose.md -->
**Requirement.** Magic Cap pack: General Magic's communicator interface in the Retro Mobile group (F-3.C14, SRC-37#reading).

**Why this version.** Magic Cap's places, drawn as rooms and streets, are unlike any other handheld pack;
GUIdebook's tutorial, which the developer pointed to, shows its screens and lessons.

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of Magic Cap).
