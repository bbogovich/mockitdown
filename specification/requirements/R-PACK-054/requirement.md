---
id: R-PACK-054
title: OS/2 Warp 4 pack
status: active
version: 0.31.1
rev: 1
page: PACK.5
slot: reqs
order: 999
source: [SRC-37]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049]
hash: 8901f45045e8
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `os2` MUST imitate IBM OS/2 Warp 4 with its Workplace Shell, with `framework` naming it, `version` "OS/2 Warp 4", the import modules `OS2`, `WorkplaceShell` and `PresentationManager`, and the menu label "OS/2 Warp 4 (1996)", the year of IBM's press release of 25 September 1996 announcing Warp 4 "immediately available"; it MUST stand in the Retro group in its year's place, after `cde` and before `openstep` (R-PACK-008.C9, R-PACK-012.C9).
C2: Its default device MUST be the 800 × 600 desktop window the other desktop packs use, `wide` and `tablet` the 1024 × 768 window, and its `screen` and `phone` devices the 640 × 480 screen of GUIdebook's Warp 4 screenshots with chrome `none`, each stated on the pack page with its source.
C3: The pack MUST draw Warp 4's look: window frames, title bars and their buttons (the system menu icon at the left; at the right the three boxes of GUIdebook's screenshots, taken as close, hide and maximise, the page saying no source names them); the WarpCenter bar along the top of the screen (`WarpCenter`, `WarpButton`, `WindowList`, `WarpCenterButton`, `DriveMonitor`, `WarpCenterClock`); the desktop (`Desktop`) with its objects (`DesktopObject`); windows and folders (`Window`, `Folder`) in icon, tree and details views (`IconView`, `FolderObject`, `TreeView`, `DetailsView`); the settings notebook (`Notebook`, `NotebookPage`) with its major tabs along the top, each in its colour, and a section's pages shown as the page count and the turned corner; and Presentation Manager's controls (`PushButton`, `CheckBox`, `RadioButton`, `EntryField`, `ListBox`, `ComboBox`, `SpinButton`, `Slider`, `ScrollBar`, `ValueSet`, `StaticText`, `GroupBox`, `MenuBar`, `Pulldown`, `MessageBox`, and the OS/2 window `OS2Window`) in their own forms; each colour a token names MUST be stated on the pack page with its source, and the names MUST be accepted as element names.
C4: `appearance: dark` MUST turn the pack's greys round, keeping its accent colours, and the pack page MUST say Warp 4 had no dark mode.
C5: The pack MUST declare its period (R-PACK-031): colour as Warp 4 drew it, the pack's own glyphs for the icons the desktop and its applications showed, other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["os2"]`, device `screen`, chrome `none` and a title starting "OS/2 Warp 4: ": `os2-desktop`, the Warp 4 desktop with the WarpCenter, its objects and the OS/2 System folder open; `os2-running`, an OS/2 window and the Mouse settings notebook running on it with the WarpCenter's window list open; and `os2-drives`, the Drives folder's drive C in tree view, a folder in details view and a message box, every document, person and address invented; the conformance corpus MUST hold a case `os2-screen` generated from `os2-desktop` (R-REPO-004.C2).
C7: The pack MUST declare the trademark notice for OS/2, OS/2 Warp and Workplace Shell as trademarks of International Business Machines Corporation, as IBM's copyright and trademark list of 2008 states it (its current list no longer names them; R-PACK-008.C11), and MUST draw no IBM or OS/2 logo (ADR-16).
C8: The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a section "OS/2 and the Workplace Shell" on the mainstream desktop page that tells of IBM and Microsoft's joint start, Presentation Manager, the object-oriented Workplace Shell of OS/2 2.0 and Warp 4's place against Windows 95, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `os2` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import OS2` selects it; and the History's checks pass with its timeline row and section.
