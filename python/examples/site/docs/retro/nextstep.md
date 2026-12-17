# NeXTSTEP

The **nextstep** pack imitates the greyscale **NeXTSTEP 3.x** (1992–1995) of the MegaPixel display, the
classic look of the Application Kit and the Workspace Manager that NeXT shipped from NeXTSTEP 1.0 (1989)
through 3.3. The colour release that followed, OPENSTEP 4.2 for Mach, has a pack of its own,
[**openstep**](openstep.md), with the same frames and controls and its icons, pictures and documents in
colour. Everything is drawn in the **two-bit greyscale** of the original MegaPixel display — black, dark grey
`#555`, light grey `#AAA` and white: windows have a one-pixel black frame, a **black title bar when
key** (dark grey when main, light grey otherwise) with the **miniaturize button at the left** and the
**close button at the right**, and a **resize bar** along the bottom. Applications have no menu bar:
the main menu is a **vertical column of cells** at the top-left of the screen, submenus open beside it
(cells with an arrow) and can be **torn off** to stay on screen with their own close button; keyboard
equivalents appear at the right of the cells. Push buttons are bevelled cells, the default one shows
the **return glyph**; highlighted cells turn white. **Scrollers sit on the left** with both arrows at
the bottom. The Workspace Manager's File Viewer has the **shelf**, the icon path and the multi-column
**browser**; the **Dock** of 64-pixel tiles stands at the right edge of the screen. Type is Helvetica
12 (`Helvetica`, `"Helvetica Neue"`, Arial) with Helvetica Bold for titles.

