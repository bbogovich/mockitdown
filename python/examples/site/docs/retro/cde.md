# CDE (Solaris)

The **cde** pack imitates the **Common Desktop Environment 1.4** as Sun shipped it with **Solaris 8**
(2000): Motif widgets with thick two-pixel bevels (light top-left, dark bottom-right shadows), the
**dtwm** window frame — a resize border with grooves marking the corner handles, the window-menu button
on the left of the raised title bar and the minimise and maximise buttons on the right — the
**Front Panel** along the bottom of the screen and the Solaris backdrop behind everything. The Front Panel
holds the Links, Calendar, Files, Text Editor and Mail controls on the left, each below its subpanel arrow,
the workspace switch in the middle (the lock, the four workspace buttons One to Four, the busy light and
Exit) and the Printer, Style Manager, Applications, Help and Trash controls on the right, between a handle
at each end.

How the Unix vendors agreed on CDE and Motif is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#cde-and-motif).

The screen is a Sun workstation's 1152 × 900 display in 256 colours. CDE gave its desktop eight
*colour sets*, each a background with its foreground, top and bottom shadows and select colour, and
drew its icons in eight static colours and eight greys; the pack paints only those colours, as
toastytech's Solaris 8 screenshots show them: the slate window background with its bevel shadows, the
select colour behind armed buttons, set toggles and the File Manager's icons, the cream text background,
the maroon frame of the active window, the workspace buttons' blue and the purple backdrop. The dark
appearance switches to a Charcoal palette with a teal active frame. The pack draws its own icons in CDE's
pixel style — the Front Panel's, the File Manager's folders and files, the Style Manager's settings and the
Motif message symbols — and writes other icons as their words; pictures are dithered to the palette. Shared
examples are drawn with Motif's own controls: a segmented control as a radio box with diamonds, a switch as a
toggle button, a search field as a plain text field and a toast as a message box in the middle of the
screen. The default backdrop tiles the embossed Solaris logo, drawn in the pack's own stylesheet (see the
trademarks notice on the [reference page](../reference/cde.md)); all documents and mail are invented.

