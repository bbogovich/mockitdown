# GS/OS (Apple IIgs)

The **gsos** pack imitates the **Apple IIgs Finder under GS/OS System 6** (1988–1993) in the super
hi-res 640 mode: a 640 × 200 screen whose pixels are twice as tall as they are wide, drawn here as
640 × 400 points — so horizontal rules are two points thick and vertical rules one. The look is the
IIgs desktop: a white menu bar with the rainbow Apple logo at the left as the Apple menu's title, a
dithered blue desktop pattern, white windows with black frames and
lined title bars, the close box at the left and the zoom box at the right, the Finder's info bar,
scroll bars with dithered tracks and arrow boxes at each end, rounded push buttons with the bold
outline round the default button, check boxes with an X, pop-up menus with a drop shadow, modal
dialogs and alerts with the double frame, selection shown by inverting, and the Control Panel desk
accessory. Type imitates Shaston, the IIgs system font, falling back to Chicago and Geneva.

How the Apple IIgs got a colour Finder and then GS/OS is told on the History page [Personal
computers](../history/personal-computers.md#gsos-on-the-apple-iigs).

[Select it](../tour.md#choosing-a-pack) with `import GSOS` (also `AppleIIgs`, `IIgs`) or `pack="gsos"` on the fence. The default
device is a 640 × 400 window drawn by the `window` chrome; `device="screen"` gives the whole screen for
a `Desktop` holding a `MenuBar`, windows and icons placed with `.position(x:y:)`. The main elements
are `MenuBar`, `AppleMenu`, `MenuTitle`, `MenuItem`, `Window` / `FinderWindow` / `NDAWindow`,
`InfoBar`, `Folder` / `Disk` / `HardDisk` / `DocumentIcon` / `ApplicationIcon` / `TrashIcon`,
`Button` / `DefaultButton`, `CheckBox`, `RadioButton`, `RadioGroup`, `PopupMenu`, `LineEdit`,
`TextEdit`, `ListControl`, `ScrollArea`, `ProgressBar`, `Frame`, `ModalDialog`, `Dialog`,
`Alert` (`severity: .stop | .note | .caution`) and `ControlPanel`.

The examples' reusable pieces are [custom components](../components.md#importing-a-component-library) from [`mockups/gsos/components.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/gsos/components.mockitdown), imported with `import "gsos/components"`.

Beyond the Finder window the pack draws the rest of System 6.0.1: the `BootScreen` (the Apple logo,
"Welcome to the IIGS", a thermometer and the loaded extensions' `ExtensionIcon` along the lower left),
the `Launcher` of application disks, the volume icons `Disk525` (one per 5.25-inch drive, disk or
not), `Disk35`, `RamDisk` and `HardDisk`, which a `Desktop` stacks down its right edge when they are
not positioned, with the `TrashIcon` at the bottom right, the `AliasIcon` with its name in italics,
the desk accessories `Calculator`, `KeyboardNDA` and `FindFile`, the `ControlPanel` with its
`ControlPanelItem` list, the Teach editor's `TeachWindow` with `FontMenu`, `SizeMenu` and `StyleMenu`,
the `AboutBox` and the `ShutDownScreen`. `.iconColor(.red)` paints an icon or folder in one of the
sixteen colours of the Finder's Color menu (`black`, `darkBlue`, `brown`, `grey`, `green`, `blue`,
`orange`, `lightGrey`, `red`, `purple`, `yellow`, `pink`, `lightGreen`, `lightBlue`, `white`, `midGrey`).

For the applications of the system the pack adds a word processor's `Ruler` (inch marks every 72
points, with the inch numbers and `TabStop` markers — `.left`, `.center`, `.right`, `.decimal`,
`.margin` — placed on it), the tear-off `Palette` of a card stack's Tools and Navigation palettes, and
`ToolButton`, the square cell of a palette or a paint program's tool column (an icon or a one-character
glyph; `.selected()` inverts it). The gallery shows them in its GS/OS examples: a word processor in the
style of AppleWorks GS, a card stack in the style of HyperCard IIgs and a paint program in the style of
Deluxe Paint II.

