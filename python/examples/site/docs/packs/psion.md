# Psion Series 3a

The **psion** pack imitates the **Psion Series 3a**, Psion's pocket computer with a keyboard, built on the
company's SIBO hardware and running its EPOC system (later called EPOC16, to tell it from the EPOC32 of the
Series 5). Its User Guide, version 1.0 of July 1993, is "© Copyright Psion PLC 1991-1993",[^ug] and the
system's About screen in GUIdebook's screenshots gives the same years;[^gbg] the pack's label gives the year
1993.

The Series 3a's screen is **480 × 160** pixels, "a 480x160 graphics screen, up to 80 characters by 25
lines", a "High contrast, retardation film LCD",[^ug] and its service manual names the "480 X 160 PIXEL LCD
MODULE".[^sm] The pack draws it at two points a pixel, **960 × 320** points, in every device form, with chrome
`none`, so every one-pixel rule is two points wide. The User Guide tells Series 3 owners that the new screen
"has 480x160 pixels (four times as many as on the Series 3), and has a grey plane (ie displays
black-grey-white)":[^ug] the pack's screen is black ink on the grey of the liquid crystal, with a grey between
them. The Series 3a had **no dark mode** — its owner could only turn the contrast up and down with Psion-> and
Psion-<[^ug] — so the **dark** appearance is the same greys swapped: grey ink on black.

Below the screen, outside the 960 × 320 points, the pack draws the case and **the key row**: "the touchpad of
eight large buttons between the screen and keyboard",[^ug] "8 touch-sensitive buttons for application
selection",[^ug] printed with an icon each, in the order the Series 3a had them:
System, Data, Word, Agenda, Time, World, Calc, Sheet. The icons are the pack's own drawings, not copies of Psion's.

