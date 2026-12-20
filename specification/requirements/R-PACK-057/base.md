---
id: R-PACK-057
title: Microsoft Bob pack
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
hash: a03f46ca891a
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `ms-bob` MUST imitate Microsoft Bob 1.0, with `framework` naming it, `version` "Microsoft Bob 1.0", the import modules `MicrosoftBob` and `Bob`, and the menu label "Microsoft Bob (<year>)" with the year of its release confirmed at a primary source; it MUST stand in the Retro group in its year's place, after `irix` and before `win95` (R-PACK-008.C9, R-PACK-012.C9).
C2: Its default device MUST be the 640 × 480 screen Bob filled, confirmed at a source and stated on the pack page; it uses no window chrome of its own, since Bob replaced the Windows desktop.
C3: The pack MUST draw Bob's look: a room (`Room`) drawn as a picture of furniture and objects, each object that opens a program (`RoomObject`) marked as Bob marked it; the guide (`Guide`), a character of the pack's own invention, speaking in balloons (`GuideBalloon`) with its choices as buttons; Bob's own programs' screens (the letter writer, calendar, checkbook, address book and the others, as a source confirms them) with their large, plainly labelled buttons; and the door knocker and sign-in as a source shows them; each colour a token names MUST be stated on the pack page with its source, and the names MUST be accepted as element names.
C4: `appearance: dark` MUST dim the room as at night, keeping its colours recognisable, and the pack page MUST say Bob had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): 256 colours as Bob drew them, the pack's own drawings for its rooms, objects and guide, other icons as their words; no guide character, room picture or logo is copied or traced from Bob (ADR-16, SRC-37#reading); every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["ms-bob"]`, chrome `none` and a title starting "Microsoft Bob: ": `ms-bob-desktop`, the family room with its objects and the guide; `ms-bob-running`, one of Bob's programs open (the letter writer or the calendar) with the guide's balloon; and one more mimic of a well-known part of Bob (the checkbook, the address book or the sign-in at the front door), every person, figure and address invented; the conformance corpus MUST hold a case `ms-bob-screen` generated from `ms-bob-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the trademark notice for Microsoft and Microsoft Bob with their current owner as a source states it (R-PACK-008.C11), and MUST draw no Microsoft logo it cannot draw as its own glyph (ADR-16).
C8: The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a section on the mainstream desktop page that tells of Bob as a social interface for beginners, why it failed and what it left behind (the Office Assistant and the guide characters), with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `ms-bob` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import MicrosoftBob` selects it; and the History's checks pass with its timeline row and section.
<!-- file: prose.md -->
**Requirement.** Microsoft Bob pack: Bob 1.0, Microsoft's social interface over Windows (F-3.C8, SRC-37#reading).

**Why this version.** The developer asked for Bob "at least in some form"; 1.0 is the release with the most
screenshots, and its rooms and guide are its point. The pack draws its own rooms and guide rather than
Microsoft's (ADR-16).

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of Bob 1.0).
