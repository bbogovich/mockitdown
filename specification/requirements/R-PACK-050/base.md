---
id: R-PACK-050
title: OPENSTEP pack
status: active
version: 0.28.0
rev: 0
page: PACK.5
slot: reqs
order: 999
source: [SRC-34]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049]
hash: e73650826ef7
refs: [ADR-16, F-3, R-PACK-008, R-PACK-012, R-PACK-018, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `openstep` MUST imitate OPENSTEP 4.2 for Mach, the final release of the NeXTSTEP line, on a colour display, with `framework` naming it, `version` "OPENSTEP 4.2", the import modules `OPENSTEP` and `OpenStep` (which the `nextstep` pack no longer accepts; it keeps `NeXTSTEP` and `AppKitNeXT`), and the menu label "OPENSTEP 4.2 (<year>)" with the year of its release confirmed at a primary source; it MUST stand in the Retro group in its year's place (R-PACK-008.C9, R-PACK-012.C9).
C2: It MUST offer every element, element name (the Application Kit's and the `NS…` names), icon name, device and option of the `nextstep` pack, drawn with the same window frames, title bars, miniaturize and close buttons, resize bar, menu columns, torn-off menus, left-hand scrollers, browser, shelf and Dock; the rules the two packs share MUST come from a stylesheet partial (R-PACK-018.C9), not a copy.
C3: Its default device MUST be the 640 × 480 window of `nextstep`, and its `screen` device a colour screen of a size OPENSTEP 4.2 ran at (such as the NeXTstation Color's 1120 × 832 or a PC's 1024 × 768), confirmed at a source and stated on the pack page.
C4: The window frames, menus and controls MUST be drawn in the greys OPENSTEP drew them in on a colour display, and colour MUST appear where OPENSTEP showed it: the pack's own icons drawn in colour (colour versions of every icon `nextstep` draws, its application icons included), the workspace's background colour, pictures, charts, heat maps, emoji, the colour well and documents in their own colours, never dithered; every colour a token names MUST be stated on the pack page with the source it was read from.
C5: `appearance: dark` MUST turn the greys round as `nextstep` does (OPENSTEP had no dark mode, and the pack page MUST say so), keeping the icons' and documents' colours.
C6: The pack MUST declare its period (R-PACK-031): colour icons as in C4, every shared example of `shared/patterns/` shown in OPENSTEP's own forms with no omission (the forms of R-PACK-008.C23: a segmented control as a radio matrix, a switch as a raised box, a toast as a panel), in colour where OPENSTEP showed colour.
C7: The pack MUST show three examples of its own, each a pattern of `shared/patterns/` with `"packs": ["openstep"]`, device `screen`, chrome `none` and a title starting "OPENSTEP 4.2: ": `openstep-desktop`, the Workspace Manager as in `nextstep-desktop` with colour icons; `openstep-running`, applications running with their documents in colour; and one application mimic `nextstep` does not show, of an application that shipped with or for OPENSTEP 4.2 (for example Interface Builder, Project Builder or OmniWeb), every document and person invented; the conformance corpus MUST hold a case `openstep-screen` generated from `openstep-desktop` (R-REPO-004.C2).
C8: The pack MUST draw the NeXT logo in its colours as a glyph (ADR-16) on the Dock's first tile and declare the trademark notice of `nextstep` (R-PACK-008.C11).
C9: The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a section or passage on the era page that tells of OPENSTEP and Apple's purchase of NeXT, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
C10: The `nextstep` pack's `framework`, page and Reference page MUST describe it as the greyscale NeXTSTEP 3.x of the MegaPixel display and link to `openstep` for the colour release; its drawing and examples MUST NOT change.
V1: Every element renders in `openstep` without a diagnostic and in the same structure as in `nextstep`; the pack's examples, reference page, gallery entry and conformance case are generated; its icons and examples show colour while its window frames stay grey; `import OpenStep` selects `openstep`; and the History's checks pass with its timeline row.
N1: <!-- file: prose.md -->
N2: **Requirement.** OPENSTEP pack: the final, colour release of NeXTSTEP (F-3.C8, SRC-34#reading).
N3: **Why a pack of its own.** Each version of a system with a look of its own is its own Retro pack, and the
N4: `nextstep` pack's period (R-PACK-008.C23) degrades every colour to the MegaPixel display's four greys. The
N5: colour release keeps NeXTSTEP's window frames, menus and controls but shows icons, pictures and documents
N6: in colour, so the new pack shares the stylesheet of `nextstep` through a partial and differs in its
N7: tokens, icons and period.
N8: **Verification.** TC-1 (automated: definition, element structure against `nextstep`, rendering, generated
N9: reference and gallery, conformance, colour present in icons and examples, the import module, the History's
N10: checks), TC-M1 (visual comparison with screenshots of OPENSTEP 4.2 on a colour display).
<!-- file: prose.md -->
**Requirement.** OPENSTEP pack: the final, colour release of NeXTSTEP (F-3.C8, SRC-34#reading).

**Why a pack of its own.** Each version of a system with a look of its own is its own Retro pack, and the
`nextstep` pack's period (R-PACK-008.C23) degrades every colour to the MegaPixel display's four greys. The
colour release keeps NeXTSTEP's window frames, menus and controls but shows icons, pictures and documents
in colour, so the new pack shares the stylesheet of `nextstep` through a partial and differs in its
tokens, icons and period.

**Verification.** TC-1 (automated: definition, element structure against `nextstep`, rendering, generated
reference and gallery, conformance, colour present in icons and examples, the import module, the History's
checks), TC-M1 (visual comparison with screenshots of OPENSTEP 4.2 on a colour display).
