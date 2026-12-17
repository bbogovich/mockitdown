# OPENSTEP 4.2

The **openstep** pack imitates **OPENSTEP 4.2 for Mach** (1997), the last release of NeXT's system,
on a **colour display**. Its Developer Release Notes are dated 1997 by Apple Computer, which had bought
NeXT in the meantime, and describe 4.2 as primarily a bug-fix release of 4.1;[^rn] they were on NeXT's
web site by January 1997,[^usenet-feb] and a dealer announced the release as shipping in June
1997.[^usenet-jun] The Computer History Museum keeps the "OpenStep Release 4.2 for Mach" CD-ROM of
1997, copyright Apple but still with the NeXT logo,[^chm] and the Internet Archive a picture of the
disc, "Release 4.2 for Mach", © 1988–1997.[^cd]

Colour did not change the look of NeXT's interface: the windows, menus and controls of OPENSTEP are
drawn in the **same four greys** as NeXTSTEP's, and this pack shares their rules with the greyscale
[**nextstep**](nextstep.md) pack — the frames, the black title bar of the key window, the menu column,
the scrollers on the left, the Workspace Manager and the Dock are the same. What a colour display
added is everything inside them: the **icons** of the Workspace and its applications, the
**workspace background**, **pictures**, **charts** and **documents**, and the **colour well**. The
pack draws all of them in colour and never dithers them. How Apple bought NeXT and made its system
the base of Mac OS X is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#openstep-and-the-purchase-of-next).

