---
id: R-PACK-037.CR-2
target: R-PACK-037
kind: correction
version: 0.23.18
date: 2026-12-14
issue: 146
summary: "as built (#146): C1, C3-C8, C10, C11 and TC-1 follow the pictures of PERQemu: DP's grey-bordered windows and the title-band boxes, the menu's list with none highlighted and the scroll cursor, the unframed legend, CONFIRM over YES and NO, no check glyph, the face and the notice"
from: c2e927b8b29e
to: 57eb3c3a6750
---

## Clauses

@ C1 edit
~ The pack `perq` MUST imitate the Three Rivers (ICL) PERQ (1980) running the PERQ Operating System, POS F.1, as the reference shows it under PERQemu (SRC-29#versions), with `framework` naming it, `version` "POS F.1", and the import modules [-`PERQ`,-]{+`PERQ` and `POS` (an import ignores case, so+} `Perq` [-and-]{+selects+} [-`POS`,-]{+the pack too),+} listed in the Retro group after `xerox-alto` and before `xerox-star` (R-PACK-008.C9).
@ C3 edit
~ Its light tokens MUST paint only black `#000000` and white `#ffffff` (the display was one bit deep, black on white): `desktop`, `bg`, `fg`, `frame`, `title-bg` and `title-fg` (the title line, black with white text), `menu-bg`, `menu-fg`, `hilite-bg` and `hilite-fg` (a highlighted item inverted), `field-bg`, `field-border`, `button-bg`, `button-fg` and `cursor`, and every colour token base sets; text MUST use [-a-]{+POS's+} [-small-]{+9 × 13+} fixed-width [-font-]{+face+} [-as-]{+(`Fix13`,+} [-read-]{+with+} [-from-]{+`Monaco` first of+} the [-reference-]{+monospace+} [-screenshots-]{+fallbacks+} [-(`font`-]{+of `font`+} and [-`font-mono`-]{+`font-mono`),+} [-ending-]{+DP's+} [-in-]{+drawings+} [-monospace fallbacks; the-]{+a+} face [-recorded-]{+6+} [-as-]{+points+} [-built);-]{+wide;+} its dark tokens MUST repeat the light ones, since POS had no dark appearance.
@ C4 edit
~ The POS screen (`PerqScreen`) MUST [-show-]{+show, inside a hairline black frame 2 points from the screen's edge,+} the title line (`TitleLine`) across its top — a black band with the current path (`sys:User>Guest>` by default) at its left, `POS F.1` and the boot name [-at-]{+from the 40th of+} its [-centre-]{+84 columns+} and the date and time [-at-]{+from+} [-its-]{+the+} [-right,-]{+60th,+} in white — over the shell's log (`ShellLog`, lines of [-`ShellLine`:-]{+`ShellLine` 13 points apart:+} the boot and login messages, commands typed after the [-`>`-]{+prompt,+} [-prompt-]{+an arrowhead of the 50 % pattern,+} and their output, a directory listing in [-columns),-]{+columns of 20 characters),+} the prompt[- and caret-] on the last [-line.-]{+line, followed by an underline caret where the shell waits for typing (`caret: true`; none while the pop-up menu is open).+}
@ C5 edit
~ The pop-up menu (`PopUpMenu`) MUST be drawn as POS draws it: a [-black-framed -]white column with{+ 2-point black sides,+} its title (`Pick a command:` by default) in a black band at its top, {+a wavy rule where the list begins, +}its commands (`MenuItem`) centred one per [-line,-]{+line 17 points apart,+} the highlighted one (`.highlighted()`) inverted, and {+a black band at its foot with +}the small scroll bar [-along-]{+(a+} [-its-]{+scale+} [-bottom-]{+in+} [-edge;-]{+a white box between a down and an up arrow) at the left; given a height, the list is cut off at the foot;+} it opens where it is placed, over the [-log.-]{+log, and `scrollCursor: true` hangs the scroll-shaped cursor on the scroll bar.+}
@ C6 edit
~ A window of [-a POS program (`PerqWindow`, as -]DP [-draws it)-]{+(`PerqWindow`)+} MUST be a {+white +}rectangle [-framed by-]{+in+} a [-2-point-]{+10-point+} [-black-]{+border+} [-line-]{+of+} [-holding-]{+the 50 % pattern, with the close box (a cross) at+} its [-content-]{+upper+} [-on-]{+left+} [-white, with-]{+corner,+} the resize box (a small [-square-]{+box+} [-with-]{+within+} a [-smaller square inside, as in the reference)-]{+box)+} at its upper [-right-]{+right,+} [-corner;-]{+a divided box at its lower left, and the drawing's file name and grid (`grid=3`) in white gaps of the lower border;+} windows overlap in the order they are written; the [-tablet buttons' -]legend[- (`ButtonLegend`, the actions-] of the [-tablet's-]{+tablet+} [-or-]{+puck's+} [-mouse's-]{+four+} [-buttons,-]{+buttons+} [-framed)-]{+(`ButtonLegend`, unframed: four actions joined by lines to a diamond of dots)+} sits at the bottom left of the screen and the program's status lines (`StatusLine`) along the [-bottom;-]{+bottom. A window of any other POS program (`PosWindow`) MUST be+} a [-confirmation-]{+white+} [-(`ConfirmBox`)-]{+rectangle+} [-is-]{+with+} a [-black-framed-]{+hairline+} [-box-]{+black frame under a black band+} with {+its title in white at +}the [-question-]{+left; an option of the Font Editor (`OptionBox`)+} and the [-words-]{+confirmation+} [-`Yes`-]{+(`ConfirmBox`,+} [-and-]{+titled+} [-`No`-]{+`CONFIRM`+} [-framed-]{+by+} [-below-]{+default,+} [-it.-]{+with `YES` over `NO`) MUST be such boxes, the choice in force or picked inverted.+}
@ C7 edit
~ The pack MUST define at least `PerqScreen`, `TitleLine`, `ShellLog`, `ShellLine`, `PopUpMenu`, `MenuItem`, {+`PosWindow`, `OptionBox`, `ConfirmBox`, +}`PerqWindow`, `ButtonLegend`, `StatusLine`,[- `ConfirmBox`,-] `DrawingPackage` (DP's screen: its windows of a drawing, the legend and the status [-lines),-]{+lines) with `CircuitChip` and `PinRow`,+} `Pepper` (the Pepper editor: the [-text-]{+title line, `PepperStatus`+} with {+the mode and the texts held to search for, replace, killed and selected (`PepperField`), and `PepperFile`, the file's name and a black bar on a band of the 50 % pattern over the text beside +}its [-status-]{+margin,+} [-line,-]{+`PepperLine`,+} the mouse's selection inverted) and `FontEditor` (the Font Editor: {+`FontGrid`, +}one character enlarged{+ as `FontPixels`+} on a grid of [-pixels,-]{+8-point squares, its option boxes and menu of commands, and `FontTable`,+} the font's characters [-in-]{+(`FontChar`) 15 to+} a row, [-its-]{+the+} [-menu-]{+one+} [-of-]{+being+} [-commands),-]{+edited inverted),+} and the modifiers `.highlighted()` and `.selected()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
@ C8 edit
~ As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["perq"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "PERQ POS: " and naming the program it shows: `perq-desktop` (the POS screen after logging in: the title line, the disk mounting and login log, a `DIRECTORY` listing, and the `Pick a command:` pop-up menu open with {+?, +}COMPILE,{+ FORTRAN,+} COPY, DELETE, DETAILS, DIRECTORY, {+HELP, DISMOUNT, +}EDIT, FLOPPY,[- HELP,-] LINK, LOGIN, MOUNT and PATH, [-one-]{+in+} [-highlighted).-]{+that order, the list cut off at the last, none highlighted, the cursor standing on the scroll bar as a scroll).+}
@ C10 edit
~ The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons POS drew a counterpart for (the pointer, the scroll [-cursor, the arrows-]{+cursor+} and the [-check)-]{+arrows)+} to the pack's own 16 × 16 pixel glyphs (`pointer`, `scrollCursor`, `arrowRight`, `arrowLeft`, [-`arrowUp`, `arrowDown`-]{+`arrowUp`+} and [-`check`),-]{+`arrowDown`),+} filled with the current colour; `iconFallback` `"text"`; `imagery` `"dither-1bit"`; and every shared example of `shared/patterns/` shown in the POS forms with no variant or omission (R-PACK-031.C6): a segmented control as framed words with the chosen one inverted, a switch as a framed box inverted when on, a search field as a framed field, a toast as a [-confirm-]{+framed+} box in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as black-framed white boxes (mine inverted), and an icon-only button whose icon is written as its word as a framed button as wide as the word.
@ C11 edit
~ No logo MUST be [-drawn,-]{+drawn:+} [-since-]{+the+} [-POS-]{+command+} [-showed-]{+screen, DP, Pepper and the Font Editor show+} none [-on-]{+(the+} [-its-]{+PERQ+} [-screens-]{+wordmark+} [-(ADR-16),-]{+appears only in the slides of POS's demonstration, which the pack does not imitate; ADR-16),+} and the pack MUST declare a `trademarks` notice naming PERQ and its [-holder-]{+makers,+} [-as-]{+Three+} [-found-]{+Rivers+} [-when-]{+Computer+} [-built-]{+Corporation, later PERQ Systems Corporation+} (R-PACK-008.C11, C13).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -18,3 +18,9 @@
    and element geometry: the `desktop` frame's content is 768 × 1024 (R-DEV-001.TC-2); in `perq-desktop`,
-   the title line a black band across the top with the path, `POS F.1` and the time in white; the log's lines below it; the `Pick a command:` menu framed in black with its title band, twelve commands centred, one inverted, and its scroll bar along the bottom; nothing but black and white painted; in the element samples, a `PerqWindow` framed 2 points black with the resize box at its upper right; the `ButtonLegend` at the bottom left; the `ConfirmBox` with framed Yes and No (C4, C5, C6, C8).
+   the title line a black band across the top with the path, `POS F.1` and the time in white at their
+   columns; the log's lines below it, 13 points apart, the prompt an arrowhead of the 50 % pattern; the `Pick a command:`
+   menu with its title band, fifteen commands centred, none inverted, the list cut off at the black foot with the scroll
+   bar, the scroll cursor on it; nothing but black and white painted; in the element samples, a `PerqWindow` in a
+   10-point border of the 50 % pattern with the close, resize and divided boxes in its corners, the later one on top; the
+   `ButtonLegend`, unframed, at the bottom left and the status lines right of it; the `ConfirmBox` with YES over NO under
+   its band; `OptionBox`, `Pepper` and the Font Editor's grid and table, what is chosen inverted (C4, C5, C6, C7, C8).
 4. `PerqPackTests` checks `perq-desktop`'s index entry (`packs: ["perq"]`, device `desktop`, chrome `none`, title
--- a/prose.md
+++ b/prose.md
@@ -7,3 +7,11 @@
 menu, its running application DP, the Drawing Package, the one POS program with overlapping, resizable windows.
-The face of the fixed-width font and the holder of the PERQ mark are recorded as built.
+
+**As built (#146).** The pictures of PERQemu decided where the first reading differed from them. The face is named
+`Fix13`, 9 × 13 pixels, as the Font Editor's panels give its width and height. A DP window is bordered by a band of the
+50 % pattern with boxes in three corners, not by a black line, while every other POS program draws a black title band
+over a hairline frame, so the pack has both `PerqWindow` and `PosWindow`. The confirmation is one of the Font
+Editor's panels, CONFIRM over YES and NO, always on its screen. The buttons' legend has no frame. No picture shows
+a check mark, so none is drawn, and none shows a selection in Pepper: it is inverted as DP, the Font Editor and the
+directory tree invert theirs. The marks' holder is named after the machine's makers; no page stating the
+trademark was found.
 
```