[Select it](../tour.md#choosing-a-pack) with `import CDE` (also `Motif`, `Solaris`) or `pack="cde"`. Elements use the Motif class
names — `XmMainWindow`, `XmMenuBar`, `XmCascadeButton`, `XmPulldownMenu`, `XmPushButton`
(`.showAsDefault()`), `XmToggleButton` (square), `XmRadioButton` / `XmRadioBox` (diamond),
`XmTextField`, `XmScrolledText`, `XmScale`, `XmScrollBar`, `XmList` / `XmScrolledList`, `XmOptionMenu`,
`XmComboBox`, `XmFrame`, `XmSeparator`, `XmErrorDialog`, `XmWarningDialog`, `XmQuestionDialog` — and
CDE's own `Workspace`, `DtWindow`, `DtWindowIcon`, `FrontPanel`, `FrontPanelControl`, `WorkspaceSwitch`,
`WorkspaceButton`, `SwitchControl`, `DtIcon`, `DtIconGrid`, `IconPath`, `DtIconButton`, `DtSpinBox`,
`DtComboBox`, `DtTerm`, the Calendar's `CalendarMonth` and `CalendarDay`, and `SolarisLogo`. Icons accept
CDE action names such as `"Dtfile"`, `"Dtpad"`, `"Dtmail"`, `"Dtcm"` and `"Dtprint"`. The
`StandardFrontPanel`, `MainWindow` and `SettingRow` components live in [`mockups/cde/desktop.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/cde/desktop.mockitdown) (a [component file](../components.md#importing-a-component-library)).

## The desktop

The File Manager open on the home folder: its menus, the iconic path from `/` down to `dana`, the path,
the folder's icons on the select colour with `budget.txt` selected, and the item count. The Terminal and the
Calculator are minimised down the workspace's left edge; workspace One is current.

```mockitdown pack="cde" source="true" device="desktop" chrome="none" title="CDE desktop" appearance="both"
// The Common Desktop Environment of Solaris 8 on a Sun's 1152 x 900 screen: the Solaris backdrop, the Terminal and
// the Calculator minimised down the workspace's left edge, the File Manager open on the home folder (its menus, the
// iconic path from / down to dana, the path, the folder's icons on the select colour and the item count) and the
// Front Panel along the bottom, the workspace switch between its controls with workspace One current.
import CDE

Workspace {
  DtWindowIcon("Terminal", icon: "terminal").position(x: 40, y: 46)
  DtWindowIcon("Calculator", icon: "calculator").position(x: 40, y: 128)
  DtWindow("File Manager - dana") {
    XmMainWindow {
      XmMenuBar {
        XmCascadeButton("File")
        XmCascadeButton("Selected")
        XmCascadeButton("View")
        Spacer()
        XmCascadeButton("Help")
      }
      IconPath {
        DtIcon("/", icon: "folder")
        DtIcon("export", icon: "folder")
        DtIcon("home", icon: "folder")
        DtIcon("dana", icon: "folder")
      }
      XmTextField(text: "/export/home/dana")
      DtIconGrid {
        DtIcon("..(go up)", icon: "goUp")
        DtIcon("Mail", icon: "folder")
        DtIcon("projects", icon: "folder")
        DtIcon("survey", icon: "folder")
        DtIcon("budget.txt", icon: "textFile").selected()
        DtIcon("notes.txt", icon: "textFile")
        DtIcon("plot.pm", icon: "image")
        DtIcon("logo.bm", icon: "bitmap")
        DtIcon("report.ps", icon: "document")
        DtIcon("build.sh", icon: "executable")
        DtIcon("regress", icon: "executable")
      }
      .frame(maxHeight: .infinity)
      StatusLine {
        XmLabel("11 Items 2 Hidden")
      }
    }
  }
  .frame(width: 640, height: 560)
  .position(x: 560, y: 310)
  FrontPanel {
    FrontPanelControl("Links", icon: "globe")
    FrontPanelControl("Calendar", icon: "calendar")
    FrontPanelControl("Files", icon: "homeFolder")
    FrontPanelControl("Text Editor", icon: "textEditor")
    FrontPanelControl("Mail", icon: "mailbox")
    WorkspaceSwitch {
      SwitchControl("Lock", icon: "lock")
      WorkspaceButton("One").selected()
      WorkspaceButton("Two")
      SwitchControl("Busy", icon: "globe")
      Spacer()
      WorkspaceButton("Three")
      WorkspaceButton("Four")
      SwitchControl("Exit", icon: "exit")
    }
    FrontPanelControl("Printer", icon: "printer")
    FrontPanelControl("Style Manager", icon: "styleManager")
    FrontPanelControl("Applications", icon: "appManager")
    FrontPanelControl("Help", icon: "help")
    FrontPanelControl("Trash", icon: "trash")
  }
}
```

## Applications running

The Text Editor with a note, active in front of the Mailer reading the Inbox (its message list, buttons and
message) and a Terminal where a build has just finished; the File Manager is minimised.

```mockitdown pack="cde" source="true" device="desktop" chrome="none" title="Text Editor, Mailer and Terminal" appearance="both"
// The Solaris 8 CDE desktop with applications running: a Terminal where a build has just finished and the Mailer
// reading the Inbox (its menus, the message list, the buttons and the message) inactive behind the Text Editor, which
// is active with a note open; the File Manager minimised at the top of the workspace's left edge.
import CDE

Workspace {
  DtWindowIcon("File Manager", icon: "homeFolder").position(x: 40, y: 46)
  DtWindow("Terminal") {
    XmMainWindow {
      XmMenuBar {
        XmCascadeButton("Window")
        XmCascadeButton("Edit")
        XmCascadeButton("Options")
        Spacer()
        XmCascadeButton("Help")
      }
      DtTerm("""
      kestrel% cd projects/survey
      kestrel% make
      cc -O -c survey.c
      cc -O -c regions.c
      cc -o survey survey.o regions.o -lm
      kestrel% ./survey -r north data/1101.dat
      north: 412 responses, 37 regions
      kestrel%
      """)
      .frame(maxHeight: .infinity)
    }
  }
  .frame(width: 560, height: 330)
  .position(x: 420, y: 205)
  .variant(.inactive)
  DtWindow("Mailer - Inbox") {
    XmMainWindow {
      XmMenuBar {
        XmCascadeButton("Mailbox")
        XmCascadeButton("Message")
        XmCascadeButton("Edit")
        XmCascadeButton("Attachments")
        XmCascadeButton("View")
        XmCascadeButton("Compose")
        XmCascadeButton("Move")
        Spacer()
        XmCascadeButton("Help")
      }
      Table(columns: ["Sender", "Subject", "Date and Time", "Size"],
            rows: [["lee", "Field office plots", "Thu Nov 15 09:12", "42/1830"],
                   ["root", "Patch window Saturday", "Thu Nov 15 08:40", "18/612"],
                   ["mara", "Re: Ultra 10 for printing", "Wed Nov 14 17:05", "31/1204"],
                   ["kim", "Survey regions, north", "Wed Nov 14 11:47", "57/2551"],
                   ["lee", "Lunch on Friday?", "Tue Nov 13 12:20", "12/402"],
                   ["facilities", "Room 4 projector", "Mon Nov 12 15:33", "22/877"]])
        .padding(4)
      HStack(spacing: 8) {
        XmPushButton("Delete")
        XmPushButton("Next")
        XmPushButton("Previous")
        XmPushButton("Reply to Sender")
        XmPushButton("Print One")
      }
      .padding(.horizontal, 6)
      XmScrolledText(text: "From: lee@kestrel\nTo: dana@kestrel\nSubject: Field office plots\n\nDana,\n\nThe plots for the north regions are in ~lee/plots.\nCan you check them before they go out on Friday?\n\nLee", rows: 9)
        .padding(4)
        .frame(maxHeight: .infinity)
      StatusLine {
        XmLabel("6 messages, 2 new")
      }
    }
  }
  .frame(width: 660, height: 500)
  .position(x: 730, y: 330)
  .variant(.inactive)
  DtWindow("Text Editor - notes.txt") {
    XmMainWindow {
      XmMenuBar {
        XmCascadeButton("File")
        XmCascadeButton("Edit")
        XmCascadeButton("Format")
        XmCascadeButton("Options")
        Spacer()
        XmCascadeButton("Help")
      }
      XmScrolledText(text: "Survey follow-up, week 46\n\n- Re-run the regional summaries on kestrel\n- Mail the plots to the field office before Friday\n- Ask facilities about the second Ultra 10\n- Back up /export/home before the patch window\n\nOpen questions:\n  Do we keep the old SPARCstation for printing?", rows: 12)
        .padding(4)
        .frame(maxHeight: .infinity)
    }
  }
  .frame(width: 540, height: 390)
  .position(x: 480, y: 580)
  FrontPanel {
    FrontPanelControl("Links", icon: "globe")
    FrontPanelControl("Calendar", icon: "calendar")
    FrontPanelControl("Files", icon: "homeFolder")
    FrontPanelControl("Text Editor", icon: "textEditor")
    FrontPanelControl("Mail", icon: "mailbox")
    WorkspaceSwitch {
      SwitchControl("Lock", icon: "lock")
      WorkspaceButton("One").selected()
      WorkspaceButton("Two")
      SwitchControl("Busy", icon: "globe")
      Spacer()
      WorkspaceButton("Three")
      WorkspaceButton("Four")
      SwitchControl("Exit", icon: "exit")
    }
    FrontPanelControl("Printer", icon: "printer")
    FrontPanelControl("Style Manager", icon: "styleManager")
    FrontPanelControl("Applications", icon: "appManager")
    FrontPanelControl("Help", icon: "help")
    FrontPanelControl("Trash", icon: "trash")
  }
}
```

## Calendar

The Calendar's month view with the day's appointments and the 14th selected, in front of the Style
Manager's row of settings.

```mockitdown pack="cde" source="true" device="desktop" chrome="none" title="Calendar"
// Solaris 8 CDE's Calendar showing November 2001 (the Calendar's menus, the arrows either side of Today, the Day,
// Week, Month and Year views with Month chosen, the month's squares with their appointments, the 14th selected)
// active in front of the Style Manager's row of settings.
import CDE

Workspace {
  DtWindow("Style Manager") {
    XmMainWindow {
      XmMenuBar {
        XmCascadeButton("File")
        Spacer()
        XmCascadeButton("Help")
      }
      HStack(spacing: 4) {
        DtIconButton("Color", icon: "Dtcolor")
        DtIconButton("Font", icon: "Dtfont")
        DtIconButton("Backdrop", icon: "Dtbackdrop")
        DtIconButton("Keyboard", icon: "Dtkeyboard")
        DtIconButton("Mouse", icon: "Dtmouse")
        DtIconButton("Beep", icon: "Dtbeep")
        DtIconButton("Screen", icon: "Dtscreen")
        DtIconButton("Window", icon: "Dtwindow")
        DtIconButton("Startup", icon: "Dtstartup")
      }
      .padding(6)
    }
  }
  .frame(width: 760, height: 150)
  .position(x: 520, y: 100)
  .variant(.inactive)
  DtWindow("Calendar : dana@kestrel") {
    XmMainWindow {
      XmMenuBar {
        XmCascadeButton("File")
        XmCascadeButton("Edit")
        XmCascadeButton("View")
        XmCascadeButton("Browse")
        Spacer()
        XmCascadeButton("Help")
      }
      HStack(spacing: 6) {
        Spacer()
        XmArrowButton("left")
        XmPushButton("Today")
        XmArrowButton("right")
        Spacer()
        XmPushButton("Day")
        XmPushButton("Week")
        XmPushButton("Month").selected()
        XmPushButton("Year")
      }
      .padding(6)
      XmLabel("November 2001").padding(.leading, 12)
      CalendarMonth {
        XmLabel("Sun")
        XmLabel("Mon")
        XmLabel("Tue")
        XmLabel("Wed")
        XmLabel("Thu")
        XmLabel("Fri")
        XmLabel("Sat")
        CalendarDay()
        CalendarDay()
        CalendarDay()
        CalendarDay()
        CalendarDay("1")
        CalendarDay("2") {
          Text("16:00 Seminar")
        }
        CalendarDay("3")
        CalendarDay("4")
        CalendarDay("5") {
          Text("9:00 Staff")
        }
        CalendarDay("6")
        CalendarDay("7")
        CalendarDay("8") {
          Text("14:00 Budget")
        }
        CalendarDay("9")
        CalendarDay("10")
        CalendarDay("11")
        CalendarDay("12") {
          Text("9:00 Staff")
        }
        CalendarDay("13")
        CalendarDay("14") {
          Text("10:30 Dentist")
          Text("15:00 Lee")
        }
        .selected()
        CalendarDay("15")
        CalendarDay("16") {
          Text("Plots due")
        }
        CalendarDay("17")
        CalendarDay("18")
        CalendarDay("19") {
          Text("9:00 Staff")
        }
        CalendarDay("20")
        CalendarDay("21")
        CalendarDay("22") {
          Text("Thanksgiving")
        }
        CalendarDay("23")
        CalendarDay("24")
        CalendarDay("25")
        CalendarDay("26") {
          Text("9:00 Staff")
        }
        CalendarDay("27") {
          Text("Survey report")
        }
        CalendarDay("28")
        CalendarDay("29")
        CalendarDay("30") {
          Text("Patch window")
        }
        CalendarDay()
      }
      .frame(maxHeight: .infinity)
    }
  }
  .frame(width: 640, height: 600)
  .position(x: 610, y: 480)
  FrontPanel {
    FrontPanelControl("Links", icon: "globe")
    FrontPanelControl("Calendar", icon: "calendar")
    FrontPanelControl("Files", icon: "homeFolder")
    FrontPanelControl("Text Editor", icon: "textEditor")
    FrontPanelControl("Mail", icon: "mailbox")
    WorkspaceSwitch {
      SwitchControl("Lock", icon: "lock")
      WorkspaceButton("One").selected()
      WorkspaceButton("Two")
      SwitchControl("Busy", icon: "globe")
      Spacer()
      WorkspaceButton("Three")
      WorkspaceButton("Four")
      SwitchControl("Exit", icon: "exit")
    }
    FrontPanelControl("Printer", icon: "printer")
    FrontPanelControl("Style Manager", icon: "styleManager")
    FrontPanelControl("Applications", icon: "appManager")
    FrontPanelControl("Help", icon: "help")
    FrontPanelControl("Trash", icon: "trash")
  }
}
```

## Text Editor

`dtpad` with its **Edit** menu pulled down: armed items get a raised bevel, mnemonics are underlined and
accelerators sit on the right. The work area is an `XmScrolledText`; the status line shows the
cursor position.

```mockitdown source="true" chrome="window" title="Text Editor - notes.txt" width="820" height="560" appearance="both"
import CDE

XmMainWindow {
  XmMenuBar {
    XmCascadeButton("File")
    XmPulldownMenu("Edit", open: true) {
      XmMenuItem("Undo", shortcut: "Ctrl+Z")
      XmSeparator()
      XmMenuItem("Cut", shortcut: "Ctrl+X")
      XmMenuItem("Copy", shortcut: "Ctrl+C").selected()
      XmMenuItem("Paste", shortcut: "Ctrl+V")
      XmMenuItem("Clear").disabled()
      XmMenuItem("Delete")
      XmSeparator()
      XmMenuItem("Select All", shortcut: "Ctrl+/")
      XmMenuItem("Find/Change...", shortcut: "Ctrl+F")
      XmMenuItem("Check Spelling...")
    }
    XmCascadeButton("Format")
    XmCascadeButton("Options")
    Spacer()
    XmCascadeButton("Help")
  }
  XmScrolledText(text: "Survey follow-up, week 47\n\n- Re-run the regional summaries on kestrel\n- Mail the plots to the field office before Friday\n- Ask facilities about the second Ultra 10\n- Back up /export/home before the patch window\n\nOpen questions:\n  Do we keep the old SPARCstation for printing?", rows: 14)
    .padding(6)
    .frame(maxHeight: .infinity)
  StatusLine {
    XmLabel("Line: 3")
    XmLabel("Total: 9").padding(.leading, 16)
    Spacer()
    XmLabel("INS")
  }
}
```

## A settings dialog with every control

An invented Style Manager-like dialog: `XmFrame` groups holding an `XmRadioBox` (diamonds),
`XmToggleButton`s (squares), `XmScale`s with their values, an `XmOptionMenu` with its small raised bar
indicator, a `DtComboBox`, a `DtSpinBox`, an `XmTextField` with keyboard focus, an `XmScrolledList`, a
colour palette and the dialog's push buttons with the default ring around **OK**.

```mockitdown source="true" chrome="window" title="Style Manager - Mouse and Screen" width="900" height="660"
import CDE
import "cde/desktop"

XmForm {
  HStack(spacing: 8) {
    DtIconButton("Color", icon: "Dtcolor")
    DtIconButton("Font", icon: "Dtfont")
    DtIconButton("Backdrop", icon: "Dtbackdrop")
    DtIconButton("Keyboard", icon: "Dtkeyboard")
    DtIconButton("Mouse", icon: "Dtmouse").selected()
    DtIconButton("Beep", icon: "Dtbeep")
    DtIconButton("Screen", icon: "Dtscreen")
    DtIconButton("Window", icon: "Dtwindow")
    DtIconButton("Startup", icon: "Dtstartup")
  }
  HStack(alignment: .top, spacing: 14) {
    VStack(alignment: .stretch, spacing: 10) {
      XmFrame("Mouse") {
        XmRadioBox("Handedness", items: ["Right-handed", "Left-handed"], selection: "Right-handed", orientation: .horizontal)
        XmToggleButton("Button 2 for: Adjust", checked: true)
        XmToggleButton("Button 2 for: Transfer")
        XmScale("Double-click (sec)", value: 0.5, in: 0...1)
        XmScale("Acceleration", value: 4, in: 1...10)
      }
      XmFrame("Screen saver") {
        SettingRow(label: "Saver:") {
          XmOptionMenu(items: ["Blank screen", "Swarm", "Pyro", "Flame"], selection: "Swarm").frame(width: 170)
        }
        SettingRow(label: "Start after:") {
          DtSpinBox(value: "10 min")
        }
        SettingRow(label: "Lock message:") {
          XmTextField(text: "Back at 3pm").state(.focused).frame(width: 170)
        }
      }
    }
    .frame(maxWidth: .infinity)
    VStack(alignment: .stretch, spacing: 10) {
      XmFrame("Palette") {
        XmScrolledList {
          XmListItem("Alpine")
          XmListItem("Charcoal")
          XmListItem("Crimson")
          XmListItem("Default").selected()
          XmListItem("Desert")
          XmListItem("Lilac")
          XmListItem("SouthWest")
        }
        .frame(height: 150)
        ColorSwatches(colors: ["#b54a7b", "#adb5c6", "#9494a5", "#fff7ef", "#63639c", "#524a8c", "#5a636b", "#dedee7"], selection: 0)
      }
      XmFrame("Window focus") {
        DtComboBox(items: ["Click In Window", "Point In Window"], selection: "Click In Window")
        XmToggleButton("Raise window when made active", checked: true)
        XmToggleButton("Allow primary windows on top").disabled()
      }
    }
    .frame(width: 330)
  }
  Spacer()
  XmSeparator()
  HStack(spacing: 18) {
    Spacer()
    XmPushButton("OK").showAsDefault()
    XmPushButton("Apply")
    XmPushButton("Cancel")
    XmPushButton("Help")
    Spacer()
  }
}
.padding(12)
```

## Error dialog

An `XmErrorDialog` raised by the File Manager: the dialog has its own dtwm frame (window menu and
title only), the error symbol beside the message, a separator and the action area below.

```mockitdown source="true" chrome="window" title="File Manager - /export/home/dana" width="760" height="460" appearance="both"
import CDE
import "cde/desktop"

MainWindow(menus: ["File", "Selected", "View", "Help"], status: "Copying 1 item") {
  DtIconGrid {
    DtIcon("..", icon: "folder")
    DtIcon("Mail", icon: "folder")
    DtIcon("report.ps", icon: "printer").selected()
    DtIcon("notes.txt", icon: "doc")
  }
  .frame(maxHeight: .infinity)
}

XmErrorDialog("File Manager - Copy Error",
              message: "Unable to copy \"report.ps\" to /net/fileserv/shared:\nPermission denied.",
              buttons: ["OK", "Help"], primary: "OK")
```