How NeXT built its interface on Unix and Display PostScript is told on the History page [Personal
computers](../history/personal-computers.md#nextstep).

[Select it](../tour.md#choosing-a-pack) with `import NeXTSTEP` (also `AppKitNeXT`) or `pack="nextstep"`. The default
device is a 640 × 480 window drawn by the `window` chrome (`window="main"` or `window="inactive"` on
the fence greys its title bar); `device="screen"` gives the 1120 × 832 MegaPixel screen for a
`Workspace` holding windows, menus and the Dock placed with `.position(x:y:)`. Elements use the
Application Kit class names — `Window` (`.variant(.key | .main | .inactive)`), `Panel`, `Menu`,
`TornOffMenu`, `MenuItem`, `SubmenuItem`, `Button`, `ReturnButton`, `ImageButton`, `Switch`,
`RadioButton`, `RadioMatrix`, `TextField`, `SecureTextField`, `Form` / `FormCell`, `TextView`,
`PopUpList`, `PullDownList`, `Slider`, `ColorWell`, `ScrollView`, `Box`, `SplitView`, `NXBrowser` /
`BrowserColumn` / `BrowserCell` / `BrowserLeaf`, `TableView`, `Ruler` and `AlertPanel` (OPENSTEP
`NS…` names are accepted too) — plus the Workspace's `Shelf`, `PathView`, `FileIcon`, `Dock`,
`DockTile` (`.variant(.idle)` for a docked application that is not running), `MiniWindow` and Lotus
Improv's `CategoryTile`. The pack draws the Workspace's own icons (`"folder"`, `"document"`,
`"application"`, `"home"`, `"computer"`, `"recycler"`, `"mail"`, `"edit"`, `"terminal"`, `"preferences"`,
`"librarian"`, `"improv"`, Mail's `"deleteSign"`, `"reply"`, `"compose"`, `"mailboxes"` and `"find"` …);
other icons are written as their words. The Dock is topped by the **NeXT logo**, the cube with its
lettering, drawn from SVG in the pack's stylesheet (`DockTile(icon: "Workspace")`). Everything stays in
the four greys: shared examples are drawn as NeXTSTEP could show them, pictures dithered to the greys, a
segmented control as a radio matrix, a switch as a check box and a toast as a panel in the middle of the
screen. NeXT had no dark mode: `appearance: dark` turns the greys round, white text on dark grey cells
over a black workspace, the key window's title bar white. The applications in the examples are the
period's own (Mail, Edit, Lotus Improv); every document and person is invented.

## The Workspace Manager

The whole MegaPixel screen as NeXTSTEP 3.3 starts: the Workspace menu at the top-left corner, the key
**File Viewer** with its shelf, the space left on the disk, the icon path and the browser, and the Dock
down the right edge, the NeXT logo on its first tile and the Recycler at its foot. A docked application
that is not running shows the ellipsis on its tile.

```mockitdown pack="nextstep" device="screen" chrome="none" title="Workspace Manager" source="true" appearance="both"
Workspace {
  Menu("Workspace") {
    SubmenuItem("Info")
    SubmenuItem("File")
    SubmenuItem("Edit")
    SubmenuItem("Disk")
    SubmenuItem("View")
    SubmenuItem("Tools")
    SubmenuItem("Windows")
    SubmenuItem("Services")
    MenuItem("Hide", shortcut: "h")
    MenuItem("Log Out", shortcut: "q")
  }
  .frame(width: 112)
  .position(x: 56, y: 122.5)

  Window("File Viewer") {
    Shelf {
      FileIcon("rowan", icon: "home")
      FileIcon("NextApps", icon: "folder")
      FileIcon("Survey", icon: "folder")
      FileIcon("Mailboxes", icon: "folder")
    }
    Text("1486MB available on hard disk").font(.caption).padding(.horizontal, 8)
    PathView {
      FileIcon("/", icon: "computer")
      FileIcon("rowan", icon: "home").selected()
    }
    NXBrowser {
      BrowserColumn {
        BrowserCell("rowan").selected()
        BrowserCell("Net")
        BrowserCell("NextAdmin")
        BrowserCell("NextApps")
        BrowserCell("NextDeveloper")
        BrowserCell("NextLibrary")
      }
      BrowserColumn {
        BrowserCell("Apps")
        BrowserCell("Library")
        BrowserCell("Mailboxes")
        BrowserCell("Survey")
        BrowserLeaf("north-quay.rtf")
      }
      BrowserColumn {
        BrowserLeaf("")
      }
    }
    .padding(6)
    .frame(maxHeight: .infinity)
  }
  .frame(width: 600, height: 440)
  .position(x: 600, y: 470)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Preferences", icon: "Preferences")
    DockTile("Mail", icon: "Mail").variant(.idle)
    DockTile("Edit", icon: "Edit").variant(.idle)
    DockTile("Librarian", icon: "Librarian").variant(.idle)
    DockTile("Terminal", icon: "Terminal").variant(.idle)
    DockTile("Improv", icon: "Improv").variant(.idle)
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 832)
  .position(x: 1088, y: 416)
}
```

## Applications running

Mail is active: its menu replaces the Workspace menu at the top-left corner, its **Message** submenu was
torn off and stays on screen, and its mailbox window is key in front of Edit's inactive document, whose
ruler and text sit below a light grey title bar. Two windows lie miniaturized at the bottom left, and the
Dock's Mail and Edit tiles have lost their ellipsis.

```mockitdown pack="nextstep" device="screen" chrome="none" title="Mail and Edit" source="true" appearance="both"
Workspace {
  Menu("Mail") {
    SubmenuItem("Info")
    SubmenuItem("Edit")
    SubmenuItem("Format")
    SubmenuItem("Mailbox")
    SubmenuItem("Message")
    SubmenuItem("Compose")
    SubmenuItem("Windows")
    MenuItem("Print...", shortcut: "p")
    SubmenuItem("Services")
    MenuItem("Hide", shortcut: "h")
    MenuItem("Quit", shortcut: "q")
  }
  .frame(width: 112)
  .position(x: 56, y: 133.5)

  TornOffMenu("Message") {
    MenuItem("Next", shortcut: "N")
    MenuItem("Previous", shortcut: "P")
    MenuItem("Reply", shortcut: "r")
    MenuItem("Reply All", shortcut: "R")
    MenuItem("Forward")
    MenuItem("Delete", shortcut: "d")
    MenuItem("Undelete", shortcut: "u")
  }
  .frame(width: 130)
  .position(x: 65, y: 470)

  Window("north-quay.rtf — ~/Survey") {
    Ruler {
      PopUpList(items: ["Helvetica"], selection: "Helvetica").frame(width: 100)
      PopUpList(items: ["12"], selection: "12").frame(width: 46)
      Spacer()
    }
    TextView(text: "North quay, survey notes\n\nThe east bollards were repainted in March; three of them have already lost their caps. The tide gauge reads 4 cm high against the benchmark on the harbour office wall.\n\nTo do before the spring meeting:\n  -  photograph the slipway at low water\n  -  ask Ines for the 1987 drawings", rows: 12)
      .frame(maxHeight: .infinity)
  }
  .variant(.inactive)
  .frame(width: 500, height: 380)
  .position(x: 420, y: 230)

  Window("Active.mbox — ~/Mailboxes") {
    ButtonRow {
      VStack(spacing: 2) {
        IconButton(icon: "Previous")
        IconButton(icon: "Next")
      }
      ImageButton("Delete", icon: "Delete")
      ImageButton("Reply", icon: "Reply")
      ImageButton("Compose", icon: "Compose")
      ImageButton("Mailboxes", icon: "Mailboxes")
      ImageButton("Find", icon: "Find")
      Spacer()
      Text("24 messages, 3 unread").font(.caption)
    }
    SplitView {
      TableView(columns: ["", "Date", "From", "Subject", "Size"]) {
        TableRow { Text("•"); Text("Nov 24"); Text("Ines Valdour"); Text("1987 harbour drawings"); Text("48K") }.selected()
        TableRow { Text("•"); Text("Nov 24"); Text("Tomas Brecht"); Text("Re: crane rail gauge"); Text("2K") }
        TableRow { Text("•"); Text("Nov 23"); Text("Harbour Office"); Text("Spring meeting agenda"); Text("6K") }
        TableRow { Text(""); Text("Nov 21"); Text("Ada Pellworm"); Text("Tide table corrections"); Text("3K") }
        TableRow { Text(""); Text("Nov 20"); Text("Rowan Castell"); Text("Slipway photographs"); Text("212K") }
      }
      .frame(height: 118)
      Divider()
      TextView(text: "Date: Tue, 24 Nov 92 09:12:40 GMT\nFrom: Ines Valdour\nTo: Rowan Castell\nSubject: 1987 harbour drawings\n\nRowan,\n\nI found the folder with the 1987 drawings of the north quay in the basement archive. They show the old crane rail at 1.43 m, so your measurement fits.\n\nSee you Monday at the quay.\nInes", rows: 14)
        .frame(maxHeight: .infinity)
    }
    .frame(maxHeight: .infinity)
  }
  .frame(width: 580, height: 560)
  .position(x: 650, y: 470)

  MiniWindow("notes.rtf", icon: "Edit").position(x: 32, y: 800)
  MiniWindow("Survey", icon: "folder").position(x: 96, y: 800)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Preferences", icon: "Preferences")
    DockTile("Mail", icon: "Mail")
    DockTile("Edit", icon: "Edit")
    DockTile("Librarian", icon: "Librarian").variant(.idle)
    DockTile("Terminal", icon: "Terminal").variant(.idle)
    DockTile("Improv", icon: "Improv").variant(.idle)
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 832)
  .position(x: 1088, y: 416)
}
```

## Lotus Improv

Lotus Improv, the spreadsheet that first shipped on NeXTSTEP: its worksheet names rows and columns by
the items of categories, whose **tiles** sit above the grid and are dragged to pivot it, and its
formulas are written in words in the pane below. A chart of the plan stands beside it.

```mockitdown pack="nextstep" device="screen" chrome="none" title="Lotus Improv"
Workspace {
  Menu("Improv") {
    SubmenuItem("Info")
    SubmenuItem("Document")
    SubmenuItem("Edit")
    SubmenuItem("Create")
    SubmenuItem("Worksheet")
    SubmenuItem("Format")
    SubmenuItem("Tools")
    SubmenuItem("Windows")
    MenuItem("Print...", shortcut: "p")
    SubmenuItem("Services")
    MenuItem("Hide", shortcut: "h")
    MenuItem("Quit", shortcut: "q")
  }
  .frame(width: 112)
  .position(x: 56, y: 144.5)

  Window("Sales Plan: Chart") {
    Chart(kind: .bar, values: [412, 455, 380, 520])
      .padding(12)
      .frame(maxHeight: .infinity)
  }
  .variant(.inactive)
  .frame(width: 400, height: 300)
  .position(x: 330, y: 640)

  Window("Sales Plan: Worksheet") {
    HStack(spacing: 6) {
      CategoryTile("Product")
      Spacer()
      CategoryTile("Year")
      CategoryTile("Quarter")
    }
    .padding(8)
    TableView(columns: ["Product", "Q1 1993", "Q2 1993", "Q3 1993", "Q4 1993", "Year Total"]) {
      TableRow { Text("Buoys"); Text("124"); Text("131"); Text("118"); Text("152"); Text("525") }
      TableRow { Text("Moorings"); Text("88"); Text("95"); Text("79"); Text("110"); Text("372") }
      TableRow { Text("Fenders"); Text("143"); Text("160"); Text("121"); Text("171"); Text("595") }
      TableRow { Text("Chains"); Text("57"); Text("69"); Text("62"); Text("87"); Text("275") }.selected()
      TableRow { Text("Total"); Text("412"); Text("455"); Text("380"); Text("520"); Text("1767") }
    }
    .frame(maxHeight: .infinity)
    Divider()
    VStack(alignment: .leading, spacing: 2) {
      Text("Formulas").bold()
      Text("1  Total = groupsum(Product)").font(.system(size: 11, design: .monospaced))
      Text("2  Year Total = groupsum(Quarter)").font(.system(size: 11, design: .monospaced))
    }
    .padding(8)
  }
  .frame(width: 620, height: 400)
  .position(x: 640, y: 280)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Preferences", icon: "Preferences")
    DockTile("Mail", icon: "Mail").variant(.idle)
    DockTile("Edit", icon: "Edit").variant(.idle)
    DockTile("Librarian", icon: "Librarian").variant(.idle)
    DockTile("Terminal", icon: "Terminal").variant(.idle)
    DockTile("Improv", icon: "Improv")
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 832)
  .position(x: 1088, y: 416)
}
```

## Menus: the main menu, an attached submenu and a torn-off one

An application's main menu is a column of cells. **Edit** is open beside it, its cell highlighted;
the **Format** submenu was torn off earlier and keeps its own title bar with a close button. Keyboard
equivalents are the Command-key letters at the right of the cells.

```mockitdown pack="nextstep" chrome="none" width="560" height="360" title="Menus" source="true" appearance="both"
Workspace {
  Menu("Scribe") {
    SubmenuItem("Info")
    SubmenuItem("Document")
    SubmenuItem("Edit").selected()
    SubmenuItem("Format")
    SubmenuItem("Utilities")
    SubmenuItem("Windows")
    MenuItem("Print...", shortcut: "p")
    SubmenuItem("Services")
    MenuItem("Hide", shortcut: "h")
    MenuItem("Quit", shortcut: "q")
  }
  .position(x: 64, y: 140)

  Menu("Edit") {
    MenuItem("Cut", shortcut: "x")
    MenuItem("Copy", shortcut: "c").selected()
    MenuItem("Paste", shortcut: "v")
    MenuItem("Paste Font").disabled()
    MenuItem("Delete")
    MenuItem("Select All", shortcut: "a")
    SubmenuItem("Find")
    SubmenuItem("Spelling")
  }
  .position(x: 176, y: 118)

  TornOffMenu("Format") {
    SubmenuItem("Font")
    SubmenuItem("Text")
    MenuItem("Page Layout...", shortcut: "P")
    MenuItem("Show Ruler")
    MenuItem("Copy Ruler")
    MenuItem("Paste Ruler")
  }
  .position(x: 440, y: 110)
}
```

## Preferences

An invented Preferences application: the row of section buttons at the top (Mouse pressed), then
`Box`es holding `Slider`s, a `RadioMatrix`, `Switch`es, a `PopUpList`, a `ColorWell` and a `Form`.
The `SettingRow` component lines titles up on the right.

```mockitdown pack="nextstep" title="Preferences" width="560" height="470" appearance="both" source="true"
import "nextstep/workspace"

VStack(alignment: .stretch, spacing: 0) {
  ButtonRow {
    ImageButton("Localization", icon: "Localization")
    ImageButton("Time", icon: "Time")
    ImageButton("Password", icon: "Password")
    ImageButton("Display", icon: "Display")
    ImageButton("Keyboard", icon: "Keyboard")
    ImageButton("Mouse", icon: "Mouse").selected()
    ImageButton("Sound", icon: "Sound")
    ImageButton("Menu", icon: "Menu")
  }
  HStack(alignment: .top, spacing: 12) {
    VStack(alignment: .stretch, spacing: 12) {
      Box("Mouse") {
        Slider("Double-click delay", value: 0.4, ticks: 6)
        Slider("Acceleration", value: 0.7, ticks: 6)
        RadioMatrix("Handedness", items: ["Right-handed", "Left-handed"], selection: "Right-handed")
      }
      Box("Options") {
        Switch("Highlight on mouse-down", checked: true)
        Switch("Hide the Dock when inactive")
        Switch("Auto-launch Mail", checked: true)
      }
    }
    .frame(maxWidth: .infinity)
    VStack(alignment: .stretch, spacing: 12) {
      Box("Appearance") {
        SettingRow(label: "Window title:") {
          PopUpList(items: ["Helvetica 12", "Helvetica 14", "Times 12"], selection: "Helvetica 12")
        }
        SettingRow(label: "Selection:") {
          ColorWell(.white)
        }
      }
      Box("Owner") {
        Form {
          FormCell("Name:", text: "Rowan Castell")
          FormCell("Host:", text: "harbour")
          FormCell("Mail:", text: "rowan@harbour").state(.focused)
        }
      }
    }
    .frame(width: 240)
  }
  .padding(12)
  Spacer()
  HStack(spacing: 8) {
    Spacer()
    Button("Revert")
    ReturnButton("Set")
  }
  .padding(10)
}
```

## Edit: a text window with the ruler

The `Ruler` above a `TextView`: font and alignment controls over the tick-marked strip, and the text
page with its scroller on the left. The window is main but not key (`window="main"`), so its title bar
is dark grey.

```mockitdown pack="nextstep" title="north-quay.rtf — ~/Survey" width="640" height="440" window="main" appearance="both"
VStack(alignment: .stretch, spacing: 0) {
  Ruler {
    PopUpList(items: ["Helvetica"], selection: "Helvetica").frame(width: 110)
    PopUpList(items: ["12"], selection: "12").frame(width: 50)
    Divider()
    Button(icon: "line.3.horizontal").selected()
    Button(icon: "list.bullet")
    Button(icon: "line.3.horizontal.decrease")
    Divider()
    Text("Spacing")
    Button("1")
    Button("1½")
    Spacer()
  }
  TextView(text: "North quay, survey notes\n\nThe east bollards were repainted in March; three of them have already lost their caps. The tide gauge reads 4 cm high against the benchmark on the harbour office wall.\n\nTo do before the spring meeting:\n  •  photograph the slipway at low water\n  •  ask Ines for the 1987 drawings\n  •  measure the crane rail gauge again", rows: 14)
    .frame(maxHeight: .infinity)
}
```

## Mail

A Mail-like viewer: the button row (Compose, Reply, Forward, Deliver, Delete), the message list as a
`TableView` built from the `MailRow` component, the dimpled `SplitView` divider and the selected
message below.

```mockitdown pack="nextstep" title="Mailbox — ~/Mailboxes/Active.mbox" width="700" height="520" source="true"
import "nextstep/workspace"

VStack(alignment: .stretch, spacing: 0) {
  ButtonRow {
    ImageButton("Compose", icon: "Compose")
    ImageButton("Reply", icon: "Reply")
    ImageButton("Forward", icon: "Forward")
    ImageButton("Deliver", icon: "Deliver")
    ImageButton("Delete", icon: "Delete")
    Spacer()
    VStack(spacing: 2) {
      Text("24 messages, 3 unread").font(.caption)
      HStack(spacing: 2) {
        IconButton(icon: "Previous")
        IconButton(icon: "Next")
      }
    }
  }
  SplitView {
    TableView(columns: ["", "From", "Subject", "Date", "Size"]) {
      MailRow(from: "Ines Valdour", subject: "1987 harbour drawings", date: "Nov 24", size: "48K", unread: true, selected: true)
      MailRow(from: "Tomas Brecht", subject: "Re: crane rail gauge", date: "Nov 24", unread: true)
      MailRow(from: "Harbour Office", subject: "Spring meeting agenda", date: "Nov 23", size: "6K", unread: true)
      MailRow(from: "Ada Pellworm", subject: "Tide table corrections", date: "Nov 21", size: "3K")
      MailRow(from: "Rowan Castell", subject: "Slipway photographs", date: "Nov 20", size: "212K")
      MailRow(from: "Library", subject: "Overdue: Coastal Structures", date: "Nov 18", size: "1K")
    }
    .frame(height: 150)
    Divider()
    TextView(text: "From: Ines Valdour\nTo: Rowan Castell\nSubject: 1987 harbour drawings\n\nRowan,\n\nI found the folder with the 1987 drawings of the north quay in the basement archive. They show the old crane rail at 1.43 m, so your measurement fits. I scanned the two sheets and attached them.\n\nSee you Monday at the quay.\nInes", rows: 12)
      .frame(maxHeight: .infinity)
  }
  .frame(maxHeight: .infinity)
}
```

## Interface Builder: palette and inspector

An Interface-Builder-like session on the screen: the window being designed, the **Palettes** panel
with sample controls in `PaletteCell` components, and the **Inspector** with its `PullDownList` of
sections, a `Form`, `Switch`es and a `RadioMatrix`.

```mockitdown pack="nextstep" chrome="none" width="1000" height="700" title="Interface Builder"
import "nextstep/workspace"

Workspace {
  Menu("Builder") {
    SubmenuItem("Info")
    SubmenuItem("Document")
    SubmenuItem("Edit")
    SubmenuItem("Format")
    SubmenuItem("Layout")
    SubmenuItem("Tools").selected()
    SubmenuItem("Windows")
    MenuItem("Hide", shortcut: "h")
    MenuItem("Quit", shortcut: "q")
  }
  .position(x: 60, y: 120)

  Window("Tide Calculator") {
    VStack(alignment: .stretch, spacing: 10) {
      Form {
        FormCell("Harbour:", text: "North quay")
        FormCell("Date:", text: "Nov 24")
      }
      Slider("Datum offset", value: 0.3)
      HStack {
        Spacer()
        Button("Clear")
        ReturnButton("Compute")
      }
    }
    .padding(12)
  }
  .variant(.main)
  .frame(width: 300, height: 190)
  .position(x: 290, y: 480)

  Panel("Palettes") {
    VStack(alignment: .stretch, spacing: 0) {
      ButtonRow {
        IconButton(icon: "square.grid.2x2").selected()
        IconButton(icon: "doc")
        IconButton(icon: "list.bullet")
        IconButton(icon: "photo")
      }
      Grid(columns: 2, spacing: 12) {
        PaletteCell(caption: "Button") { Button("Button") }
        PaletteCell(caption: "Switch") { Switch("Switch", checked: true) }
        PaletteCell(caption: "Radio") { RadioButton("Radio", checked: true) }
        PaletteCell(caption: "Slider") { Slider(value: 0.5).frame(width: 80) }
        PaletteCell(caption: "TextField") { TextField(text: "Text").frame(width: 80) }
        PaletteCell(caption: "ColorWell") { ColorWell(.gray) }
      }
      .padding(10)
    }
  }
  .frame(width: 230, height: 300)
  .position(x: 590, y: 200)

  Panel("Inspector") {
    VStack(alignment: .stretch, spacing: 10) {
      PullDownList(items: ["Attributes", "Connections", "Size", "Help"], selection: "Attributes")
      Box("Button") {
        Form {
          FormCell("Title:", text: "Compute")
          FormCell("Alt. Title:")
          FormCell("Key:", text: "↵")
        }
        RadioMatrix(items: ["Momentary Push", "Toggle", "Momentary Light"], selection: "Momentary Push")
      }
      Box("Options") {
        Switch("Bordered", checked: true)
        Switch("Enabled", checked: true)
        Switch("Transparent")
      }
      HStack {
        Spacer()
        Button("Revert")
        ReturnButton("OK")
      }
    }
    .padding(8)
  }
  .variant(.panelInactive)
  .frame(width: 250, height: 400)
  .position(x: 850, y: 420)
}
```

## An alert panel

Closing an edited document asks for confirmation in an `AlertPanel`: the application icon, the bold
title, the message, and the buttons with the default one at the right showing the return glyph.

```mockitdown pack="nextstep" title="north-quay.rtf — ~/Survey" width="560" height="340" window="inactive" source="true" appearance="both"
VStack(alignment: .stretch, spacing: 0) {
  TextView(text: "North quay, survey notes\n\nThe east bollards were repainted in March.", rows: 10)
    .frame(maxHeight: .infinity)
}

AlertPanel("Close", icon: "Edit",
           message: "Save changes to north-quay.rtf?",
           buttons: ["Don't Save", "Cancel", "Save"], primary: "Save")
```

## The Dock and miniwindows

A closer look at the Dock beside a Terminal window: running applications show their plain tile,
docked ones that are not running carry the ellipsis, and miniaturized windows lie on the Workspace
background as tiles with a title strip.

```mockitdown pack="nextstep" chrome="none" width="720" height="700" title="Dock" appearance="both"
import "nextstep/workspace"

Workspace {
  Window("Terminal — /Users/rowan") {
    Terminal("""
    harbour> cd Survey
    harbour> ls
    Charts/          north-quay.rtf   tides.data
    Photos/          notes.rtf
    harbour> wc -l tides.data
         365 tides.data
    harbour>
    """)
    .frame(maxHeight: .infinity)
  }
  .frame(width: 470, height: 300)
  .position(x: 290, y: 200)

  MiniWindow("notes.rtf", icon: "Edit").position(x: 50, y: 660)
  MiniWindow("Active", icon: "Mail").position(x: 120, y: 660)
  MiniWindow("Inspector", icon: "InterfaceBuilder").position(x: 190, y: 660)

  StandardDock()
    .frame(height: 700)
    .position(x: 688, y: 350)
}
```
