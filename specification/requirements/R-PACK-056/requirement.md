---
id: R-PACK-056
title: Magic Cap pack
status: active
version: 0.31.3
rev: 1
page: PACK.5
slot: reqs
order: 999
source: [SRC-37]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049]
hash: c253ea9dc8ed
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `magic-cap` MUST imitate General Magic's Magic Cap as it shipped on the first communicators, with `framework` naming it, `version` "Magic Cap 1.0", the import modules `MagicCap` and `GeneralMagic`, and the menu label "Magic Cap 1.0 (1994)", the year General Magic's annual report for 1996 gives for Sony's Magic Link PIC-1000, the first communicator, shipped in September 1994 with Magic Cap 1.0; it MUST stand in the Retro Mobile group in its year's place, after `psion` and before `newton` (R-PACK-008.C9, R-PACK-012.C10).
C2: Its default device MUST be `phone`, and every device MUST show the communicator's whole 480 × 320 screen at twice its size, 960 × 640, with chrome `none`; the pack page MUST state the screen's size and its four levels of grey with Sony's PIC-1000 guide as their source, and that the four grey values are the pack's own, evenly spaced, since no source gives them.
C3: The pack MUST draw Magic Cap's look: its places as pictured rooms and streets (`Desk` with `DeskObject`s on its wall and desk top, `Hallway` with a `Door` for each room the Sony guide names, `Downtown` with `Building`s, and a `SceneArrow` to walk on); the name bar along the top (`NameBar`) with the scene's name after the circled question mark (`SceneName`), the date or status, and at the right the pointing hand that steps back to the scene before (`Destination`); the control bar along the bottom (`ControlBar`, `Tool`) with the tools in MacTech's order: the desk, the stamper, the magic lamp, the tote bag, the tool holder, the keyboard and the trash truck, the out box hanging on the desk's wall; a tool's drawer (`Drawer`, `Stamp`), the lesson boxes with their stop sign and buttons (`LessonBox`, `StopButton`, `MagicButton`, `ButtonColumn`), windows, name cards with their letter tabs, message rows, postcards and switches (`Window`, `NameCard`, `CardField`, `LetterTabs`, `MessageRow`, `PostCard`, `MagicSwitch`) in their forms; each colour a token names MUST be stated on the pack page with its source, and these names MUST be accepted as element names.
C4: `appearance: dark` MUST give an inverted screen, and the pack page MUST say Magic Cap had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): the communicator's colours or greys, the pack's own drawings for the rooms, objects and tools (none traced from Magic Cap's pictures, ADR-16), other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["magic-cap"]`, chrome `none` and a title starting "Magic Cap: ": `magic-cap-desktop`, the desk with its objects and the tools along the bottom; `magic-cap-running`, a postcard being written with the stamper selected and its drawer of stamps open; and `magic-cap-hallway`, the hallway with its doors and a lesson's box, every person, message and address invented; the conformance corpus MUST hold a case `magic-cap-screen` generated from `magic-cap-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the trademark notice that Magic Cap and General Magic were trademarks of General Magic, Inc., which went into bankruptcy from December 2002, as its 10-K and 8-K filings state, that Icras, Inc. named Magic Cap among its trademarks in 2000, as its manual states, and that no current owner is known (R-PACK-008.C11), and MUST draw no General Magic or device maker's logo (ADR-16).
C8: The pack MUST have its page (in the Retro Mobile section), Reference page and gallery entry like every Retro Mobile pack; the History MUST give it a timeline row on the overview and a section on the handhelds era page that tells of General Magic, its spin-out from Apple, the room metaphor and Telescript, and the communicators that carried it, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `magic-cap` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro Mobile group; `import MagicCap` selects it; and the History's checks pass with its timeline row and section.
