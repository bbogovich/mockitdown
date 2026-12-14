---
id: R-PACK-039.CR-2
target: R-PACK-039
kind: correction
version: 0.23.22
date: 2026-12-14
issue: 150
summary: "as built (#150): corrected to the capture and the manuals: the clock's yellow disc is a fixed mark at twelve and its hands are two, the scroll thumb 18 by 16 and the arrows' ruled boxes, the menu's margin, pitch and pointer, the rule in an icon, the Color Cube's cells, the toolkit's items, fields as text on a rule, the notice"
from: 5512dab5c1f1
to: caf23cf31b9a
---

## Clauses

@ C3 edit
~ Its light tokens MUST take their values from the reference capture (SRC-30#refs): `desktop` `#3f9fbf`, `bg` `#ffffff` and `fg` `#000000` (windows, menus and controls), `frame` `#000000`, `menu-bg` `#ffffff`, `menu-fg` `#000000`, `menu-shadow` `#7f7f7f`, `hilite-bg` `#000000` and `hilite-fg` `#ffffff` (a chosen menu item), `trough` `#bfbfbf`, `clock-rim` `#bfbfbf`, `clock-hand` `#7f9fff`, [-`clock-second`-]{+`clock-mark`+} `#ffff00`, `board` `#bf9f7f`, `board-point` `#7f3f00`, `piece-light` `#bf7f00` and `piece-dark` `#3f1f00`, and every colour token base sets; text MUST use a Times-style serif font (`font` starting with `Times` and ending in serif fallbacks), italic in window titles, and terminals a Courier-style fixed-width font (`font-mono`); its dark tokens MUST repeat the light ones, since NeWS had no dark appearance.
@ C4 edit
~ A window (`LiteWindow`, the `window` device chrome, and the windows of the pack's applications) MUST be drawn as the Lite toolkit draws it: a 1-point black outline, a 14-point white border on all four sides, and the client area inside it in its own 1-point black outline; the title centred in the top border in {+12-point +}italic; the circular close control (two curved arrows) over the top left corner, and the stretch control [-(nested-]{+(a+} [-corner-]{+solid+} [-angles)-]{+2-point angle with a dotted one inside it)+} in the bottom right corner; no title bar fill, shadow, or minimise or maximise button; the active window MUST be told only by being drawn last, since the reference shows no other mark.
@ C5 edit
~ A scrolling window (`ScrollWindow`) MUST replace the right and the bottom border by a 16-point scroll bar each: a `trough` track between black rules, a white outlined arrow with a heavier shaded edge {+in a 16-point box ruled off +}at each [-end-]{+end,+} and a white [-square-]{+box+} [-box-]{+18 points along the track and 16 across+} as the thumb, meeting at the stretch [-control.-]{+control; the thumbs MUST stand at the start, and with `variant: .end` (the default of `Console`) the vertical one at the end.+}
@ C6 edit
~ A menu (`LiteMenu`) MUST be a white box with a 2-point black outline and an 8-point solid `menu-shadow` shadow offset to the right and down, its items {+17 points high and +}centred in the {+14-point +}serif [-font,-]{+font inside a 6-point margin,+} an item that opens a submenu (`.submenu()`, or one holding a menu) followed by ` =>`, the chosen one (`.highlighted()`) white on black; an open pull-right menu MUST overlap {+the right end of +}its [-parent-]{+parent,+} [-beginning-]{+its+} [-at-]{+top about level with+} the chosen item, and the innermost chosen item {+alone +}MUST carry the [-outlined-]{+menu's pointer, a black+} right arrow [-(the-]{+outlined+} [-menu's-]{+in+} [-pointer)-]{+white,+} over its left end.
@ C7 edit
~ The screen (`NewsDesktop`) MUST show the plain `desktop` colour with the windows, clocks, icons and menus it holds, and MUST line up the closed windows it holds (`LiteIcon`: a 64-point white square in a 1-point black outline with its picture above {+a rule and +}its [-name)-]{+name below it; also what `.closed()` draws a window as)+} without `.position(x:y:)`{+ or `.offset(x:y:)`+} along its bottom edge from the left, as the root menu's Tidy does;{+ everything else it holds MUST be placed from its top left corner by `.offset(x:y:)`;+} `RootMenu` MUST show by default the items Applications, Demos, All Windows, SunView1, User Interface, Repair and Exit NeWS, each opening a submenu.
@ C8 edit
~ The pack MUST define at least `NewsDesktop`, `LiteWindow`, `ScrollWindow`, `LiteIcon`, `LiteMenu`, `MenuItem`, `RootMenu`, `Terminal` (psterm: a LiteWindow titled "sun terminal emulator" by default, its text in the fixed-width [-font),-]{+font, the cursor a black block),+} `Console` (a ScrollWindow titled "Console"), `RoundClock` (the fancy clock: a round white face in a wide `clock-rim` ring directly on the desktop, with no window, [-one-]{+two+} broad {+pointed +}`clock-hand` [-shape-]{+hands+} [-for-]{+set+} [-the-]{+by+} [-two hands,-]{+`hour:`+} and [-the-]{+`minute:`,+} [-second hand-]{+and+} a [-`clock-second`-]{+fixed+} [-dot-]{+`clock-mark` disc+} on the [-rim),-]{+rim at twelve; `variant: .plain` the plain clock with twelve ticks and thin hands),+} `LoadAverage` (a LiteWindow with the load as a graph over its middle rule), `LiteButton` (a capsule in a 1-point black outline), `Backgammon` (its panel of buttons and messages over the board), `ColorCube` [-(hues-]{+(32 hues+} across,{+ 10+} saturations down, [-in-]{+as+} [-square-]{+the+} [-cells)-]{+225 colours show them)+} and `ItemPanel` (the toolkit's [-items:-]{+items,+} [-buttons,-]{+their labels bold: `LiteButton`; `CycleItem`, a square+} check [-boxes,-]{+box+} [-choices,-]{+whose+} [-sliders-]{+check+} [-and-]{+stands out of it; `ArrayItem`, choices in one frame with the chosen one white on black; `SliderItem`, a thin line with the value over a mark that hangs from it; `TextItem`, the+} text [-fields),-]{+on a rule; `MessageItem`),+} and the modifiers `.highlighted()`, `.submenu()` and `.closed()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
@ C12 edit
~ Every shared example of `shared/patterns/` MUST be shown in `news` in the Lite toolkit's forms with no variant or omission (R-PACK-031.C6): buttons as capsules, a segmented control as a {+framed +}row of choices each with [-its-]{+a+} radio [-mark,-]{+mark (which `ArrayItem` lacks), the chosen one white on black,+} a switch as a check box, [-a-]{+text and+} search [-field-]{+fields+} as {+their text on +}a [-plain outlined field,-]{+rule,+} a toast as a LiteWindow centred in the screen, and avatars, tags, chips, calendar events, banners and message bubbles as white boxes in 1-point black outlines.
@ C13 edit
~ The pack MUST NOT draw a Sun logo, since the reference shows none, and MUST declare a `trademarks` notice naming Sun, NeWS and SunView and their [-holder-]{+holder,+} [-as-]{+Sun+} [-found-]{+Microsystems,+} [-when-]{+Inc.,+} [-built-]{+since 2010 part of Oracle+} (R-PACK-008.C13).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -20,5 +20,6 @@
    control at the top left and the stretch control at the bottom right, with no shadow; the Console's two 16-point
-   scroll bars with arrows and a thumb; the root menu's seven centred items ending in `=>`, its 2-point outline and
+   scroll bars with arrows and a trough; the root menu's seven centred items ending in `=>`, its 2-point outline and
    8-point `#7f7f7f` shadow, the chosen item white on black, its open submenus overlapping it and the pointer on the
-   innermost chosen item; the round clock with no window; the icon 64 points square; unpositioned icons along the
+   innermost chosen item; the round clock with no window, its hands at the time given
+   and the mark at twelve; the Backgammon board's 24 points; the toolkit's items; the icon 64 points square; unpositioned icons along the
    bottom edge (C2, C3, C4, C5, C6, C7, C8).
--- a/prose.md
+++ b/prose.md
@@ -10,2 +10,8 @@
 
+The manuals settle what the capture leaves open. The yellow disc of the fancy clock is a fixed mark at twelve, not a
+second hand, and its hands are 35 and 20 of the clock's 100 units long (the source of `roundclock`); the items of the
+toolkit are drawn from the manual's figures. The load average is empty in the capture, an idle machine, and so it is
+in `news-desktop`. A pull-right menu popped up where the mouse was; here it stands at a fixed place, 30 points back
+from its parent's right edge.
+
 **Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
```
