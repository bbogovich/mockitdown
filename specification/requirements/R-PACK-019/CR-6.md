---
id: R-PACK-019.CR-6
target: R-PACK-019
kind: correction
version: 0.15.1
date: 2026-11-28
issue: 66
summary: "as built (#66): C2 the other devices and the window device; C3 names the palette and window-part tokens, Topaz and its aliases, the dark tokens repeat the palette; C4 ScreenTitleBar with the memory as a Text child, unpositioned disks down the right edge; C5 inactive title bars blue, scroll gadgets on workbench and drawer windows only, Shell and Clock variants; C6 MenuStrip and Menu, ghosted and check-mark items, the neutral Amiga-key glyph (ADR-16.D1); C7 the requester window and the Guru defaults; C8 adds Menu and the modifiers; C9 names the example amiga-workbench-screen; C10 says how amiga-screen is generated; TC-1 names AmigaPackTests and the browser test"
from: c5a6a2b2fac8
to: 26a960ffb1de
---

## Clauses

@ C2 edit
~ Its default device MUST be `desktop` at 640 × 512 points, showing the 640 × 256 PAL screen with each Amiga pixel one point wide and two points [-tall,-]{+tall (horizontal rules two points thick, vertical rules one),+} with chrome `none` on `desktop` (the Workbench screen draws its own title bar) and {+on `wide`, `tablet` and `phone` (all 640 × 512), and +}`window` on [-`window`.-]{+a `window` device of 480 × 320 points, whose title bar carries the close gadget at the left and the depth gadgets at the right and whose sizing gadget sits at the bottom right.+}
@ C3 edit
~ Its light tokens MUST use the Workbench 1.3 [-palette:-]{+palette — `wb-blue` `#0055AA` (the+} screen [-background-]{+and+} [-blue-]{+window+} [-`#0055AA`,-]{+background),+} [-white-]{+`wb-white`+} `#FFFFFF`, [-black-]{+`wb-black`+} `#000000` and [-orange-]{+`wb-orange`+} [-`#FF8800`,-]{+`#FF8800` —+} and no other colour for window [-parts;-]{+parts (the tokens `desktop`, `bg`, `frame`, `screen-title-bg`, `screen-title-fg`, `title-bg`, `title-fg`, `title-inactive-bg`, `title-inactive-fg`, `menu-bg`, `menu-fg`, `hilite-bg`, `hilite-fg`, `well`, `knob`, `gadget-bg`, `gadget-fg`, `field-bg`, `field-border` and `cursor`);+} text{+ in windows+} MUST be white {+on blue +}or black {+on white +}in [-the-]{+Topaz+} [-Topaz-like-]{+(`font`+} [-fixed-pitch-]{+and+} [-font-]{+`font-mono`+} [-(a-]{+start with+} `Topaz` [-font-]{+and+} [-alias-]{+end+} with monospace [-fallbacks);-]{+fallbacks; the `fonts` aliases `topaz`, `topaz8` and `topaz9`);+} its dark tokens [-MAY-]{+MUST+} repeat the light palette, since the Workbench had no dark mode.
@ C4 edit
~ The Workbench screen MUST show the screen title bar across the top [-(white,-]{+(`ScreenTitleBar`: white,+} with the title "Workbench release." {+by default +}and{+ the+} free memory{+ as a `Text` child, both+} in blue at its left, and the screen depth gadgets at its right) over the blue [-background.-]{+background, and MUST line up the disk and RAM disk icons it holds without `.position(x:y:)` down its right edge.+}
@ C5 edit
~ A window MUST have a white frame, a title bar holding the close gadget at its left, the title, and the two overlapping depth gadgets at its right; the active window's title bar MUST be filled {+white with the title in black, +}and an inactive one's {+(`.inactive()`) +}left [-unfilled;-]{+blue with the title in white;+} a sizing gadget MUST sit at the bottom right, and proportional scroll gadgets (a {+white +}knob in a blue well) MUST sit on the right and bottom borders of {+`Window` variants `workbench` and `drawer`, not of `tool`; `Shell` and `Clock` are +}windows [-that-]{+of+} [-scroll.-]{+their own variants (`shell`, `clock`).+}
@ C6 edit
~ Menus MUST open from the screen title bar (the right mouse button's menu [-strip):-]{+strip: a `MenuStrip` of `Menu` titles in place of the `ScreenTitleBar`):+} menu titles in the title bar,{+ the open one orange,+} items in black on white, the highlighted item [-inverted-]{+(`.highlighted()`) orange+} with [-orange,-]{+black text, a disabled item ghosted by a dot pattern, a `CheckMarkItem` with its check mark at the left,+} and keyboard shortcuts as the [-Amiga key-]{+Amiga-key+} glyph{+ (a neutral outlined "A", ADR-16.D1)+} followed by a [-letter.-]{+letter (`MenuItem("Open", shortcut: "O")`).+}
@ C7 edit
~ [-System-]{+A+} [-requesters-]{+system `Requester`+} MUST [-show-]{+be+} [-their-]{+drawn as a window titled "System Request" showing its+} text{+ centred+} over the window background with Retry and Cancel [-(or-]{+(`buttons:`,+} [-OK)-]{+by default)+} as bordered boolean gadgets at the bottom corners; a `GuruMeditation` alert MUST draw the red-on-black rectangle with its red border {+(`guru-red` `#FF0000` on `guru-bg`) +}and the two lines "Software Failure.  Press left mouse button to continue." and "Guru Meditation [-#…".-]{+#…" (`message:`, by default `Guru Meditation #00000004.0000AAC0`).+}
@ C8 edit
~ The pack MUST define at least `WorkbenchScreen`, `ScreenTitleBar`, `Window` (variants `workbench`, `drawer`, `tool`), `DiskIcon`, `DrawerIcon`, `ToolIcon`, `ProjectIcon`, `TrashcanIcon`, `RamDiskIcon`, `Shell` (the CLI/AmigaShell window), `Requester`, `GuruMeditation`, `MenuStrip`, {+`Menu`, +}`MenuItem`, `BoolGadget`, `StringGadget`, `PropGadget`, `CheckMarkItem`, `Preferences` (the Preferences tool with its colour sliders) and [-`Clock`.-]{+`Clock`, and the modifiers `.inactive()` and `.highlighted()`.+}
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the [-system-]{+system:+} [-(a-]{+the+} pattern{+ `amiga-workbench-screen`+} of `shared/patterns/` with `"packs": ["amiga"]`, [-R-WEB-004.C14).-]{+device `desktop` and chrome `none` (R-WEB-004.C14), the Workbench screen with its disks down the right edge, an inactive drawer window, the AmigaShell and the Clock.+}
@ C10 edit
~ Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `amiga-screen` rendering the example of the previous clause [-(R-REPO-004.C2).-]{+with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,3 +6,4 @@
 
-New tests, written by the issue that builds the pack:
+Built by #66 as `AmigaPackTests` (with the checks every retro pack shares in `RetroPackChecks`) and the browser
+test "TC-1: amiga shows the Workbench 1.3 screen in its four colours":
 
@@ -10,3 +11,5 @@
    `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
-   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
+   light and dark tokens of C3 (every window part in the palette, the dark tokens the same), the Topaz font, every
+   element C8 names with its role, the screen title bar's default title, the requester's Retry and Cancel, the
+   Guru Meditation's two lines and a menu shortcut (C1, C2, C3, C4, C6, C7, C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
@@ -15,3 +18,6 @@
 3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the Workbench screen's background is `rgb(0, 85, 170)`; the screen title bar is white; a selected menu item's background is `rgb(255, 136, 0)` or its text inverted as C5 says; the `GuruMeditation` alert has a red border on black (C4, C5, C6, C7).
+   samples and asserts, through computed styles and element geometry: the Workbench screen's background is `rgb(0, 85, 170)`; the screen title bar is white with blue text; the active
+   window's frame and title bar are white, an inactive one's title bar blue, window interiors blue; the proportional
+   gadget's knob is white in a blue well; menu items are black on white and the highlighted one's background is
+   `rgb(255, 136, 0)`; the `GuruMeditation` alert has a solid `rgb(255, 0, 0)` border and red text on black (C3, C4, C5, C6, C7).
 4. The conformance case `amiga-screen` exists and both variants match it; `test_no_duplicated_css_runs`
--- a/prose.md
+++ b/prose.md
@@ -4,2 +4,4 @@
 conformance, key colours and parts), TC-M1 (visual comparison with the real system).
+
+**As built (#66).** The pack is drawn without a stylesheet partial: no rule of it repeats another pack's. The menu strip is the top band of its box, so `.padding(.bottom, …)` under a `MenuStrip` leaves room for an open menu. The Amiga-key glyph is a neutral outlined "A" drawn in CSS, not a logo (ADR-16.D1). The blue of the screen title bar's text is the one place text is neither white nor black, as on the real screen.
 
```
