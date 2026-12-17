# Mac OS 9 (Platinum)

The **macos9** pack imitates **Mac OS 8 and 9 with the Platinum appearance** (1997–2001), the look the
Appearance Manager gave the classic Mac OS from Mac OS 8.0 to 9.2.2. Everything is built from a few
light greys with bevelled white and grey edges and a black outline: the pinstriped title bar with the
close box at the left and the zoom and WindowShade boxes at the right, the grey window frame, the
rounded push buttons with the thick ring around the default button, popup menus with their double
arrow, square check boxes with a check mark, the Appearance control panel's tabs, disclosure
triangles, lavender scroll-bar thumbs with both arrows together at the bottom, the blue barber-pole
progress bar, yellow Balloon Help, the Finder's icon and list views and the Control Strip. Type uses
Charcoal (falling back to Chicago and Geneva) for the system font and Geneva for small text. The Apple
menu is titled with the six-colour Apple logo, drawn in the pack's own stylesheet (see the trademarks
notice on the [reference page](../reference/macos9.md)); all applications' documents are invented.

How Mac OS 8 and 9 came after Copland and Apple's purchase of NeXT is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#mac-os-8-and-9).

The screen is the 800 × 600 display of the Mac OS 9.2.2 screenshots, in millions of colours, so pictures are
shown as they are. The pack draws its own icons: the Apple logo, the Finder's face, the hard disk, the CD, folders,
documents, applications, the Trash, the Apple Menu Items (Apple System Profiler, Calculator, Chooser, Control
Panels, Favorites, Key Caps, Network Browser, the recent items, Remote Access Status, Scrapbook, Sherlock 2,
Speakable Items, Stickies), SimpleText, AppleWorks, QuickTime and its buttons, the Control Strip's modules and
the toolbars' buttons; other icons are written as their words. Shared examples are drawn with the controls
Mac OS 9 had: a segmented control as radio buttons, a switch as a check box, a search field as a plain
edit-text field and a toast as an alert box in the middle of the screen.