The pack paints only the sixteen colours of the Finder's Colors menu, in both appearances. It draws its own
16 × 16 icons in the IIgs's pixel style — the document, folder, Trash, printer, clock, calculator, disk and
check mark, the Control Panel's `general`, `monitor`, `sound`, `mouse`, `keyboard`, `slots` and `ram`, and
the tools `pencil`, `spray`, `bucket`, `zoom`, `grid`, `undo`, `home`, `left`, `right`, `first`, `last`,
`buttonTool` and `fieldTool` — and writes other icons as their words. `Image(systemName: "apple.logo")` draws
the pack's `appleLogo`; the Apple menu, the boot screen and the About box draw the rainbow logo itself.
Shared examples are drawn as GS/OS could show them: pictures dithered to the sixteen colours, a segmented
control as radio buttons, a switch as a check box and a toast as a message box with the alert's double frame
in the middle of the screen. The applications in the examples are the system's own (Teach, the Calculator and
Find File) or imitations of the period's (AppleWorks GS, HyperCard IIgs, Deluxe Paint II); the documents are
invented.

The IIgs had no dark mode, but the Finder could put windows on a black desktop; `appearance: dark`
inverts the screen — white ink on black, a black and dark blue desktop — in that spirit.

## The desktop

GS/OS System 6.0.1 as the Finder shows it: the Apple menu and the Finder's eight menus, the startup disk open
in icon view with coloured folders, a folder in list view over it, the Control Panel, and the volumes and the
Trash down the right edge of the blue desktop.

```mockitdown pack="gsos" device="screen" chrome="none" title="GS/OS desktop" appearance="both" source="true"
Desktop() {
  MenuBar {
    AppleMenu()
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Windows")
    MenuTitle("View")
    MenuTitle("Disk")
    MenuTitle("Special")
    MenuTitle("Colors")
    MenuTitle("Extras")
  }
  HardDisk("System.Disk")
  Disk35("AppleWorks")
  Disk525("Disk 5.25 #1")
  RamDisk("RAM5")
  FinderWindow("System.Disk") {
    InfoBar("6 items", "1,204K available")
    ScrollArea {
      Grid(columns: 6, spacing: 4) {
        Folder("System").iconColor(.blue)
        Folder("Games").iconColor(.red)
        Folder("Letters").iconColor(.yellow).selected()
        ApplicationIcon("Teach").iconColor(.lightGreen)
        ApplicationIcon("AppleWorks").iconColor(.orange)
        DocumentIcon("Read.Me")
      }
    }
  }
  .inactive()
  .frame(width: 460, height: 140)
  .position(x: 245, y: 102)
  ControlPanel() {
    HStack(alignment: .top, spacing: 10) {
      ListControl {
        ControlPanelItem("General", icon: "general")
        ControlPanelItem("Monitor", icon: "monitor")
        ControlPanelItem("Sound", icon: "sound").selected()
        ControlPanelItem("Mouse", icon: "mouse")
        ControlPanelItem("Clock", icon: "clock")
      }
      .frame(width: 120)
      VStack(alignment: .leading, spacing: 8) {
        Slider("Volume:", value: 0.6)
        Slider("Pitch:", value: 0.4)
        CheckBox("Alert beep", isOn: true)
      }
    }
  }
  .inactive()
  .frame(width: 300)
  .position(x: 165, y: 290)
  FinderWindow("Letters") {
    InfoBar("4 items", "1,204K available")
    ScrollArea {
      FinderList(columns: ["Name", "Size", "Kind"], sortColumn: 0) {
        TableRow { Label("Harbour.Office", systemImage: "doc"); Text("4K"); Text("AppleWorks GS") }
        TableRow { Label("Lamp.Order", systemImage: "doc"); Text("2K"); Text("AppleWorks GS") }
        TableRow { Label("Readings.Oct", systemImage: "doc"); Text("9K"); Text("Teach Document") }
        TableRow { Label("Old.Letters", systemImage: "folder"); Text("—"); Text("Folder") }
      }
    }
  }
  .frame(width: 330, height: 176)
  .position(x: 362, y: 216)
  AliasIcon("Letters.Mom").position(x: 400, y: 352)
  TrashIcon()
}
```

