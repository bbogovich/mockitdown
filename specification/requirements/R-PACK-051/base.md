---
id: R-PACK-051
title: Psion Series 3a pack
status: active
version: 0.30.0
rev: 0
page: PACK.5
slot: reqs
order: 999
source: [SRC-36]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049]
hash: 95417ef30c83
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `psion` MUST imitate the Psion Series 3a (SIBO hardware, the EPOC16 system), with `framework` naming it, `version` "Psion Series 3a", the import modules `Psion`, `SIBO` and `EPOC16`, and the menu label "Psion Series 3a (<year>)" with the year of the Series 3a's release confirmed at a primary source; it MUST stand first in the Retro Mobile group, before `newton` (R-PACK-008.C9, R-PACK-012.C10).
C2: Its default device MUST show the Series 3a's whole screen of 480 × 160 pixels at a whole-number scale, with chrome `none`, and MUST draw, below the screen as on the machine, the row of application keys (System, Data, Word, Agenda, Time, World, Calc, Sheet) as printed icons; the size and the key row MUST be confirmed at a source and stated on the pack page.
C3: Its light tokens MUST draw the Series 3a's greyscale liquid-crystal screen (its background and the black and grey it could show), and its dark tokens an inverted screen; every colour a token names MUST be stated on the pack page with the source it was read from, and the page MUST say the Series 3a had no dark mode.
C4: The pack MUST draw the System screen: the applications as columns of icons with their names, each column listing that application's files below it, the running application in bold and an open file in bold at the top of its column; the status window at the side with the time and date (EPOC's clock, visible in almost every application); and the bar of applications and files moved with the arrow keys and selected as on the machine.
C5: The pack MUST draw the Series 3a's own controls in their forms: menus as a row of menu titles in a bar above the screen's content with each menu dropping below its title, its items with their Psion-key shortcuts (Psion+letter) at the right; dialogs as framed boxes with a title, each line a prompt with its choice list (shown with the left and right arrow keys' marks), text editor, number or date; and buttons in a dialog as the key they stand for (Enter, Esc, a letter). Its elements MUST cover what the shared vocabulary's examples need, each without a diagnostic.
C6: The pack MUST declare its period (R-PACK-031): a greyscale screen without colour, the pack's own glyphs for the icons the Series 3a showed (its applications' icons on the System screen and the key row, files, the clock), other icons as their words, and pictures dithered to the screen's greys; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C7: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["psion"]`, chrome `none` and a title starting "Psion Series 3a: ": `psion-desktop`, the System screen with the built-in applications and their files and the status window; `psion-running`, an application open full screen (Agenda's day view, or Word with a document) with a menu dropped; and one more mimic of a well-known built-in application (Data's records, Sheet's spreadsheet or Calc), every person, document and figure invented; the conformance corpus MUST hold a case `psion-screen` generated from `psion-desktop` (R-REPO-004.C2).
C8: The pack MUST declare the trademark notice for Psion and Series 3a with their current owner as a source states it (R-PACK-008.C11); it MUST NOT draw any Psion logo it cannot draw as its own glyph (ADR-16).
C9: The pack MUST have its page (in the Retro Mobile section), Reference page and gallery entry like every Retro Mobile pack; the History MUST give it a timeline row on the overview and a section on the handhelds era page that tells of Psion, the organiser, the Series 3 and its place before the Newton and Palm, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `psion` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; `psion` stands first in the Retro Mobile group; `import Psion` selects it; and the History's checks pass with its timeline row and section.
<!-- file: prose.md -->
**Requirement.** Psion Series 3a pack: the handheld organiser of SIBO and EPOC16 in the Retro Mobile group (F-3.C14, SRC-36#reading).

**Why this version.** GUIdebook's screenshots, which the developer pointed to, show the Series 3a; its
wide greyscale screen, its System screen of applications and files and its key row set it apart from the
Newton and Palm packs.

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of a Series 3a).
