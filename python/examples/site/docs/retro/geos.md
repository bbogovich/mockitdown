# GEOS (Commodore 64)

The **geos** pack imitates **GEOS 64 2.0** — Berkeley Softworks' graphical operating system for the
Commodore 64 (1986; version 2.0, 1988) — and its **deskTop**. The C64's high-resolution screen is
320 × 200 pixels, drawn here as 640 × 400 points with each pixel two points square, so every rule is two
points thick and the 24 × 21 icon bitmaps stand 48 points wide. The screen is black on white, the deskTop
a 50 % dither of the two, and the C64's light blue border (`#7869C4`) is drawn round the screen, outside
it. The **dark** appearance inverts the screen: white on black.

How GEOS brought menus, windows and icons to the Commodore 64 is told on the History page [Personal
computers](../history/personal-computers.md#geos).

The menu bar is a box at the top left of the screen, only as wide as its titles — geos, file, view, disk,
select, page and options — which dotted rules separate; a menu opens below its title as a black-bordered
box whose items dotted rules separate, the highlighted one inverted. The date and time stand in a box at
the top right. The **disk notepad** fills the centre: the disk's name on a striped title bar with the
close box at its right, the files and bytes on the line below, up to eight file icons on a page with
their names below, the page number, and the **dog-eared lower-left corner** that turns the page. The
drives stand down the right edge, and the **border** runs along the bottom of the screen with the
printer and the waste basket at its right. Dialog boxes are white with a black border and a solid black
shadow at their bottom right; their icons — OK, CANCEL, YES, NO, OPEN, DISK — are rounded boxes with
bold labels.

[Select it](../tour.md#choosing-a-pack) with `import GEOS` (also `GEOS64`, `deskTop`) or `pack="geos"`. The default device is the
whole 640 × 400 screen with no chrome, for a `DeskTop` holding the `MenuBar` (`MenuTitle`, `MenuItem`),
the `Clock`, a `Notepad` with its `NotepadPage` of `FileIcon`s, the `DriveIcon`s and the `BorderArea`
with the `PrinterIcon` and the `WasteBasket`; they fall into their places when they are not positioned.
An application's screen is an `AppScreen`: its `MenuBar` at the top left and its `DocumentTitle` at the
top right. The other elements are `DialogBox`, `IconButton`, `TextField`, `GeosInfo` (the GEOS info box
with the Commodore logo), `DeskAccessory`, geoWrite's `Ruler`, and geoPaint's `GeoPaintToolbox` and
`PatternPalette`. Shared examples are drawn in black and white with the pack's own icons and controls;
pictures are dithered to black and white.

## The deskTop

The boot disk's notepad open on its first page — the system file with the Commodore logo, the deskTop,
geoWrite (selected), geoPaint, the preference manager, the calculator and note pad desk accessories and a
letter — with drive A's disk open, drive B below it, and the printer and the waste basket in the border.
This is the gallery's `geos-desktop` example.

```mockitdown source="true" chrome="none" title="The GEOS deskTop" appearance="both" height="400"
// GEOS 64 2.0's deskTop on the Commodore 64: the menu bar at the top left and the date and time at the top
// right, the boot disk's notepad in the centre showing its first page of files, the two drives down the right
// edge (drive A's disk open) and the border along the bottom with the printer and the waste basket.
import GEOS

DeskTop {
  MenuBar {
    MenuTitle("geos")
    MenuTitle("file")
    MenuTitle("view")
    MenuTitle("disk")
    MenuTitle("select")
    MenuTitle("page")
    MenuTitle("options")
  }
  Clock("11/29/88  12:04 PM")
  Notepad("GEOS V2.0", subtitle: "8 files    124 K bytes used    41 K bytes free") {
    NotepadPage("1") {
      FileIcon("GEOS", icon: "geos-boot")
      FileIcon("DESK TOP", icon: "desktop")
      FileIcon("GEOWRITE", icon: "geowrite").selected()
      FileIcon("GEOPAINT", icon: "geopaint")
      FileIcon("Preferences", icon: "preferences")
      FileIcon("Calculator", icon: "calculator")
      FileIcon("Note Pad", icon: "notepad")
      FileIcon("Letter to Ann")
    }
  }
  DriveIcon("GEOS V2.0", kind: "A").selected()
  DriveIcon("WORK DISK", kind: "B")
  BorderArea {
    PrinterIcon("Commodore")
    WasteBasket()
  }
}
```

## Applications running

GEOS ran one application at a time, with desk accessories over it: **geoWrite** owns the screen, its
menu bar at the top left and the document's name at the top right, the ruler across the page and a
letter set in two fonts; the **Calculator** desk accessory is open over it. This is the gallery's
`geos-running` example.

```mockitdown source="true" chrome="none" title="geoWrite and the Calculator" appearance="both" height="400"
// geoWrite running on GEOS 64: the application owns the screen, its menu bar at the top left and the
// document's title at the top right, the ruler across the page and a letter set in two fonts; the
// Calculator desk accessory is open over it.
import GEOS

AppScreen {
  MenuBar {
    MenuTitle("geos")
    MenuTitle("file")
    MenuTitle("edit")
    MenuTitle("options")
    MenuTitle("page")
    MenuTitle("font")
    MenuTitle("style")
  }
  DocumentTitle("Letter to Ann")
  Ruler()
  VStack(alignment: .leading, spacing: 4) {
    Text("Berkeley, November 29, 1988")
    Text("Dear Ann,").font(.largeTitle).bold()
    Text("The new disk of fonts came today, so this")
    Text("letter is set in two of them, with bold and")
    Text("italic words where they help.").italic()
    Text("")
    Text("Yours,")
    Text("Ed").bold()
  }
  .padding(.horizontal, 8)
  DeskAccessory("Calculator") {
    TextField(text: "1988")
    Grid(columns: 4, spacing: 4) {
      IconButton(label: "7"); IconButton(label: "8"); IconButton(label: "9"); IconButton(label: "/")
      IconButton(label: "4"); IconButton(label: "5"); IconButton(label: "6"); IconButton(label: "*")
      IconButton(label: "1"); IconButton(label: "2"); IconButton(label: "3"); IconButton(label: "-")
      IconButton(label: "0"); IconButton(label: "."); IconButton(label: "="); IconButton(label: "+")
    }
  }
  .frame(width: 200)
  .position(x: 500, y: 240)
}
```

## geoPaint

**geoPaint**, the drawing program: the tool palette down the left with the pencil chosen, the drawing
window, and the current pattern and the pattern palette along the bottom. This is the gallery's
`geos-paint` example.

```mockitdown source="true" chrome="none" title="geoPaint" height="400"
// geoPaint on GEOS 64: its menu bar and the picture's title across the top, the tool palette down the left
// with the pencil chosen, the drawing window with a lighthouse by the sea, and the current pattern and the
// pattern palette along the bottom.
import GEOS

AppScreen {
  MenuBar {
    MenuTitle("geos")
    MenuTitle("file")
    MenuTitle("edit")
    MenuTitle("options")
    MenuTitle("font")
  }
  DocumentTitle("Lighthouse")
  HStack(alignment: .top, spacing: 6) {
    GeoPaintToolbox {
      IconButton(icon: "tool-move")
      IconButton(icon: "tool-select")
      IconButton(icon: "tool-pencil").selected()
      IconButton(icon: "tool-line")
      IconButton(icon: "tool-brush")
      IconButton(icon: "tool-text")
      IconButton(icon: "tool-rect")
      IconButton(icon: "tool-frect")
      IconButton(icon: "tool-oval")
      IconButton(icon: "tool-foval")
      IconButton(icon: "tool-eraser")
      IconButton(icon: "tool-fill")
      IconButton(label: "color")
      IconButton(label: "Undo")
    }
    Canvas {
      Circle().fill(.ink).frame(width: 52, height: 52).position(x: 430, y: 60)
      Circle().fill(.paper).frame(width: 44, height: 44).position(x: 430, y: 60)
      Ellipse().fill(.ink).frame(width: 96, height: 26).position(x: 260, y: 44)
      Ellipse().fill(.paper).frame(width: 88, height: 18).position(x: 260, y: 44)
      Rectangle().fill(.ink).frame(width: 532, height: 74).position(x: 266, y: 251)
      Rectangle().fill(.ink).frame(width: 46, height: 160).position(x: 120, y: 150)
      Rectangle().fill(.paper).frame(width: 38, height: 22).position(x: 120, y: 112)
      Rectangle().fill(.paper).frame(width: 38, height: 22).position(x: 120, y: 160)
      Rectangle().fill(.ink).frame(width: 30, height: 30).position(x: 120, y: 62)
      Rectangle().fill(.paper).frame(width: 22, height: 16).position(x: 120, y: 64)
      Capsule().fill(.paper).frame(width: 90, height: 16).position(x: 360, y: 240)
      Rectangle().fill(.ink).frame(width: 4, height: 64).position(x: 360, y: 200)
      Rectangle().fill(.ink).frame(width: 34, height: 44).position(x: 382, y: 204)
    }
    .frame(width: 536, height: 290)
  }
  .padding(.horizontal, 4)
  HStack(spacing: 10) {
    IconButton(icon: "pattern-grey")
    PatternPalette {
      IconButton(icon: "pattern-black")
      IconButton(icon: "pattern-white")
      IconButton(icon: "pattern-grey").selected()
      IconButton(icon: "pattern-dots")
      IconButton(icon: "pattern-lines")
      IconButton(icon: "pattern-columns")
      IconButton(icon: "pattern-diagonal")
      IconButton(icon: "pattern-bricks")
    }
    Spacer()
  }
  .padding(.horizontal, 4)
}
```

## Menus and dialog boxes

A menu opens below its title, its items separated by dotted rules and the highlighted one inverted. A
dialog box casts a solid shadow down and to the right, and its icons are rounded boxes.

```mockitdown source="true" chrome="none" title="The file menu and a dialog box"
import GEOS

HStack(alignment: .top, spacing: 32) {
  MenuTitle("file", open: true) {
    MenuItem("open").highlighted()
    MenuItem("duplicate")
    MenuItem("rename")
    MenuItem("info")
    MenuItem("print")
    MenuItem("delete")
  }
  DialogBox(message: "Please enter a new name\nfor the file:", buttons: ["OK", "CANCEL"], inline: true) {
    TextField(text: "Letter to Ann").focused()
  }
  .frame(width: 360)
}
```
