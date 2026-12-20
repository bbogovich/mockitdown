# Microsoft Bob

The **ms-bob** pack imitates **Microsoft Bob 1.0**, the program Microsoft called a "social interface":
the rooms of a house, an object in each room for each of its programs, and a cartoon guide who speaks in
balloons. Bob ran on Windows 3.1, made, in Nathan Lineback's words, "to replace the desktop of Windows
3.1 and 95 with an interface designed mainly for novice users".[^toasty] Microsoft's support lifecycle gives Microsoft Bob 1.0 Standard Edition a general
availability date of **10 March 1995**, Bob 1.0a 30 August 1995 and the Bob Plus Pack 12 September
1995.[^lifecycle] Harry McCracken's history in PC World gives **31 March 1995** for its arrival in
stores, at $99, almost three months after Bill Gates showed it at the Consumer Electronics Show on 7
January 1995;[^pcw] the New York Times wrote in January that Bob would "not be on the shelves before
the end of March".[^nyt95] Where these differ is set out below. How Bob stood beside the other
desktops of its years, and what it left behind, is told on the History page
[The mainstream desktop](../history/mainstream-desktop.md#microsoft-bob-and-the-social-interface).

[Select it](../tour.md#choosing-a-pack) with `import MicrosoftBob` (also `Bob`) or `pack="ms-bob"`. Every
device is Bob's whole **640 × 480** screen in **256 colours** with chrome `none`: Bob filled the screen
and had no windows of its own. The README of Bob 1.00a tells owners of some video cards to "use the
standard 640x480 resolution 256-color SVGA driver",[^readme] and Lineback, whose screenshots of
Bob 1.00 are all 640 × 480, gives 256-colour VGA among its requirements and notes that its pictures
are dithered to a 256-colour palette even on a screen with more colours.[^toasty] A `Room`, a
`ProgramScreen` or the `FrontDoor` fills the screen; the guide, its balloon and the exit sign are placed
in it by the pack.

Elements:

- the rooms: `Room`, a room of the house, its wall behind and its floor in front, the objects placed
  along the floor and, with `.wall()`, on the wall; `RoomObject`, an object that opens one of Bob's
  programs (the calendar, the letter writer, the checkbook, the address book, the household manager,
  the mailbox, the financial guide, the globe), its name on a tag below it when the room is
  `.names()`, as Bob shows them while F1 is held down,[^toasty] or when it is `.selected()`;
  `Ornament`, furniture or decoration that opens nothing (a window, a plant, a lamp, a picture, a
  bookcase, an armchair, a clock);
- the guide: `Guide`, the guide in the bottom right corner of every screen, on a dark plate of the
  pack's own so that it reads against any room; `GuideBalloon`, what the guide says, a pale yellow
  balloon with a black outline and round corners, its tail pointing down at the guide, the first line in
  bold and the choices below it; `BalloonOption`, a choice, a round gold button before its words;
  `BalloonButton`, the OK and Cancel of a balloon (`.variant(.cancel)`), each a white pill with a green
  check or a red cross; `ExitSign`, the word EXIT on a small dark plate in the bottom right corner,
  which leaves Bob;
- the programs: `ProgramScreen`, a program filling the screen, its picture above and its
  `BalloonBar` along the bottom, the balloon of the guide with a row of controls and the program's
  choices in columns; `StyleButton`, a button of the letter writer's style row; `LetterPage`, the letter
  writer's framed page; `CalendarBook`, the calendar's spiral-bound book with its `BookTabs` and its
  `DayLine`s; `AccountBook`, `CheckForm` and `CheckField`, the checkbook's register and a check being
  written; `ShelfButton`, a large, plainly labelled button along the bottom of a program's picture;
  `AddressBook`, the address book open at a person's card;
- the front door: `FrontDoor`, the door of the house, where Bob starts; `DoorKnocker`, the knocker in
  its middle. Lineback: "Use the knocker and select from a list of Bob users".[^toasty]

The look follows Lineback's screenshots of Bob 1.00:[^toasty] the family room in oranges, a red-brown
wall with yellow trim above a wooden floor; the guide at the bottom right, its words in a pale yellow
balloon with a black outline whose tail points down at it, choices as round gold buttons; the programs
filling the screen with their picture above and a balloon along the bottom; the exit sign at the bottom
right; the front door in reds. The New York Times describes the guides speaking "primarily through
dialogue balloons", and Bob reversing "the positions of 'OK' and 'Cancel' buttons";[^nyt95] McCracken,
that each guide "sat in the bottom right-hand corner of the screen, providing instructions in
word-balloon form".[^pcw]

**The guide is the pack's own.** Bob's guides were characters of Microsoft's: a dog named **Rover**,
the default, a French cat, a rabbit, a turtle, a rat, a gargoyle, William Shakespeare and others, a
dozen in Bob 1.0.[^pcw][^nyt95][^toasty] The pack draws none of them: its guide is **Tilly**, a blue
**teapot** invented for the pack, and the name a `Guide` is given is kept for readers of the source.
The rooms, the objects, the door and the **knocker**, a plain brass ring with no lettering, are the
pack's own sixteen-point drawings, not copies or tracings of Microsoft's pictures; Bob's own were
vector drawings that could be stretched to any size.[^toasty] Bob was personified as a smiling face
wearing glasses;[^pcw] the pack draws no smiling face and no Microsoft logo. Icons the pack has no
drawing for are shown as their words.

The letters are serif. McCracken writes that Vincent Connare found "the staid Times New Roman typeface"
of Bob's balloons out of keeping with its playful personality and drew Comic Sans, which "didn't make
it into Bob".[^pcw] The pack names **Times New Roman**, with Times and Liberation Serif as stand-ins
where it is not installed, and falls back to the installed serif; no font is downloaded and none is
copied. The people, letters and dates of the examples are invented. Microsoft is a trademark of the
Microsoft group of companies. Microsoft Bob was a product of Microsoft Corporation; Microsoft's current
trademark list does not include Bob.[^bob-tm]

## Where the colours come from

The colours were measured in Lineback's screenshots of Bob 1.00, each 640 × 480 in 256 colours:[^toasty]
the front door, the family room with its hint balloon and with the F1 names, a birthday in the family
room, the letter writer, the calendar, the checkbook, the address book, the household manager, the mail
and the exit sign. The screenshots draw nearly every colour from the 216 colours of a colour cube with
the levels 0, 49, 99, 156, 206 and 255 in each channel (`#000000` to `#ffffff`), with a few greys of
Windows' own (`#848484`, `#bdbdbd`); the pack's period palette is the cube. Bob had **no dark mode**:
`appearance: dark` dims the house as at night, each colour one step down the cube in every channel
(`#ce6331` becomes `#9c3100`), and keeps the black outlines; only the plate behind the guide stays `#310000`, so
the guide's outline does not vanish into black.

| Token | Light | Dark | Source |
|---|---|---|---|
| `wall`, `desktop` | `#ce6331` | `#9c3100` | the red-brown wall of the family room, the colour seen most in it[^toasty] |
| `wall-dark` | `#9c3131` | `#630000` | a dark red of the rooms and of the front door[^toasty] |
| `trim`, `trim-2` | `#ffce63`, `#ff9c31` | `#ce9c31`, `#ce6300` | the yellow and orange of the room's woodwork and bookcases[^toasty] |
| `floor`, `floor-dark`, `wood`, `wood-dark` | `#ce9c31`, `#9c6331`, `#ce9c63`, `#9c6331` | `#9c6300`, `#633100`, `#9c6331`, `#633100` | the wooden floor and furniture of the family room[^toasty] |
| `bg` | `#ffce9c` | `#ce9c63` | a pale peach seen in every room and program[^toasty] |
| `sky` | `#639cff` | `#3163ce` | the blue of the family room's window on a birthday[^toasty] |
| `rug`, `leaf` | `#63639c`, `#639c63` | `#313163`, `#316331` | the blue-grey of the sofa and rug, and the green of the plants[^toasty] |
| `pig`, `pot` | `#ff9c9c`, `#63ceff` | `#ce6363`, `#319cce` | a pink and a light blue seen in the rooms;[^toasty] the pack gives them to its own drawings, among them the teapot |
| `balloon`, `surface`, `note`, `chrome-bg`, `menubar-bg`, `menu-bg`, `map-land` | `#ffffce` | `#cece9c` | the pale yellow of every balloon[^toasty] |
| `ink`, `fg`, `border`, `chrome-fg`, `menubar-fg`, `menu-fg`, `code-fg`, `code-fn`, `term-bg` | `#000000` | `#000000` | the black outlines and letters[^toasty] |
| `paper`, `surface-2`, `field-bg`, `code-bg`, `map-road`, `on-accent`, `on-callout`, `on-menu-sel`, `hilite-fg`, `term-prompt` | `#ffffff` | `#cecece` | the white of the letter writer's page and of the address book's and calendar's pages[^toasty] |
| `gold`, `gold-dark`, `color-yellow`, `chart-4` | `#ffce31`, `#ce9c31` | `#ce9c00`, `#9c6300` | the round gold buttons of the balloons and their shading[^toasty] |
| `warning` | `#ce9c00` | `#9c6300` | a dark gold seen in every screenshot;[^toasty] the role the pack's |
| `ok`, `success`, `code-num` | `#009c00` | `#006300` | a green seen in the rooms and programs;[^toasty] the pack gives it to the check before OK |
| `cancel`, `danger`, `color-red`, `chart-2`, `callout`, `binder` | `#ce0000` | `#9c0000` | the red of the front door;[^toasty] the pack gives it also to the cross before Cancel |
| `ledge` | `#310000` | `#310000` | the darkest red of the family room, in its windows at dusk;[^toasty] the pack's plate behind the guide, the same in dark so the guide's black outline stays visible |
| `exit`, `exit-fg` | `#630031`, `#00ff00` | `#310000`, `#00ce00` | the exit sign's dark plate and its green letters[^toasty] |
| `door`, `door-dark`, `door-light` | `#ce0031`, `#9c0000`, `#ce3131` | `#9c0000`, `#630000`, `#9c0000` | the panels of the front door[^toasty] |
| `calendar-bg` | `#003163` | `#000031` | the dark blue of the calendar's screen[^toasty] |
| `check`, `check-2` | `#ceffff`, `#ceffce` | `#9ccece`, `#9cce9c` | the pale blue and pale green of a check in the checkbook[^toasty] |
| `accent`, `info`, `color-indigo`, `marquee`, `menubar-sel`, `menu-sel`, `hilite-bg` | `#31319c` | `#000063` | a dark blue of the family room;[^toasty] the pack's choice for selections, which the screenshots do not show |
| `accent-soft` | `#ceceff` | `#9c9cce` | the pale violet of the checkbook and the household manager[^toasty] |
| `code-kw` | `#00009c` | `#000063` | a dark blue of the address book and the checkbook[^toasty] |
| `fg-2`, `fg-3`, `color-gray`, `code-comment`, `field-border` | `#313131`, `#636363` | `#000000`, `#313131` | the dark greys of the screenshots' outlines and shadows[^toasty] |
| `surface-3`, `term-fg`, `divider`, `grid-line`, `menu-fg-3`, `menu-sep` | `#cecece`, `#9c9c9c` | `#9c9c9c`, `#636363` | the light greys of the screenshots[^toasty] |
| `color-purple`, `chart-5`, `code-type`, `color-teal`, `chart-6`, `color-cyan`, `color-pink`, `color-orange`, `color-brown`, `map-water`, `map-park`, `code-str` | `#9c319c`, `#009c9c`, `#63ceff`, `#ff9c9c`, `#ff9c31`, `#9c6331`, `#63ceff`, `#9cce63`, `#9c0000` | `#630063`, `#006363`, `#319cce`, `#ce6363`, `#ce6300`, `#633100`, `#319cce`, `#639c31`, `#630000` | colours of the cube seen in the screenshots,[^toasty] given these roles by the pack |
| `color-blue`, `chart-1`, `color-green`, `chart-3`, `color-mint` | `#3163ce`, `#319c31`, `#63ce9c` | `#00319c`, `#006300`, `#319c63` | colours of the cube the screenshots do not show; the pack's own |

Sizes, also measured in the screenshots:[^toasty] the guide stands in the bottom right corner of every
screen, about 100 points square; the exit sign is 132 × 22 points in the very corner; a program's
balloon along the bottom is about 150 points high, its choices in columns; the balloon of a room is
about 160 points wide with its tail pointing down at the guide. The pack's room balloon is wider, 280
points, so that its choices fit on one line each.

**What the sources do not settle.** The screenshots show a guide standing in the room, not on a plate;
the pack sets it on a dark plate of its own so that its teapot reads against any room. They show no
selected object, so how `.selected()` marks a `RoomObject` (its name shown) is the pack's choice. They
show no dark room; the dimmed house of `appearance: dark` is the pack's own. Lineback writes that the
names of the objects appear while F1 is held down;[^toasty] the family room's hint balloon in his
screenshot says the same.

**Where the sources differ.** Microsoft's support lifecycle gives Bob 1.0 a general availability date
of 10 March 1995;[^lifecycle] McCracken writes that it "didn't formally arrive in stores until March
31st, 1995";[^pcw] the New York Times of 17 January 1995 expected it no earlier than the end of
March.[^nyt95] The pack's label gives the year, which all three agree on. Lineback dates the files of
Bob 1.00 "1/30/1995" and of 1.00a "8/14/95";[^toasty] the README of 1.00a is dated 16 August
1995,[^readme] the lifecycle 30 August 1995 for 1.0a.[^lifecycle]

## The family room

The room a member of the household walks into after signing in: the window and the calendar on the
wall, the letter writer, the checkbook, the address book and the household manager about the room,
their names shown as F1 shows them, and Tilly at the bottom right asking in its balloon what to do.

```mockitdown pack="ms-bob" device="screen" chrome="none" title="The family room" source="true" appearance="both"
// The family room of Microsoft Bob 1.0 (1995), the room a member of the household walks into after signing in:
// the wall with its window, the objects that open the programs (the calendar on the wall, the
// letter writer, the checkbook, the address book and the household manager about the room), the names F1
// shows under them, and the guide on its ledge at the bottom right asking in its balloon what to do next. The
// exit sign is in the corner below the guide. The guide is Tilly, a teapot of the pack's own; the room and every
// object in it are the pack's own drawings.
import MicrosoftBob

Room {
  Ornament("Window", icon: "window").wall()
  RoomObject("Calendar", icon: "calendar").wall()
  RoomObject("Letter Writer", icon: "letter")
  RoomObject("Checkbook", icon: "checkbook")
  RoomObject("Address Book", icon: "addressbook")
  RoomObject("Household", icon: "household")
  GuideBalloon("Hello, Ana! What would you like to do?") {
    BalloonOption("Write a letter")
    BalloonOption("Look at my calendar")
    BalloonOption("Show me around the room")
    BalloonOption("Other options")
  }
  Guide("Tilly")
  ExitSign("EXIT")
}
.names()
```

## A program running

The letter writer filling the screen, as every program of Bob did: the letter on its framed page, and
along the bottom the guide's balloon with the style buttons and the choices.[^toasty][^nyt95]

```mockitdown pack="ms-bob" device="screen" chrome="none" title="The letter writer" source="true" appearance="both"
// The letter writer of Microsoft Bob 1.0 (1995) open from the family room: the letter on its framed page, and
// along the bottom the guide's balloon with the letter's style buttons and its choices (print or send the
// letter, change how it looks, go back to the room). The guide stays on its ledge at the bottom right, the exit
// sign in the corner below it. Every program of Bob filled the screen this way, its picture above and its
// balloon below, with no windows to move or menus to open.
import MicrosoftBob

ProgramScreen {
  LetterPage("Dear Ben,") {
    Text("Thank you for the tomatoes from your garden. We ate the last of them on Sunday with fresh bread.")
    Text("The garden party is on Saturday at four. Bring the children, and the badminton set if you can find it.")
    Text("With love, Ana")
  }
  BalloonBar("What do you want to do with your letter?") {
    HStack {
      StyleButton("B").selected()
      StyleButton("I")
      StyleButton("U")
    }
    BalloonOption("Print or send the letter")
    BalloonOption("Change how the letter looks")
    BalloonOption("Start a new letter")
    BalloonOption("Go back to the family room")
  }
  Guide("Tilly")
  ExitSign("EXIT")
}
```

## The front door

Where every visit began: the door with its knocker, and the guide asking who is there, each member of
the household a choice.[^toasty]

```mockitdown pack="ms-bob" device="screen" chrome="none" title="The front door" source="true" appearance="both"
// The front door of Microsoft Bob 1.0 (1995), where every visit to the house began: the door in its frame with
// the knocker in its middle, and the guide asking in its balloon who is there, each member of the household a
// choice. Choosing a name opened the door on that person's rooms; a new member signed in from here too. The door
// and the knocker are the pack's own drawings, a plain ring with no lettering.
import MicrosoftBob

FrontDoor {
  DoorKnocker("Knock")
  GuideBalloon("Welcome home! Who is knocking at the door?") {
    BalloonOption("Ana")
    BalloonOption("Ben")
    BalloonOption("Grandpa Joe")
    BalloonOption("Someone new")
  }
  Guide("Tilly")
  ExitSign("EXIT")
}
```

[^lifecycle]: "Obsolete Products", Microsoft Support Lifecycle: "Microsoft Bob 1.0 Standard Edition", general availability 3/10/1995; "Microsoft Bob 1.0a" 8/30/1995; "Microsoft Bob Plus Pack" 9/12/1995. Internet Archive copy, August 2005. <https://web.archive.org/web/20050814234847/http://support.microsoft.com/gp/lifeobsoleteproducts> (checked 2026-12-20).
[^readme]: "Microsoft Bob Version 1.00a README File", Microsoft, 16 August 1995, on the Bob 1.00a disc: "Use the standard 640x480 resolution 256-color SVGA driver to work around these flaws" (of some video drivers). Internet Archive. <https://archive.org/download/microsoft-bob-v1_00a/Microsoft%20Bob%201.00a%20(1995).iso/README.TXT> (checked 2026-12-20).
[^nyt95]: Stephen Manes, "Bob: Your New Best Friend's Personality Quirks", The New York Times, 17 January 1995: "Bob will not be on the shelves before the end of March"; "a collection of eight programs: letter writer, calendar, checkbook, household manager, address book, E-mail, financial guide and a quiz called Geosafari"; "one of a dozen animated cartoon 'guides'"; "The guides speak primarily through dialogue balloons"; Bob "reverses the positions of 'OK' and 'Cancel' buttons". Internet Archive copy. <https://web.archive.org/web/20170503061251/http://www.nytimes.com/1995/01/17/science/personal-computers-bob-your-new-best-friend-s-personality-quirks.html> (checked 2026-12-20).
[^pcw]: Harry McCracken, "The Bob Chronicles", PC World, 31 March 2010: "officially released fifteen years ago this week, on March 31st, 1995"; "didn't formally arrive in stores until March 31st, 1995"; $99; Gates at CES on 7 January 1995; the guides, "a dog named Rover (the default guide)", each in "the bottom right-hand corner of the screen"; Times New Roman in the word balloons and Comic Sans, which "didn't make it into Bob". Internet Archive copy. <https://web.archive.org/web/20180602125205/http://www.pcworld.com/article/193006/the_bob_chronicles.html> (checked 2026-12-20).
[^toasty]: Nathan Lineback, "Microsoft Bob", Toasty Tech GUI Gallery, pages 1 to 5: screenshots of Bob 1.00 at 640 × 480 in 256 colours; "Use the knocker and select from a list of Bob users"; "Pressing the F1 key reveals the names of the non decorative objects in the room"; objects drawn as Windows metafiles; the guides of 1.00. Colours and sizes measured by the pack's author in these screenshots. Internet Archive copies (the site is served over http only). <https://web.archive.org/web/20241231012524/http://toastytech.com/guis/bob.html>, <https://web.archive.org/web/20241231012541/http://toastytech.com/guis/bob2.html>, <https://web.archive.org/web/20241231012541/http://toastytech.com/guis/bob3.html>, <https://web.archive.org/web/20241231012541/http://toastytech.com/guis/bob4.html>, <https://web.archive.org/web/20241231012541/http://toastytech.com/guis/bob5.html> (checked 2026-12-20).
[^bob-tm]: "Trademarks", Microsoft: the attribution "are trademarks of the Microsoft group of companies"; Bob is not on the list. Internet Archive copy, December 2025. <https://web.archive.org/web/20251231215336/https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks> (checked 2026-12-20).