## Applications running

GS/OS ran one application at a time: when Teach starts, the Finder quits and its icons leave the desktop. Desk
accessories open from the Apple menu over any application — here Find File and the Calculator, active in front
of Teach's document.

```mockitdown pack="gsos" device="screen" chrome="none" title="Teach with desk accessories" appearance="both" source="true"
Desktop() {
  MenuBar {
    AppleMenu()
    MenuTitle("File")
    MenuTitle("Edit")
    FontMenu()
    StyleMenu()
    SizeMenu()
  }
  TeachWindow("Harbour.Notes") {
    ScrollArea {
      VStack(alignment: .leading, spacing: 6) {
        Text("North Jetty Light").font(.system(size: 24)).fontDesign(.serif).bold()
        Text("Keeper's notes for October").italic()
        Text("The fog signal was tested on the 12th and on the 26th; both times it ran to time. Lamp 3 still needs a new 22-B gasket before the winter season.")
        Text("Stores to order").underline()
        Text("4 lamp gaskets, 22-B    1 tin deck enamel, grey").monospaced()
        Text("Next visit of the supply boat: November 3.").fontDesign(.rounded)
      }
      .padding(.horizontal, 10)
      .padding(.vertical, 6)
    }
  }
  .inactive()
  .frame(width: 600, height: 236)
  .position(x: 318, y: 146)
  FindFile() {
    HStack { LineEdit(text: "Harbour"); DefaultButton("Find") }
    ListControl {
      ListItem("Harbour.Notes").selected()
      ListItem("Harbour.Office")
      ListItem("Harbour.Pic")
    }
    .frame(height: 62)
  }
  .inactive()
  .frame(width: 270)
  .position(x: 150, y: 310)
  Calculator() {
    LineEdit(text: "16.75")
    Grid(columns: 4, spacing: 4) {
      Button("C"); Button("="); Button("/"); Button("*")
      Button("7"); Button("8"); Button("9"); Button("-")
      Button("4"); Button("5"); Button("6"); Button("+")
      Button("1"); Button("2"); Button("3"); Button(".")
    }
  }
  .frame(width: 190)
  .position(x: 520, y: 282)
}
```

## The Finder

The desktop with the File menu pulled down over two Finder windows: the startup disk in icon view and
a folder in list view, with the disk icons and the Trash along the right edge.

```mockitdown pack="gsos" device="screen" title="Finder"
import "gsos/components"

Desktop {
  FinderMenuBar {
    MenuTitle("File", open: true) {
      MenuItem("New Folder", shortcut: "⌘N")
      MenuItem("Open", shortcut: "⌘O").highlighted()
      MenuItem("Print").disabled()
      MenuItem("Close", shortcut: "⌘W")
      Divider()
      MenuItem("Icon Info", shortcut: "⌘I")
      MenuItem("Duplicate", shortcut: "⌘D")
      MenuItem("Put Away").disabled()
      Divider()
      MenuItem("Shut Down")
    }
    MenuTitle("Edit")
    MenuTitle("View")
    MenuTitle("Special")
    MenuTitle("Color")
  }

  FinderWindow("Letters") {
    InfoBar("4 items", "1,218K available")
    ScrollArea {
      FinderList(columns: ["Name", "Size", "Kind"], sortColumn: 0) {
        TableRow { Label("Harbour.Office", systemImage: "doc"); Text("4K"); Text("AppleWorks GS") }
        TableRow { Label("Lamp.Order", systemImage: "doc"); Text("2K"); Text("AppleWorks GS") }
        TableRow { Label("Readings.Oct", systemImage: "doc"); Text("9K"); Text("Teach text") }
        TableRow { Label("Old.Letters", systemImage: "folder"); Text("—"); Text("Folder") }
      }
    }
  }
  .inactive()
  .frame(width: 330, height: 150)
  .position(x: 360, y: 312)

  FinderWindow("System.Disk") {
    InfoBar("6 items", "1,218K available")
    ScrollArea {
      Grid(columns: 4, spacing: 8) {
        Folder("System")
        Folder("Letters").selected()
        Folder("Icons")
        ApplicationIcon("Finder")
        ApplicationIcon("Scribe.GS")
        DocumentIcon("ReadMe")
      }
    }
  }
  .frame(width: 380, height: 190)
  .position(x: 230, y: 140)

  HardDisk("System.Disk").position(x: 590, y: 50)
  Disk("Utilities").position(x: 590, y: 115)
  TrashIcon().position(x: 590, y: 360)
}
```

