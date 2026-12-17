# Windows 2.x

The **win2** pack imitates **Microsoft Windows 2.0 and 2.1** (1987–88), the release that brought
overlapping windows to Windows. It is drawn in the **default colour scheme of Windows 2.03** on a VGA
screen, with the sixteen EGA colours only: a light cyan desktop; cyan menu bars and menus whose titles
have underlined mnemonics, the chosen command in light red; the active window's caption light blue and
the others white, every title white in a black box between the **system-menu box** on the left and the
outlined **minimise ⇩ / maximise ⇧ arrow boxes** on the right; windows framed by a grey dithered sizing
border; white client areas, inverse-video selection, rounded push buttons with a 1-pixel border (2 pixels
for the default button), square check boxes that show an X, dithered scroll-bar shafts with white thumb
boxes, and modal dialog boxes framed in light blue. A greyed menu command has dotted letters. An iconised
application is its icon alone wherever it was put down on the desktop, with no name below it. Text uses
the fixed-pitch **System** font (stack `Fixedsys`, `Terminal`, `"Lucida Console"`, Monaco, Menlo,
monospace — no web fonts).

How Windows 2 came to overlap its windows, and the lawsuit that followed, is told on the History page
[Personal computers](../history/personal-computers.md#windows-2).

[Select it](../tour.md#choosing-a-pack) with `import Windows2` (also `Win2`, `MSDOSExecutive`) or `pack="win2"`. Elements use the
dialog-template and window-class names of the Windows 2 SDK: `Window`, `MenuBar`, `MenuBarItem`,
`PopupMenu`, `MenuItem`, `PushButton`, `DefPushButton`, `CheckBox`, `RadioButton`, `GroupBox`,
`EditText`, `ListBox`, `LText`/`RText`/`CText`, `ScrollBar`, `SizeBox`, `DialogBox`, `MessageBox`, plus
the MS-DOS Executive's `DriveBar`, `DriveIcon`, `PathLine`, `FileList`, `FileName`, `IconicWindow`s,
the Clock's `ClockFace`, Microsoft Excel's `Worksheet`, Write's `PageView`, `Ruler` and `StatusLine`, and
a Paint-style `ToolPalette` / `PatternPalette`. The pack draws its own icons in Windows 2's pixel style
(`DialogIcon("exclamation")`, `IconicWindow(icon: "executive")`, `"paint"`, `"notepad"`, `"cardfile"`,
`"write"`, `"calendar"`, `"clock"`, `"calculator"` …); other icons are written as their words.
Windows 2 showed no logo on its desktop, so the pack draws none. The dark appearance is an inverted
black-background scheme of the kind people set up in the Control Panel for plasma and LCD laptops.
Shared examples are drawn as Windows 2 could show them: pictures dithered to the sixteen colours, a
segmented control as radio buttons, a switch as a check box and a toast as a message box in the middle of
the screen. The applications in the examples are the period's own (Microsoft Excel 2, Windows Write,
Aldus PageMaker 1.0); the documents are invented. The reusable `AppWindow`, `FileColumn` and `EditRow`
components live in [`mockups/win2/apps.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/win2/apps.mockitdown) (a [component file](../components.md#importing-a-component-library)).

## The desktop

Windows 2.03 as it starts: the MS-DOS Executive, its file manager, active in front with the drive icons,
the current directory and its files, overlapping the Clock behind it. Calendar and Cardfile wait as icons
at the bottom left of the desktop.

```mockitdown source="true" chrome="none" title="Windows 2 desktop" appearance="both" height="480"
// Windows 2.03 (1987) on a VGA screen, as it starts: the MS-DOS Executive, its file manager, active in front
// (menus File, View and Special; the drive icons A, B and C with C selected, then the current directory; the
// files of the WINDOWS directory in a column, the PIF directory first), overlapping the Clock, inactive, behind
// it. Windows overlap and only the front one is active: its caption light blue, the others white, every title
// white in a black box. Calendar and Cardfile wait as icons at the bottom left of the light cyan desktop; Windows 2
// drew an iconised application as its icon alone.
import Windows2

Desktop {
  Window("Clock") {
    ClockFace()
      .frame(width: 120, height: 120)
      .padding(.horizontal, 20)
      .padding(.vertical, 8)
  }
  .variant(.inactive)
  .frame(width: 176, height: 170)
  .offset(x: 452, y: 190)
  Window("MS-DOS Executive") {
    MenuBar {
      MenuBarItem("File")
      MenuBarItem("View")
      MenuBarItem("Special")
    }
    DriveBar {
      DriveIcon("A")
      DriveIcon("B")
      DriveIcon("C").selected()
      PathLine("C:\\WINDOWS")
    }
    FileList {
      FileName("PIF").bold()
      FileName("CALC.EXE")
      FileName("CALENDAR.EXE")
      FileName("CARDFILE.EXE")
      FileName("CLIPBRD.EXE")
      FileName("CLOCK.EXE")
      FileName("CONTROL.EXE")
      FileName("MSDOS.EXE")
      FileName("NOTEPAD.EXE")
      FileName("PAINT.EXE")
      FileName("REVERSI.EXE")
      FileName("SPOOLER.EXE")
      FileName("TERMINAL.EXE")
      FileName("WIN.COM")
      FileName("WIN.INI")
      FileName("WRITE.EXE")
    }
    Spacer()
  }
  .frame(width: 476, height: 370)
  .offset(x: 6, y: 6)
  IconicWindow("Calendar", icon: "calendar").offset(x: 14, y: 432)
  IconicWindow("Cardfile", icon: "cardfile").offset(x: 62, y: 432)
}
```

## Applications running

Microsoft Excel 2 with a worksheet, active in front of Windows Write; the MS-DOS Executive and Paint are
iconised. Only the front window's caption is blue.

```mockitdown source="true" chrome="none" title="Excel and Write" appearance="both" height="480"
// Windows 2 with applications running: Microsoft Excel 2 (1987), active and in front, with a sales worksheet
// (the formula bar shows the active cell's formula), overlapping Windows Write, inactive behind it, with a
// report, its status line reversed at the bottom left and the size box where the scroll bars meet. The
// MS-DOS Executive and Paint wait as icons at the bottom left of the desktop. Only the front window is
// active: its caption light blue, the other white.
import Windows2

Desktop {
  Window("Write - REPORT.WRI") {
    MenuBar {
      MenuBarItem("File")
      MenuBarItem("Edit")
      MenuBarItem("Search")
      MenuBarItem("Character")
      MenuBarItem("Paragraph")
      MenuBarItem("Document")
    }
    HStack(alignment: .stretch, spacing: 0) {
      PageView {
        Text("Harbour Street Print Shop").bold().frame(maxWidth: .infinity, alignment: .center)
        Text("Sales report, first half of 1988")
        Text("Orders rose in every region this spring. The new laser printer has paid for itself: flyers and price lists now leave the shop the day they are ordered.")
        Text("The figures are in SALES.XLS.")
        Spacer()
      }
      .padding(.horizontal, 8)
      .padding(.top, 4)
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      VScrollBar(value: 0)
    }
    .frame(maxHeight: .infinity)
    HStack(spacing: 0) {
      StatusLine {
        Text("Page 1")
      }
      .frame(width: 80)
      ScrollBar(value: 0).frame(maxWidth: .infinity)
      SizeBox()
    }
  }
  .variant(.inactive)
  .frame(width: 452, height: 290)
  .offset(x: 6, y: 6)
  Window("Microsoft Excel - SALES.XLS") {
    MenuBar {
      MenuBarItem("File")
      MenuBarItem("Edit")
      MenuBarItem("Formula")
      MenuBarItem("Format")
      MenuBarItem("Data")
      MenuBarItem("Options")
      MenuBarItem("Macro")
      MenuBarItem("Window")
    }
    HStack(alignment: .stretch, spacing: 0) {
      Worksheet(rows: [
        ["Region", "Jan", "Feb", "Mar", "Total"],
        ["North", 1180, 1240, 1310, 3730],
        ["South", 960, 1010, 1090, 3060],
        ["East", 1270, 1300, 1380, 3950],
        ["West", 880, 940, 1020, 2840],
        ["Total", 4290, 4490, 4800, 13580]
      ], headerRow: true, rowCount: 12, active: "E6", formula: "=SUM(B6:D6)", columnWidths: [80, 64, 64, 64, 72, 64])
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      VScrollBar(value: 0)
    }
    .frame(maxHeight: .infinity)
    HStack(spacing: 0) {
      ScrollBar(value: 0).frame(maxWidth: .infinity)
      SizeBox()
    }
  }
  .frame(width: 500, height: 330)
  .offset(x: 134, y: 112)
  IconicWindow("MS-DOS Executive", icon: "executive").offset(x: 16, y: 330)
  IconicWindow("Paint - FLYER.MSP", icon: "paint").offset(x: 16, y: 400)
}
```

## PageMaker

Aldus PageMaker 1.0 laying out a newsletter: the ruler, the page on the pasteboard, the page icons at the
bottom left and the Toolbox over the pasteboard.

```mockitdown chrome="none" title="PageMaker" height="480"
// Aldus PageMaker 1.0 for Windows (1987), the desktop publisher that ran on Windows 2: maximised over the
// whole screen (menus File, Edit, Options, Page, Type, Lines and Shades), a newsletter's first page on the
// pasteboard below the ruler, its masthead, two columns of text and a picture's frame, and the page icons at
// the bottom left. The Toolbox stands over the pasteboard at the top right: the pointer, the diagonal and
// perpendicular lines, text, the square-cornered and rounded rectangles, the oval and cropping.
import Windows2

Desktop {
  Window("PageMaker - NEWSLETR.PUB") {
    MenuBar {
      MenuBarItem("File")
      MenuBarItem("Edit")
      MenuBarItem("Options")
      MenuBarItem("Page")
      MenuBarItem("Type")
      MenuBarItem("Lines")
      MenuBarItem("Shades")
    }
    HStack(alignment: .stretch, spacing: 0) {
      VStack(alignment: .stretch, spacing: 0) {
        Ruler(ticks: 24)
        ZStack(alignment: .topLeading) {
          PageView {
            Text("THE HARBOUR LINE").font(.title).frame(maxWidth: .infinity, alignment: .center)
            Divider()
            Text("News from Harbour Street Print Shop  ·  Spring 1988").font(.caption).frame(maxWidth: .infinity, alignment: .center)
            HStack(alignment: .top, spacing: 14) {
              VStack(alignment: .leading, spacing: 4) {
                Text("A laser printer for every job").bold()
                Text("Our new printer sets type at three hundred dots to the inch. Price lists, menus and flyers come off it ready for the press.").font(.footnote)
              }
              .frame(maxWidth: .infinity)
              VStack(alignment: .leading, spacing: 4) {
                Text("Open house").bold()
                Text("Come and see the press at work on Saturday, May 14.").font(.footnote)
                Rectangle().stroke(.primary, lineWidth: 1).frame(height: 54)
              }
              .frame(maxWidth: .infinity)
            }
            Spacer()
          }
          .padding(14)
          .frame(width: 330, height: 300)
          .border(.primary)
          .offset(x: 56, y: 12)
          Window("Toolbox") {
            ToolPalette(columns: 4) {
              PaletteTool(icon: "pointer").selected()
              PaletteTool(icon: "line")
              PaletteTool(icon: "perpline")
              PaletteTool("A")
              PaletteTool(icon: "rectangle")
              PaletteTool(icon: "roundrect")
              PaletteTool(icon: "oval")
              PaletteTool(icon: "crop")
            }
            .padding(3)
          }
          .variant(.inactive)
          .frame(width: 136, height: 88)
          .offset(x: 452, y: 8)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      VScrollBar(value: 0)
    }
    .frame(maxHeight: .infinity)
    HStack(spacing: 0) {
      HStack(spacing: 4) {
        ZStack { Text("L") }.frame(width: 18, height: 16).border(.primary)
        ZStack { Text("R") }.frame(width: 18, height: 16).border(.primary)
        ZStack { Text("1").foregroundColor(.background) }.frame(width: 18, height: 16).background(.primary)
        ZStack { Text("2") }.frame(width: 18, height: 16).border(.primary)
      }
      .padding(.horizontal, 4)
      ScrollBar(value: 0.3).frame(maxWidth: .infinity)
      SizeBox()
    }
  }
  .frame(width: 640, height: 480)
}
```

## MS-DOS Executive

The file manager and program launcher of Windows 2, here with the **File** menu pulled down. Drive
icons sit along the top, the current path below them, and the file names fill the window in columns;
dimmed commands are `.disabled()` menu items.

```mockitdown chrome="window" title="MS-DOS Executive" appearance="both"
import MSDOSExecutive
import "win2/apps"

VStack(alignment: .stretch, spacing: 0) {
  MenuBar {
    PopupMenu("File", open: true) {
      MenuItem("Run...")
      MenuItem("Load...")
      MenuItem("Copy...")
      MenuItem("Get Info").disabled()
      MenuItem("Delete...")
      MenuItem("Print...").selected()
      MenuItem("Rename...")
      MenuSeparator()
      MenuItem("Exit Windows...")
    }
    MenuBarItem("View")
    MenuBarItem("Special")
  }
  DriveBar {
    DriveIcon("A")
    DriveIcon("B")
    DriveIcon("C").selected()
  }
  PathLine("C: \\DOCS")
  HStack(alignment: .top, spacing: 28) {
    FileColumn(names: ["BUDGET.XLS", "CATALOG.WRI", "INVOICE.WRI", "LETTER.WRI"])
    FileColumn(names: ["LOGO.MSP", "MEMO.TXT", "ORDERS.TXT", "PRICES.TXT"], selected: "MEMO.TXT")
    FileColumn(names: ["REPORT.WRI", "SCHEDULE.CRD", "STAFF.CRD"])
  }
  .padding(.horizontal, 6)
  .padding(.top, 2)
  Spacer()
}
```

## Scribe — a word processor

An invented Write-style document editor: menu bar, ruler, the document text, a vertical scroll bar on
the right and a horizontal one with the page indicator at the bottom.

```mockitdown source="true" chrome="window" title="Scribe - CATALOG.WRI"
import Windows2

VStack(alignment: .stretch, spacing: 0) {
  MenuBar {
    MenuBarItem("File")
    MenuBarItem("Edit")
    MenuBarItem("Search")
    MenuBarItem("Character").selected()
    MenuBarItem("Paragraph")
    MenuBarItem("Document")
  }
  HStack(alignment: .top, spacing: 0) {
    PageView {
      Ruler()
      Text("Spring Catalogue 1988").font(.title2).frame(maxWidth: .infinity, alignment: .center)
      Text("Northwind Garden Supply").font(.title3).frame(maxWidth: .infinity, alignment: .center)
      Text("Our spring range adds forty new seed varieties, a lighter wheelbarrow and the long-awaited copper watering can. Prices hold steady for the third year running.")
      Text("All orders placed before the 31st of March ship free of charge. Telephone orders are taken from 8 until 6, Monday to Saturday.")
      Text("**Seeds** — page 2   **Tools** — page 9   **Furniture** — page 15")
      Spacer()
    }
    .padding(.horizontal, 14)
    .padding(.top, 4)
    .frame(maxWidth: .infinity, maxHeight: .infinity)
    VScrollBar(value: 0)
  }
  .frame(maxHeight: .infinity)
  HStack(spacing: 0) {
    Text("Page 1").padding(.horizontal, 6).frame(width: 70)
    ScrollBar(value: 0.1).frame(maxWidth: .infinity)
    Color(.gray).frame(width: 16, height: 16)
  }
  .border(.black)
}
```

## A dialog with every control

`DialogBox` with the controls of a Windows 2 dialog template: `LText` labels, `EditText`, `GroupBox`es
of `RadioButton`s and `CheckBox`es, a `ListBox`, a `ScrollBar`, and `PushButton`s next to the heavier
`DefPushButton`. Modal dialog boxes have no caption, only the light blue modal frame.

```mockitdown source="true" chrome="window" title="Scribe - CATALOG.WRI" appearance="both"
import Windows2
import "win2/apps"

VStack(alignment: .stretch, spacing: 0) {
  MenuBar {
    MenuBarItem("File").selected()
    MenuBarItem("Edit")
    MenuBarItem("Search")
    MenuBarItem("Character")
  }
  Spacer()
}

DialogBox {
  HStack(alignment: .top, spacing: 16) {
    VStack(alignment: .stretch, spacing: 6) {
      EditRow(label: "Copies:", text: "2", focused: true)
      EditRow(label: "Pages from:", text: "1")
      EditRow(label: "to:", text: "12")
      GroupBox("Quality") {
        RadioButton("High", checked: true)
        RadioButton("Draft")
      }
      GroupBox("Options") {
        CheckBox("Collate copies", checked: true)
        CheckBox("Print to file")
        CheckBox("Wait for each page").disabled()
      }
    }
    .frame(width: 210)
    VStack(alignment: .stretch, spacing: 6) {
      LText("Printer:")
      ListBox {
        ListBoxItem("Epson FX-80 on LPT1:")
        ListBoxItem("HP LaserJet on LPT2:").selected()
        ListBoxItem("PostScript on COM1:")
        ListBoxItem("Generic / Text Only")
      }
      .frame(height: 76)
      LText("Margin (inches):")
      ScrollBar(value: 0.25)
      Spacer()
      HStack(spacing: 10) {
        Spacer()
        DefPushButton("OK")
        PushButton("Cancel")
      }
    }
    .frame(maxWidth: .infinity)
  }
}
.frame(width: 470)
```

## Message box

A `MessageBox` with the exclamation icon and three buttons, over the window that raised it.

```mockitdown source="true" chrome="window" title="Scribe - LETTER.WRI"
import Windows2

VStack(alignment: .stretch, spacing: 0) {
  MenuBar {
    MenuBarItem("File")
    MenuBarItem("Edit")
    MenuBarItem("Search")
  }
  Text("Dear Ms. Alvarez,").padding(10)
  Spacer()
}

MessageBox("Scribe", message: "Save changes to LETTER.WRI before closing?", icon: "exclamation",
           buttons: ["Yes", "No", "Cancel"], primary: "Yes")
```

## Sketch — a paint program

An invented Paint-style program: the `ToolPalette` of `PaletteTool`s on the left, the drawing on a
`Canvas`, and the `PatternPalette` along the bottom.

```mockitdown chrome="window" title="Sketch - LOGO.MSP"
import Windows2

VStack(alignment: .stretch, spacing: 0) {
  MenuBar {
    MenuBarItem("File")
    MenuBarItem("Edit")
    MenuBarItem("Font")
    MenuBarItem("Style")
    MenuBarItem("Size")
    MenuBarItem("Pick")
  }
  HStack(alignment: .top, spacing: 6) {
    ToolPalette {
      PaletteTool(icon: "square.dashed")
      PaletteTool(icon: "search")
      PaletteTool(icon: "pencil").selected()
      PaletteTool(icon: "palette")
      PaletteTool("A")
      PaletteTool(icon: "trash")
      PaletteTool(icon: "minus")
      PaletteTool(icon: "square")
      PaletteTool(icon: "circle")
      PaletteTool(icon: "circle.fill")
    }
    .padding(6)
    Canvas {
      Circle().fill(.blue).frame(width: 90, height: 90).position(x: 150, y: 110)
      Rectangle().fill(.red).frame(width: 120, height: 40).position(x: 260, y: 170)
      Text("NORTHWIND").font(.title).position(x: 200, y: 230)
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity)
    .padding(.vertical, 6)
    .padding(.trailing, 6)
  }
  .frame(maxHeight: .infinity)
  HStack(spacing: 8) {
    PatternPalette(colors: ["#000000", "#ffffff", "#aaaaaa", "#555555", "#0000aa", "#aa0000", "#00aa00", "#aa00aa", "#00aaaa", "#aa5500", "#ffff55", "#55ffff"], selection: 4)
    Spacer()
  }
  .padding(6)
  .border(.black)
}
```
