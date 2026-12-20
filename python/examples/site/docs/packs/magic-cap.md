# Magic Cap 1.0

The **magic-cap** pack imitates **Magic Cap 1.0**, the system General Magic made for the first "personal
intelligent communicators": Sony's Magic Link PIC-1000 and Motorola's Envoy. General Magic's annual report
for 1996 says Sony began shipping the Magic Link, based on Magic Cap 1.0, in **September 1994**, and Motorola
the Envoy in December 1994;[^gm-10k] the pack's label gives the year 1994. A developer's introduction written
with General Magic's staff and printed in MacTech in May 1995 says Sony shipped "last October" and Motorola two
months later[^mactech] (see [where the sources differ](#where-the-sources-differ)).

Magic Cap put its programs in a world of places: you start at the **Desk**, walk out to the **Hallway** with its
doors to rooms, and on to **Downtown**, a street of buildings. "Your Magic Link has a geography modelled on that
of the world, with rooms along hallways and buildings along a street", Sony's User's Guide says; "You enter
rooms through doors."[^sony-guide] On the desk, the in box, the out box, the clock and the file cabinet hang on
the wall, and the phone, the name cards, the notebook, the datebook and the calculator stand on the desk
top.[^sony-guide] Two bars stay on every screen: the **name bar** along the top, with the help "?", the scene's
name, the date and the hand that steps back, and the **control bar** along the bottom.[^mactech][^sony-guide]
MacTech lists the control bar's tools from left to right:[^mactech] Desk, Stamper, Magic lamp, Tote bag, Tool
holder, Keyboard, Trash truck. The out box is not among them: it hangs on the desk's wall.[^sony-guide][^ieee]

The Magic Link's screen is **480 × 320** dots, "Black and white 4 level gray scale, reflective FSTN type (no
backlight)", at 100 dots an inch, 115 × 77 mm;[^sony-guide] MacTech gives every communicator "a 480 x 320 LCD
screen with 4 levels of gray".[^mactech] The pack draws it at two points a pixel, **960 × 640** points, in every
device form, with chrome `none`, so every one-pixel rule is two points wide, and paints in **four levels of
grey** only. No source gives the greys' values, so the pack's four are its own, evenly spaced: black, dark
grey, light grey and white. Magic Cap had **no dark mode**; the screen had a manual contrast control and no
backlight,[^sony-guide] so the **dark** appearance is the same screen inverted, white on black, the two middle
greys swapped.

[Select it](../tour.md#choosing-a-pack) with `import MagicCap` (also `GeneralMagic`) or `pack="magic-cap"`. A
`MagicCapScreen` holds the `NameBar` at the top (`SceneName`, a `Text` for the date, the `Destination` with its
pointing hand), the scene in the middle and the `ControlBar` of `Tool`s at the bottom; `.selected()` on a tool
frames it. The scenes are a `Desk` of `DeskObject`s (`.wall()` hangs one on the wall), a `Hallway` of `Door`s
and `Downtown`, a street of `Building`s, each with a `SceneArrow` to walk on. A tool's `Drawer` opens above the
control bar with `Stamp`s or buttons; a `LessonBox` holds a lesson's step with its `StopButton` and
`MagicButton`s. Messages are `PostCard`s and `Window`s of `MessageRow`s; the name card file is `NameCard`s of
`CardField`s with `LetterTabs`; a `ButtonColumn` stands at the right of a card, and `MagicSwitch` is the on and
off switch.

Every shared example is offered in the pack. Pictures and charts are dithered to the four greys, and icons
Magic Cap did not have are shown as their words. The desk, the hallway, downtown, the objects and the tools are
the pack's own drawings: none of General Magic's pictures, icons, logos or fonts is copied. How General Magic
came out of Apple, and what Magic Cap and Telescript were for, is told on the History page
[Handhelds](../history/handhelds.md#general-magic-and-magic-cap).

Magic Cap and General Magic were trademarks of General Magic, Inc., which was wound up in bankruptcy from
December 2002; in 2000 Icras, Inc. named Magic Cap among its own trademarks. No current owner is
known.[^gm-10k][^gm-8k][^icras] No General Magic logo, not its rabbit coming out of a hat, is drawn.

## Where the colours come from

Every colour the pack names, and its source. The User's Guide and MacTech give the screen four levels of grey
and say no more;[^sony-guide][^mactech] the values are the pack's own, the two ends of the scale and two greys
evenly spaced between them.

| Token | Light | Dark | Source |
|---|---|---|---|
| `paper`, `bg`, `surface`, `field-bg` and the other backgrounds | `#ffffff` | `#000000` | the lightest of the four levels;[^sony-guide] dark inverts it |
| `ink`, `fg`, `border`, `accent` and the other inks | `#000000` | `#ffffff` | the darkest of the four levels;[^sony-guide] dark inverts it |
| `lcd-1`, `surface-3`, `accent-soft`, `desktop`, the control bar and the wall | `#aaaaaa` | `#555555` | the light grey, the pack's own value two thirds of the way from black to white |
| `lcd-2`, `fg-2`, `fg-3`, `case`, `silk` | `#555555` | `#aaaaaa` | the dark grey, the pack's own value a third of the way; the case round the screen |
| `silk-ink`, `on-accent`, `hilite-fg` | `#ffffff` | `#000000` | white on the dark grey or on black |

Every named colour (`color-red` to `color-gray`) and chart colour is one of the four greys, and so is
everything else the pack paints, the case included. The font is a stand-in: Magic Cap's own letters are not
copied, and the pack asks for Geneva, Verdana or DejaVu Sans.

## Where the sources differ

**The month the Magic Link shipped.** General Magic's annual report for 1996 says Sony began shipping it in
September 1994, and Motorola the Envoy in December 1994.[^gm-10k] MacTech's article of May 1995, written with
General Magic's staff, says Sony shipped it "last October" and Motorola two months later.[^mactech] Both put the
first device in 1994, the year in the pack's label.


## The desk

The desk, where Magic Cap starts: the clock, the in box, the out box and the file cabinet on the wall, the
phone, the name cards, the notebook, the datebook and the calculator on the desk top, the name bar above with
the date and the hand that walks out to the hallway, and the control bar below. Sony's User's Guide pictures
the desk this way, and tells you to touch the desk at the bottom left to come back to it "at any
time".[^sony-guide] This is the gallery's `magic-cap-desktop` example.

```mockitdown source="true" device="phone" chrome="none" title="The desk" appearance="both"
// The desk of Magic Cap 1.0 (1994), the scene a Sony Magic Link or Motorola Envoy opens on: the name bar along
// the top with the scene's name after the circled question mark, the date, and the hand that walks out to the
// hallway; the clock, the in box, the out box and the file cabinet on the wall, the phone, the name cards, the
// notebook, the datebook and the calculator on the desk top; the control bar of tools along the bottom.
import MagicCap

MagicCapScreen {
  NameBar {
    SceneName("Desk")
    Text("Tuesday, March 14")
    Destination("Hallway")
  }
  Desk {
    DeskObject("Clock", icon: "clock").wall()
    DeskObject("In box", icon: "inbox").wall()
    DeskObject("Out box", icon: "outbox").wall()
    DeskObject("File cabinet", icon: "cabinet").wall()
    DeskObject("Phone", icon: "phone")
    DeskObject("Name cards", icon: "cards")
    DeskObject("Notebook", icon: "notebook")
    DeskObject("Datebook", icon: "datebook")
    DeskObject("Calculator", icon: "calculator")
  }
  ControlBar {
    Tool("Desk", icon: "desk")
    Tool("Stamper", icon: "stamper")
    Tool("Magic lamp", icon: "lamp")
    Tool("Tote bag", icon: "tote")
    Tool("Tool holder", icon: "toolbox")
    Tool("Keyboard", icon: "keys")
    Tool("Trash truck", icon: "truck")
  }
}
```

## Writing a postcard

A postcard being written, its buttons at the right; the stamper is selected in the control bar and its drawer of
stamps is open above it. MacTech describes the stamper as holding "both decorative and functional objects to
drop on other objects".[^mactech] This is the gallery's `magic-cap-running` example; the names and the message
are invented.

```mockitdown source="true" device="phone" chrome="none" title="A postcard and the stamper's drawer" appearance="both"
// Magic Cap 1.0 (1994) writing a postcard: the card full screen under the name bar, its subject in the title, the
// to line and the message on ruled lines, the buttons to send or discard it at the right; the stamper is selected
// in the control bar and its drawer is open above it, with stamps to add to the card.
import MagicCap

MagicCapScreen {
  NameBar {
    SceneName("Postcard")
    Text("to Ben Okafor")
    Destination("Out box")
  }
  HStack {
    PostCard("Lunch on Friday") {
      Text("to: Ben Okafor")
      Text("Can we meet at noon at the corner café?")
      Text("I'll bring the plans. Ana")
    }
    ButtonColumn {
      MagicButton("send")
      MagicButton("change")
      MagicButton("discard")
    }
  }
  Drawer("Stamps") {
    Stamp("Star", icon: "stamps")
    Stamp("Phone", icon: "phone")
    Stamp("Clock", icon: "clock")
    Stamp("Datebook", icon: "datebook")
    Stamp("Building", icon: "building")
  }
  ControlBar {
    Tool("Desk", icon: "desk")
    Tool("Stamper", icon: "stamper").selected()
    Tool("Magic lamp", icon: "lamp")
    Tool("Tote bag", icon: "tote")
    Tool("Tool holder", icon: "toolbox")
    Tool("Keyboard", icon: "keys")
    Tool("Trash truck", icon: "truck")
  }
}
```

## The hallway and a lesson

The hallway, its doors to the library, the controls, the storeroom and the game room, the rooms Sony's User's
Guide lists,[^sony-guide] and an arrow on the floor where it goes on. Over it, a lesson's box at its second step,
with the stop sign, the button to repeat the lesson and the one to go on, as the lessons of the Getting Started
book have them.[^gbg] This is the gallery's `magic-cap-hallway` example.

```mockitdown source="true" device="phone" chrome="none" title="The hallway with a lesson" appearance="both"
// The hallway of Magic Cap 1.0 (1994): its doors in a row, each with its room's name on a sign above it, the arrow
// on the floor that walks on to the rooms beyond; a lesson's box over the scene at its second step, with the stop
// sign, the button to repeat the lesson and the one to go on; the name bar and the control bar as on the desk.
import MagicCap

MagicCapScreen {
  NameBar {
    SceneName("Hallway")
    Text("Tuesday, March 14")
    Destination("Desk")
  }
  Hallway {
    Door("Library")
    Door("Controls")
    Door("Storeroom")
    Door("Game room")
    SceneArrow(icon: "arrow-right")
  }
  LessonBox("Hallway · step 2 of 4") {
    Text("Touch a door to go into its room. Touch the arrow to walk on.")
    HStack {
      StopButton("stop")
      MagicButton("repeat lesson")
      MagicButton("next")
    }
  }
  ControlBar {
    Tool("Desk", icon: "desk")
    Tool("Stamper", icon: "stamper")
    Tool("Magic lamp", icon: "lamp")
    Tool("Tote bag", icon: "tote")
    Tool("Tool holder", icon: "toolbox")
    Tool("Keyboard", icon: "keys")
    Tool("Trash truck", icon: "truck")
  }
}
```

## Downtown, cards and switches

Downtown is a street of buildings; the Magic Link's User's Guide names the AT&T PersonaLink center there, and
the way to America Online.[^sony-guide] The name card file holds a card for each person, with tabs of letters to
find one; a window lists the messages, and a switch turns a setting on or off.

```mockitdown source="true" device="fit" title="Downtown, a name card, a window of messages and a switch"
import MagicCap

VStack(alignment: .leading, spacing: 16) {
  Downtown {
    Building("PersonaLink")
    Building("America Online")
    SceneArrow(icon: "arrow-right")
  }
  .frame(width: 480, height: 240)
  HStack(alignment: .top, spacing: 16) {
    VStack(alignment: .leading, spacing: 8) {
      NameCard("Ana Lima") {
        CardField("phone", text: "555 0142")
        CardField("company", text: "Lima Design")
      }
      LetterTabs { Text("ab"); Text("cd"); Text("ef"); Text("gh"); Text("ij"); Text("kl").selected() }
    }
    .frame(width: 380)
    VStack(alignment: .leading, spacing: 8) {
      Window("In box") {
        MessageRow { Text("Ana Lima"); Text("9:12"); Text("Lunch on Friday") }
        MessageRow { Text("Ben Okafor"); Text("8:40"); Text("The plans") }
      }
      MagicSwitch("sound", isOn: true)
    }
    .frame(width: 420)
  }
}
```

[^gm-10k]: General Magic, Inc., annual report on Form 10-K for the year ended 31 December 1996, filed 31 March 1997: incorporated in California in May 1990; "Sony Corporation ("Sony") began shipping its Magic Cap 1.0-based Magic Link PIC-1000 in September 1994, and its PIC-2000 based on Magic Cap 1.5 in December 1995. Motorola, Inc. ("Motorola") began shipping its Magic Cap 1.0-based Envoy PIC in December 1994"; "Magic Cap and Telescript are registered trademarks of the Company". <https://www.sec.gov/Archives/edgar/data/933524/0000891618-97-001534.txt> (checked 2026-12-20).
[^gm-8k]: General Magic, Inc., current report on Form 8-K, filed 26 September 2003: on 11 December 2002 the company commenced a voluntary case under chapter 11 and has since conducted "an orderly liquidation of its assets and wind-down of its affairs". <https://www.sec.gov/Archives/edgar/data/933524/0000891618-03-004950.txt> (checked 2026-12-20).
[^sony-guide]: "Magic Link User's Guide PIC-1000", Sony, 1994: the overview pictures of the desk (in box, out box, file cabinet, clock, phone, cards, notebook, datebook, calculator), the hallway (Library, Controls, Storeroom, Game room) and Downtown with the AT&T PersonaLink center; "Your Magic Link has a geography modelled on that of the world, with rooms along hallways and buildings along a street", "You enter rooms through doors"; the scene's name and question mark in the top-left corner and the pointing hand in the top-right; the desk at the bottom left; the specifications, "Black and white 4 level gray scale, reflective FSTN type (no backlight)", "480 x 320 dots", "100dpi (0.24mm)", visible area "115 x 77 mm", contrast control "Manual". Magic Cap OS archive, Internet Archive. <https://archive.org/download/magic_cap_os_archive/Documents.zip/Documents%2FSony%20PIC-1000%20PDA%20User%20Guide.pdf> (checked 2026-12-20).
[^mactech]: Richard Clark, Scott Knaster and the staff of General Magic, "Making Magic: A developer's introduction to General Magic and Magic Cap", MacTech, volume 11, number 5 (May 1995): "Last October, the world saw the first examples of that work when Sony shipped the Magic Link™ Personal Intelligent Communicator", "Two months later, Motorola shipped Envoy™"; "a 480 x 320 LCD screen with 4 levels of gray"; the name bar, which "supplies help, shows the date and/or time, and contains the step back hand"; the control bar from left to right: the desk, the stamper, the magic lamp, the tote bag, the tool holder, the keyboard and the trash truck. <https://web.archive.org/web/20260713101001/http://preserve.mactech.com/articles/mactech/Vol.11/11.05/MakingMagic/index.html> (checked 2026-12-20).
[^ieee]: Allison Marsh, "In 1989, General Magic Saw the Future of Smartphones", IEEE Spectrum, 29 December 2021: on the Envoy's desk a telephone, a Rolodex, a notepad and a calendar, behind it a wall clock, in- and out-boxes and a filing cabinet; the hallway and its rooms; the control bar. <https://spectrum.ieee.org/general-magic-motorola-envoy> (checked 2026-12-20).
[^gbg]: "Getting started with Magic Cap", GUIdebook, Marcin Wichary, from the 1995 pre-release edition of Magic Cap for Windows: the lessons' boxes, "Getting Started · step 1 of 3", the "stop" button, "go on", "repeat lesson" and "next". <https://guidebookgallery.org/tutorials/magiccap/> (checked 2026-12-20).
[^icras]: "Using Magic Cap: The User's Guide for the DataRover 840", Magic Cap version 3.1, Icras, Inc., "Copyright ©1998-2000 Icras, Inc. Portions copyright ©1996-1997 General Magic, Inc.": "Icras, the Icras logo, Magic Cap, the Magic Cap logo, and the rabbit-from-a-hat logo are trademarks of Icras, Inc.", "The Magic Cap technology is the property of General Magic, Inc., and is used under license to Icras, Inc.". Internet Archive. <https://archive.org/details/bitsavers_generalMag_17377719> (checked 2026-12-20).
