# IRIX 6.5

The **irix** pack imitates **SGI IRIX 6.5** (1998) with the **IRIX Interactive Desktop**, the name IRIX 6.5 gave
the Indigo Magic desktop that Silicon Graphics introduced with IRIX 5.1 in 1993. The screen is the workstation's
1280 × 1024 points in 24-bit colour, so the pack's period has no fixed palette and pictures are shown as they are;
icons are the pack's own vector drawings, which scale to any size as the IRIX icons did. The desktop is blue
(`#4C719E`); windows and controls are grey (`#C1C1C1`) with light (`#E8E8E8`) and dark (`#707070`) bevels; text is
Helvetica, italic in title bars, menus and icon names. IRIX had one look, so the **dark** appearance repeats the
light one.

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
optional `ContentViewer`; `subtitle:` the count of files), the `DesktopOverview` of `Desk`s and `DeskWindow`s,
`WinTerm`, `JotWindow`, `SystemManager` and `AboutIrix`. The Toolchest falls into its place at the top left and the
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
