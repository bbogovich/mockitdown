---
id: R-PACK-053
title: QNX Photon pack
status: active
version: 0.30.3
rev: 1
page: PACK.5
slot: reqs
order: 999
source: [SRC-36]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049]
hash: 01c59d94d448
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `qnx-photon` MUST imitate the Photon microGUI of QNX 6.2.1, with `framework` naming it, `version` "QNX 6.2.1", the import modules `Photon`, `QNX` and `PhotonMicroGUI`, and the menu label "QNX 6.2.1 Photon (2003)", the year of QNX Software Systems' press release of 18 February 2003 announcing QNX Momentics 6.2.1 as "shipping now"; it MUST stand in the Retro group in its year's place, after `winxp` and before `vista` (R-PACK-008.C9, R-PACK-012.C9).
C2: Its default device MUST be the 800 × 600 desktop window the pack's other desktop packs use, its `screen` device the 1024 × 768 screen of GUIdebook's screenshots of 6.2.1 and its `phone` device the 640 × 480 screen phgrafx gives as its default, each stated on the pack page with its source.
C3: The pack MUST draw Photon's look as QNX 6.2.1 shipped it: the window manager's frames and title bars with their buttons, the shelf down the right edge (`Shelf`, `ShelfSection`, `ShelfItem`) and the taskbar along the bottom (`Taskbar`, `LaunchMenu`, `TaskButton`, `TaskbarClock`), and Photon's widgets (PtButton, PtToggleButton, PtText, PtList, PtComboBox, PtScrollbar, PtSlider, PtProgress, PtMenuBar, PtMenuButton, PtMenu, PtTree, PtDivider, PtPanelGroup, PtToolbar, PtLabel, PtSeparator, PtAlert and PtTerminal); 6.2.1 put no icons on the desktop, so the pack draws none in their own forms and colours, each colour a token names stated on the pack page with its source; the widget names MUST be accepted as element names.
C4: `appearance: dark` MUST turn the pack's greys round, keeping its accent colours, and the pack page MUST say Photon had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): colour as Photon drew it, the pack's own glyphs for the icons the desktop and its applications showed, other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["qnx-photon"]`, device `screen`, chrome `none` and a title starting "QNX 6.2.1: ": `qnx-photon-desktop`, the Photon desktop with its shelf, taskbar and the Welcome window; `qnx-photon-running`, a terminal and the Voyager web browser running on it with the Launch menu open; and `qnx-photon-file-manager`, the Photon File Manager (pfm) of QNX 6.2.1, every document, person and address invented; the conformance corpus MUST hold a case `qnx-photon-screen` generated from `qnx-photon-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the notice "QNX and Photon microGUI are trademarks of BlackBerry Limited." or the owner a current source names (R-PACK-008.C11), and MUST draw no QNX logo it cannot draw as its own glyph (ADR-16).
C8: The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and the section "QNX and Photon" on the mainstream desktop page that tells of QNX, its real-time microkernel and Photon's small footprint (the 1999 demo disk on one floppy), with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `qnx-photon` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import Photon` selects it; and the History's checks pass with its timeline row and passage.
