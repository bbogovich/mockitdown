# Windows 95

The **win95** pack imitates **Windows 95** (1995) in its *Windows Standard* colour scheme: grey
`#c0c0c0` 3D objects with the two-pixel bevel (white on the lit edges, dark grey and black on the
shadowed ones), raised for buttons and window frames and sunken for edit controls and white
wells; solid navy captions (grey when inactive) with the application icon at the left and the
Minimize, Maximize and Close buttons at the right, a small gap before Close; MS Sans Serif 8 pt;
navy selection with the dotted focus rectangle; progress bars of navy blocks; and the teal desktop
with the taskbar, the **Start** button and the clock. The Start button carries the Windows logo, the waving flag
drawn in the pack's own stylesheet, and the Start menu's banner reads Windows 95 (see the trademarks notice on the
[reference page](../reference/win95.md)); the documents, files and people in the examples are invented.

How Windows 95 brought the Start menu and the taskbar is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#windows-95-and-the-start-menu).

The screen is an 800 × 600 Super VGA display in 256 colours, the way most Windows 95 machines ran it: only the
twenty static colours of the system palette are painted (the sixteen VGA colours, the pale green `#c0dcc0`, the
sky blue `#a6caf0`, the cream `#fffbf0` and the grey `#a0a0a4`), so the bevels' 3D light is the face grey and a
tooltip is cream. The pack draws its own 16 × 16 icons, shown at 32 × 32 on the desktop, in folders and in the Start
menu: My Computer, Network Neighborhood, Inbox, the Recycle Bin, My Briefcase, folders, documents, drives, Control
Panel, Printers, the Start menu's Programs, Documents, Settings, Find, Help, Run and Shut Down, Explorer, WordPad,
Paint, Minesweeper and the toolbars' buttons; other icons are written as their words. Shared examples are drawn as
Windows 95 could show them: pictures dithered to the palette, a segmented control as option buttons, a switch as a
check box and a toast as a message box in the middle of the screen.