[Select it](../tour.md#choosing-a-pack) with `import OPENSTEP` (also `OpenStep`) or `pack="openstep"`.
The default device is a 640 × 480 window drawn by the `window` chrome (`window="main"` or
`window="inactive"` on the fence greys its title bar); `device="screen"` gives a **1120 × 832** colour
screen for a `Workspace` holding windows, menus and the Dock placed with `.position(x:y:)` — the size
of a screenshot of OPENSTEP for Mach in colour kept from May 1997.[^gif] Every element, element name,
icon name, device and option of the [nextstep](nextstep.md) pack is here with the same frame: the
Application Kit class names (`Window`, `Panel`, `Menu`, `TornOffMenu`, `MenuItem`, `SubmenuItem`,
`Button`, `ReturnButton`, `ImageButton`, `Switch`, `RadioButton`, `RadioMatrix`, `TextField`,
`Form` / `FormCell`, `TextView`, `PopUpList`, `PullDownList`, `Slider`, `ColorWell`, `ScrollView`,
`Box`, `SplitView`, `NXBrowser` / `BrowserColumn` / `BrowserCell` / `BrowserLeaf`, `TableView`,
`Ruler`, `AlertPanel`, with OPENSTEP's `NS…` names accepted too), the Workspace's `Shelf`, `PathView`,
`FileIcon`, `Dock`, `DockTile`, `MiniWindow`, and Lotus Improv's `CategoryTile`. A segmented control
is drawn as a radio matrix, a switch as a raised check box and a toast as a panel in the middle of
the screen, as in nextstep.

The Dock is topped by the **NeXT logo in its colours**, the cube with its lettering, drawn as the
pack's own SVG glyph (`DockTile(icon: "Workspace")`). The icons are the pack's own drawings in the
manner of OPENSTEP's, not copies of NeXT's artwork. OPENSTEP had **no dark mode**: `appearance: dark`
turns the greys round as nextstep does — white text on dark grey cells, the key window's title bar
white — and keeps the colours of the icons, the pictures, the documents and the workspace background.
The applications in the examples are the period's own (the Workspace Manager, Edit, Mail) and one in
the style of Project Builder; every document, project and person is invented. NeXT, the NeXT logo and
NeXTSTEP are trademarks of Apple Inc.

## Where the colours come from

Every colour the pack names, and its source. NeXT's Application Kit reference of 1997 gives the
named colours of `NSColor` as fractions of red, green and blue: light grey 2/3, dark grey 1/3, grey
0.5, orange 1, 0.5, 0, purple 0.5, 0, 0.5, brown 0.6, 0.4, 0.2, and red, green, blue, cyan, yellow
and magenta at full strength.[^nscolor] The other colours were measured in screenshots of OPENSTEP
4.2 for Mach installed with a colour display driver, kept by the Internet Archive:[^vm] they are
screenshots of a virtual machine made in 2024, not of 1997, so they show the system's own drawing on
a modern screen.

| Token | Light | Dark | Source |
|---|---|---|---|
| greys: `face`, `hi`, `lo`, `dk` and the frames | `#aaaaaa`, `#ffffff`, `#555555`, `#000000` | turned round | `NSColor` light grey and dark grey;[^nscolor] the frames in the screenshots;[^vm] the same as nextstep |
| `color-red` | `#ff0000` | `#ff0000` | `NSColor` red[^nscolor] |
| `color-orange` | `#ff8000` | `#ff8000` | `NSColor` orange[^nscolor] |
| `color-yellow` | `#ffff00` | `#ffff00` | `NSColor` yellow[^nscolor] |
| `color-green`, `color-mint` | `#00ff00` | `#00ff00` | `NSColor` green[^nscolor] |
| `color-cyan`, `color-teal` | `#00ffff` | `#00ffff` | `NSColor` cyan[^nscolor] |
| `color-blue`, `color-indigo` | `#0000ff` | `#0000ff` | `NSColor` blue[^nscolor] |
| `color-purple` | `#800080` | `#800080` | `NSColor` purple[^nscolor] |
| `color-pink` | `#ff00ff` | `#ff00ff` | `NSColor` magenta[^nscolor] |
| `color-brown` | `#996633` | `#996633` | `NSColor` brown[^nscolor] |
| `color-gray` | `#808080` | `#808080` | `NSColor` grey[^nscolor] |
| `chart-1` to `chart-6` | `#0000ff`, `#ff0000`, `#00ff00`, `#ff8000`, `#ff00ff`, `#00ffff` | the same | `NSColor` blue, red, green, orange, magenta and cyan;[^nscolor] the order is the pack's |
| `desktop`, the workspace background | `#555577` | `#555577` | measured in the screenshots[^vm] |
| `tile-top`, `tile-bottom`, the Dock tile's shading | `#9696a4`, `#7a7a89` | `#555555`, `#555555` | measured in the screenshots;[^vm] the dark tile is the pack's |

What the sources do not settle:

- `NSColor` has no mint, teal, indigo or pink: the pack gives them the nearest named colour, mint
  green, teal cyan, indigo blue and pink magenta. The order of the chart colours is the pack's own.
- The **workspace background** was a person's setting. `#555577` is the blue-grey of the
  screenshots;[^vm] the screenshot of May 1997 shows a teal one instead,[^gif] and no NeXT document
  I opened gives the colour a new installation starts with.
- The dark appearance is the pack's invention, as in nextstep: OPENSTEP had none.
- The **icons** are drawn in the colours of their counterparts in the screenshots,[^vm] by eye, not
  from a palette: the brown folders, the house of the home folder, the computer, the green Recycler,
  the clock's dark blue face `#22244b` with its green digits `#00ff20` (both measured), the Mail and
  Edit icons and the NeXT logo's colours. Six glyphs are drawn as in nextstep, in black: the check
  mark, the two arrows, Mail's Reply and Forward, which are button glyphs, and Lotus Improv's icon,
  whose colours no source I opened shows.

## The Workspace Manager

The whole colour screen: the Workspace menu at the top-left corner, the key **File Viewer** in icon
view with its shelf, the space left on the disk, the icon path and the home folder's contents, each
in its colour icon, and the Dock down the right edge, the NeXT logo in its colours on its first tile,
the clock with its green digits below it and the Recycler at its foot, on the blue-grey workspace. A
docked application that is not running shows the ellipsis on its tile.

```mockitdown pack="openstep" device="screen" chrome="none" title="Workspace Manager" source="true" appearance="both"
// OPENSTEP 4.2 for Mach on a colour display: the Workspace Manager's File Viewer in icon view, its shelf holding
// the home folder and two folders, the icon path from the computer to the selected home folder and the home
// folder's contents below, each in its colour icon. The Workspace menu stands at the top left; the Dock at the
// right is topped by the NeXT logo in its colours, with the clock, Mail, the Librarian and Edit below it and the
// Recycler at its foot. The backdrop is the workspace's blue-grey. Every name is invented.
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
      FileIcon("mara", icon: "home")
      FileIcon("NextApps", icon: "folder")
      FileIcon("Fieldwork", icon: "folder")
    }
    Text("1.55GB available on hard disk").font(.caption).padding(.horizontal, 8)
    PathView {
      FileIcon("/", icon: "computer")
      FileIcon("mara", icon: "home").selected()
    }
    ScrollView {
      VStack(alignment: .leading, spacing: 10) {
        HStack(spacing: 40) {
          FileIcon("Apps", icon: "folder")
          FileIcon("Library", icon: "folder")
          FileIcon("Mailboxes", icon: "folder")
          FileIcon("estuary.rtf", icon: "document")
        }
        HStack(spacing: 40) {
          FileIcon("Fieldwork", icon: "folder")
          FileIcon("salt-marsh.tiff", icon: "picture")
          FileIcon("Survey.app", icon: "application")
        }
      }
      .padding(12)
      .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
      .background(.surface)
    }
    .frame(maxHeight: .infinity)
  }
  .frame(width: 600, height: 460)
  .position(x: 600, y: 470)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Clock", icon: "Clock")
    DockTile("Mail", icon: "Mail").variant(.idle)
    DockTile("Librarian", icon: "Librarian").variant(.idle)
    DockTile("Edit", icon: "Edit").variant(.idle)
    DockTile("Preferences", icon: "Preferences").variant(.idle)
    DockTile("Terminal", icon: "Terminal").variant(.idle)
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 832)
  .position(x: 1088, y: 416)
}
```

## Applications running

Edit is active: its menu stands at the top-left corner and its **Format** submenu was torn off. Its
rich-text document has headings in colour and a picture pasted into it; Mail's viewer behind it has a
colour icon on each of its buttons. The windows, menus and controls stay grey.

```mockitdown pack="openstep" device="screen" chrome="none" title="Edit and Mail" source="true" appearance="both"
// OPENSTEP 4.2 for Mach running on a colour display: Edit holds a rich-text document with a heading in colour and
// a picture of a salt marsh pasted into it, its ruler above; Mail's viewer stands beside it with a colour icon on
// each of its buttons. Edit's menu is at the top left, the Format submenu torn off below it; a miniwindow lies at
// the bottom left and the Dock, the NeXT logo in its colours at its top, at the right. The windows, menus and
// controls stay grey; the documents, the picture and the icons are in colour. Every document and person is invented.
Workspace {
  Menu("Edit") {
    SubmenuItem("Info")
    SubmenuItem("File")
    SubmenuItem("Edit")
    SubmenuItem("Format")
    SubmenuItem("Utilities")
    SubmenuItem("Windows")
    MenuItem("Print...", shortcut: "p")
    SubmenuItem("Services")
    MenuItem("Hide", shortcut: "h")
    MenuItem("Quit", shortcut: "q")
  }
  .frame(width: 112)
  .position(x: 56, y: 133.5)

  TornOffMenu("Format") {
    SubmenuItem("Font")
    SubmenuItem("Text")
    MenuItem("Page Layout...", shortcut: "P")
    MenuItem("Wrap to Page", shortcut: "W")
  }
  .frame(width: 130)
  .position(x: 65, y: 340)

  Window("estuary.rtfd — ~/Fieldwork") {
    Ruler {
      PopUpList(items: ["Helvetica"], selection: "Helvetica").frame(width: 100)
      PopUpList(items: ["12"], selection: "12").frame(width: 46)
      Spacer()
    }
    VStack(alignment: .leading, spacing: 8) {
      Text("Estuary survey, spring").font(.title3).foregroundStyle(.blue)
      Text("The marsh at the river mouth after the April tides. The channel has moved about four metres to the east since the autumn count; the reed bed on the north bank is flowering early.")
      Canvas {
        Rectangle().fill(.cyan).frame(width: 400, height: 120).position(x: 200, y: 60)
        Circle().fill(.yellow).frame(width: 40, height: 40).position(x: 330, y: 44)
        Rectangle().fill(.blue).frame(width: 400, height: 50).position(x: 200, y: 145)
        Rectangle().fill(.green).frame(width: 400, height: 70).position(x: 200, y: 205)
        Ellipse().fill(.brown).frame(width: 160, height: 26).position(x: 110, y: 168)
        Rectangle().fill(.orange).frame(width: 6, height: 36).position(x: 250, y: 158)
        Rectangle().fill(.red).frame(width: 18, height: 10).position(x: 259, y: 145)
      }
      .frame(width: 400, height: 240)
      Text("Counts").font(.headline).foregroundStyle(.red)
      Text("Redshank 41, curlew 12, little egret 3. Two of the marker posts are down; see the table in the field book.")
    }
    .padding(10)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .background(.fieldBg)
  }
  .frame(width: 440, height: 580)
  .position(x: 400, y: 340)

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
      Spacer()
      Text("9 messages, 2 unread").font(.caption)
    }
    SplitView {
      TableView(columns: ["", "Date", "From", "Subject"]) {
        TableRow { Text("•"); Text("Apr 14"); Text("Joss Arkwright"); Text("Marker posts") }.selected()
        TableRow { Text("•"); Text("Apr 14"); Text("Field Station"); Text("Boat rota for May") }
        TableRow { Text(""); Text("Apr 11"); Text("Wen Ilsley"); Text("Re: egret count") }
        TableRow { Text(""); Text("Apr 10"); Text("Mara Quill"); Text("Tide tables") }
      }
      .frame(height: 96)
      Divider()
      TextView(text: "From: Joss Arkwright\nTo: Mara Quill\nSubject: Marker posts\n\nMara,\n\nposts 7 and 9 on the north bank went over in the storm. I can bring two new ones on Thursday's boat.\n\nJoss", rows: 10)
        .frame(maxHeight: .infinity)
    }
    .frame(maxHeight: .infinity)
  }
  .variant(.inactive)
  .frame(width: 400, height: 420)
  .position(x: 820, y: 560)

  MiniWindow("tides.rtf", icon: "Edit").position(x: 32, y: 800)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Clock", icon: "Clock")
    DockTile("Mail", icon: "Mail")
    DockTile("Librarian", icon: "Librarian").variant(.idle)
    DockTile("Edit", icon: "Edit")
    DockTile("Preferences", icon: "Preferences").variant(.idle)
    DockTile("Terminal", icon: "Terminal").variant(.idle)
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 832)
  .position(x: 1088, y: 416)
}
```

## A project in the style of Project Builder

Project Builder was OPENSTEP's tool for programmers: in the words of its release notes, its main
window "combines a project browser with a full-featured code editor", and it brings up panels for
building, debugging and finding.[^pb] This mockup is in its style, with an invented project: the
editor shows the Objective-C source of the class selected in the browser, and the build panel beside
it reports a finished build.

```mockitdown pack="openstep" device="screen" chrome="none" title="Project Builder" source="true"
// OPENSTEP 4.2 for Mach: a programmer's desk in the style of Project Builder. The project window holds a browser
// of the project's parts (classes, headers, interfaces, images, frameworks) with one class selected and its
// Objective-C source open in the editor below; the build panel beside it reports a finished build. The main menu
// is at the top left and the Dock at the right, the NeXT logo in its colours at its top. The project, its classes
// and the people are invented.
Workspace {
  Menu("ProjectBuilder") {
    SubmenuItem("Info")
    SubmenuItem("Project")
    SubmenuItem("Files")
    SubmenuItem("Edit")
    SubmenuItem("Format")
    SubmenuItem("Tools")
    SubmenuItem("Windows")
    SubmenuItem("Services")
    MenuItem("Hide", shortcut: "h")
    MenuItem("Quit", shortcut: "q")
  }
  .frame(width: 124)
  .position(x: 62, y: 122.5)

  Window("Tidewatch — ~/Projects/Tidewatch") {
    ButtonRow {
      Button("Inspector")
      Button("Find")
      Button("Build")
      Button("Launch")
      Spacer()
      Text("Tidewatch.app").font(.caption)
    }
    NXBrowser {
      BrowserColumn {
        BrowserCell("Classes").selected()
        BrowserCell("Headers")
        BrowserCell("Other Sources")
        BrowserCell("Interfaces")
        BrowserCell("Images")
        BrowserCell("Other Resources")
        BrowserCell("Subprojects")
        BrowserCell("Supporting Files")
        BrowserCell("Frameworks")
      }
      BrowserColumn {
        BrowserLeaf("GaugeView.m")
        BrowserLeaf("StationList.m")
        BrowserLeaf("TideController.m").selected()
        BrowserLeaf("TideTable.m")
      }
    }
    .frame(height: 196)
    TextView(text: "#import \"TideController.h\"\n#import \"TideTable.h\"\n\n@implementation TideController\n\n- (void)awakeFromNib\n{\n    table = [[TideTable alloc] initWithStation:@\"North Quay\"];\n    [gaugeView setLevel:[table levelAtDate:[NSDate date]]];\n}\n\n- (void)nextHighWater:(id)sender\n{\n    NSCalendarDate *when = [table nextHighWaterAfter:[NSDate date]];\n    NSString *text = [when descriptionWithCalendarFormat:@\"%H:%M\"];\n    [timeField setStringValue:text];\n}\n\n@end", rows: 18)
      .font(.system(.body, design: .monospaced))
      .frame(maxHeight: .infinity)
  }
  .frame(width: 600, height: 620)
  .position(x: 440, y: 400)

  Panel("Tidewatch — Build") {
    VStack(alignment: .leading, spacing: 8) {
      HStack(spacing: 8) {
        PopUpList(items: ["app", "debug", "install", "clean"], selection: "app").frame(width: 90)
        Spacer()
        Button("Options")
        ReturnButton("Build")
      }
      TextView(text: "cc -g -O -c TideController.m\ncc -g -O -c TideTable.m\nld -o Tidewatch.app/Tidewatch\n\n=== Build succeeded ===", rows: 7)
        .font(.system(.caption, design: .monospaced))
        .frame(maxHeight: .infinity)
    }
    .padding(10)
  }
  .variant(.inactive)
  .frame(width: 300, height: 250)
  .position(x: 900, y: 640)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Clock", icon: "Clock")
    DockTile("ProjectBuilder", icon: "Application")
    DockTile("InterfaceBuilder", icon: "InterfaceBuilder")
    DockTile("Mail", icon: "Mail").variant(.idle)
    DockTile("Edit", icon: "Edit").variant(.idle)
    DockTile("Terminal", icon: "Terminal")
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 832)
  .position(x: 1088, y: 416)
}
```

## Preferences with a colour well

An invented Preferences application: the row of section buttons at the top, each with its colour
icon, then `Box`es holding `Slider`s, a `RadioMatrix`, `Switch`es, a `PopUpList`, a `Form` and two
`ColorWell`s, which show their colour.

```mockitdown pack="openstep" title="Preferences" width="560" height="470" appearance="both" source="true"
VStack(alignment: .stretch, spacing: 0) {
  ButtonRow {
    ImageButton("Localization", icon: "Localization")
    ImageButton("Time", icon: "Time")
    ImageButton("Password", icon: "Password")
    ImageButton("Display", icon: "Display")
    ImageButton("Keyboard", icon: "Keyboard")
    ImageButton("Mouse", icon: "Mouse")
    ImageButton("Colors", icon: "Preferences").selected()
  }
  HStack(alignment: .top, spacing: 12) {
    VStack(alignment: .stretch, spacing: 12) {
      Box("Workspace") {
        HStack(spacing: 8) {
          Text("Background:").frame(width: 96, alignment: .trailing)
          ColorWell(.indigo)
        }
        HStack(spacing: 8) {
          Text("Selection:").frame(width: 96, alignment: .trailing)
          ColorWell(.white)
        }
      }
      Box("Options") {
        Switch("Show icons in colour", checked: true)
        Switch("Hide the Dock when inactive")
      }
    }
    .frame(maxWidth: .infinity)
    VStack(alignment: .stretch, spacing: 12) {
      Box("Mouse") {
        Slider("Double-click delay", value: 0.4, ticks: 6)
        RadioMatrix("Handedness", items: ["Right-handed", "Left-handed"], selection: "Right-handed")
      }
      Box("Owner") {
        Form {
          FormCell("Name:", text: "Mara Quill")
          FormCell("Host:", text: "saltmarsh")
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

## An alert panel

The alert panel is grey as in NeXTSTEP; the application's icon at its top left is in colour.

```mockitdown pack="openstep" title="estuary.rtfd — ~/Fieldwork" width="560" height="340" window="inactive" source="true" appearance="both"
VStack(alignment: .stretch, spacing: 0) {
  TextView(text: "Estuary survey, spring\n\nThe marsh at the river mouth after the April tides.", rows: 10)
    .frame(maxHeight: .infinity)
}

AlertPanel("Close", icon: "Edit",
           message: "Save changes to estuary.rtfd?",
           buttons: ["Don't Save", "Cancel", "Save"], primary: "Save")
```

## The Dock and miniwindows

The Dock beside a Terminal window: running applications show their plain tile, docked ones that are
not running carry the ellipsis, and miniaturized windows lie on the workspace as tiles with a title
strip, each with its colour icon.

```mockitdown pack="openstep" chrome="none" width="720" height="700" title="Dock" appearance="both"
Workspace {
  Window("Terminal — /Users/mara") {
    Terminal("""
    saltmarsh> cd Fieldwork
    saltmarsh> ls
    Counts/          estuary.rtfd     tides.data
    Photos/          notes.rtf
    saltmarsh> wc -l tides.data
         365 tides.data
    saltmarsh>
    """)
    .frame(maxHeight: .infinity)
  }
  .frame(width: 470, height: 300)
  .position(x: 290, y: 200)

  MiniWindow("notes.rtf", icon: "Edit").position(x: 50, y: 660)
  MiniWindow("Active", icon: "Mail").position(x: 120, y: 660)
  MiniWindow("salt-marsh", icon: "Picture").position(x: 190, y: 660)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Clock", icon: "Clock")
    DockTile("Mail", icon: "Mail")
    DockTile("Edit", icon: "Edit")
    DockTile("Terminal", icon: "Terminal")
    DockTile("Librarian", icon: "Librarian").variant(.idle)
    DockTile("Preferences", icon: "Preferences").variant(.idle)
    DockTile("Calculator", icon: "Calculator").variant(.idle)
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 700)
  .position(x: 688, y: 350)
}
```

[^rn]: "OPENSTEP 4.2 Developer Release Notes: An Introduction", NeXT, "OPENSTEP 4.2 Copyright 1997 by Apple Computer, Inc.": the notes apply to Releases 4.2 and 4.1. On the OPENSTEP Developer 4.2 CD-ROM, NextLibrary/Documentation/NextDev/ReleaseNotes. Discmaster. <https://discmaster.textfiles.com/browse/11413/Openstep%20Developer%204.2.iso> (checked 2026-12-17).
[^usenet-feb]: Rob Blessin, "Openstep version 4.2 release notes", Usenet, 24 February 1997: the release notes for 4.2 had been on NeXT's web site for about a month; "Release 4.2 is primarily a bug-fix release". Discmaster. <https://discmaster.textfiles.com/view/30708/BGCD_8_Lib.iso/News/1997/Advocacy/02-Feb/Openstep_version_4_2_release_notes> (checked 2026-12-17).
[^usenet-jun]: Rob Blessin, Black Hole, Incorporated, "Announcing 4.2 Openstep available here..Now Shipping!", Usenet, 5 June 1997: for Intel, NeXT and Sun hardware, the last release for NeXT's own. Discmaster. <https://discmaster.textfiles.com/view/30708/BGCD_8_Lib.iso/News/1997/Market/06-Jun/Announcing_4_2_Openstep_available_here__Now_Shipping!> (checked 2026-12-17).
[^chm]: "Loose NextStep and OpenStep CDs", catalog number 102707236, Computer History Museum: "OpenStep Release 4.2 for Mach (CD-ROM) (1997) (Copyrighted Apple, but still uses NeXT logo)". <https://www.computerhistory.org/collections/catalog/102707236> (checked 2026-12-17).
[^cd]: "Apple OpenStep 4.2", Internet Archive: a picture of the disc, "Release 4.2 for Mach". <https://archive.org/details/apple-openstep-4.2> (checked 2026-12-17).
[^nscolor]: "NSColor", OPENSTEP 4.2 Application Kit reference, NeXT, 1997: the named colours and their components. On the OPENSTEP Developer 4.2 CD-ROM. Discmaster. <https://discmaster.textfiles.com/view/11413/Openstep%20Developer%204.2.iso/NextLibrary/Frameworks/AppKit.framework/Versions/B/Resources/English.lproj/Documentation/Reference/Classes/NSColor.rtfd/TXT.rtf> (checked 2026-12-17).
[^vm]: "OPENSTEP 4.2 (Virtualbox)", Internet Archive, added 2024: an installation of OPENSTEP 4.2 with a colour display driver and its screenshots (the File Viewer, Edit, the start-up). <https://archive.org/details/openstep-4.2> (checked 2026-12-17).
[^gif]: "OpenStepMach-GUI_1120X832.gif", dated 15 May 1997: a 1120 × 832 colour screenshot of OPENSTEP for Mach, in a collection of desktop screenshots on the Amiga Dream 50 CD-ROM. Discmaster. <https://discmaster.textfiles.com/view/2034/Amiga_Dream_50.iso/Linux/AfterStep/desktops/NeXT/OpenStepMach-GUI_1120X832.gif> (checked 2026-12-17).
[^pb]: "OPENSTEP 4.2 Release Notes: Project Builder", "OPENSTEP 4.2 Copyright 1997 by Apple Computer, Inc.". On the OPENSTEP Developer 4.2 CD-ROM, NextLibrary/Documentation/NextDev/ReleaseNotes. Discmaster. <https://discmaster.textfiles.com/view/11413/Openstep%20Developer%204.2.iso/NextLibrary/Documentation/NextDev/ReleaseNotes/ProjectBuilder.rtfd/TXT.rtf> (checked 2026-12-17).
