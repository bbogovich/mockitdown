# Lisa Office System

The **lisa** pack imitates the **Apple Lisa** and its **Office System** (1983 – 1985), the desktop the
Macintosh was distilled from. Like the Mac it is drawn in one bit — black and white, nothing else — on a
720 × 364 screen, but it looks its own way: a lighter system font in the menus and dialogs, white window
title bars with the window's small icon at the left and, in the active window, the title reversed in a
black box between stripes that thicken towards it, no close or zoom box, solid scroll arrows and a white
"elevator", dialog and alert boxes with a single thick border, heavy rounded buttons, check boxes that
fill in black, typing fields drawn as an underline, a 50 % grey desktop with its icons along the bottom,
and the document-centred desktop where you tear a new document off a **stationery pad** instead of
launching an application. An opened document or disk stays on the desktop as a **white silhouette**. The
Lisa's menu bar has no Apple menu; the **Apple logo** appears where the Lisa drew it, as the Apple key of
a command's shortcut and in LisaCalc's status panel (`Image(systemName: "apple.logo")`). The fonts fall
back the same way as the Macintosh pack (`ChicagoFLF`, `Chicago`, `Charcoal`, `Geneva`, then a
sans-serif); nothing is downloaded.

How the Lisa came to look as it does, and what it took from Xerox, is told on the History page [Research and first
products](../history/research.md#the-apple-lisa).

[Select it](../tour.md#choosing-a-pack) with `import Lisa` (also `LisaOffice`) or `pack="lisa"` on the fence. The default device is
the 720 × 364 screen; `device="window"` makes the frame one document window and `device="dialog"` a
dialog box. Elements: `MenuBar`, `Menu`, `MenuItem`, `MenuSeparator`, `Desktop`, `Window`
(`.document`, `.tool`, `.folder`, `.dialog`), `DocumentWindow`, `FolderWindow`, `ToolWindow`,
`DialogBox`, `Dialog`, `Alert` / `NoteAlert` / `CautionAlert` / `StopAlert`, `Button`, `DefaultButton`,
`CheckBox`, `RadioButton`, `RadioGroup`, `TextField`, `StaticText`, `ListBox` with `FileItem`,
`ScrollBar`, `DesktopIcon` (`kind: .profile`, `.floppy` for the Twiggy, `.clipboard`, `.preferences`,
`.trash` for the Wastebasket, `.folder`, `.document`, `.stationery`, `.calculator`, `.clock`, `.printer`;
`.state(.open)` for an opened one), `StationeryPad`, `Folder`, `ProgressBar`,
`Worksheet` (a spreadsheet with the formula panel), `Ruler`, `DrawPalette`, `ToolPalette`, `Tool`,
`PatternPalette` and `DrawCanvas`. The Lisa had no dark mode; `appearance: dark` shows the screen
inverted. Shared examples are drawn as the Lisa could show them: pictures and charts dithered to black and
white, other icons as their words, a segmented control as radio buttons, a switch as a check box and a
toast as a message box in the middle of the screen. The documents below are invented; the tools are the
Office System's own.

The examples' reusable pieces are [custom components](../components.md#importing-a-component-library) from [`mockups/lisa/office.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/lisa/office.mockitdown), imported with `import "lisa/office"`.

## The Office System desktop

The Desktop Manager of the Lisa Office System 1.0, as the Lisa shipped in 1983, with *View* pulled
down. The Profile hard disk is open in a window, its icon a white silhouette: the title bar carries the
disk's small icon and the name reversed at its centre, the line below it the free blocks, and the window
holds the folders, the Clock, the Calculator and a stationery pad for each tool. The Twiggy diskette, the
Wastebasket, Preferences, the Clipboard and the Profile stand along the bottom of the grey desktop. This
is the gallery's `lisa-desktop` example.

```mockitdown source="true" chrome="none" title="Lisa desktop" appearance="both" height="364"
// The Apple Lisa (1983) running the Lisa Office System 1.0: the Desktop Manager. The menu bar holds
// File/Print, Edit, View and Disk (no Apple menu: the Lisa had none), with View pulled down. The Profile
// hard disk is open in a window, its icon a ghost while it is open: the window's title bar carries the
// disk's small icon at the left and the name in reverse at the centre, the information line below it the
// free blocks, and the window holds the folders, the Clock and the Calculator and a stationery pad for
// each tool. The Twiggy diskette (here named Office Disk), the Wastebasket, Preferences, the Clipboard and the Profile stand along
// the bottom of the grey desktop.
import Lisa

MenuBar {
  Menu("File/Print")
  Menu("Edit")
  Menu("View", open: true) {
    MenuItem("Pictorial", checked: true)
    MenuItem("Alphabetical", checked: false)
    MenuItem("Chronological", checked: false)
    MenuSeparator()
    MenuItem("Straighten up Icons", checked: false)
  }
  Menu("Disk")
}
Desktop {
  FolderWindow("Profile", subtitle: "5872 blocks free out of 9636.   Backed up: never.") {
    VStack(alignment: .leading, spacing: 4) {
      HStack(alignment: .top, spacing: 8) {
        Folder("Empty Folders")
        DesktopIcon("Clock", kind: .clock)
        DesktopIcon("Calculator", kind: .calculator)
        Folder("Tools")
        StationeryPad("LisaWrite Paper")
      }
      HStack(alignment: .top, spacing: 8) {
        StationeryPad("LisaDraw Paper")
        StationeryPad("LisaGraph Paper")
        StationeryPad("LisaProject Paper")
        StationeryPad("LisaCalc Paper")
        StationeryPad("LisaList Paper")
      }
    }
    .padding(.leading, 12)
  }
  .frame(width: 560, height: 196)
  .offset(x: 40, y: 72)
  DesktopIcon("Office Disk", kind: .floppy).offset(x: 176, y: 288)
  DesktopIcon("Wastebasket", kind: .trash).offset(x: 270, y: 288)
  DesktopIcon("Preferences", kind: .preferences).offset(x: 364, y: 288)
  DesktopIcon("Clipboard", kind: .clipboard).offset(x: 458, y: 288)
  DesktopIcon("Profile", kind: .profile).state(.open).offset(x: 644, y: 288)
}
```

## Applications running

A LisaWrite memo open in front of a LisaCalc worksheet: the windows overlap, only the front one is
active, and the menu bar holds the active tool's menus. LisaCalc's status panel names the Apple-key
commands that go to a cell (G) and to its formula (M) with the Apple logo. Both documents' icons stay on
the desktop as white silhouettes. This is the gallery's `lisa-running` example.

```mockitdown source="true" chrome="none" title="LisaWrite and LisaCalc" appearance="both" height="364"
// The Apple Lisa (1983), Lisa Office System 1.0, with two documents open: a LisaCalc worksheet behind, a
// LisaWrite memo in front. Windows overlap; only the front one is active, its title reversed between
// stripes, and the menu bar holds the active tool's menus. LisaCalc's status panel names the Apple key
// commands that move to a cell (G) and to its formula (M) with the Apple logo, as the Lisa's keyboard
// labelled them. Each open document's icon stays on the desktop as a white silhouette beside the
// Twiggy, the Wastebasket, Preferences, the Clipboard and the Profile.
import Lisa

MenuBar {
  Menu("File/Print")
  Menu("Edit")
  Menu("Search")
  Menu("Type Style")
  Menu("Format")
  Menu("Page Layout")
}
Desktop {
  DocumentWindow("Sales Forecast") {
    VStack(alignment: .stretch, spacing: 0) {
      HStack(spacing: 4) {
        Image(systemName: "apple.logo")
        Text("G Cells:  B5")
        Divider().frame(width: 1, height: 16)
        Text("Value:  1,460")
        Spacer()
      }
      .padding(.horizontal, 4)
      Divider()
      HStack(spacing: 4) {
        Image(systemName: "apple.logo")
        Text("M Formula:  B4*1.15")
        Spacer()
      }
      .padding(.horizontal, 4)
      Worksheet(rows: [
        ["Region", "Qtr 1", "Qtr 2", "Qtr 3", "Qtr 4"],
        ["North", 1180, 1240, 1310, 1420],
        ["South", 960, 1010, 1090, 1150],
        ["East", 1270, 1300, 1380, 1460],
        ["West", 880, 940, 1020, 1100],
        ["Total", 4290, 4490, 4800, 5130]
      ], headerRow: true, rowCount: 9, active: "B5", columnWidths: [80, 64, 64, 64, 64])
    }
  }
  .state(.inactive)
  .frame(width: 470, height: 224)
  .offset(x: 10, y: 8)
  DocumentWindow("Sales Memo") {
    VStack(alignment: .leading, spacing: 6) {
      Text("MEMORANDUM").bold()
      Text("To: Regional managers")
      Text("From: Sales office")
      Text("The forecast for next year is on the Profile in the folder Sales. Please check the figures for your region and send corrections before the end of the month.")
      Text("The new price list will be ready next week.")
    }
    .padding(.horizontal, 12)
    .padding(.top, 8)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
  }
  .frame(width: 470, height: 206)
  .offset(x: 236, y: 70)
  DesktopIcon("Sales Memo", kind: .document).state(.open).offset(x: 0, y: 288)
  DesktopIcon("Sales Forecast", kind: .document).state(.open).offset(x: 82, y: 288)
  DesktopIcon("Office Disk", kind: .floppy).offset(x: 176, y: 288)
  DesktopIcon("Wastebasket", kind: .trash).offset(x: 270, y: 288)
  DesktopIcon("Preferences", kind: .preferences).offset(x: 364, y: 288)
  DesktopIcon("Clipboard", kind: .clipboard).offset(x: 458, y: 288)
  DesktopIcon("Profile", kind: .profile).offset(x: 644, y: 288)
}
```

## LisaDraw

LisaDraw with an office floor plan: the tool palette down the left of the window, the drawing on a
dotted grid, and *Edit* pulled down, where *Duplicate* shows the Apple key and the letter. This is the
gallery's `lisa-draw` example.

```mockitdown chrome="none" title="LisaDraw" height="364"
// The Apple Lisa (1983), Lisa Office System 1.0: LisaDraw with an office floor plan. The tool palette runs
// down the left of the window (the arrow, text, lines and the rectangle, rounded rectangle, oval, arc,
// freehand and polygon shapes), the drawing lies on a dotted grid, and Edit is pulled down: a command with
// a key equivalent shows the Apple key and the letter. The drawing's icon is a white silhouette on the
// desktop while it is open.
import Lisa

MenuBar {
  Menu("File/Print")
  Menu("Edit", open: true) {
    MenuItem("Undo Last Change")
    MenuSeparator()
    MenuItem("Cut")
    MenuItem("Copy")
    MenuItem("Paste").disabled()
    MenuSeparator()
    MenuItem("Duplicate", shortcut: "D")
    MenuItem("Select All of Drawing")
  }
  Menu("Type Style")
  Menu("Page Layout")
  Menu("Arrangement")
  Menu("Lines")
  Menu("Shades")
}
Desktop {
  DocumentWindow("Office Plan") {
    HStack(alignment: .top, spacing: 0) {
      DrawPalette {
        Tool(.select).selected()
        Tool(.text)
        Tool(.line)
        Tool(.rect)
        Tool(.roundRect)
        Tool(.oval)
        Tool(.arc)
        Tool(.freehand)
        Tool(.polygon)
      }
      DrawCanvas(grid: .dots) {
        Rectangle().stroke(.primary, lineWidth: 2).fill(.background).frame(width: 300, height: 170)
          .position(x: 200, y: 115)
        Rectangle().stroke(.primary, lineWidth: 2).fill(.background).frame(width: 100, height: 100)
          .position(x: 300, y: 80)
        RoundedRectangle(cornerRadius: 6).stroke(.primary, lineWidth: 1).fill(.background)
          .frame(width: 60, height: 26).position(x: 110, y: 70)
        RoundedRectangle(cornerRadius: 6).stroke(.primary, lineWidth: 1).fill(.background)
          .frame(width: 60, height: 26).position(x: 110, y: 150)
        Ellipse().stroke(.primary, lineWidth: 1).fill(.background).frame(width: 70, height: 40)
          .position(x: 300, y: 80)
        Text("Meeting").position(x: 300, y: 112)
        Text("Reception").position(x: 300, y: 175)
        Text("Sales").position(x: 110, y: 110)
      }
    }
    .frame(maxHeight: .infinity)
  }
  .frame(width: 560, height: 272)
  .offset(x: 70, y: 6)
  DesktopIcon("Office Plan", kind: .document).state(.open).offset(x: 0, y: 288)
  DesktopIcon("Office Disk", kind: .floppy).offset(x: 176, y: 288)
  DesktopIcon("Wastebasket", kind: .trash).offset(x: 270, y: 288)
  DesktopIcon("Preferences", kind: .preferences).offset(x: 364, y: 288)
  DesktopIcon("Clipboard", kind: .clipboard).offset(x: 458, y: 288)
  DesktopIcon("Profile", kind: .profile).offset(x: 644, y: 288)
}
```

## A word-processing document

A document torn off the *Letter Paper* pad, in the manner of the Office System's word processor: the tab
ruler across the top of the window, the text below it, the scroll bar with its elevator box, and an
inactive folder window behind.

```mockitdown pack="lisa" title="Letter"
import "lisa/office"

MenuBar {
  Menu("File/Print")
  Menu("Edit")
  Menu("Type Style")
  Menu("Page Layout")
  Menu("Search")
}
Desktop {
  FolderWindow("Club", subtitle: "3 documents") {
    PadRow(names: ["Letter Paper"])
  }
  .state(.inactive)
  .frame(width: 260, height: 150)
  .offset(x: 20, y: 16)
  DocumentWindow("Letter to the Club", position: .quarter) {
    Ruler()
    VStack(alignment: .leading, spacing: 8) {
      Text("12 March 1984").font(.callout)
      Text("Dear members,").font(.callout)
      Text("The spring regatta will be held on the first Saturday of June. Boats must be registered with the secretary by the end of May; the registration form is enclosed.").font(.callout)
      Text("The boat house roof is finished and the doors will be painted next week.").font(.callout)
    }
    .padding(.horizontal, 10)
  }
  .frame(width: 470, height: 250)
  .offset(x: 150, y: 30)
  DeskIcons()
}
```

## A dialog box with every control

*Format for Printer* as a Lisa dialog box with its single heavy border: radio buttons, check boxes that
fill in, underlined typing fields (the insertion point in *Copies*), a list of printers, a progress bar
for the spooler, a dimmed button and the default button that Return activates.

```mockitdown pack="lisa" device="dialog" width="500" height="170" appearance="both" title="Format for Printer" source="true"
import Lisa

HStack(alignment: .top, spacing: 18) {
  VStack(alignment: .leading, spacing: 8) {
    StaticText("Format “Letter to the Club” for printing").bold()
    HStack(spacing: 12) {
      StaticText("Quality:")
      RadioButton("High", checked: true)
      RadioButton("Standard")
      RadioButton("Draft")
    }
    HStack(spacing: 8) {
      StaticText("Copies:")
      TextField("1").state(.focused).frame(width: 40)
      StaticText("Pages:")
      TextField("1").frame(width: 30)
      StaticText("to")
      TextField("3").frame(width: 30)
    }
    HStack(spacing: 14) {
      CheckBox("Pause between pages", checked: true)
      CheckBox("Wide paper")
    }
    StaticText("Printer spooler: 2 documents waiting")
    ProgressBar(value: 0.6).frame(width: 260)
  }
  VStack(alignment: .leading, spacing: 8) {
    ListBox {
      FileItem("Dot Matrix", kind: .document).selected()
      FileItem("Daisy Wheel", kind: .document)
      FileItem("Plotter", kind: .document).disabled()
    }
    .frame(width: 140, height: 64)
    HStack(spacing: 8) {
      Button("Cancel")
      DefaultButton("OK")
    }
    Button("Set Up…").disabled()
  }
}
```

## Alerts

Alert boxes put a symbol in a framed square at the left: *note* for information, *caution* before an
action that cannot be undone, and *stop* when the action cannot be done at all.

```mockitdown pack="lisa" device="fit" appearance="both" title="Alerts"
import Lisa

VStack(alignment: .leading, spacing: 14) {
  NoteAlert("The document “Minutes” has been put away in the folder “Club”.", inline: true,
            actions: { DefaultButton("OK") })
  CautionAlert("Discard the changes made to “Budget Sheet” since it was last saved?", inline: true, actions: {
    Button("Cancel")
    DefaultButton("Discard")
  })
  StopAlert("There is not enough room on the Profile to save “Drawing 4”.", inline: true,
            actions: { DefaultButton("OK") })
}
```

## A worksheet

A budget torn off the *Budget Sheet* pad, in the manner of the Office System's worksheet tool. The
status panel at the top shows the active cell (#1) and its formula (#2); the column letters and row
numbers frame the grid; the selected range is shaded and the active cell boxed (#3); the scroll bars and
the size control (#4) work as in every other Lisa window.

```mockitdown pack="lisa" title="Worksheet"
import "lisa/office"

MenuBar {
  Menu("File/Print")
  Menu("Edit")
  Menu("Type Style")
  Menu("Format")
  Menu("Page Layout")
  Menu("Arithmetic")
}
Desktop {
  DocumentWindow("Club Budget 1984", position: .top) {
    Worksheet(rows: [
      ["Item", "Jan", "Feb", "Mar", "Total"],
      ["Rent", 120, 120, 120, 360],
      ["Paint", 0, 45, 0, 45],
      ["Regatta", 0, 0, 80, 80],
      ["Insurance", 30, 30, 30, 90],
      ["Total", 150, 195, 230, 575]
    ], headerRow: true, rowCount: 10, selection: "B6:E6", active: "E6", formula: "SUM(B6:D6)",
       columnWidths: [120, 70, 70, 70, 80])
    .callout(1, alignment: .topLeading)
    .callout(2, alignment: .top)
    .callout(3, alignment: .bottom)
  }
  .frame(width: 540, height: 268)
  .offset(x: 40, y: 10)
  .callout(4, alignment: .bottomTrailing)
  DeskIcons()
}
```
