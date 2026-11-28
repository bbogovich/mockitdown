---
id: R-PACK-019
title: Amiga Workbench pack
status: active
version: 0.15.1
rev: 6
page: PACK.5
slot: reqs
order: 1
source: [SRC-18]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: 26a960ffb1de
refs: [ADR-16, R-PACK-008, R-PACK-013, R-PACK-018, R-REPO-004, R-WEB-004]
---

C1: The pack `amiga` MUST imitate the Commodore Amiga Workbench 1.3 (Kickstart 1.3, 1988) in its 4-colour high-resolution screen, with `framework` naming it, `version` "Workbench 1.3", and the import modules `Amiga`, `Workbench`, `Intuition` and `AmigaOS`, listed in the Retro group after `win2` (R-PACK-008.C9).
C2: Its default device MUST be `desktop` at 640 × 512 points, showing the 640 × 256 PAL screen with each Amiga pixel one point wide and two points tall (horizontal rules two points thick, vertical rules one), with chrome `none` on `desktop` (the Workbench screen draws its own title bar) and on `wide`, `tablet` and `phone` (all 640 × 512), and `window` on a `window` device of 480 × 320 points, whose title bar carries the close gadget at the left and the depth gadgets at the right and whose sizing gadget sits at the bottom right.
C3: Its light tokens MUST use the Workbench 1.3 palette — `wb-blue` `#0055AA` (the screen and window background), `wb-white` `#FFFFFF`, `wb-black` `#000000` and `wb-orange` `#FF8800` — and no other colour for window parts (the tokens `desktop`, `bg`, `frame`, `screen-title-bg`, `screen-title-fg`, `title-bg`, `title-fg`, `title-inactive-bg`, `title-inactive-fg`, `menu-bg`, `menu-fg`, `hilite-bg`, `hilite-fg`, `well`, `knob`, `gadget-bg`, `gadget-fg`, `field-bg`, `field-border` and `cursor`); text in windows MUST be white on blue or black on white in Topaz (`font` and `font-mono` start with `Topaz` and end with monospace fallbacks; the `fonts` aliases `topaz`, `topaz8` and `topaz9`); its dark tokens MUST repeat the light palette, since the Workbench had no dark mode.
C4: The Workbench screen MUST show the screen title bar across the top (`ScreenTitleBar`: white, with the title "Workbench release." by default and the free memory as a `Text` child, both in blue at its left, and the screen depth gadgets at its right) over the blue background, and MUST line up the disk and RAM disk icons it holds without `.position(x:y:)` down its right edge.
C5: A window MUST have a white frame, a title bar holding the close gadget at its left, the title, and the two overlapping depth gadgets at its right; the active window's title bar MUST be filled white with the title in black, and an inactive one's (`.inactive()`) left blue with the title in white; a sizing gadget MUST sit at the bottom right, and proportional scroll gadgets (a white knob in a blue well) MUST sit on the right and bottom borders of `Window` variants `workbench` and `drawer`, not of `tool`; `Shell` and `Clock` are windows of their own variants (`shell`, `clock`).
C6: Menus MUST open from the screen title bar (the right mouse button's menu strip: a `MenuStrip` of `Menu` titles in place of the `ScreenTitleBar`): menu titles in the title bar, the open one orange, items in black on white, the highlighted item (`.highlighted()`) orange with black text, a disabled item ghosted by a dot pattern, a `CheckMarkItem` with its check mark at the left, and keyboard shortcuts as the Amiga-key glyph (a neutral outlined "A", ADR-16.D1) followed by a letter (`MenuItem("Open", shortcut: "O")`).
C7: A system `Requester` MUST be drawn as a window titled "System Request" showing its text centred over the window background with Retry and Cancel (`buttons:`, by default) as bordered boolean gadgets at the bottom corners; a `GuruMeditation` alert MUST draw the red-on-black rectangle with its red border (`guru-red` `#FF0000` on `guru-bg`) and the two lines "Software Failure.  Press left mouse button to continue." and "Guru Meditation #…" (`message:`, by default `Guru Meditation #00000004.0000AAC0`).
C8: The pack MUST define at least `WorkbenchScreen`, `ScreenTitleBar`, `Window` (variants `workbench`, `drawer`, `tool`), `DiskIcon`, `DrawerIcon`, `ToolIcon`, `ProjectIcon`, `TrashcanIcon`, `RamDiskIcon`, `Shell` (the CLI/AmigaShell window), `Requester`, `GuruMeditation`, `MenuStrip`, `Menu`, `MenuItem`, `BoolGadget`, `StringGadget`, `PropGadget`, `CheckMarkItem`, `Preferences` (the Preferences tool with its colour sliders) and `Clock`, and the modifiers `.inactive()` and `.highlighted()`.
C9: The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `amiga-workbench-screen` of `shared/patterns/` with `"packs": ["amiga"]`, device `desktop` and chrome `none` (R-WEB-004.C14), the Workbench screen with its disks down the right edge, an inactive drawer window, the AmigaShell and the Clock.
C10: Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `amiga-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.
V1: The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present.