## Starting up, Teach and shutting down

The boot screen while the extensions load, Teach with its Font menu pulled down, and the shut-down
screen.

```mockitdown pack="gsos" device="screen" title="Boot screen"
BootScreen {
  ProgressBar(value: 0.45)
  ExtensionIcon("speaker")
  ExtensionIcon("printer")
  ExtensionIcon("clock")
}
```

```mockitdown pack="gsos" device="screen" title="Teach"
Desktop {
  MenuBar {
    AppleMenu()
    MenuTitle("File")
    MenuTitle("Edit")
    FontMenu(open: true) {
      MenuItem("Courier")
      MenuItem("Helvetica")
      MenuItem("Shaston")
      MenuItem("Times", checked: true)
    }
    SizeMenu()
    StyleMenu()
  }
  TeachWindow("Lamp.Notes") {
    ScrollArea {
      VStack(alignment: .leading, spacing: 6) {
        Text("North Jetty Light").font(.system(size: 22)).fontDesign(.serif).bold()
        Text("Readings for October").italic()
        Text("Fog signal tested on the 12th and the 26th.").underline()
        Text("Lamp 3: 22-B gasket").monospaced()
      }
    }
  }
  .frame(width: 430, height: 250)
  .position(x: 260, y: 200)
  HardDisk("System.Disk")
  TrashIcon()
}
```

```mockitdown pack="gsos" device="screen" title="Shut down"
ShutDownScreen()
```

## A document window

An invented word processor in one window drawn by the `window` chrome: the lined title bar comes from
the fence title, and `ScrollArea` draws the IIgs scroll bars with the grow box. Shown in both schemes.

```mockitdown pack="gsos" title="Lamp.Order" appearance="both" source="true"
VStack(spacing: 0) {
  HStack(spacing: 10) {
    PopupMenu(items: ["Shaston", "Courier", "Helvetica"], selection: "Courier")
    PopupMenu(items: ["8", "10", "12"], selection: "12")
    Spacer()
    Text("Page 1 of 2")
  }
  .padding(.horizontal, 8)
  .padding(.vertical, 4)
  Divider()
  ScrollArea {
    VStack(alignment: .leading, spacing: 10) {
      Text("**To:** Harbour Supply Co., Pier 4")
      Text("Please send four (4) brass lamp gaskets, part 22-B, and one tin of gallery-deck enamel, grey. Charge to the North Jetty account.")
      Text("The October lamp readings follow on the next page. The fog signal was tested on the 12th and the 26th and ran to time.")
      Text("— J. Keeper")
    }
    .padding(8)
  }
}
.frame(maxWidth: .infinity, maxHeight: .infinity)
```

## A dialog with every control

A modal dialog drawn in place with the double frame: pop-up menus with their titles and drop shadows,
a LineEdit with the insertion point, radio buttons, check boxes (checked ones show an X), a list,
the thermometer and the button row with the default button's bold outline.

```mockitdown pack="gsos" device="fit" title="Print dialog" appearance="both" source="true"
ModalDialog {
  Text("**ImageWriter II**")
  HStack(alignment: .top, spacing: 24) {
    VStack(alignment: .leading, spacing: 8) {
      PopupMenu("Quality:", items: ["Draft", "Better", "Best"], selection: "Better")
      LineEdit(label: "Copies:", text: "2").state(.focused).frame(width: 130)
      RadioGroup("Pages:", items: ["All", "From 1 to 2"], selection: "All")
    }
    VStack(alignment: .leading, spacing: 6) {
      CheckBox("Color ribbon", checked: true)
      CheckBox("Fast mode")
      CheckBox("Tall adjusted", checked: true)
      CheckBox("Envelopes").disabled()
    }
  }
  Frame("Paper") {
    ListControl {
      ListItem("US Letter")
      ListItem("US Legal").selected()
      ListItem("Computer Paper")
    }
    .frame(height: 70)
  }
  ProgressBar("Spooling page 1…", value: 0.4)
  HStack(spacing: 12) {
    Spacer()
    Button("Cancel")
    DefaultButton("Print")
  }
}
.frame(width: 440)
```

