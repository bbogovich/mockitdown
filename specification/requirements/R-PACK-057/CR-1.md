---
id: R-PACK-057.CR-1
target: R-PACK-057
kind: correction
version: 0.31.4
date: 2026-12-20
issue: "#257"
summary: "R-PACK-057 as built (#257): Microsoft Bob 1.0, labelled 'Microsoft Bob (1995)' after Microsoft's support lifecycle (general availability 10 March 1995; PC World gives 31 March in stores), between irix and win95; every device the 640 x 480 screen without chrome, 256 colours after the 1.00a README and Lineback, the colour cube as palette; the elements named; the guide Tilly, a teapot of the pack's own, on a dark plate of the pack's own; dark one cube step down, the guide's plate excepted; examples ms-bob-desktop, ms-bob-running (the letter writer) and ms-bob-front-door; the trademark notice; TC-1 and TC-M1"
from: a03f46ca891a
to: fc577d981069
---

## Clauses

@ C1 edit
~ The pack `ms-bob` MUST imitate Microsoft Bob 1.0, with `framework` naming it, `version` "Microsoft Bob 1.0", the import modules `MicrosoftBob` and `Bob`, and the menu label "Microsoft Bob [-(<year>)" with-]{+(1995)",+} the year [-of-]{+Microsoft's support lifecycle gives for Bob 1.0's general availability (10 March 1995; PC World gives 31 March 1995 for+} its [-release-]{+arrival+} [-confirmed-]{+in+} [-at-]{+stores,+} [-a-]{+and+} [-primary-]{+the+} [-source;-]{+pack page shows both);+} it MUST stand in the Retro group in its year's place, after `irix` and before `win95` (R-PACK-008.C9, R-PACK-012.C9).
@ C2 replace
- Its default device MUST be the 640 × 480 screen Bob filled, confirmed at a source and stated on the pack page; it uses no window chrome of its own, since Bob replaced the Windows desktop.
+ Its default device MUST be `desktop`, and every device MUST be Bob's whole 640 × 480 screen with chrome `none`, since Bob filled the screen and replaced the Windows desktop; the pack page MUST state the size and the 256 colours with the README of Bob 1.00a and Lineback's gallery as their sources.
@ C3 replace
- The pack MUST draw Bob's look: a room (`Room`) drawn as a picture of furniture and objects, each object that opens a program (`RoomObject`) marked as Bob marked it; the guide (`Guide`), a character of the pack's own invention, speaking in balloons (`GuideBalloon`) with its choices as buttons; Bob's own programs' screens (the letter writer, calendar, checkbook, address book and the others, as a source confirms them) with their large, plainly labelled buttons; and the door knocker and sign-in as a source shows them; each colour a token names MUST be stated on the pack page with its source, and the names MUST be accepted as element names.
+ The pack MUST draw Bob's look: a room (`Room`) with its wall behind and its floor in front, the objects that open the programs (`RoomObject`) along the floor and on the wall, their names on tags when the room is `.names()` (as F1 shows them) or the object `.selected()`, and furniture that opens nothing (`Ornament`); the guide (`Guide`), the pack's own teapot, in the bottom right corner on a dark plate of the pack's own, speaking in a pale yellow balloon with a black outline (`GuideBalloon`) whose choices are round buttons (`BalloonOption`) and whose OK and Cancel are pills (`BalloonButton`); the exit sign in the corner (`ExitSign`); Bob's programs filling the screen (`ProgramScreen`) with a balloon of choices and large buttons (`BalloonBar`, `StyleButton`): the letter writer (`LetterPage`), the calendar (`CalendarBook`, `BookTabs`, `DayLine`), the checkbook (`AccountBook`, `CheckForm`, `CheckField`, `ShelfButton`) and the address book (`AddressBook`); and the front door with its knocker (`FrontDoor`, `DoorKnocker`) where a member of the household signs in; each colour a token names MUST be stated on the pack page with its source or as the pack's own, and these names MUST be accepted as element names.
@ C4 edit
~ `appearance: dark` MUST dim the room as at night, [-keeping-]{+each colour one step down the colour cube except the plate behind the guide, which keeps+} its [-colours-]{+dark+} [-recognisable,-]{+red so the guide's outline stays visible,+} and the pack page MUST say Bob had no dark mode.
@ C5 edit
~ The pack MUST declare its period (R-PACK-031): [-256-]{+the 216+} colours [-as-]{+of+} [-Bob-]{+the+} [-drew-]{+colour+} [-them,-]{+cube Bob's pictures were dithered to, within its 256,+} the pack's own drawings for its rooms, objects and guide, other icons as their words; no guide character, room [-picture-]{+picture, smiling face+} or logo is copied or traced from [-Bob-]{+Bob, and the letters are a font stand-in for Times New Roman+} (ADR-16, SRC-37#reading); every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off.
@ C6 edit
~ The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["ms-bob"]`, chrome `none` and a title starting "Microsoft Bob: ": `ms-bob-desktop`, the family room with its objects {+named +}and the [-guide;-]{+guide's balloon;+} `ms-bob-running`, [-one of Bob's programs open (the-]{+the+} letter writer [-or the calendar)-]{+open+} with the guide's [-balloon;-]{+balloon of choices;+} and [-one more mimic of a well-known part of Bob (the checkbook, the address book or the sign-in at-]{+`ms-bob-front-door`,+} the front [-door),-]{+door with its knocker and the guide asking who is knocking,+} every person, [-figure-]{+letter+} and address invented; the conformance corpus MUST hold a case `ms-bob-screen` generated from `ms-bob-desktop` (R-REPO-004.C2).
@ C7 edit
~ The pack MUST declare the trademark notice [-for-]{+that+} Microsoft {+is a trademark of the Microsoft group of companies, as Microsoft's trademark list states, +}and{+ that+} Microsoft Bob [-with their current owner as-]{+was+} a [-source-]{+product+} [-states-]{+of+} [-it-]{+Microsoft Corporation, which that list no longer names+} (R-PACK-008.C11), and MUST draw no Microsoft logo [-it-]{+and+} [-cannot-]{+no+} [-draw-]{+smiling+} [-as its own glyph-]{+face+} (ADR-16).

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,30 @@
+---
+id: TC-1
+title: The Microsoft Bob 1.0 pack, its screen and its place
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
+---
+
+1. Python test (`test_retro_ms_bob.py`): the pack's `framework`, `version` "Microsoft Bob 1.0", the modules
+   `MicrosoftBob` and `Bob` and the menu label "Microsoft Bob (1995)"; `import MicrosoftBob` selects `ms-bob`; the
+   pack stands in the Retro group after `irix` and before `win95`.
+2. Every device is the 640 × 480 screen with chrome `none`, `desktop` the default.
+3. Every light token colour is a colour of the cube; the dark tokens take each one step down the cube, the guide's
+   plate excepted; the period is the cube's 216 colours, with the pack's own glyphs for the guide, the objects and
+   the furniture and other icons as words; the letters are a font stand-in.
+4. The room with its wall and floor, objects and ornaments, the names under them; the guide at the bottom right, its
+   balloon, options and buttons; the exit sign; the program screens of the letter writer, the calendar, the
+   checkbook and the address book; the front door and its knocker are elements, each sampled one rendering without a
+   diagnostic; no logo or smiling face is drawn and the trademark notice is declared.
+5. The three examples `ms-bob-desktop`, `ms-bob-running` and `ms-bob-front-door` are shared patterns for `ms-bob`
+   only, with chrome `none` and a title starting "Microsoft Bob: ", each with the guide and its balloon, rendering
+   without a diagnostic in light and dark; no shared example omits `ms-bob`; the pack has no partial; the Reference
+   page, the gallery entry and the conformance case `ms-bob-screen` are generated.
+6. The pack page states the release date and where the sources differ, the screen's size and 256 colours with their
+   sources, every token colour with its source or as the pack's own, that the guide is the pack's own, and that Bob
+   had no dark mode; the History's timeline row and its section "Microsoft Bob and the social interface" on the
+   mainstream desktop page link to the pack page and back, and `check_history_links.py` passes.
+7. Browser test (`retro-ms-bob.spec.mjs`): in the gallery, the examples open on the 640 × 480 screen in light and
+   dark, with the guide at the bottom right, its balloon clear of the guide and of the room's objects, and the exit
+   sign in the corner; every shared example renders in the pack without a diagnostic and with nothing past the right
+   edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the icons and the pack's own
+   controls.
--- /dev/null
+++ b/TC-M1.md
@@ -0,0 +1,9 @@
+---
+id: TC-M1
+title: The pack looks like Microsoft Bob 1.0
+verifies: [C2, C3, C4, C5, C6, C7]
+---
+
+Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
+dark, and with the wide letters of R-WEB-005.C7) beside the screenshots of Bob 1.00 in Nathan Lineback's GUI gallery,
+and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
--- a/prose.md
+++ b/prose.md
@@ -9 +9,12 @@
 (visual comparison with screenshots of Bob 1.0).
+
+**As built.** Microsoft's support lifecycle gives Bob 1.0 Standard Edition a general availability date of 10 March
+1995, 1.0a 30 August 1995 and the Plus Pack 12 September 1995; PC World's history gives 31 March 1995 in stores, at
+$99, after the showing at CES on 7 January 1995; the pack page shows both and the label is 1995, between `irix` and
+`win95`. The README of Bob 1.00a and Lineback's gallery give the 640 × 480 screen in 256 colours, the pictures
+dithered to a colour cube; every token colour is a cube colour seen in Lineback's screenshots, except three the pack
+page marks as its own. The guide is Tilly, a teapot of the pack's own, not Rover or any of Bob's twelve guides; it
+stands on a dark plate of the pack's own so it reads against any room. The rooms, the objects, the door and its
+knocker and every glyph are the pack's own drawings; there is no smiling face or Microsoft logo, and the letters are
+a font stand-in for Times New Roman. No built pack shares Bob's look (win31 and win95 draw windows, Bob draws
+rooms), so it has no partial.
```
