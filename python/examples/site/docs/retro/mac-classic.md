# Macintosh (System 6)

The **mac-classic** pack imitates the original black-and-white **Macintosh**, from System 1 on the
128K Mac (1984) to System 6 on the Plus, SE and Classic (1991). Everything is drawn in one bit: black on
white, with greys made of dither patterns — the 50 % checkerboard of the desktop and the scroll bars, the
dotted menu separators, the grey of a disabled menu item. It reproduces the menu bar with its
pull-down menus, document windows with the striped title bar, close box, zoom box, scroll bars and grow
box, the double-bordered modal dialog, push buttons with their round corners and the thick outline of
the default button, check boxes crossed with an X, round radio buttons, the stop, note and caution
alerts, Finder icons and the tool palette of a paint program. The system font is Chicago 12 and the
application font Geneva (the pack names `ChicagoFLF`, `Chicago`, `Charcoal` and `Geneva` and falls back
to a bold sans-serif where they are missing; no fonts are downloaded).

How the Macintosh fitted a graphical interface into 128 kilobytes, and how later versions added more programs at once and colour, is told on the History page [Personal
computers](../history/personal-computers.md#the-macintosh).

[Select it](../tour.md#choosing-a-pack) with `import MacClassic` (also `System6`, `Macintosh`) or `pack="mac-classic"` on the fence.
The default device is the 512 × 342 screen of the compact Macs; `device="tablet"` is the 640 × 480 Mac II
screen, `device="window"` makes the frame itself one document window (striped title bar, scroll bars,
grow box) and `device="dialog"` makes it a modal dialog box. Elements use the Toolbox vocabulary:
`MenuBar`, `AppleMenu`, `Menu`, `MenuItem`, `MenuSeparator`, `Desktop`, `Window` (`.document`,
`.noGrow`, `.dBox`, `.plainDBox`, `.altDBox`, `.rDoc`, `.finder`), `FinderWindow`, `DeskAccessory`,
`DesktopIcon` / `FinderIcon` (`kind: .disk`, `.floppy`, `.folder`, `.system`, `.application`,
`.document`, `.trash` …), `Button`, `DefaultButton`, `CheckBox`, `RadioButton`, `EditText`,
`StaticText`, `PopUpMenu`, `ListBox` with `FileItem`, `ScrollBar`, `GrowBox`, `ProgressBar`,
`StopAlert`, `NoteAlert`, `CautionAlert`, `Dialog`, `ToolPalette` with `Tool`, `PatternPalette`,
`LineWidths`, `PaintCanvas`, `CalcKey`, MacWrite's `Ruler`, `MultiFinderIcon` and HyperCard's
`StackIcon` and `CardArrow`. The Apple menu is titled with the **Apple logo**
(`Image(systemName: "apple.logo")` draws it too); menu shortcuts use the ⌘ key, as the Mac did.
`.state(.inactive)` draws a window as it looks behind the front one; `.state(.open)` greys the icon of an opened disk or folder. `appearance: dark` inverts the
screen to white on black, as the Mac's own *Invert* utilities did. Shared examples are drawn as the Mac
could show them: pictures and charts dithered to black and white, other icons as their words, a
segmented control as radio buttons, a switch as a check box and a toast as a message box in the middle
of the screen. The applications in the examples are the Mac's own (MacWrite, MacPaint, HyperCard); the
documents are invented.

The examples' reusable pieces are [custom components](../components.md#importing-a-component-library) from [`mockups/mac-classic/desk.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/mac-classic/desk.mockitdown), imported with `import "mac-classic/desk" as desk` (a library name must be an identifier, so the path's library is named with `as`).

## The Finder

The Finder of System 6 with the Apple menu pulled down: *About the Finder…*, then the desk accessories.
The menu is titled with the Apple logo, as on every Macintosh menu bar. The start-up disk is open in an
icon-view window, so its icon on the desktop is greyed; a floppy stands below it and the Trash in the
bottom right corner. This is the gallery's `mac-classic-desktop` example.

```mockitdown source="true" chrome="none" title="Finder" appearance="both" height="342"
// The black-and-white Macintosh under System 6 (1988): the Finder. The Apple menu, titled with the Apple
// logo, is pulled down: About the Finder, then the desk accessories. The start-up disk is open in an
// icon-view window (its icon on the desktop greyed while it is open) holding the System Folder, MacWrite,
// MacPaint, HyperCard, a folder of letters and the Home stack; a floppy below the disk and the Trash in
// the bottom right corner of the grey desktop.
import MacClassic

MenuBar {
  AppleMenu(open: true) {
    MenuItem("About the Finder…")
    MenuSeparator()
    MenuItem("Alarm Clock")
    MenuItem("Calculator")
    MenuItem("Chooser")
    MenuItem("Control Panel")
    MenuItem("Find File")
    MenuItem("Key Caps")
    MenuItem("Note Pad")
    MenuItem("Scrapbook")
  }
  Menu("File")
  Menu("Edit")
  Menu("View")
  Menu("Special")
}
Desktop {
  FinderWindow("Hard Disk", subtitle: "6 items    1,204K in disk    376K available") {
    VStack(alignment: .leading, spacing: 8) {
      HStack(alignment: .top, spacing: 0) {
        FinderIcon("System Folder", kind: .system)
        FinderIcon("MacWrite", kind: .application)
        FinderIcon("MacPaint", kind: .application)
      }
      HStack(alignment: .top, spacing: 0) {
        FinderIcon("HyperCard", kind: .application)
        FinderIcon("Letters", kind: .folder).selected()
        FinderIcon("Home", kind: .stack)
      }
    }
  }
  .frame(width: 256, height: 206)
  .offset(x: 176, y: 42)
  DesktopIcon("Hard Disk", kind: .disk).state(.open).offset(x: 440, y: 4)
  DesktopIcon("Untitled", kind: .floppy).offset(x: 440, y: 56)
  DesktopIcon("Trash", kind: .trash).offset(x: 440, y: 270)
}
```

## Applications running

MultiFinder (System 6) keeps several applications open at once. MacWrite is in front: its menus fill the
menu bar, its small icon stands at the bar's right end, and its letter is the active window, the ruler
above the text. MacPaint's picture lies behind it in an inactive window, its title bar plain. This is
the gallery's `mac-classic-running` example.

```mockitdown source="true" chrome="none" title="MacWrite and MacPaint" appearance="both" height="342"
// System 6 with MultiFinder (1988): MacWrite and MacPaint running at once. MacWrite is in front: its menus
// fill the menu bar after the Apple menu, its small icon stands at the menu bar's right end, and its
// letter is the active window, the ruler above the text. MacPaint's picture lies behind it in an inactive
// window, its title bar plain. The disks stand down the right of the grey desktop, the Trash at the bottom.
import MacClassic

MenuBar {
  AppleMenu()
  Menu("File")
  Menu("Edit")
  Menu("Search")
  Menu("Format")
  Menu("Font")
  Menu("Style")
  MultiFinderIcon("MacWrite")
}
Desktop {
  NoGrowWindow("Harbour") {
    PaintCanvas {
      Circle().stroke(.primary, lineWidth: 2).frame(width: 30, height: 30).position(x: 236, y: 28)
      Capsule().stroke(.primary, lineWidth: 1).fill(.background).frame(width: 60, height: 16).position(x: 150, y: 20)
      Rectangle().fill(.primary).frame(width: 2, height: 86).position(x: 38, y: 66)
      Rectangle().stroke(.primary, lineWidth: 2).fill(.background).frame(width: 26, height: 56).position(x: 54, y: 58)
      Capsule().fill(.primary).frame(width: 64, height: 14).position(x: 40, y: 112)
      Rectangle().fill(.primary).frame(width: 300, height: 1).position(x: 150, y: 124)
    }
  }
  .state(.inactive)
  .frame(width: 300, height: 170)
  .offset(x: 8, y: 26)
  DocumentWindow("Letter to Ana", position: .top) {
    VStack(alignment: .leading, spacing: 6) {
      Ruler()
      VStack(alignment: .leading, spacing: 6) {
        Text("Dear Ana,").font(.callout)
        Text("The boat house is painted at last, and the club has agreed to hold the regatta in June.").font(.callout)
        Text("Yours, Ben").font(.callout)
      }
      .padding(.horizontal, 8)
    }
  }
  .frame(width: 340, height: 196)
  .offset(x: 84, y: 104)
  DesktopIcon("Hard Disk", kind: .disk).offset(x: 440, y: 4)
  DesktopIcon("Untitled", kind: .floppy).offset(x: 440, y: 56)
  DesktopIcon("Trash", kind: .trash).offset(x: 440, y: 270)
}
```

## MacPaint

MacPaint as it came with the first Macintosh: the twenty tools down the left, the line widths below them,
the patterns along the bottom with the current one at their left, and the picture in its window. The
picture is invented. This is the gallery's `mac-classic-paint` example.

```mockitdown chrome="none" title="MacPaint" height="342"
// MacPaint (1984), the Macintosh's paint program: the Goodies, Font, FontSize and Style menus after File
// and Edit; the twenty tools in two columns down the left of the white screen, the pencil chosen; the line
// widths below them; the patterns in two rows along the bottom, the current one in the box at their
// left; the picture in its window in the middle.
import MacClassic

MenuBar {
  AppleMenu()
  Menu("File")
  Menu("Edit")
  Menu("Goodies")
  Menu("Font")
  Menu("FontSize")
  Menu("Style")
}
Desktop {
  ToolPalette {
    Tool(.lasso)
    Tool(.select)
    Tool(.hand)
    Tool(.text)
    Tool(.bucket)
    Tool(.spray)
    Tool(.brush)
    Tool(.pencil).selected()
    Tool(.line)
    Tool(.eraser)
    Tool(.rect)
    Tool(.filledRect)
    Tool(.roundRect)
    Tool(.filledRoundRect)
    Tool(.oval)
    Tool(.filledOval)
    Tool(.freehand)
    Tool(.arc)
    Tool(.polygon)
    Tool(.grid)
  }
  .offset(x: 6, y: 6)
  LineWidths()
  .offset(x: 14, y: 238)
  NoGrowWindow("Harbour") {
    PaintCanvas {
      Text("Harbour at dusk").font(.title2).position(x: 90, y: 22)
      Circle().fill(.primary).frame(width: 34, height: 34).position(x: 330, y: 40)
      Rectangle().fill(.primary).frame(width: 2, height: 110).position(x: 160, y: 104)
      Rectangle().stroke(.primary, lineWidth: 2).fill(.background).frame(width: 46, height: 84).position(x: 186, y: 98)
      Rectangle().stroke(.primary, lineWidth: 2).fill(.background).frame(width: 30, height: 64).position(x: 140, y: 112)
      Capsule().fill(.primary).frame(width: 150, height: 22).position(x: 166, y: 168)
      Rectangle().fill(.primary).frame(width: 420, height: 2).position(x: 210, y: 186)
    }
  }
  .frame(width: 420, height: 256)
  .offset(x: 84, y: 6)
  VStack {
    Rectangle().fill(.primary).frame(width: 30, height: 20)
  }
  .padding(4)
  .border(.primary)
  .offset(x: 84, y: 272)
  PatternPalette(colors: ["gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray"], selection: 1)
  .offset(x: 128, y: 272)
  PatternPalette(colors: ["gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray"], selection: -1)
  .offset(x: 128, y: 287)
}
.background(.background)
```

## HyperCard

HyperCard's Home card. A card is exactly the size of the compact Mac's screen, so it fills the screen
below the menu bar: a button for each stack, its icon above its name, and the arrows to the previous and
next card (`StackIcon`, `CardArrow`). The stacks are invented. This is the gallery's
`mac-classic-hypercard` example.

```mockitdown chrome="none" title="HyperCard" height="342"
// HyperCard (1987): the Home card. A HyperCard card is the size of the compact Macintosh's screen, so the
// card fills the screen below the menu bar (File, Edit and Go at the browsing user level). The Home card
// holds a button for each stack, its icon above its name, and the arrows to the previous and the next card.
import MacClassic

MenuBar {
  AppleMenu()
  Menu("File")
  Menu("Edit")
  Menu("Go")
}
Desktop {
  VStack(spacing: 12) {
    Text("Home").font(.largeTitle)
    Text("Click a picture to open its stack.").font(.callout)
    Grid(columns: 4, spacing: 14) {
      StackIcon("Help")
      StackIcon("Addresses")
      StackIcon("Appointments")
      StackIcon("Club Members")
      StackIcon("Recipes")
      StackIcon("Boat Plans")
      StackIcon("Art Ideas")
      StackIcon("Stack Ideas")
    }
    Spacer()
    HStack {
      CardArrow(.left)
      Spacer()
      Text("HyperCard 1.2").font(.footnote)
      Spacer()
      CardArrow(.right)
    }
  }
  .padding(16)
  .frame(width: 512, height: 322)
}
.background(.background)
```

## A document window

A word processor with two documents open. The front window is active: its title bar is striped and holds
the close box (#1) and the zoom box (#3) on either side of the title (#2); the scroll bars (#4) show grey
tracks with a white thumb, and the grow box (#5) sits where they meet. The window behind is inactive: plain
title bar, empty scroll bars, no boxes.

```mockitdown pack="mac-classic" title="Document window"
import "mac-classic/desk" as desk

SystemMenuBar {
  Menu("File")
  Menu("Edit")
  Menu("Search")
  Menu("Format")
  Menu("Font")
  Menu("Style")
}
Desktop {
  DocumentWindow("Club news") {
    Text("Spring meeting").font(.callout)
  }
  .state(.inactive)
  .frame(width: 300, height: 150)
  .offset(x: 20, y: 14)
  DocumentWindow("To Ana", position: .middle) {
    VStack(alignment: .leading, spacing: 8) {
      Text("Dear Ana,").font(.callout)
      Text("Thank you for the drawings of the boat house. The new roof looks splendid, and the club has agreed to paint the doors before the regatta in June.").font(.callout)
      Text("I have enclosed the minutes of the last meeting and a copy of the budget. Could you bring the plans on Saturday?").font(.callout)
      Text("Yours, Ben").font(.callout)
    }
    .padding(.horizontal, 6)
  }
  .frame(width: 330, height: 236)
  .offset(x: 110, y: 52)
  .callout(1, alignment: .topLeading)
  .callout(2, alignment: .top)
  .callout(3, alignment: .topTrailing)
  .callout(4, alignment: .trailing)
  .callout(5, alignment: .bottomTrailing)
}
```

## A dialog with every control

*Print* for an imagined dot-matrix printer, as a modal dialog box: the double border, static text, radio
buttons, edit-text fields (the insertion point blinking in *Copies*), check boxes, a pop-up menu, a
dimmed button and the default button with its heavy outline, which Return activates.

```mockitdown pack="mac-classic" device="dialog" width="440" height="168" appearance="both" title="Print" source="true"
import MacClassic

HStack(alignment: .top, spacing: 16) {
  VStack(alignment: .leading, spacing: 8) {
    StaticText("DotWriter II")
    HStack(spacing: 12) {
      StaticText("Quality:")
      RadioButton("Best")
      RadioButton("Faster", checked: true)
      RadioButton("Draft")
    }
    HStack(spacing: 6) {
      StaticText("Page Range:")
      RadioButton("All", checked: true)
      RadioButton("From:")
      EditText("").frame(width: 30)
      StaticText("To:")
      EditText("").frame(width: 30)
    }
    HStack(spacing: 6) {
      StaticText("Copies:")
      EditText("2").state(.focused).frame(width: 34)
      Spacer().frame(width: 10)
      CheckBox("Collate", checked: true)
      CheckBox("Print backwards")
    }
    HStack(spacing: 6) {
      StaticText("Paper Feed:")
      PopUpMenu(selection: "Continuous").frame(width: 120)
      Button("Options…").disabled()
    }
  }
  VStack(spacing: 10) {
    DefaultButton("OK")
    Button("Cancel")
  }
}
```

## Alerts

The three alert icons of the Toolbox, each in an alert box with the default button outlined: *stop* for
something that cannot be done, *note* for information, *caution* before something that cannot be
undone. A modeless progress box (an `altDBox` window) shows a copy in progress.

```mockitdown pack="mac-classic" device="fit" appearance="both" title="Alerts"
import MacClassic

VStack(alignment: .leading, spacing: 14) {
  HStack(alignment: .top, spacing: 14) {
    StopAlert("The disk “Untitled” is full. Remove some items and try again.", inline: true,
              actions: { DefaultButton("OK") })
    NoteAlert("PaintBox 1.2 — an invented paint program for the documentation of mockitdown.", inline: true,
              actions: { DefaultButton("OK") })
  }
  HStack(alignment: .top, spacing: 14) {
    CautionAlert("Save changes to “Budget 91” before closing?", inline: true, actions: {
      Button("Cancel")
      Button("No")
      DefaultButton("Yes")
    })
    DialogWindow {
      StaticText("Items remaining to be copied: 12")
      StaticText("Copying “Club news”").font(.footnote)
      ProgressBar(value: 0.4)
      HStack { Spacer(); Button("Stop") }
    }
    .variant(.altDBox)
    .frame(width: 260)
  }
}
```

## Saving a document

*Save As* in the Standard File dialog over a window drawn by `device="window"`: the folder pop-up above the
list of files (folders first, documents dimmed because only folders can be opened here), the name field,
and the Eject, Drive, Save and Cancel buttons.

```mockitdown pack="mac-classic" device="window" width="512" height="320" title="Budget 91"
import MacClassic

Spreadsheet(rows: [
  ["Item", "Spring", "Summer", "Total"],
  ["Rent", 120, 120, 240],
  ["Paint", 45, 0, 45],
  ["Regatta", 0, 80, 80],
  ["Total", 165, 200, 365]
], headerRow: true, rowCount: 14, columnWidths: [110, 80, 80, 80])
Dialog {
  HStack(alignment: .top, spacing: 14) {
    VStack(alignment: .leading, spacing: 6) {
      PopUpMenu(selection: "Letters").frame(width: 170)
      ListBox {
        FileItem("Archive", kind: .folder)
        FileItem("Club", kind: .folder).selected()
        FileItem("Club news", kind: .document).disabled()
        FileItem("Rent", kind: .document).disabled()
        FileItem("To Ana", kind: .document).disabled()
      }
      .frame(width: 190, height: 96)
      StaticText("Save current document as:")
      EditText("Budget 91").state(.focused).frame(width: 190)
    }
    VStack(spacing: 8) {
      Label("Hard Disk", systemImage: "archivebox")
      Button("Eject").disabled()
      Button("Drive")
      Divider().frame(width: 70)
      DefaultButton("Save")
      Button("Cancel")
    }
  }
}
```

## A paint program and desk accessories

An invented paint program, *PaintBox*, in the manner of the first Mac drawing applications, on the
640 × 480 screen of a Mac II (`device="tablet"`): the tool palette and line widths at the left, the
patterns along the bottom, the drawing in a window in the middle. Three desk accessories from the Apple
menu — Calculator, Note Pad and Alarm Clock, reusable components from `mac-classic/desk` — float above
the document.

```mockitdown pack="mac-classic" device="tablet" title="PaintBox" source="true"
import "mac-classic/desk" as desk

SystemMenuBar {
  Menu("File")
  Menu("Edit")
  Menu("Goodies")
  Menu("Font")
  Menu("FontSize")
  Menu("Style")
}
Desktop {
  HStack(alignment: .top, spacing: 8) {
    VStack(spacing: 8) {
      ToolPalette {
        Tool(.select)
        Tool(.lasso)
        Tool(.hand)
        Tool(.text)
        Tool(.bucket)
        Tool(.spray)
        Tool(.brush)
        Tool(.pencil).selected()
        Tool(.line)
        Tool(.eraser)
        Tool(.rect)
        Tool(.filledRect)
        Tool(.roundRect)
        Tool(.filledRoundRect)
        Tool(.oval)
        Tool(.filledOval)
      }
      LineWidths()
    }
    VStack(alignment: .leading, spacing: 8) {
      NoGrowWindow("Boat house") {
        PaintCanvas {
          Text("Boat house").font(.title).position(x: 100, y: 36)
          Circle().fill(.primary).frame(width: 34, height: 34).position(x: 330, y: 44)
          Rectangle().stroke(.primary, lineWidth: 2).fill(.background).frame(width: 64, height: 64)
            .rotationEffect(.degrees(45)).position(x: 240, y: 122)
          Rectangle().stroke(.primary, lineWidth: 2).fill(.background).frame(width: 110, height: 70).position(x: 240, y: 170)
          Rectangle().stroke(.primary, lineWidth: 2).frame(width: 26, height: 44).position(x: 240, y: 183)
          Rectangle().fill(.primary).frame(width: 2, height: 56).position(x: 90, y: 146)
          Capsule().stroke(.primary, lineWidth: 2).fill(.background).frame(width: 100, height: 24).position(x: 90, y: 186)
        }
      }
      .frame(width: 400, height: 260)
      PatternPalette(selection: 2)
    }
  }
  .padding(8)
  Calculator(display: "365").offset(x: 500, y: 16)
  NotePad(page: 3, text: "Buy paint for the doors. Ask Ana about the roof.").offset(x: 300, y: 300)
  AlarmClock(time: "10:24:07 AM").offset(x: 474, y: 214)
}
```