## An alert

Ejecting a disk with an open document: the Caution alert with the double frame, *Don't Save* apart at
the left and *Save* as the default.

```mockitdown pack="gsos" device="screen" title="Save alert"
import "gsos/components"

Desktop {
  FinderMenuBar {
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Font")
    MenuTitle("Style")
  }
  Window("Lamp.Order") {
    ScrollArea {
      Text("Please send four (4) brass lamp gaskets, part 22-B, and one tin of gallery-deck enamel.").padding(8)
    }
  }
  .inactive()
  .frame(width: 460, height: 260)
  .position(x: 270, y: 180)
  HardDisk("System.Disk").position(x: 590, y: 50)
  TrashIcon().position(x: 590, y: 360)
}

Alert("Save changes to “Lamp.Order” before ejecting the disk?",
      buttons: ["Don't Save", "Cancel", "Save"], primary: "Save")
```

## The Control Panel

The Control Panel new desk accessory: the list of control panel devices (CDevs) at the left built
from the `CDevRow` component, the selected *General* CDev at the right with `CDevChoice` rows, and a
stop alert about to be dismissed.

```mockitdown pack="gsos" device="screen" title="Control Panel"
import "gsos/components"

Desktop {
  FinderMenuBar {
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("View")
    MenuTitle("Special")
  }
  ControlPanel {
    HStack(alignment: .top, spacing: 12) {
      ListControl {
        CDevRow(name: "General", icon: "general", selected: true)
        CDevRow(name: "Sound", icon: "sound")
        CDevRow(name: "Time", icon: "clock")
        CDevRow(name: "Mouse", icon: "mouse")
        CDevRow(name: "Keyboard", icon: "keyboard")
        CDevRow(name: "Printer", icon: "printer")
        CDevRow(name: "RAM", icon: "ram")
        CDevRow(name: "Slots", icon: "slots")
      }
      .frame(width: 140, height: 200)
      VStack(alignment: .leading, spacing: 8) {
        Text("**General**")
        CDevChoice(label: "Display:", items: ["Color", "Monochrome"], selection: "Color")
        CDevChoice(label: "Text size:", items: ["40 columns", "80 columns"], selection: "80 columns")
        CDevChoice(label: "System speed:", items: ["Normal", "Fast"], selection: "Fast")
        Slider("Repeat speed:", value: 0.6)
        CheckBox("Beep on error", checked: true)
        CheckBox("Show clock in menu bar")
      }
      .frame(width: 250)
    }
  }
  .frame(width: 440, height: 270)
  .position(x: 300, y: 190)
}
```

## Anatomy of a GS/OS window

A Finder window, annotated: the close box (#1), the lined title bar with the window name (#2), the zoom
box (#3), the info bar (#4), a selected icon shown inverted (#5), the dithered scroll-bar track with an
arrow box at each end (#6) and the grow box (#7).

```mockitdown pack="gsos" device="fit" title="Annotated Finder window"
FinderWindow("System.Disk") {
  InfoBar("5 items", "1,218K available").callout(4, alignment: .leading)
  ScrollArea {
    HStack(spacing: 8, alignment: .top) {
      Folder("System")
      Folder("Letters").selected().callout(5, alignment: .topTrailing)
      Folder("Icons")
      ApplicationIcon("Finder")
      DocumentIcon("ReadMe")
    }
  }
  .callout(6, alignment: .trailing)
  .callout(7, alignment: .bottomTrailing)
}
.frame(width: 500, height: 220)
.callout(1, alignment: .topLeading)
.callout(2, alignment: .top)
.callout(3, alignment: .topTrailing)
```
