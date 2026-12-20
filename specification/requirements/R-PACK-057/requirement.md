---
id: R-PACK-057
title: Microsoft Bob pack
status: active
version: 0.31.4
rev: 1
page: PACK.5
slot: reqs
order: 999
source: [SRC-37]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049]
hash: fc577d981069
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `ms-bob` MUST imitate Microsoft Bob 1.0, with `framework` naming it, `version` "Microsoft Bob 1.0", the import modules `MicrosoftBob` and `Bob`, and the menu label "Microsoft Bob (1995)", the year Microsoft's support lifecycle gives for Bob 1.0's general availability (10 March 1995; PC World gives 31 March 1995 for its arrival in stores, and the pack page shows both); it MUST stand in the Retro group in its year's place, after `irix` and before `win95` (R-PACK-008.C9, R-PACK-012.C9).
C2: Its default device MUST be `desktop`, and every device MUST be Bob's whole 640 × 480 screen with chrome `none`, since Bob filled the screen and replaced the Windows desktop; the pack page MUST state the size and the 256 colours with the README of Bob 1.00a and Lineback's gallery as their sources.
C3: The pack MUST draw Bob's look: a room (`Room`) with its wall behind and its floor in front, the objects that open the programs (`RoomObject`) along the floor and on the wall, their names on tags when the room is `.names()` (as F1 shows them) or the object `.selected()`, and furniture that opens nothing (`Ornament`); the guide (`Guide`), the pack's own teapot, in the bottom right corner on a dark plate of the pack's own, speaking in a pale yellow balloon with a black outline (`GuideBalloon`) whose choices are round buttons (`BalloonOption`) and whose OK and Cancel are pills (`BalloonButton`); the exit sign in the corner (`ExitSign`); Bob's programs filling the screen (`ProgramScreen`) with a balloon of choices and large buttons (`BalloonBar`, `StyleButton`): the letter writer (`LetterPage`), the calendar (`CalendarBook`, `BookTabs`, `DayLine`), the checkbook (`AccountBook`, `CheckForm`, `CheckField`, `ShelfButton`) and the address book (`AddressBook`); and the front door with its knocker (`FrontDoor`, `DoorKnocker`) where a member of the household signs in; each colour a token names MUST be stated on the pack page with its source or as the pack's own, and these names MUST be accepted as element names.
C4: `appearance: dark` MUST dim the room as at night, each colour one step down the colour cube except the plate behind the guide, which keeps its dark red so the guide's outline stays visible, and the pack page MUST say Bob had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): the 216 colours of the colour cube Bob's pictures were dithered to, within its 256, the pack's own drawings for its rooms, objects and guide, other icons as their words; no guide character, room picture, smiling face or logo is copied or traced from Bob, and the letters are a font stand-in for Times New Roman (ADR-16, SRC-37#reading); every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["ms-bob"]`, chrome `none` and a title starting "Microsoft Bob: ": `ms-bob-desktop`, the family room with its objects named and the guide's balloon; `ms-bob-running`, the letter writer open with the guide's balloon of choices; and `ms-bob-front-door`, the front door with its knocker and the guide asking who is knocking, every person, letter and address invented; the conformance corpus MUST hold a case `ms-bob-screen` generated from `ms-bob-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the trademark notice that Microsoft is a trademark of the Microsoft group of companies, as Microsoft's trademark list states, and that Microsoft Bob was a product of Microsoft Corporation, which that list no longer names (R-PACK-008.C11), and MUST draw no Microsoft logo and no smiling face (ADR-16).
C8: The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a section on the mainstream desktop page that tells of Bob as a social interface for beginners, why it failed and what it left behind (the Office Assistant and the guide characters), with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `ms-bob` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import MicrosoftBob` selects it; and the History's checks pass with its timeline row and section.
