# IRIX 6.5

The **irix** pack imitates **SGI IRIX 6.5** (1998) with the **IRIX Interactive Desktop**, the name IRIX 6.5 gave
the Indigo Magic desktop that Silicon Graphics introduced with IRIX 5.1 in 1993. The screen is the workstation's
1280 × 1024 points in 24-bit colour, so the pack's period has no fixed palette and pictures are shown as they are;
icons are the pack's own vector drawings, which scale to any size as the IRIX icons did. The desktop is blue
(`#4C719E`); windows and controls are grey (`#C1C1C1`) with light (`#E8E8E8`) and dark (`#707070`) bevels; text is
Helvetica, italic in title bars, menus and icon names. IRIX had one look, so the **dark** appearance repeats the
light one.

How Silicon Graphics gave its workstations the Indigo Magic desktop is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#irix-and-indigo-magic).

**4Dwm** frames every window with a bevelled border and its resize corners: the window-menu button at the left of
the title bar, the italic title, and the minimise and maximise buttons at its right. The active window's frame and
title bar are **khaki** (`#A59F80`), the others grey (`#808080`). The **Toolchest** stands at the top left of the
desktop: a column of raised titles (Desktop, Selected, Find, System, Help and the user's applications), each with a
little drawer, each opening a submenu at its right; the desktop icons (the camera, the microphone, the home folder,
the dumpster and the CD-ROM) line up down the right edge, names in white for devices and tools and pale yellow
for folders and files. Controls are SGI's **Motif**: raised push buttons, check boxes with a red check, radio
buttons as diamonds that turn blue, option menus with their small bar, and the ribbed **thumbwheel**.

[Select it](../tour.md#choosing-a-pack) with `import IRIX` (also `IndigoMagic`, `SGIMotif`, `SGI`) or `pack="irix"`.
The default device is the whole 1280 × 1024 screen with no chrome, for an `IrixDesktop` holding the `Toolchest`
of `ToolchestMenu`s (`open: true` drops a submenu of `MenuItem`s, `.submenu()` for one leading on), the desktop
icons `HomeIcon`, `FolderIcon`, `FileIcon`, `CdromIcon`, `DumpsterIcon`, `CameraIcon` and `MicIcon` (`.iconSize(_:)`
scales them), `MinimizedIcon`s, and windows: `Window` (`.inactive()` for one without the focus) with a `MenuBar`
of `MenuTitle`s, the `DirectoryView` file manager (a path `TextField`, a vertical `Thumbwheel`, an `IconView` and an
optional `ContentViewer`; `subtitle:` the count of files), the `DesktopOverview` of `Desk`s and `DeskWindow`s
(a `MenuBar` first spans its top), `WinTerm`, `JotWindow`, `SystemManager` and `AboutIrix`. The Toolchest falls into its place at the top left and the
icons line up down the right edge when they are not positioned. `SgiLogo` draws the SGI cube; `Alert`,
`OptionMenu` and `Thumbwheel` complete the Motif controls. Shared examples are drawn with the pack's own icons and
controls. A `window` device (640 × 480) is drawn as a 4Dwm window.

## The desktop

The Toolchest at the top left; the camera, the microphone, the home folder, the dumpster and the CD-ROM down the
right edge; the home folder open in a Directory View with the focus: its menu bar, the path in the pink field
beside the drop pocket, the icon-size roller at the left of the icon view, and the Content Viewer previewing the
selected picture. This is the gallery's `irix-desktop` example.

```mockitdown source="true" chrome="none" title="The IRIX 6.5 Interactive Desktop" appearance="both" height="1024"
// The IRIX 6.5 Interactive Desktop on the 1280 x 1024 screen: the Toolchest at the top left, the camera, the
// microphone, the home folder, the dumpster and the CD-ROM down the right edge of the blue desktop, and the
// home folder open in a Directory View with the focus: its menu bar, the path in the pink field beside the
// drop pocket, the icon-size roller at the left of the teal icon view, and the Content Viewer previewing the
// selected picture.
import IRIX

IrixDesktop {
  Toolchest {
    ToolchestMenu("Desktop")
    ToolchestMenu("Selected")
    ToolchestMenu("Find")
    ToolchestMenu("System")
    ToolchestMenu("Demos")
    ToolchestMenu("Help")
  }
  .inactive()
  CameraIcon()
  MicIcon()
  HomeIcon("guest")
  DumpsterIcon()
  CdromIcon()
  DirectoryView("/usr/people/guest", subtitle: "10 of total 10 file(s) shown; last sorted by \"Name\"") {
    MenuBar {
      MenuTitle("Actions")
      MenuTitle("Selected")
      MenuTitle("Sort")
      MenuTitle("View")
      MenuTitle("Options")
      MenuTitle("Help")
    }
    TextField("Path", text: "/usr/people/guest")
    Thumbwheel(value: 0.3, orientation: .vertical)
    IconView {
      FolderIcon("Desktop")
      FolderIcon("mail")
      FolderIcon("models")
      FileIcon("notes.txt")
      FileIcon("todo", icon: "jot")
      FileIcon("render.rgb", icon: "image").selected()
      FileIcon("flythrough.mov", icon: "movie")
      FileIcon("teapot.iv")
      FileIcon("Makefile")
      FileIcon("viewer", icon: "executable")
    }
    ContentViewer {
      FileIcon("render.rgb", icon: "image").iconSize(96)
    }
  }
  .frame(width: 660, height: 700)
  .position(x: 590, y: 420)
}
```

## Applications running

The same desktop with applications running: the Desks Overview at the top showing two desks, the first current
and outlined in yellow; jot editing a note, inactive behind the active winterm, where a build has just finished;
imgview minimised below the desktop icons. This is the gallery's `irix-running` example; the gallery also shows a
shell session in winterm (`irix-winterm`), a document open in jot (`irix-jot`) and System Manager
(`irix-system-manager`).

```mockitdown source="true" chrome="none" title="IRIX 6.5 with applications running" appearance="both" height="1024"
// IRIX 6.5 with applications running: the Desks Overview at the top showing two desks, the first current; jot
// editing a note, inactive behind the active winterm, where a build has just finished; imgview minimised below
// the desktop icons down the right edge.
import IRIX

IrixDesktop {
  Toolchest {
    ToolchestMenu("Desktop")
    ToolchestMenu("Selected")
    ToolchestMenu("Find")
    ToolchestMenu("System")
    ToolchestMenu("Demos")
    ToolchestMenu("Help")
  }
  .inactive()
  CameraIcon()
  MicIcon()
  HomeIcon("guest")
  DumpsterIcon()
  CdromIcon()
  MinimizedIcon("imgview", icon: "image")
  DesktopOverview {
    MenuBar {
      MenuTitle("Overview")
      MenuTitle("Desk")
      MenuTitle("Window")
      MenuTitle("Help")
    }
    Desk("Desk 1") {
      DeskWindow().frame(width: 36, height: 26)
      DeskWindow().frame(width: 40, height: 24)
      DeskWindow().frame(width: 18, height: 12)
    }
    .selected()
    Desk("Desk 2") {
      DeskWindow().frame(width: 44, height: 30)
    }
  }
  .frame(width: 300, height: 176)
  .position(x: 520, y: 108)
  .inactive()
  JotWindow("jot - render-notes.txt") {
    MenuBar {
      MenuTitle("File")
      MenuTitle("Edit")
      MenuTitle("Search")
      MenuTitle("Format")
      MenuTitle("Help")
    }
    Text("Fly-through for the harbour model")
    Text("")
    Text("- 640 x 480, 30 frames a second")
    Text("- 900 frames: thirty seconds")
    Text("- textures from models/harbour/*.rgb")
    Text("- render on octane overnight")
    Text("- preview the frames in movieplayer")
    Text("")
    Text("Ask the render team about the water shader.")
  }
  .frame(width: 560, height: 400)
  .position(x: 400, y: 460)
  .inactive()
  WinTerm("winterm") {
    Text("guest@octane 1% cd models/harbour")
    Text("guest@octane 2% make")
    Text("cc -O2 -n32 -mips4 -c water.c")
    Text("cc -O2 -n32 -mips4 -c terrain.c")
    Text("cc -O2 -n32 -mips4 -c boats.c")
    Text("cc -n32 -mips4 -o harbour water.o terrain.o boats.o -lGL -lGLU -lX11 -lm")
    Text("guest@octane 3% ./harbour -frames 900 &")
    Text("[1] 2214")
    Text("guest@octane 4%")
  }
  .frame(width: 640, height: 340)
  .position(x: 760, y: 700)
}
```

## System Manager

System Manager, the desktop's control panel, with Hardware and Devices chosen: the categories on teal at the left,
each with its bullet (green for the chosen one), the chosen category's tasks on the pale page at the right, and
the status line along the bottom. `SystemManager` takes a `MenuBar` first, then the categories' `VStack` of
`Link`s (`.selected()` for the chosen one) and the page's `VStack`; `subtitle:` is the status line.

```mockitdown source="true" chrome="none" title="System Manager" height="1024"
// IRIX 6.5: System Manager, the control panel of the desktop, with Hardware and Devices chosen: the categories on
// teal at the left, the chosen one's bullet green, its tasks on the pale page at the right, the status line along
// the bottom; About This System's facts are one link away.
import IRIX

IrixDesktop {
  Toolchest {
    ToolchestMenu("Desktop")
    ToolchestMenu("Selected")
    ToolchestMenu("Find")
    ToolchestMenu("System")
    ToolchestMenu("Demos")
    ToolchestMenu("Help")
  }
  .inactive()
  CameraIcon()
  MicIcon()
  HomeIcon("guest")
  DumpsterIcon()
  CdromIcon()
  SystemManager("System Manager on octane", subtitle: "List the tasks that let you add, set up and test the hardware connected to this system.") {
    MenuBar {
      MenuTitle("File")
      MenuTitle("Help")
    }
    VStack(alignment: .leading) {
      Text("System Manager")
      Link("Overview")
      Link("About This System")
      Link("Search")
      Divider()
      Link("Software")
      Link("Hardware and Devices").selected()
      Link("Security and Access Control")
      Link("Networking and Connectivity")
      Link("Files and Data")
      Link("System Performance")
    }
    VStack(alignment: .leading) {
      Text("Hardware and Devices")
      Divider()
      Text("Find out about the hardware").bold()
      Link("Hardware Inventory")
      Link("Run Confidence Tests")
      Text("Printers").bold()
      Link("Add a Printer")
      Link("Printer Manager")
      Text("Other devices").bold()
      Link("Set Up a Modem")
      Link("Add a Tape Drive")
      Link("Set Up a Removable Media Drive")
      Text("Graphics and video").bold()
      Link("Graphics Back End Controller")
      Link("Video Panel")
      Spacer()
    }
  }
  .frame(width: 760, height: 640)
  .position(x: 630, y: 390)
}
```

## Desktop settings and the Motif controls

The Desktop Settings panel: the thumbwheel that sets the size of the desktop icons, check boxes, an option menu,
radio buttons and push buttons; a message box in its 4Dwm frame.

```mockitdown source="true" device="fit" title="Motif controls, the thumbwheel and a message box"
import IRIX

VStack(alignment: .leading, spacing: 16) {
  Window("Desktop Settings") {
    HStack(alignment: .top, spacing: 16) {
      VStack(alignment: .leading, spacing: 8) {
        Thumbwheel("Background Icon Size", value: 64, in: [16, 128], showValue: true).frame(width: 260)
        Checkbox("Align to Grid", isOn: true)
        Checkbox("Show Icons as Thumbnail Images", isOn: true)
        Checkbox("Make \"Remove\" Delete Instantly")
        OptionMenu("Play Desktop Sounds Through", selection: "Default Output") { Text("Default Output"); Text("Headphones") }
      }
      VStack(alignment: .leading, spacing: 6) {
        Text("Keyboard Focus:").bold()
        RadioButton("Click to type")
        RadioButton("Point to type", isOn: true)
      }
    }
    HStack { Spacer(); Button("Close"); Button("Reset ..."); Button("Help") }
  }
  .frame(width: 600, height: 250)
  Alert("Empty the dumpster now?", icon: "warning", severity: "warning", inline: true, buttons: ["Cancel", "Empty"], primary: "Empty")
}
```

## About This System and the Desks Overview

About This System with the SGI logo, the System menu of the Toolchest opening with the logo, and the Desks
Overview with the current desk outlined in yellow.

```mockitdown source="true" device="fit" title="About This System, the System menu and the Desks Overview"
import IRIX

HStack(alignment: .top, spacing: 16) {
  VStack(alignment: .leading, spacing: 16) {
    AboutIrix {
      LabeledContent("Model", value: "Octane")
      LabeledContent("CPU", value: "250 MHz MIPS R10000")
      LabeledContent("Main Memory", value: "512 MB")
      LabeledContent("Graphics", value: "SI with texture")
      LabeledContent("Operating System", value: "IRIX Release 6.5")
    }
    .frame(width: 400)
    DesktopOverview {
      Desk("Desk 1") {
        DeskWindow().frame(width: 40, height: 26)
        DeskWindow().frame(width: 22, height: 16)
      }
      .selected()
      Desk("Desk 2") { DeskWindow().frame(width: 50, height: 30) }
      Desk("Global") { DeskWindow().frame(width: 30, height: 20) }
    }
  }
  ToolchestMenu("System", open: true) {
    SgiLogo()
    MenuItem("About This System")
    MenuItem("System Manager")
    MenuItem("Software Manager")
    MenuItem("Process Manager")
    Divider()
    MenuItem("Restart")
    MenuItem("Shutdown")
  }
}
```
