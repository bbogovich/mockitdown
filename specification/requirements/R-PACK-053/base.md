---
id: R-PACK-053
title: QNX Photon pack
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
hash: 8f7720265cb4
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `qnx-photon` MUST imitate the Photon microGUI of QNX 6.2.1, with `framework` naming it, `version` "QNX 6.2.1", the import modules `Photon`, `QNX` and `PhotonMicroGUI`, and the menu label "QNX 6.2.1 Photon (<year>)" with the year of 6.2.1's release confirmed at a primary source; it MUST stand in the Retro group in its year's place (R-PACK-008.C9, R-PACK-012.C9).
C2: Its default device MUST be a desktop window of the size the pack's other desktop packs use, and its `screen` device a screen of a size QNX 6.2.1 ran at (such as 1024 × 768), confirmed at a source and stated on the pack page.
C3: The pack MUST draw Photon's look as QNX 6.2.1 shipped it: the window manager's frames and title bars with their buttons, the shelf or taskbar and its launch menu at the screen's edge, the desktop's icons, and Photon's widgets (PtButton, PtToggleButton, PtText, PtList, PtComboBox, PtScrollbar, PtMenu, PtTree, PtDivider and the others the shared examples need) in their own forms and colours, each colour a token names stated on the pack page with its source; the widget names MUST be accepted as element names.
C4: `appearance: dark` MUST turn the pack's greys round, keeping its accent colours, and the pack page MUST say Photon had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): colour as Photon drew it, the pack's own glyphs for the icons the desktop and its applications showed, other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["qnx-photon"]`, device `screen`, chrome `none` and a title starting "QNX 6.2.1: ": `qnx-photon-desktop`, the Photon desktop with its shelf or taskbar, launch menu and icons; `qnx-photon-running`, applications running on it; and one mimic of an application that came with QNX 6.2.1 (for example the Voyager web browser, the file manager or the Photon Application Builder), every document, person and address invented; the conformance corpus MUST hold a case `qnx-photon-screen` generated from `qnx-photon-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the notice "QNX and Photon microGUI are trademarks of BlackBerry Limited." or the owner a current source names (R-PACK-008.C11), and MUST draw no QNX logo it cannot draw as its own glyph (ADR-16).
C8: The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a passage on the era page that tells of QNX, its real-time microkernel and Photon's small footprint (the 1999 demo disk on one floppy, if a source confirms it), with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `qnx-photon` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import Photon` selects it; and the History's checks pass with its timeline row and passage.
<!-- file: prose.md -->
**Requirement.** QNX Photon pack: the Photon microGUI of QNX 6.2.1 (F-3.C8, SRC-36#reading).

**Why this version.** GUIdebook's QNX screenshots, which the developer pointed to, show QNX 6.2.1 NC, the
free non-commercial edition many people ran on PCs.

**Verification.** TC-1 (automated), TC-M1 (visual comparison with screenshots of QNX 6.2.1).