[Select it](../tour.md#choosing-a-pack) with `import Windows95` (also `Win95`, `Win32`) or `pack="win95"` on the fence. A desktop
fence gets the window frame automatically (default size 800 × 600); use `chrome="none"` for the whole
desktop. Element names follow Win32 and the shell: `Window`, `DialogBody`, `PropertySheet`,
`MessageBox`, `Wizard`, `TabControl`, `TabPage`, `GroupBox`, `PushButton`, `DefaultButton`,
`CheckBox`, `OptionButton`, `RadioButtonList`, `TextBox`, `ComboBox`, `UpDown`, `TrackBar`,
`ProgressBar`, `ScrollBar`, `MonthCalendar`, `ListView`, `IconView`, `FileIcon`, `TreeView`,
`PaneHeader`, `StatusBar`, `MenuBar`, `ToolBar`, `Desktop`, `DesktopIcon`, `Taskbar`, `StartButton`,
`StartMenu`, `StartMenuItem`, `CascadeMenu`, `Tray`, `Notepad`, `MSDOSPrompt`,
`ControlPanelItem`, WordPad's `Ruler` and `RichEdit`, Minesweeper's `MineCounter`, `FaceButton`, `MineField` and
`MineCell`, Paint's `PaintToolBox`, `PaintTool`, `Workspace` and `ColorBox`, and `WindowsLogo` — `mockitdown elements win95` lists them all. The dark appearance is the
**High Contrast Black** scheme Windows 95 shipped: black faces, white text and edges, purple
captions and selection, green grey-text. The black of an icon is drawn dark grey (`#808080`) there, so that
its outlines still show on the black faces.

## The desktop

Windows 95 as Setup leaves it: the teal desktop with My Computer, Network Neighborhood, Inbox, the Recycle Bin and
My Briefcase down its left edge, My Computer open on the drives, Control Panel and Printers, and the Start menu open
with the Windows 95 banner and Programs beside it. The Start menu has the focus, so My Computer's caption is grey.

```mockitdown pack="win95" source="true" chrome="none" title="Windows 95 desktop" appearance="both" height="600"
// Windows 95 (1995) as Setup leaves it, in the Windows Standard colour scheme on an 800 x 600 Super VGA screen in
// 256 colours: the teal desktop with its icons down the left edge, My Computer open on its drives, Control Panel
// and Printers, and the Start menu open over the taskbar with the Windows 95 banner and Programs beside it. The
// Start menu has the focus, so My Computer's caption is grey and its taskbar button is not pressed.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("My Computer", systemImage: "my.computer").position(x: 38, y: 38)
    DesktopIcon("Network Neighborhood", systemImage: "network").position(x: 38, y: 112)
    DesktopIcon("Inbox", systemImage: "inbox").position(x: 38, y: 186)
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 38, y: 260)
    DesktopIcon("My Briefcase", systemImage: "briefcase").position(x: 38, y: 334)
    Window("My Computer", systemImage: "my.computer") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Help")
      }
      IconView {
        FileIcon("3½ Floppy (A:)", systemImage: "floppy")
        FileIcon("(C:)", systemImage: "drive").selected()
        FileIcon("(D:)", systemImage: "cdrom")
        FileIcon("Control Panel", systemImage: "control.panel")
        FileIcon("Printers", systemImage: "printers")
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      StatusBar {
        StatusBarPanel("1 object(s) selected").frame(width: 150)
        StatusBarPanel("Free Space: 312MB, Capacity: 520MB")
      }
    }
    .variant(.inactive)
    .frame(width: 400, height: 250)
    .position(x: 540, y: 150)
    StartMenu {
      StartMenuItem("Programs", systemImage: "programs", submenu: true).selected()
      StartMenuItem("Documents", systemImage: "documents", submenu: true)
      StartMenuItem("Settings", systemImage: "settings", submenu: true)
      StartMenuItem("Find", systemImage: "find", submenu: true)
      StartMenuItem("Help", systemImage: "help")
      StartMenuItem("Run...", systemImage: "run")
      Divider()
      StartMenuItem("Shut Down...", systemImage: "shut.down")
    }
    .position(x: 92, y: 432)
    CascadeMenu {
      MenuItem("Accessories", systemImage: "programs") { MenuItem("Calculator", systemImage: "calculator") }
      MenuItem("StartUp", systemImage: "programs") { MenuItem("(Empty)") }
      MenuItem("Microsoft Exchange", systemImage: "inbox")
      MenuItem("MS-DOS Prompt", systemImage: "msdos")
      MenuItem("The Microsoft Network", systemImage: "network")
      MenuItem("Windows Explorer", systemImage: "explorer")
    }
    .position(x: 252, y: 350)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton().selected()
    TaskbarButton("My Computer", systemImage: "my.computer")
    Tray {
      TrayIcon("volume")
      Clock("10:42 AM")
    }
  }
}
```

## Applications running

Windows Explorer exploring drive C behind WordPad with a letter, and Minesweeper in front with a Beginner game under
way; the taskbar has a button for each window, the active one pressed.

```mockitdown pack="win95" source="true" chrome="none" title="Windows 95 with applications running" appearance="both" height="600"
// Windows 95 with applications running: Windows Explorer exploring drive C behind WordPad with a letter, and
// Minesweeper in front, a Beginner game under way. Only the front window is active: its caption navy, the others
// grey; the taskbar holds a button for each window, Minesweeper's pressed.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("My Computer", systemImage: "my.computer").position(x: 38, y: 38)
    DesktopIcon("Network Neighborhood", systemImage: "network").position(x: 38, y: 112)
    DesktopIcon("Inbox", systemImage: "inbox").position(x: 38, y: 186)
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 38, y: 260)
    DesktopIcon("My Briefcase", systemImage: "briefcase").position(x: 38, y: 334)
    Window("Exploring - (C:)", systemImage: "explorer") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Tools")
        MenuBarItem("Help")
      }
      ToolBar {
        ComboBox(items: ["(C:)"], selection: "(C:)").frame(width: 130)
        ToolBarButton(systemImage: "up.folder")
        Divider()
        ToolBarButton(systemImage: "cut")
        ToolBarButton(systemImage: "copy")
        ToolBarButton(systemImage: "paste")
        Divider()
        ToolBarButton(systemImage: "undo")
        Divider()
        ToolBarButton(systemImage: "delete")
        ToolBarButton(systemImage: "properties")
        Divider()
        ToolBarButton(systemImage: "large.icons")
        ToolBarButton(systemImage: "small.icons")
        ToolBarButton(systemImage: "list")
        ToolBarButton(systemImage: "details").selected()
      }
      HStack(spacing: 2) {
        VStack(spacing: 0) {
          PaneHeader("All Folders")
          TreeView {
            TreeViewItem("Desktop", systemImage: "app", expanded: true) {
              TreeViewItem("My Computer", systemImage: "my.computer", expanded: true) {
                TreeViewItem("3½ Floppy (A:)", systemImage: "floppy")
                TreeViewItem("(C:)", systemImage: "drive", expanded: true) {
                  TreeViewItem("My Documents", systemImage: "folder")
                  TreeViewItem("Program Files", systemImage: "folder")
                  TreeViewItem("Windows", systemImage: "folder")
                }
                .selected()
                TreeViewItem("(D:)", systemImage: "cdrom")
                TreeViewItem("Control Panel", systemImage: "control.panel")
                TreeViewItem("Printers", systemImage: "printers")
              }
              TreeViewItem("Network Neighborhood", systemImage: "network")
              TreeViewItem("Recycle Bin", systemImage: "recycle.bin")
            }
          }
          .frame(maxHeight: .infinity)
        }
        .frame(width: 170)
        .frame(maxHeight: .infinity)
        VStack(spacing: 0) {
          PaneHeader("Contents of '(C:)'")
          ListView(columns: ["Name", "Size", "Type", "Modified"], selectedRows: [1]) {
            TableRow { Label("My Documents", systemImage: "folder"); Text(""); Text("Folder"); Text("8/24/95 9:30 AM") }
            TableRow { Label("Program Files", systemImage: "folder"); Text(""); Text("Folder"); Text("8/24/95 9:12 AM") }
            TableRow { Label("Windows", systemImage: "folder"); Text(""); Text("Folder"); Text("8/24/95 9:02 AM") }
            TableRow { Label("Autoexec.bat", systemImage: "text.document"); Text("1KB"); Text("MS-DOS Batch File"); Text("8/24/95 9:40 AM") }
            TableRow { Label("Command.com", systemImage: "msdos"); Text("92KB"); Text("MS-DOS Application"); Text("7/11/95 9:50 AM") }
            TableRow { Label("Config.sys", systemImage: "text.document"); Text("1KB"); Text("System file"); Text("8/24/95 9:40 AM") }
          }
          .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .padding(.top, 2)
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      StatusBar {
        StatusBarPanel("1 object(s) selected").frame(width: 170)
        StatusBarPanel("Disk free space: 312MB")
      }
    }
    .variant(.inactive)
    .frame(width: 520, height: 300)
    .position(x: 330, y: 164)
    Window("Letter - WordPad", systemImage: "wordpad") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Insert")
        MenuBarItem("Format")
        MenuBarItem("Help")
      }
      ToolBar {
        ToolBarButton(systemImage: "new")
        ToolBarButton(systemImage: "open")
        ToolBarButton(systemImage: "save")
        Divider()
        ToolBarButton(systemImage: "print")
        Divider()
        ToolBarButton(systemImage: "cut")
        ToolBarButton(systemImage: "copy")
        ToolBarButton(systemImage: "paste")
        ToolBarButton(systemImage: "undo")
      }
      ToolBar {
        ComboBox(items: ["Times New Roman"], selection: "Times New Roman").frame(width: 130)
        ComboBox(items: ["10"], selection: "10").frame(width: 42)
        ToolBarButton(systemImage: "bold")
        ToolBarButton(systemImage: "italic")
        ToolBarButton(systemImage: "underline")
        ToolBarButton(systemImage: "text.color")
        Divider()
        ToolBarButton(systemImage: "align.left").selected()
        ToolBarButton(systemImage: "align.center")
        ToolBarButton(systemImage: "align.right")
        ToolBarButton(systemImage: "bullets")
      }
      Ruler()
      RichEdit(text: "14 Quay Street\nPortsea\n\n3 September 1995\n\nDear Ana,\n\nThe harbour photographs came back from the printer today, and the\nlighthouse ones are the best of the lot. I have scanned two of them\nin Paint so that we can use them for the club newsletter.\n\nShall we meet on Saturday to choose the rest?")
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      StatusBar {
        StatusBarPanel("For Help, press F1")
        StatusBarPanel("NUM").frame(width: 40)
      }
    }
    .variant(.inactive)
    .frame(width: 470, height: 330)
    .position(x: 525, y: 290)
    Window("Minesweeper", systemImage: "minesweeper") {
      MenuBar {
        MenuBarItem("Game")
        MenuBarItem("Help")
      }
      VStack(spacing: 6) {
        HStack {
          MineCounter("008")
          Spacer()
          FaceButton()
          Spacer()
          MineCounter("042")
        }
        MineField {
          MineCell(kind: .open); MineCell(kind: .open); MineCell(kind: .open); MineCell("1", kind: .n1); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden)
          MineCell(kind: .open); MineCell(kind: .open); MineCell(kind: .open); MineCell("1", kind: .n1); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden)
          MineCell("1", kind: .n1); MineCell("1", kind: .n1); MineCell(kind: .open); MineCell("1", kind: .n1); MineCell("2", kind: .n2); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden)
          MineCell(kind: .hidden); MineCell("1", kind: .n1); MineCell(kind: .open); MineCell(kind: .open); MineCell("1", kind: .n1); MineCell(kind: .flag); MineCell("2", kind: .n2); MineCell(kind: .hidden); MineCell(kind: .hidden)
          MineCell(kind: .hidden); MineCell("2", kind: .n2); MineCell("1", kind: .n1); MineCell(kind: .open); MineCell("1", kind: .n1); MineCell("1", kind: .n1); MineCell("2", kind: .n2); MineCell("3", kind: .n3); MineCell(kind: .hidden)
          MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell("1", kind: .n1); MineCell(kind: .open); MineCell(kind: .open); MineCell(kind: .open); MineCell("1", kind: .n1); MineCell(kind: .hidden); MineCell(kind: .hidden)
          MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell("2", kind: .n2); MineCell("1", kind: .n1); MineCell(kind: .open); MineCell(kind: .open); MineCell("1", kind: .n1); MineCell(kind: .flag); MineCell(kind: .hidden)
          MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell("1", kind: .n1); MineCell(kind: .open); MineCell("1", kind: .n1); MineCell("3", kind: .n3); MineCell(kind: .hidden); MineCell(kind: .hidden)
          MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell(kind: .hidden); MineCell("2", kind: .n2); MineCell("1", kind: .n1); MineCell("1", kind: .n1); MineCell("1", kind: .n1); MineCell(kind: .hidden); MineCell(kind: .hidden)
        }
      }
    }
    .position(x: 664, y: 398)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton()
    TaskbarButton("Exploring - (C:)", systemImage: "explorer")
    TaskbarButton("Letter - WordPad", systemImage: "wordpad")
    TaskbarButton("Minesweeper", systemImage: "minesweeper").selected()
    Tray {
      TrayIcon("volume")
      Clock("11:07 AM")
    }
  }
}
```

## Paint

Paint with its tool box, the brush chosen, the colour box along the bottom and a picture on the grey workspace.

```mockitdown pack="win95" source="true" chrome="none" title="Paint" height="600"
// Windows 95: Paint with a picture of a harbour, its tool box at the left with the brush chosen and the colour box
// along the bottom, on the desktop with its icons and a taskbar button for the window. The colours Paint asks
// for beyond the twenty static ones of a 256-colour screen are shown as their nearest.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("My Computer", systemImage: "my.computer").position(x: 38, y: 38)
    DesktopIcon("Network Neighborhood", systemImage: "network").position(x: 38, y: 112)
    DesktopIcon("Inbox", systemImage: "inbox").position(x: 38, y: 186)
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 38, y: 260)
    DesktopIcon("My Briefcase", systemImage: "briefcase").position(x: 38, y: 334)
    Window("harbour - Paint", systemImage: "paint") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Image")
        MenuBarItem("Options")
        MenuBarItem("Help")
      }
      HStack(alignment: .top, spacing: 0) {
        PaintToolBox {
          PaintTool(systemImage: "freeSelect")
          PaintTool(systemImage: "select")
          PaintTool(systemImage: "eraser")
          PaintTool(systemImage: "fill")
          PaintTool(systemImage: "pick")
          PaintTool(systemImage: "magnifier")
          PaintTool(systemImage: "pencil")
          PaintTool(systemImage: "brush").selected()
          PaintTool(systemImage: "airbrush")
          PaintTool(systemImage: "text")
          PaintTool(systemImage: "line")
          PaintTool(systemImage: "curve")
          PaintTool(systemImage: "rectangle")
          PaintTool(systemImage: "polygon")
          PaintTool(systemImage: "ellipse")
          PaintTool(systemImage: "roundRect")
        }
        Workspace {
          Canvas {
            Rectangle().fill("#a6caf0").frame(width: 440, height: 170).position(x: 220, y: 85)
            Circle().fill("#ffff00").frame(width: 44, height: 44).position(x: 360, y: 50)
            Rectangle().fill("#008000").frame(width: 150, height: 40).position(x: 75, y: 160)
            Rectangle().fill("#ffffff").frame(width: 18, height: 80).position(x: 70, y: 100)
            Rectangle().fill("#ff0000").frame(width: 18, height: 14).position(x: 70, y: 66)
            Rectangle().fill("#000080").frame(width: 440, height: 130).position(x: 220, y: 235)
            Rectangle().fill("#0000ff").frame(width: 300, height: 6).position(x: 260, y: 200)
            Rectangle().fill("#0000ff").frame(width: 200, height: 6).position(x: 300, y: 250)
            Rectangle().fill("#800000").frame(width: 110, height: 22).position(x: 270, y: 190)
            Rectangle().fill("#ffffff").frame(width: 4, height: 70).position(x: 270, y: 144)
            Rectangle().fill("#fffbf0").frame(width: 40, height: 50).position(x: 292, y: 150)
          }
          .frame(width: 440, height: 300)
          .padding(4)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      ColorBox(colors: ["#000000", "#808080", "#800000", "#808000", "#008000", "#008080", "#000080", "#800080",
                        "#808000", "#008080", "#0000ff", "#000080", "#800080", "#800000",
                        "#ffffff", "#c0c0c0", "#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff",
                        "#fffbf0", "#c0dcc0", "#a6caf0", "#a0a0a4", "#ff00ff", "#ff0000"],
               selection: "#000000")
      StatusBar {
        StatusBarPanel("For Help, click Help Topics on the Help Menu.")
        StatusBarPanel("").frame(width: 90)
        StatusBarPanel("").frame(width: 90)
      }
    }
    .frame(width: 660, height: 500)
    .position(x: 440, y: 270)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton()
    TaskbarButton("harbour - Paint", systemImage: "paint").selected()
    Tray {
      TrayIcon("volume")
      Clock("2:15 PM")
    }
  }
}
```

## Exploring a drive

Windows Explorer: the menu bar and the toolbar with the folder combo, the raised pane captions over
the folder tree (dotted lines, `+`/`−` boxes, the selected folder in navy with its focus rectangle)
and a `ListView` in Details view with raised column headers, then the status bar with its sunken
panels and size grip. The bars are the `ExplorerBars` component.

```mockitdown pack="win95" source="true" appearance="both" width="800" height="520" title="Exploring - Projects (C:)"
import "win95/shell"

VStack(spacing: 0) {
  ExplorerBars(folder: "Projects")
  HStack(spacing: 2) {
    VStack(spacing: 0) {
      PaneHeader("All Folders")
      TreeView {
        TreeViewItem("Desktop", systemImage: "app", expanded: true) {
          TreeViewItem("My Computer", systemImage: "my.computer", expanded: true) {
            TreeViewItem("3½ Floppy (A:)", systemImage: "floppy")
            TreeViewItem("Hard Disk (C:)", systemImage: "drive", expanded: true) {
              TreeViewItem("Games", systemImage: "folder")
              TreeViewItem("Program Files", systemImage: "folder")
              TreeViewItem("Projects", systemImage: "folder", expanded: true) {
                TreeViewItem("Orchard", systemImage: "folder")
                TreeViewItem("Recipes", systemImage: "folder").selected()
              }
              TreeViewItem("Temp", systemImage: "folder")
              TreeViewItem("Windows", systemImage: "folder")
            }
            TreeViewItem("CD-ROM (D:)", systemImage: "cdrom")
            TreeViewItem("Control Panel", systemImage: "control.panel")
            TreeViewItem("Printers", systemImage: "printers")
          }
          TreeViewItem("Network Neighborhood", systemImage: "network")
          TreeViewItem("Recycle Bin", systemImage: "recycle.bin")
        }
      }
      .frame(maxHeight: .infinity)
    }
    .frame(width: 250)
    .frame(maxHeight: .infinity)
    VStack(spacing: 0) {
      PaneHeader("Contents of 'C:\\Projects\\Recipes'")
      ListView(columns: ["Name", "Size", "Type", "Modified"], selectedRows: [2]) {
        TableRow { Label("Desserts", systemImage: "folder"); Text(""); Text("Folder"); Text("3/14/96 6:40 PM") }
        TableRow { Label("Breads.txt", systemImage: "doc"); Text("4KB"); Text("Text Document"); Text("1/02/96 9:12 AM") }
        TableRow { Label("Soups.wri", systemImage: "doc"); Text("18KB"); Text("Write Document"); Text("2/20/96 7:55 PM") }
        TableRow { Label("Pantry.xls", systemImage: "chart.bar"); Text("9KB"); Text("Worksheet"); Text("3/08/96 4:21 PM") }
        TableRow { Label("Shopping.txt", systemImage: "doc"); Text("1KB"); Text("Text Document"); Text("3/30/96 11:05 AM") }
        TableRow { Label("Index.bmp", systemImage: "photo"); Text("230KB"); Text("Bitmap Image"); Text("12/11/95 10:31 AM") }
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity)
  }
  .padding(.top, 2)
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  StatusBar {
    StatusBarPanel("1 object(s) selected").frame(width: 250)
    StatusBarPanel("17.6KB")
  }
}
```

## Display Properties

A property sheet (`PropertySheet` at the root gives the caption **?** and **Close** only): the
tabs with the raised, clipped corners and the taller selected tab, the monitor preview (#1), the
wallpaper list box (#2) with its selection and focus rectangle, the **Display** combo (#3) and the
**OK** default button (#4) with its black outline and dotted focus rectangle. **Apply** is greyed
out with the embossed grey text.

```mockitdown pack="win95" width="420" height="440" title="Display Properties"
import "win95/shell"

PropertySheet {
  TabControl(selection: "Background") {
    TabPage("Background") {
      Monitor { Color.teal }
        .callout(1, alignment: .trailing)
      HStack(alignment: .top, spacing: 10) {
        GroupBox("Pattern") {
          ListBox {
            ListItem("(None)").selected()
            ListItem("Bricks")
            ListItem("Buttons")
            ListItem("Cargo Net")
            ListItem("Circuits")
          }
          .frame(height: 76)
          PushButton("Edit Pattern...").disabled()
        }
        .frame(maxWidth: .infinity)
        GroupBox("Wallpaper") {
          ListBox {
            ListItem("(None)")
            ListItem("Clouds").selected()
            ListItem("Pinstripe")
            ListItem("Sandstone")
            ListItem("Weave")
          }
          .frame(height: 76)
          .callout(2, alignment: .trailing)
          HStack(spacing: 6) {
            Text("Display:")
            ComboBox(items: ["Tile", "Center"], selection: "Tile").frame(width: 80)
              .callout(3, alignment: .bottom)
          }
          PushButton("Browse...")
        }
        .frame(maxWidth: .infinity)
      }
    }
    TabPage("Screen Saver") { }
    TabPage("Appearance") { }
    TabPage("Settings") { }
  }
  .frame(maxHeight: .infinity)
  HStack(spacing: 6) {
    Spacer()
    DefaultButton("OK").callout(4, alignment: .leading)
    PushButton("Cancel")
    PushButton("Apply").disabled()
  }
}
```

## Date/Time Properties

Another property sheet with the classic controls: `DropDownList` and `UpDown` for month and year,
the `MonthCalendar`, a sunken time field with spinner, check boxes, option buttons in a group box and
a `TrackBar`.

```mockitdown pack="win95" source="true" width="460" height="350" title="Date/Time Properties"
import "win95/shell"

PropertySheet {
  TabControl(selection: "Date & Time") {
    TabPage("Date & Time") {
      HStack(alignment: .top, spacing: 10) {
        GroupBox("Date") {
          HStack(spacing: 6) {
            DropDownList(items: ["April"], selection: "April").frame(width: 90)
            UpDown(value: 1996)
          }
          MonthCalendar(selection: "1996-04-12")
        }
        GroupBox("Time") {
          TextBox(text: "4:20:15 PM")
          RadioButtonList(items: ["12-hour clock", "24-hour clock"], selection: "12-hour clock")
          CheckBox("Show clock on taskbar", checked: true).state(.focused)
          CheckBox("Chime every hour")
          TrackBar(value: 6, in: 0...10, ticks: 10, minLabel: "Soft", maxLabel: "Loud")
        }
      }
      Text("Current time zone: Mountain Standard Time")
    }
    TabPage("Time Zone") { }
  }
  .frame(maxHeight: .infinity)
  SheetButtons(applyEnabled: true)
}
```

## Add Printer Wizard

The wizard layout: the picture panel at the left, the instructions and choices at the right, and
**< Back**, **Next >** (the default button) and **Cancel** under the etched line.

```mockitdown pack="win95" width="500" height="360" title="Add Printer Wizard"
DialogBody {
  Wizard("How is this printer attached to your computer?", subtitle: "If it is directly attached to your computer, click Local Printer. If it is attached to another computer, click Network Printer.", systemImage: "printer") {
    RadioButtonList(items: ["Local printer", "Network printer"], selection: "Local printer")
    Spacer()
    ProgressBar("Searching for drivers...", value: 0.45)
  } actions: {
    PushButton("< Back").disabled()
    DefaultButton("Next >")
    PushButton("Cancel")
  }
}
.padding(0)
```

## Notepad with a message box

Notepad: the menu bar with **File** open on a drop-down menu, the white edit area in Fixedsys with
both scroll bars and the size box, then the question `MessageBox` that closing an unsaved file
brings up — the speech-balloon icon, **Yes** as the default button.

```mockitdown pack="win95" source="true" width="560" height="380" title="PLANTING.TXT - Notepad"
import "win95/shell"

VStack(alignment: .leading, spacing: 0) {
  MenuBar {
    DropDownMenu("File") {
      MenuItem("New")
      MenuItem("Open...")
      MenuItem("Save")
      MenuItem("Save As...")
      Divider()
      MenuItem("Page Setup...")
      MenuItem("Print").selected()
      Divider()
      MenuItem("Exit")
    }
    MenuBarItem("Edit")
    MenuBarItem("Search")
    MenuBarItem("Help")
  }
  ScrolledEdit(text: "Planting schedule - north field\n\nMarch    prune the old apple rows\nApril    plant 40 pear saplings (row 7)\nMay      graft the plum stock\nJune     net the cherries before the birds do\n\nCall the nursery on Tuesday about the\ndelivery of the stakes and the drip line.", position: 0.1)
}
.frame(maxWidth: .infinity, maxHeight: .infinity)

MessageBox("Notepad", message: "The text in the PLANTING.TXT file has changed.\n\nDo you want to save the changes?", severity: .question, buttons: ["Yes", "No", "Cancel"], primary: "Yes")
```

## Control Panel

The Control Panel folder in Large Icons view: applets as 32-pixel icons in a sunken white well, one
selected, a tooltip, and the status bar counting the objects.

```mockitdown pack="win95" appearance="both" width="560" height="400" title="Control Panel"
import "win95/shell"

VStack(spacing: 0) {
  Menus(titles: ["File", "Edit", "View", "Help"])
  IconView {
    ControlPanelItem("Accessibility Options", systemImage: "accessibility")
    ControlPanelItem("Add New Hardware", systemImage: "add.hardware")
    ControlPanelItem("Add/Remove Programs", systemImage: "add.remove")
    ControlPanelItem("Date/Time", systemImage: "date.time")
    ToolTip("Changes display settings") {
      ControlPanelItem("Display", systemImage: "display").selected()
    }
    ControlPanelItem("Fonts", systemImage: "fonts")
    ControlPanelItem("Keyboard", systemImage: "keyboard")
    ControlPanelItem("Modems", systemImage: "modems")
    ControlPanelItem("Mouse", systemImage: "mouse")
    ControlPanelItem("Multimedia", systemImage: "multimedia")
    ControlPanelItem("Network", systemImage: "network")
    ControlPanelItem("Passwords", systemImage: "passwords")
    ControlPanelItem("Printers", systemImage: "printers")
    ControlPanelItem("Regional Settings", systemImage: "regional")
    ControlPanelItem("Sounds", systemImage: "sounds")
    ControlPanelItem("System", systemImage: "system")
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  StatusBar {
    StatusBarPanel("16 object(s)").frame(width: 200)
    StatusBarPanel("Changes the display settings")
  }
}
```

## Copying files

The file-copy progress dialog: the animation strip with the page flying between two folders, the
current file, source and destination, the progress bar of navy blocks and **Cancel**.

```mockitdown pack="win95" width="380" height="190" title="Copying..."
DialogBody {
  CopyAnimation {
    Icon("folder")
    Icon("doc")
    Icon("folder")
  }
  Text("HARVEST.DAT")
  Text("From 'A:\\' to 'C:\\PROJECTS\\ORCHARD'")
  HStack(alignment: .bottom, spacing: 12) {
    ProgressBar(value: 0.58).frame(maxWidth: .infinity)
    PushButton("Cancel")
  }
}
```
