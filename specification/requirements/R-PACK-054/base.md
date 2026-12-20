---
id: R-PACK-054
title: OS/2 Warp 4 pack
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
hash: 5a5f2894b445
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `os2` MUST imitate IBM OS/2 Warp 4 with its Workplace Shell, with `framework` naming it, `version` "OS/2 Warp 4", the import modules `OS2`, `WorkplaceShell` and `PresentationManager`, and the menu label "OS/2 Warp 4 (<year>)" with the year of Warp 4's release confirmed at a primary source; it MUST stand in the Retro group in its year's place, after `cde` and before `openstep` (R-PACK-008.C9, R-PACK-012.C9).
C2: Its default device MUST be the 800 × 600 desktop window the other desktop packs use, and its `screen` device the screen size of GUIdebook's Warp 4 screenshots, stated on the pack page with its source.
C3: The pack MUST draw Warp 4's look: window frames, title bars and their buttons (the system menu icon at the left; hide, maximise and close at the right as Warp 4 drew them); the WarpCenter bar along the top of the screen (`WarpCenter`, with its buttons, window list, clock and monitors); the desktop with its objects (`DesktopObject`), folders in icon, tree and details views; the settings notebook (`Notebook`) with its tabs at the side and its major and minor tabs; and Presentation Manager's controls (push buttons, check boxes, radio buttons, entry fields, list and combo boxes, spin buttons, sliders, value sets, containers and menus) in their own forms; each colour a token names MUST be stated on the pack page with its source, and the names MUST be accepted as element names.
C4: `appearance: dark` MUST turn the pack's greys round, keeping its accent colours, and the pack page MUST say Warp 4 had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): colour as Warp 4 drew it, the pack's own glyphs for the icons the desktop and its applications showed, other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["os2"]`, device `screen`, chrome `none` and a title starting "OS/2 Warp 4: ": `os2-desktop`, the Warp 4 desktop with the WarpCenter, its objects and the OS/2 System folder open; `os2-running`, applications running on it (an OS/2 window and a settings notebook, or another built-in application) with a menu open; and one more mimic of a well-known application of Warp 4 (the Drives folder's tree view, the Enhanced Editor or another), every document, person and address invented; the conformance corpus MUST hold a case `os2-screen` generated from `os2-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the trademark notice for OS/2, Warp and Workplace Shell with their current owner as a source states it (R-PACK-008.C11), and MUST draw no IBM or OS/2 logo it cannot draw as its own glyph (ADR-16).
C8: The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a section "OS/2 and the Workplace Shell" on the mainstream desktop page that tells of IBM and Microsoft's joint start, Presentation Manager, the object-oriented Workplace Shell of OS/2 2.0 and Warp 4's place against Windows 95, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `os2` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import OS2` selects it; and the History's checks pass with its timeline row and section.
<!-- file: prose.md -->
**Requirement.** OS/2 Warp 4 pack: IBM's OS/2 Warp 4 with the Workplace Shell (F-3.C8, SRC-37#reading).

**Why this version.** GUIdebook's OS/2 Warp 4 screenshots, which the developer pointed to, show the last
major release of the Workplace Shell, with the WarpCenter and the redesigned notebooks.

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of OS/2 Warp 4).