[Select it](../tour.md#choosing-a-pack) with `import Psion` (also `SIBO`, `EPOC16`) or `pack="psion"`. A
`PsionScreen` holds the `SystemScreen` or an application at the left and the `StatusWindow` down the right
edge. The System screen is a row of `AppColumn`s, each an `AppIcon` with the names of its files (`FileName`)
below it, and a `MoreArrow` at the edge when more applications are off the screen; `.running()` sets a running
application, or an open file, in bold, and `.selected()` puts a name in the highlight bar. The status window
shows the application's name, its views (`StatusView`), the `Drives` and the `StatusClock` with the date.
Agenda's day view is a `DayView` of two `DiaryPage`s of `Slot`s; Data's entry a `DataForm` of `DataField`s. An
unpositioned `MenuBar` drops from the top centre with `MenuTitle`s and `MenuItem`s whose `shortcut` letter is
drawn after the Psion key's mark (`.shift()` adds Shift); a `Dialog` holds lines of `ChoiceList`,
`TextEditor`, `NumberEditor` and `DateEditor`, and `DialogButton`s named by their key (`key: "Enter"`,
`"Esc"` or a letter). `InfoMessage` is the short message at the bottom right of the screen.

Every shared example is offered in the pack, in the Series 3a's own forms; the admin console is drawn in a
shorter layout that fits the low screen. Pictures and charts are dithered to the three greys, and icons the
Series 3a did not have are shown as their words. How Psion made its organisers and its handhelds, before the
Newton and Palm, is told on the History page [Handhelds](../history/handhelds.md#psion-and-the-series-3).

Psion and Series 3a were trademarks of Psion PLC, which Motorola Solutions acquired in 2012.[^ug][^moto] No
Psion logo is drawn.

## Where the colours come from

Every colour the pack names, and its source. GUIdebook's screenshots of the Series 3a, 480 × 160 each, are
drawn in two colours only, a grey `#b2b2b2` for the screen and `#000000` for the ink;[^gbg] the User Guide says
the screen had a grey plane between them,[^ug] which no screenshot shows, so its grey is the pack's own choice.

| Token | Light | Dark | Source |
|---|---|---|---|
| `paper`, `bg`, `surface` and the other backgrounds | `#b2b2b2` | `#000000` | the screen's grey in the screenshots;[^gbg] dark swaps it with the ink |
| `ink`, `fg`, `border` and the other inks | `#000000` | `#b2b2b2` | the ink in the screenshots;[^gbg] dark swaps it with the screen |
| `lcd-1`, `fg-2` and the other greys (charts, colours, code) | `#595959` | `#595959` | the grey plane the User Guide describes;[^ug] its value is the pack's own, halfway between the ink and the screen |
| `case`, `silk` | `#595959` | `#595959` | the case round the screen and below it, drawn in the screen's middle grey so that the pack paints only the three greys of the screen |
| `silk-ink` | `#b2b2b2` | `#b2b2b2` | the icons printed on the key row, in the screen's light grey |

Every named colour (`color-red` to `color-gray`) and chart colour is one of the three greys of the screen, and so
is everything else the pack paints, the case and the key row included.
The font is a stand-in: the Series 3a's own bitmap letters are not copied, and the pack asks for Geneva, Verdana
or DejaVu Sans.

## The System screen

The System screen: the built-in applications side by side, each icon with its name below and its files under
it, Agenda running and its file in bold, the highlight bar on a Word file, an arrow at the right edge for the
applications beyond, and the status window with the drives and the clock. GUIdebook describes the screen this
way: running applications in bold, the files of each listed below it, an open file "promoted to first row and
presented in bold".[^gbg] This is the gallery's `psion-desktop` example.

```mockitdown source="true" device="phone" chrome="none" title="The System screen" appearance="both"
// The System screen of the Psion Series 3a (1993): the built-in applications side by side, each icon with its name
// below and its files listed under it, Agenda running and its file Diary open in bold, the highlight bar on the
// Word file Letter, an arrow at the right edge for the applications beyond, and the status window down the right
// with the System's name, the drives A and B, the clock and the date.
import Psion

PsionScreen {
  SystemScreen {
    AppColumn {
      AppIcon("Data", icon: "data")
      FileName("Data")
      FileName("Clients")
    }
    AppColumn {
      AppIcon("Word", icon: "word")
      FileName("Letter").selected()
      FileName("Minutes")
      FileName("Notes")
    }
    AppColumn {
      AppIcon("Agenda", icon: "agenda").running()
      FileName("Diary").running()
    }
    AppColumn {
      AppIcon("Time", icon: "time")
    }
    AppColumn {
      AppIcon("World", icon: "world")
    }
    AppColumn {
      AppIcon("Calc", icon: "calc")
    }
    MoreArrow(icon: "arrow-right")
  }
  StatusWindow {
    Text("System")
    Drives()
    StatusClock("Tue 14 Mar")
  }
}
```

## Agenda running

Agenda's day view full screen: two pages of the diary bound by rings, the status window with Agenda's views,
and the menu bar dropped from the top centre with the Edit menu open, each item's shortcut after the Psion
key's mark. On the Series 3a the Menu key drops the bar of menu titles, and Psion with a letter runs a command
without it.[^ug] This is the gallery's `psion-running` example.

```mockitdown source="true" device="phone" chrome="none" title="Agenda's day view with the Edit menu" appearance="both"
// Agenda on the Psion Series 3a, its day view open full screen: two pages of the diary bound by rings, Tuesday's
// hours down the left page with their entries, Wednesday's on the right, the status window with Agenda's views and
// the day marked, and the menu bar dropped from the top centre with the Edit menu open, each item's Psion-key
// shortcut at its right.
import Psion

PsionScreen {
  DayView {
    DiaryPage("Tue 14 Mar 1995") {
      Slot { Text("9"); Text("Sales meeting, room 2") }
      Slot { Text("11"); Text("Call Ana about the order") }
      Slot { Text("13"); Text("Lunch with Ben") }
      Slot { Text("16"); Text("Dentist") }
    }
    DiaryPage("Wed 15 Mar 1995") {
      Slot { Text("10"); Text("Train to Leeds") }
      Slot { Text("14"); Text("Plant visit") }
      Slot { Text("18"); Text("Back home") }
    }
  }
  StatusWindow {
    Text("Agenda")
    StatusView("Day").selected()
    StatusView("Week")
    StatusView("Year")
    StatusView("To-do")
    StatusClock("Tue 14 Mar")
  }
  MenuBar {
    MenuTitle("File")
    MenuTitle("Edit", open: true) {
      MenuItem("Insert entry", shortcut: "I")
      MenuItem("Copy entry", shortcut: "C")
      MenuItem("Cut entry", shortcut: "X")
      MenuItem("Bring text", shortcut: "B").shift()
      MenuItem("Find", shortcut: "F").selected()
    }
    MenuTitle("View")
    MenuTitle("Tidy")
  }
}
```

## Data

Data adding a record to a card index: the fields in a rounded frame with their labels in bold, set to the
right, and the prompt to press Tab to save the entry. This is the gallery's `psion-data` example; the name and
the figures are invented.

```mockitdown source="true" device="phone" chrome="none" title="Adding an entry in Data" appearance="both"
// Data on the Psion Series 3a adding a record to a card index of clients: the fields in a rounded frame, their
// labels bold and set to the right, the cursor in Phone, and the prompt "Press Tab to save entry" below; the status
// window shows the file's name, the drives and the clock. Every name and number is invented.
import Psion

PsionScreen {
  VStack(spacing: 6) {
    DataForm {
      DataField("Name", text: "Dana Park")
      DataField("Company", text: "Harbour Tools Ltd")
      DataField("Phone", text: "0171 555 0142").selected()
      DataField("Address", text: "12 Quay Street, Bristol")
      DataField("Notes", text: "Order of 40 sets due in May")
    }
    HStack(spacing: 6) {
      Text("Press")
      Kbd("Tab")
      Text("to save entry")
    }
  }
  StatusWindow {
    Text("Clients")
    Drives()
    StatusClock("Tue 14 Mar")
  }
}
```

## Dialogs and controls

A dialog is a double-framed box with its title over a rule; each line is a prompt and its value, the line
being edited in the highlight bar, a choice list between the marks of the left and right arrow keys that change
it.[^gbg] The buttons name the keys that act.

```mockitdown source="true" device="fit" title="A dialog, an information message and the menus"
import Psion

HStack(alignment: .top, spacing: 16) {
  Dialog("Set font") {
    ChoiceList("Font", value: "Swiss").selected()
    NumberEditor("Size", text: "12")
    ChoiceList("Style", value: "Bold")
    TextEditor("Name", text: "Letter")
    HStack { DialogButton("Cancel", key: "Esc"); DialogButton("Set", key: "Enter") }
  }
  .frame(width: 420)
  VStack(alignment: .leading, spacing: 8) {
    InfoMessage("\"Letter\" saved")
    StatusWindow {
      Text("Word")
      Drives()
      StatusClock("Tue 14")
    }
  }
}
```

[^ug]: "Psion Series 3a User Guide", Psion PLC, v1.0 July 1993, part no. 6103-0044-01, "© Copyright Psion PLC 1991-1993": Appendix B, Specification: "Screen: 480x160 graphics screen, up to 80 characters by 25 lines. High contrast, retardation film LCD", "8 touch-sensitive buttons for application selection"; Appendix C, For Series 3 users: "480x160 pixels (four times as many as on the Series 3), and has a grey plane (ie displays black-grey-white)"; the application button pad, "the touchpad of eight large buttons between the screen and keyboard"; the contrast keys Psion-> and Psion-<; "Psion and the Psion logo are registered trademarks, and Psion Series 3a, Series 3, SSD and Solid State Disk are trademarks of Psion PLC". Internet Archive. <https://archive.org/details/series-3a-user-guide-1993> (checked 2026-12-17).
[^sm]: "Psion Series 3a Service Manual", Psion PLC, version 1.0, June 1996, part no. 6103-0114-01: the block diagram's "480 X 160 PIXEL LCD MODULE". Internet Archive. <https://archive.org/details/series-3a-service-manual> (checked 2026-12-17).
[^gbg]: "Sibo/Psion Series 3a", GUIdebook screenshots, Marcin Wichary: the System screen ("currently running applications are presented in bold typeface", an open file "promoted to first row and presented in bold"), Word, Calc, Agenda, Time, Data, the font and open-file dialogs, and the About screen, "Copyright © Psion PLC 1991-1993"; each screenshot 480 × 160 in the grey `#b2b2b2` and black. <https://guidebookgallery.org/screenshots/sibo3a> (checked 2026-12-17).
[^moto]: Jon Fingas, "Motorola buys Psion for $200 million", Engadget, 15 June 2012: Motorola Solutions acquires Psion. <https://www.engadget.com/2012-06-15-motorola-buys-psion-for-200-million.html> (checked 2026-12-17).
