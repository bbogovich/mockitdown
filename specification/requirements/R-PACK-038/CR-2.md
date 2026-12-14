---
id: R-PACK-038.CR-2
target: R-PACK-038
kind: correction
version: 0.23.20
date: 2026-12-14
issue: 148
summary: "as built (#148): rules two points thick both ways, the V on applications only, one-line closed windows, prompt and command lines black on white, Word's fields white on black, the global commands' places, Archives' path and columns; Command, HelpTopic, WordText, WordParagraph, CalcSheet and Pointer named"
from: 066e0fab420a
to: 421e4fc0e2c7
---

## Clauses

@ C2 edit
~ Its default device MUST be `desktop` at 640 × 400 points, showing the IBM PC's 640 × 200 CGA screen with each pixel one point wide and two points tall [-(horizontal rules-]{+(rules+} two points [-thick,-]{+thick either way: Visi On drew a horizontal one one pixel and a+} vertical [-rules-]{+one+} [-one),-]{+two pixels thick),+} with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 640 × 400), the screen content exactly that size (R-DEV-001.C4), and chrome `none` on a `window` device of 640 × 400 points.
@ C3 edit
~ Its light tokens MUST paint only black `#000000` and white `#ffffff` (the CGA's high-resolution mode was one bit deep): `desktop` (the striped desktop: vertical black and white lines, one point each), `bg` and `fg` (a window's interior, white text on black), `frame`, `title-bg` and `title-fg` (the title bar, black text on white), `menu-bg` and `menu-fg` (a command line, black on white), `hilite-bg` and `hilite-fg` (a chosen command inverted), `field-bg`, `field-border` and `cursor`, and every colour token base sets; text MUST use a fixed-width font [-in the style -]of the CGA's [-8-]{+8-point+} [-× 8 characters doubled in height-]{+advance+} (`font` and [-`font-mono`-]{+`font-mono`, `Menlo` first,+} ending in monospace [-fallbacks);-]{+fallbacks), stretched to the CGA's height, a character standing in a cell of 8 × 16 points, in the pack's own elements;+} its dark tokens MUST repeat the light ones, since Visi On had no dark appearance.
@ C4 edit
~ The screen (`VisiOnScreen`) MUST show the striped desktop with the global command line (`GlobalCommands`) along its bottom — {+a 2-point black rule over 20 points of white with +}`HELP`, `CLOSE`, `OPEN`, `FULL`, `FRAME`, `OPTIONS`, `TRANSFER` and `STOP` [-spread-]{+in+} [-across-]{+black,+} [-its-]{+the+} [-width,-]{+first+} [-black-]{+8+} [-on-]{+points+} [-white-]{+from the left edge and each four characters after the one before; a command picked is inverted, and `message:` adds the line above it in which Visi On asks for the next step+} — and MUST stack the closed windows it holds (`ClosedWindow`: a framed white box {+of one line, 94 × 24 points, +}with the window's [-name-]{+name,+} after the V [-and-]{+if it is an application's, cut off at+} the [-application's-]{+box's+} [-kind below it)-]{+edge)+} without [-`.position(x:y:)`-]{+`.offset(x:y:)`+} down the upper right [-corner.-]{+corner, each sharing the rule of the one above.+}
@ C5 edit
~ A window (`VisiOnWindow`) MUST be drawn as Visi On draws it: a [-1-point-]{+2-point+} black frame with a {+2-point +}white [-border,-]{+border inside it,+} the title bar (white, [-the-]{+20+} [-V of C10 and-]{+points,+} the title in black at its [-left),-]{+left, after the V of C10 if the window is an application's: the default, left out with `variant: .system`),+} the interior black with its content in white, and below the [-interior-]{+interior, black on white, 20 points each with a 2-point rule between them,+} the window's prompt line [-(`prompt:`, white)-]{+(`prompt:`)+} and its command line (`commands:`, [-white,-]{+given as a closure of `Command`s: two characters apart, cut off at+} the [-commands-]{+window's+} [-separated by spaces,-]{+edge,+} the chosen one inverted, [-`.highlighted()`),-]{+`.highlighted()`; without it, the commands of the application the window imitates),+} the active window drawn last with [-a-]{+its frame and border+} doubled [-frame;-]{+and every other one `.inactive()`; `variant: .full` (the command FULL) fills the screen above the global command line without frame or title bar;+} windows overlap in the order they are written, or are framed side by side as `FRAME` tiles them.
@ C6 edit
~ The Services window (`ServicesWindow`) MUST list the installed [-applications,-]{+applications (`ServiceItem`), one per 16-point line,+} each after the [-V-]{+V,+} [-(Tutorial,-]{+then,+} [-Word,-]{+after+} [-Graph,-]{+a+} [-Convert-]{+blank+} [-to-]{+line+} [-Graph,-]{+and+} [-Calc,-]{+without+} [-Convert-]{+the+} [-to-]{+V,+} [-Calc-]{+`Archives`+} [-by-]{+(`variant:+} [-default), then `Archives`,-]{+.system`),+} with the prompt `Services` and the commands `start install remove Printing Drives [-messages`;-]{+messages exit`;+} `Archives` (the file manager) MUST {+show under its title the path, inverted (`[ARCHIVES]/` by default), and +}list{+ `[ NEW ]`,+} folders and documents with their [-names-]{+names, kinds+} and [-kinds,-]{+dates in columns (the kind from the 15th character, the date from the 29th),+} the selected one [-inverted;-]{+inverted across the window, with the commands `new-folder copy move rename split discard External quit.`;+} Visi On Word's window MUST show its status fields (Overtype, Page, Line, Text and Document, each {+white on a black box in +}a white [-field)-]{+line)+} above a [-ruler-]{+ruler, black on white,+} of dots, digits and tab stops [-(`T`),-]{+(`T`) from `L` to `R`, and the text on 22-point lines between two white margins with a mark after each paragraph in the right one,+} and Visi On Calc's a grid of lettered columns and numbered [-rows-]{+rows,+} [-with-]{+black on white,+} the selected cell [-inverted.-]{+and its column's and row's headings inverted, over the line that names the cell and its value, white on black.+}
@ C7 edit
~ The pack MUST define at least `VisiOnScreen`, `GlobalCommands`, {+`Command`, +}`VisiOnWindow`, `ClosedWindow`, `ServicesWindow`, `ServiceItem`, `Archives`, `ArchiveItem`,{+ `HelpTopic` (a subject of the Help window after its triangle),+} `WordWindow` (Visi On Word: the status fields, the ruler and the text), `WordStatus`, `Ruler`, {+`WordText` with `WordParagraph`, +}`CalcWindow` (Visi On [-Calc:-]{+Calc)+} [-the-]{+with `CalcSheet` (the+} grid with its cell entry line), `GraphWindow` (Visi On Graph: a chart in white lines and hatching on black with its [-legend)-]{+legend), `VisiLogo`+} and [-`VisiLogo`,-]{+`Pointer`,+} and the modifiers `.highlighted()`, `.selected()` and `.inactive()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
@ C10 edit
~ The VisiCorp V — the slanted brush-stroke V before every application's name — MUST be drawn from SVG in the pack's own stylesheet (`--mkd-visi-logo`, masking the glyph `visiLogo` painted in the current colour), never fetched (ADR-16.D4), on [-every-]{+the+} title bar, Services item and closed [-window,-]{+window of every application (Visi On's own windows — Services, Archives and Help — and those the user has named carry none),+} and `VisiLogo()` drawing it alone; the pack MUST declare a `trademarks` notice naming Visi On, VisiCorp and the V logo and {+VisiCorp, +}their{+ original holder, and saying that today's+} holder [-as-]{+is+} [-found when built-]{+unconfirmed+} (R-PACK-008.C11, C13).
@ C11 edit
~ The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons Visi On drew a counterpart for (the pointer, the help topic's triangle and the arrows) to the pack's own glyphs (`visiLogo`, `pointer`, `triangle`, `arrowRight`, `arrowLeft`, `arrowUp` and `arrowDown`), filled with the current colour; `iconFallback` `"text"`; `imagery` `"dither-1bit"`; charts in white lines and hatching on black, as Visi On Graph drew them; and every shared example of `shared/patterns/` shown in Visi On's forms with no variant or omission (R-PACK-031.C6): a segmented control as a command line {+of framed words, each after a small square mark (R-PACK-031.C5), +}with the chosen command inverted, a switch as a framed field inverted when on, a search field as a white field, a toast as a framed message line in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as white-framed boxes (mine inverted), and an icon-only button whose icon is written as its word as a command.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -18,5 +18,13 @@
    and element geometry: the `desktop` frame's content is 640 × 400 (R-DEV-001.TC-2); in `visi-on-desktop`,
-   the desktop's vertical black and white stripes; the global command line along the bottom with its eight commands, black on white; the Services window's white title bar with the V and its title, its black interior with the applications in white, each after the V, its prompt and command lines below; Archives open; nothing but black and white painted; in the element samples, a `ClosedWindow` stacked in the upper right; a chosen command inverted; Word's status fields and ruler; Calc's lettered and numbered grid with one cell inverted; the V drawn through the `--mkd-visi-logo` mask at least 12 points tall (C4, C5, C6, C8).
+   the desktop's
+   vertical black and white stripes; the global command line along the bottom under its rule, its eight commands black on
+   white at their places; the Services window, inactive, and Archives over it with its frame doubled, each with a white
+   title bar without the V, a black interior, and the prompt and command lines black on white below; the applications
+   after the V, 16 points apart, then `Archives` after a blank line, without it; Archives' path and its one selected line
+   inverted; nothing but black and white painted; in the element samples, two `ClosedWindow`s stacked in the upper right,
+   sharing a rule; a chosen command inverted; Word's status fields, ruler and text between its margins; Calc's lettered and
+   numbered grid with one cell and its headings inverted; Graph's hatched areas and legend; the V drawn through the
+   `--mkd-visi-logo` mask at least 12 points tall, and nothing fetched (C2, C3, C4, C5, C6, C7, C8, C10).
 4. `VisiOnPackTests` checks `visi-on-desktop`'s index entry (`packs: ["visi-on"]`, device `desktop`, chrome `none`, title
-   starting as C8 says), the parts C8 names, and no colour written in the pattern; the V of C10 drawn from the pack's own SVG mask with no network request, on every title bar, Services item and closed window; a `trademarks` notice naming Visi On, VisiCorp and the V logo (C8, C10).
+   starting as C8 says), the parts C8 names, and no colour written in the pattern; the V of C10 drawn from the pack's own SVG mask with no network request, on an application's title bar, Services item and closed window; a `trademarks` notice naming Visi On, VisiCorp and the V logo (C8, C10).
 5. `period.spec.mjs` and `test_period.py` run for `visi-on`: a shared example shown in the pack paints only black and
--- a/prose.md
+++ b/prose.md
@@ -5,6 +5,14 @@
 windows whose interiors are black with white text under white title bars and command lines, the VisiCorp V on
-every window, and closed windows kept as boxes in the upper right. The CGA's 640 × 200 screen is shown 640 ×
+every application's window, and closed windows kept as boxes in the upper right. The CGA's 640 × 200 screen is shown 640 ×
 400, each pixel two points tall, as the GUI Gallery shows it (SRC-29#versions). The V is VisiCorp's logo and is
-drawn from SVG with a trademark notice (ADR-16 as revised); the holder of the marks after VisiCorp is recorded as
-built.
+drawn from SVG with a trademark notice (ADR-16 as revised); no source was found for
+the holder of the marks after VisiCorp, which merged with Paladin Software in 1985, so the notice says so.
+
+**As built (#148).** The GUI Gallery's pictures decided where the first reading differed from them. A vertical rule
+is two pixels wide, so rules are equally thick both ways. The V belongs to applications only: Services, Archives,
+Help and windows the user has named carry none. A closed window is one line; what looked like a kind below the name
+is a second closed window. The prompt and command lines are black on white like the title bar, and Word's status
+fields the reverse, white on black. The global commands follow one another four characters apart from the left edge.
+A chosen Calc cell inverts its headings too. The V is one shape at every size; the small V of the pictures has
+gaps in its strokes from the CGA's coarse pixels, which are not imitated.
 
```