[Select it](../tour.md#choosing-a-pack) with `import MacOS9` (also `Platinum`, `MacOS8`) or `pack="macos9"` on the fence. The default
device is a 640 × 480 document window drawn by the `window` chrome; `device="screen"` (800 × 600) or
`device="screen-large"` (1024 × 768) gives the whole screen for a `Desktop` holding a `MenuBar`,
windows and icons placed with `.position(x:y:)`. The main elements are `MenuBar`, `AppleMenu`,
`MenuTitle`, `ApplicationMenu`, `Window` (`.document`, `.movableModal`, `.dialog`, `.utility`, `.metal`),
`Finder`, `InfoBar`, `FinderList`, `Folder` / `Disk` / `DocumentIcon` / `ApplicationIcon` /
`TrashIcon`, `Button` / `DefaultButton` / `BevelButton`, `PopupMenu`, `CheckBox`, `RadioButton`,
`TextField`, `LittleArrows`, `Slider`, `ProgressBar`, `Tabs`, `DisclosureTriangle`, `GroupBox`,
`ScrollArea`, `ListView`, `Alert` (`severity: .stop | .note | .caution`), `ControlPanel`,
`ControlStrip` and `Balloon`, AppleWorks's `Ruler`, and QuickTime Player's `MetalWindow`, `TimeBar`,
`TimeSlider` and `RoundButton`. A window given `systemImage:` shows its proxy icon before its title.
`.inactive()` greys a window's title bar; there are no sheets in Mac OS 9,
so dialogs are application-modal and nothing is dimmed behind them.

Platinum had no dark mode. `appearance: dark` switches to a *dark platinum* scheme in the spirit of the
third-party Appearance themes of the time: charcoal surfaces, the same bevels and a deeper lavender.

## The Finder

The Finder on the blue desktop with the Apple menu pulled down: About This Computer, then the Apple Menu Items,
each with its small icon. The start-up disk is open in icon view, its proxy icon before its title; the hard disk
and the installation CD stand at the top of the right edge, the Trash at the bottom, and the Control Strip lies
along the bottom left. The Application menu at the right end names the Finder.

```mockitdown pack="macos9" source="true" device="screen" chrome="none" title="Mac OS 9 desktop" appearance="both"
// Mac OS 9.2 (2001) on an 800 x 600 screen in millions of colours: the Finder. The Apple menu, titled with the
// six-colour Apple logo, is pulled down: About This Computer, then the Apple Menu Items, each with its small icon.
// The start-up disk is open in an icon-view window, its small icon before its title; the hard disk and the
// installation CD stand at the top of the right edge of the blue desktop, the Trash at the bottom, and the
// Control Strip lies along the bottom left. The Application menu at the right end names the Finder.
Desktop {
  MenuBar {
    AppleMenu(open: true) {
      MenuItem("About This Computer")
      Divider()
      MenuItem("Apple System Profiler", systemImage: "systemProfiler")
      MenuItem("Calculator", systemImage: "calculator")
      MenuItem("Chooser", systemImage: "chooser")
      MenuItem("Control Panels", systemImage: "controlPanels") { MenuItem("Appearance") }
      MenuItem("Favorites", systemImage: "favorites") { MenuItem("Add to Favorites") }
      MenuItem("Key Caps", systemImage: "keyCaps")
      MenuItem("Network Browser", systemImage: "networkBrowser")
      MenuItem("Recent Applications", systemImage: "recent") { MenuItem("SimpleText") }
      MenuItem("Recent Documents", systemImage: "recent") { MenuItem("Read Me") }
      MenuItem("Recent Servers", systemImage: "recent") { MenuItem("Studio") }
      MenuItem("Remote Access Status", systemImage: "remoteAccess")
      MenuItem("Scrapbook", systemImage: "scrapbook")
      MenuItem("Sherlock 2", systemImage: "sherlock")
      MenuItem("Speakable Items", systemImage: "speakable")
      MenuItem("Stickies", systemImage: "stickies")
    }
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("View")
    MenuTitle("Window")
    MenuTitle("Special")
    MenuTitle("Help")
    Spacer()
    Text("2:04 PM")
    ApplicationMenu("Finder")
  }
  Finder("Macintosh HD", systemImage: "hardDisk") {
    InfoBar("8 items", "6.1 GB available")
    ScrollArea {
      Grid(columns: 4, spacing: 14) {
        Folder("Applications (Mac OS 9)")
        Folder("Documents")
        Folder("System Folder")
        Folder("Utilities")
        Folder("Internet")
        Folder("Apple Extras")
        Folder("Assistants")
        Folder("Mac OS Read Me Files")
      }
      .padding(8)
    }
  }
  .frame(width: 430, height: 290)
  .position(x: 445, y: 250)
  Disk("Macintosh HD").position(x: 750, y: 52)
  FinderIcon("Mac OS 9.2.2", icon: "cdrom").position(x: 750, y: 118)
  TrashIcon().position(x: 750, y: 548)
  ControlStrip {
    ControlStripModule("appleTalk")
    ControlStripModule("cdrom")
    ControlStripModule("fileSharing")
    ControlStripModule("monitor")
    ControlStripModule("printer")
    ControlStripModule("quickTime")
    ControlStripModule("sound")
  }
  .frame(width: 290, height: 26)
  .position(x: 145, y: 587)
}
```

## Applications running

AppleWorks in front: its menus fill the menu bar and the Application menu names it; its word-processing letter
is active, with the button bar and the ruler, in front of SimpleText's Read Me, whose title bar is plain.

```mockitdown pack="macos9" source="true" device="screen" chrome="none" title="AppleWorks and SimpleText" appearance="both"
// Mac OS 9.2 with two applications open: AppleWorks is in front, its menus fill the menu bar after the Apple
// menu and the Application menu at the right end names it. Its word-processing letter is the active window,
// the button bar and the ruler above the text, the proxy icon before its title; SimpleText's Read Me lies behind
// it in an inactive window, its title bar plain. The Finder's disk, CD and Trash stay on the blue desktop, the
// Control Strip along the bottom left.
Desktop {
  MenuBar {
    AppleMenu()
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Format")
    MenuTitle("Font")
    MenuTitle("Size")
    MenuTitle("Style")
    MenuTitle("Outline")
    MenuTitle("Window")
    Spacer()
    Text("10:42 AM")
    ApplicationMenu("AppleWorks", icon: "appleWorks")
  }
  Window("Read Me", systemImage: "simpleText") {
    ScrollArea {
      VStack(alignment: .leading, spacing: 8) {
        Text("Harbour Club Newsletter Kit").font(.headline)
        Text("Thank you for choosing the Newsletter Kit. This folder holds the templates for the spring and autumn issues, the club's masthead and a set of clip art.")
        Text("To start a new issue, double-click Spring Issue and save it under a new name. Fonts: the templates use Times and Helvetica.")
      }
      .padding(10)
    }
  }
  .inactive()
  .frame(width: 330, height: 260)
  .position(x: 525, y: 175)
  Window("Letter (WP)", systemImage: "appleWorks") {
    Toolbar {
      BevelButton(icon: "doc")
      BevelButton(icon: "folder")
      BevelButton(icon: "square.and.arrow.down")
      BevelButton(icon: "printer")
      Divider()
      BevelButton(icon: "scissors")
      BevelButton(icon: "doc.on.doc")
      BevelButton(icon: "doc.on.clipboard")
      Divider()
      PopupMenu(items: ["Times", "Helvetica", "Palatino"], selection: "Times").frame(width: 100)
      PopupMenu(items: ["10", "12", "14"], selection: "12").frame(width: 56)
      BevelButton("B")
      BevelButton("I")
      BevelButton("U")
    }
    Ruler()
    ScrollArea {
      VStack(alignment: .leading, spacing: 10) {
        Text("14 Quay Street, Port Ellen")
        Text("Dear Members,")
        Text("The boat house roof is mended at last, and the committee has agreed to hold the summer regatta on the second Saturday of June. Entries close on the first of the month.")
        Text("Please bring your own lifejackets; the club's are being re-stitched. Tea and cakes will be served on the slipway after the prize-giving.")
        Text("Yours, Ben Okafor, Secretary")
      }
      .padding(.horizontal, 24)
      .padding(.vertical, 12)
    }
  }
  .frame(width: 520, height: 390)
  .position(x: 300, y: 330)
  Disk("Macintosh HD").position(x: 750, y: 52)
  FinderIcon("Mac OS 9.2.2", icon: "cdrom").position(x: 750, y: 118)
  TrashIcon().position(x: 750, y: 548)
  ControlStrip {
    ControlStripModule("appleTalk")
    ControlStripModule("cdrom")
    ControlStripModule("fileSharing")
    ControlStripModule("monitor")
    ControlStripModule("printer")
    ControlStripModule("quickTime")
    ControlStripModule("sound")
  }
  .frame(width: 290, height: 26)
  .position(x: 145, y: 587)
}
```

## QuickTime Player

QuickTime Player 4 in its brushed-metal window, the movie paused, in front of the Movies folder.

```mockitdown pack="macos9" source="true" device="screen" chrome="none" title="QuickTime Player"
// Mac OS 9.2 playing a movie in QuickTime Player 4: its menus after the Apple menu, the Application menu naming
// it. The movie window is brushed metal: the picture (a harbour at evening, drawn in the pack's movie colours),
// the time display with the elapsed time and the playhead, the volume and the round buttons below, the play
// button paused. The Movies folder lies behind it in an inactive Finder window; the disk, CD and Trash stand on
// the blue desktop and the Control Strip along the bottom left.
Desktop {
  MenuBar {
    AppleMenu()
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Movie")
    MenuTitle("Favorites")
    MenuTitle("Window")
    MenuTitle("Help")
    Spacer()
    Text("3:02 PM")
    ApplicationMenu("QuickTime Player", icon: "quickTime")
  }
  Finder("Movies", systemImage: "folder") {
    InfoBar("4 items", "6.1 GB available")
    ScrollArea {
      Grid(columns: 4, spacing: 14) {
        FinderIcon("Harbour.mov", icon: "movie")
        FinderIcon("Ferry.mov", icon: "movie")
        FinderIcon("Regatta.mov", icon: "movie")
        FinderIcon("Quay.jpg", icon: "picture")
      }
      .padding(8)
    }
  }
  .inactive()
  .frame(width: 400, height: 220)
  .position(x: 230, y: 150)
  MetalWindow("Harbour.mov") {
    Canvas {
      Rectangle().fill(.movieSky).frame(width: 480, height: 160).position(x: 240, y: 80)
      Circle().fill(.movieSun).frame(width: 46, height: 46).position(x: 372, y: 92)
      Rectangle().fill(.movieSea).frame(width: 480, height: 110).position(x: 240, y: 215)
      Rectangle().fill(.movieWave).frame(width: 180, height: 3).position(x: 330, y: 190)
      Rectangle().fill(.movieWave).frame(width: 120, height: 3).position(x: 380, y: 222)
      Rectangle().fill(.movieWave).frame(width: 90, height: 3).position(x: 250, y: 248)
      Rectangle().fill(.movieHill).frame(width: 170, height: 46).position(x: 85, y: 168)
      Rectangle().fill(.movieTower).frame(width: 18, height: 74).position(x: 92, y: 108)
      Rectangle().fill(.movieBand).frame(width: 18, height: 12).position(x: 92, y: 92)
      Rectangle().fill(.movieBand).frame(width: 18, height: 12).position(x: 92, y: 120)
      Rectangle().fill(.movieSun).frame(width: 12, height: 10).position(x: 92, y: 66)
      Capsule().fill(.movieBoat).frame(width: 76, height: 14).position(x: 262, y: 196)
      Rectangle().fill(.movieBoat).frame(width: 3, height: 62).position(x: 262, y: 160)
      Rectangle().fill(.movieSail).frame(width: 26, height: 48).position(x: 278, y: 162)
    }
    .frame(width: 480, height: 270)
    TimeBar {
      Text("00:01:12")
      TimeSlider(value: 0.3)
    }
    HStack(spacing: 8) {
      Image(systemName: "speaker")
      Slider(value: 0.6).frame(width: 60)
      Spacer()
      RoundButton(icon: "qtStepBack")
      RoundButton(icon: "qtRewind")
      RoundButton(icon: "qtPause").controlSize(.large)
      RoundButton(icon: "qtForward")
      RoundButton(icon: "qtStepForward")
      Spacer()
      Spacer().frame(width: 80)
    }
  }
  .frame(width: 502, height: 384)
  .position(x: 400, y: 330)
  Disk("Macintosh HD").position(x: 750, y: 52)
  FinderIcon("Mac OS 9.2.2", icon: "cdrom").position(x: 750, y: 118)
  TrashIcon().position(x: 750, y: 548)
  ControlStrip {
    ControlStripModule("appleTalk")
    ControlStripModule("cdrom")
    ControlStripModule("fileSharing")
    ControlStripModule("monitor")
    ControlStripModule("printer")
    ControlStripModule("quickTime")
    ControlStripModule("sound")
  }
  .frame(width: 290, height: 26)
  .position(x: 145, y: 587)
}
```

## A document window

A single application window drawn by the `window` chrome (the default device): the pinstriped title
bar comes from the fence title, the toolbar is made of `BevelButton`s and `PopupMenu`s, and
`ScrollArea` draws the Platinum scroll bars with the grow box between them. Shown in both schemes.

```mockitdown pack="macos9" title="Field Notes" appearance="both" source="true"
VStack(spacing: 0) {
  Toolbar {
    BevelButton(icon: "doc")
    BevelButton(icon: "folder")
    BevelButton(icon: "arrow.down.to.line")
    BevelButton(icon: "printer")
    Divider()
    PopupMenu(items: ["Geneva", "Charcoal", "Palatino"], selection: "Palatino").frame(width: 110)
    PopupMenu(items: ["10", "12", "14"], selection: "12").frame(width: 60)
    BevelButton("B").selected()
    BevelButton("I")
    BevelButton("U")
    Spacer()
    BevelButton(icon: "magnifyingglass")
  }
  ScrollArea {
    VStack(alignment: .leading, spacing: 10) {
      Text("**Field Notes — North Jetty**").font(.title3)
      Text("Tuesday, 6:40 AM. Fog lifting by seven. The keeper's log says the lamp was relit twice in the night after the fuse panel tripped again; the spare fuses are in the second drawer of the chart table.")
      Text("High tide 7:12 AM (5.8 ft), low 1:30 PM. Wind NNW 12 knots, backing west by afternoon. Two fishing boats out past the bar at first light, one returned with a fouled prop.")
      Text("To do: order lamp gaskets, re-paint the handrail on the gallery deck, send the October readings to the harbour office before Friday.")
    }
    .padding(12)
  }
}
.frame(maxWidth: .infinity, maxHeight: .infinity)
```

## A dialog with every control

A movable modal dialog drawn in place: popup menus with their labels, an edit-text field with the
focus ring, little arrows, radio buttons, check boxes (including the mixed state), a slider with tick
marks, an open disclosure triangle, the barber pole and the button row with the default button.

```mockitdown pack="macos9" device="fit" title="Print dialog" appearance="both" source="true"
MovableModalDialog("Print") {
  HStack(spacing: 16) {
    PopupMenu("Printer:", items: ["LaserBeam 600", "Inkwell Color"], selection: "LaserBeam 600")
    Spacer()
    Text("8.6.1").font(.footnote)
  }
  Separator()
  HStack(alignment: .top, spacing: 24) {
    VStack(alignment: .leading, spacing: 10) {
      HStack(spacing: 6) {
        TextField(label: "Copies:", text: "2").state(.focused).frame(width: 110)
        LittleArrows()
      }
      RadioGroup("Pages:", items: ["All", "From 3 to 7"], selection: "From 3 to 7")
      PopupMenu("Paper Source:", items: ["Auto Select", "Manual Feed"], selection: "Auto Select")
    }
    VStack(alignment: .leading, spacing: 6) {
      CheckBox("Collate copies", checked: true)
      CheckBox("Print in reverse order")
      CheckBox("Fractional widths", checked: .mixed)
      CheckBox("Cover page").disabled()
      Slider("Darkness:", value: 0.6, ticks: 4).frame(width: 180)
    }
  }
  DisclosureTriangle("Advanced options", expanded: true) {
    HStack(spacing: 16) {
      PopupMenu("Resolution:", items: ["300 dpi", "600 dpi"], selection: "600 dpi")
      CheckBox("Smooth graphics", checked: true)
    }
  }
  ProgressBar("Preparing fonts…")
  HStack(spacing: 12) {
    Button("Save Settings")
    Spacer()
    Button("Cancel")
    DefaultButton("Print")
  }
}
.frame(width: 470)
```

## An alert

Closing a document with unsaved changes. The alert is application-modal and centred, with the
Caution icon, the bold message and the smaller explanation; *Don't Save* sits apart at the left and
*Save* is the default button. Nothing is dimmed behind it.

```mockitdown pack="macos9" device="screen" title="Save changes alert"
import "macos9/components"

Desktop {
  MacMenuBar(app: "Scribe") {
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Font")
    MenuTitle("Size")
    MenuTitle("Style")
    MenuTitle("Window")
  }
  Window("Field Notes") {
    ScrollArea {
      VStack(alignment: .leading, spacing: 10) {
        Text("**Field Notes — North Jetty**").font(.title3)
        Text("Tuesday, 6:40 AM. Fog lifting by seven. The keeper's log says the lamp was relit twice in the night after the fuse panel tripped again.")
        Text("High tide 7:12 AM (5.8 ft), low 1:30 PM. Wind NNW 12 knots.")
      }
      .padding(12)
    }
  }
  .inactive()
  .frame(width: 560, height: 420)
  .position(x: 330, y: 270)
  Disk("Macintosh HD").position(x: 750, y: 52)
  TrashIcon().position(x: 750, y: 548)
  StandardControlStrip().position(x: 82, y: 584)
}

Alert("Save changes to the document “Field Notes” before closing?",
      message: "If you don't save, your changes will be lost.",
      buttons: ["Don't Save", "Cancel", "Save"], primary: "Save")
```

## Control panels

Two invented control panels in the Platinum manner: *Desktop Look* with the tabs of the Appearance
control panel, and *Memory Settings* built from three `MemorySetting` components (a `GroupBox` with
On/Off radio buttons and little arrows). A floating *Color* palette and a Balloon Help balloon sit on
top.

```mockitdown pack="macos9" device="screen" title="Control panels"
import "macos9/components"

Desktop {
  MacMenuBar(app: "Desktop Look") {
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Help")
  }
  ControlPanel("Memory Settings") {
    MemorySetting(title: "Disk Cache", on: true, label: "Cache Size:", value: "4096", note: "Default setting")
    MemorySetting(title: "Virtual Memory", on: false, label: "Hard disk:", value: "129", unit: "M", note: "Available on disk: 1.2 GB")
    MemorySetting(title: "RAM Disk", on: false, label: "Size:", value: "0", unit: "K")
    HStack {
      Text("v9.1").font(.footnote)
      Spacer()
      Button("Use Defaults")
    }
  }
  .inactive()
  .frame(width: 330, height: 330)
  .position(x: 610, y: 250)

  ControlPanel("Desktop Look") {
    Tabs(selection: "Appearance") {
      Tab("Themes")
      Tab("Appearance") {
        HStack(spacing: 10) {
          PopupMenu("Appearance:", items: ["Platinum", "Graphite"], selection: "Platinum")
        }
        GroupBox("Highlight Color") {
          HStack(spacing: 12) {
            PopupMenu(items: ["Lavender", "Gold", "Bondi", "Graphite"], selection: "Lavender")
            ListView { ListItem("Selected text").selected() }.frame(width: 120)
          }
        }
        GroupBox("Variation Color") {
          PopupMenu(items: ["Blue", "Purple", "Graphite"], selection: "Blue")
          ProgressBar(value: 0.55)
        }
      }
      Tab("Fonts")
      Tab("Desktop")
      Tab("Sound")
    }
    HStack(spacing: 10) {
      Spacer()
      Button("Revert")
      DefaultButton("Apply")
    }
  }
  .frame(width: 430, height: 380)
  .position(x: 245, y: 290)

  Balloon("Click Apply to use the selected appearance in the Finder and in every application.")
    .position(x: 388, y: 447)

  FloatingWindow("Color") {
    ColorSwatches(colors: [.red, .orange, .yellow, .green, .blue, .purple, .pink, .gray], selection: 4)
  }
  .frame(width: 100)
  .position(x: 560, y: 520)
}
```

## Anatomy of a Platinum window

An invented *Seeker* search window in the Sherlock mould, annotated: the search field (#1), the
channel bevel buttons (#2), the barber pole while searching (#3), the column header the results are
sorted by — the darker one — (#4), the lavender scroll thumb with both arrows together (#5) and the WindowShade box (#6),
which collapses the window to its title bar.

```mockitdown pack="macos9" device="fit" title="Seeker"
Window("Seeker") {
  VStack(alignment: .leading, spacing: 8) {
    HStack(spacing: 4) {
      BevelButton(icon: "globe").selected()
      BevelButton(icon: "archivebox")
      BevelButton(icon: "doc")
      BevelButton(icon: "person.2")
      BevelButton(icon: "cart")
    }
    .callout(2, "Channels", alignment: .trailing, labelSide: .trailing)
    HStack(spacing: 8) {
      SearchField(text: "lighthouse lamp gaskets").state(.focused).frame(width: 300).callout(1, alignment: .topLeading)
      DefaultButton(icon: "magnifyingglass")
    }
    ProgressBar("Searching 6 sites…").callout(3, alignment: .trailing)
  }
  .padding(10)
  .background(.background)
  ScrollArea(variant: .vertical) {
    FinderList(columns: ["Name", "Relevance", "Site"], sortColumn: 0, selectedRows: [1]) {
      TableRow { Label("Lamp gaskets, brass, 4-pack", systemImage: "doc"); Text("●●●●●"); Text("harbour-supply.example") }
      TableRow { Label("Fresnel lens care guide", systemImage: "doc"); Text("●●●●○"); Text("keepers.example") }
      TableRow { Label("Gallery deck handrail paint", systemImage: "doc"); Text("●●●○○"); Text("marine-coatings.example") }
      TableRow { Label("Fog signal timing tables", systemImage: "doc"); Text("●●○○○"); Text("tides.example") }
      TableRow { Label("Lamp room ventilation", systemImage: "doc"); Text("●○○○○"); Text("keepers.example") }
    }
    .callout(4, alignment: .topLeading)
  }
  .callout(5, alignment: .trailing)
}
.frame(width: 520, height: 330)
.callout(6, alignment: .topTrailing)
```
