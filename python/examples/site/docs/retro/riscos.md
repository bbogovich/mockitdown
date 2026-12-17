# RISC OS 3 (Acorn)

The **riscos** pack imitates the desktop of **RISC OS 3.11** — Acorn's operating system for the Archimedes
and the A-series computers (RISC OS 3, 1991; 3.11, 1992). The screen is mode 20, 640 × 512 pixels in sixteen
colours, drawn one point per pixel, and only the Wimp's sixteen colours are painted: the mid grey desktop
(`#777777`), light grey work areas and icon bar (`#DDDDDD`), light grey title bars and window furniture
(`#BBBBBB`) with black outlines, the cream title bar (`#EEEEBB`) of the window with the input focus, and the
scroll bars' light grey sliders in mid grey wells (`#999999`). RISC OS 3 had one look, so the **dark**
appearance repeats the light one.

How Acorn's Arthur became RISC OS, with its icon bar and menus at the pointer, is told on the History page
[Personal computers](../history/personal-computers.md#risc-os).

There is no menu bar: every menu pops up at the pointer when the middle (Menu) button is clicked, with its
title in a light grey bar above the items, a tick before a chosen item and an arrow after one that leads to a
submenu or a dialogue box. A window has, from the left of its title bar, the **back** icon (it sends the
window behind the others) and the **close** icon, the title in the middle, and the **toggle-size** icon at
the right; its scroll bars run down the right and along the bottom with an arrow at each end, and the
**adjust-size** icon sits in the bottom right corner. The **icon bar** runs along the bottom of the screen:
the discs and filing systems at its left, the running applications at its right and the **Acorn** — the
Task Manager's icon — last. Option icons are diamonds with a green centre, check icons small squares starred
in dark blue, bump icons light blue boxes with white arrows, and the caret is red.

[Select it](../tour.md#choosing-a-pack) with `import RISCOS` (also `Acorn`, `Archimedes`, `Wimp`) or `pack="riscos"`. The default device
is the whole 640 × 512 screen with no chrome, for a `Desktop` holding `FilerWindow`s of `FilerIcon`s,
`Window`s (`.focused()` for the one with the input focus), `Menu`s with `MenuItem`s (`.submenu()`,
`.highlighted()`) and the `IconBar` of `DiscIcon`s, `IconBarIcon`s and the `TaskManagerIcon`; the icon bar
falls into its place along the bottom when it is not positioned. The other elements are `SaveBox`,
`Dialogue`, `ErrorBox`, `ActionButton`, `DefaultActionButton`, `BumpIcon`, `OptionIcon`, `CheckIcon`,
`WritableIcon`, `Slider`, the `TaskManager`'s window and Draw's `Toolbox`. Shared examples are drawn in the
sixteen Wimp colours with the pack's own icons and controls; pictures are dithered to those colours.

## The desktop

The hard disc's root directory and the Apps directory open in Filer windows (!Paint selected), two icons
pinned on the desktop, and the icon bar with the floppy drive, the hard disc and Apps, !Help and the palette,
and the Acorn. This is the gallery's `riscos-desktop` example.

```mockitdown source="true" chrome="none" title="The RISC OS 3 desktop" appearance="both" height="512"
// The RISC OS 3.11 desktop in mode 20: the hard disc's root directory and the Apps directory open in Filer
// windows over the grey pinboard, with two icons pinned on it, and the icon bar along the bottom: the floppy
// drive, the hard disc and Apps at its left, !Help and the palette at its right and the Acorn last.
import RISCOS

Desktop {
  FilerIcon("!Help", icon: "help").position(x: 40, y: 250)
  FilerIcon("Letter", icon: "file-text").position(x: 40, y: 320)
  FilerWindow("ADFS::HardDisc4.$") {
    FilerIcon("!System", icon: "application")
    FilerIcon("Documents", icon: "directory")
    FilerIcon("Games", icon: "directory")
    FilerIcon("Utilities", icon: "directory")
    FilerIcon("Letter", icon: "file-text")
    FilerIcon("Plan", icon: "file-draw")
    FilerIcon("Picture", icon: "file-sprite")
    FilerIcon("Startup", icon: "file-obey")
  }
  .frame(width: 430, height: 180)
  .position(x: 300, y: 104)
  FilerWindow("Resources:$.Apps") {
    FilerIcon("!Alarm", icon: "alarm")
    FilerIcon("!Calc", icon: "calc")
    FilerIcon("!Configure", icon: "configure")
    FilerIcon("!Draw", icon: "draw")
    FilerIcon("!Edit", icon: "edit")
    FilerIcon("!Help", icon: "help")
    FilerIcon("!Paint", icon: "paint").selected()
    FilerIcon("!Printers", icon: "printer")
  }
  .frame(width: 430, height: 180)
  .position(x: 400, y: 316)
  IconBar {
    DiscIcon(":0")
    DiscIcon("HardDisc4", icon: "harddisc")
    DiscIcon("Apps", icon: "apps")
    IconBarIcon(icon: "help")
    IconBarIcon(icon: "palette")
    TaskManagerIcon()
  }
}
```

## Applications running

Edit has the input focus — its title bar is cream — with a letter open; its menu has popped up at the pointer
with the Display submenu open, and the Task Manager's window shows the tasks and the memory, each with its red
bar. The running applications' icons stand on the icon bar before the Acorn.

```mockitdown source="true" chrome="none" title="Edit, its menu and the Task Manager" appearance="both" height="512"
// Applications running on RISC OS 3.11: Edit has the input focus with a letter open (its title bar cream), the
// Task Manager's window over its corner showing the tasks and the memory, Edit's menu popped up at the pointer
// with the Display submenu open, and the running applications' icons on the icon bar before the Acorn.
import RISCOS

Desktop {
  Window("ADFS::HardDisc4.$.Letter *") {
    Text("Acorn User Group")
    Text("14 Fulbourn Road, Cambridge")
    Text("")
    Text("Dear Members,")
    Text("")
    Text("The next meeting is on Tuesday at 7.30.")
    Text("Bring your discs: we shall look at the")
    Text("new RISC OS 3.11 applications, Draw")
    Text("and Paint, and the Task Manager.")
    Text("")
    Text("Yours sincerely,")
  }
  .variant("document")
  .focused()
  .frame(width: 400, height: 290)
  .position(x: 430, y: 153)
  TaskManager() {
    Text("Application tasks")
    ProgressView("Alarm", value: 0.04, currentValueLabel: "32K")
    ProgressView("Draw", value: 0.22, currentValueLabel: "176K")
    ProgressView("Edit", value: 0.16, currentValueLabel: "128K")
    ProgressView("Paint", value: 0.2, currentValueLabel: "160K")
    Text("Memory")
    ProgressView("Module area", value: 0.3, currentValueLabel: "240K")
    ProgressView("Next", value: 0.08, currentValueLabel: "640K")
    ProgressView("Free", value: 0.7, currentValueLabel: "2240K")
  }
  .frame(width: 320, height: 250)
  .position(x: 168, y: 312)
  Menu("Edit", open: true) {
    MenuItem("Misc").submenu()
    MenuItem("Save", shortcut: "F3").submenu()
    MenuItem("Select").submenu()
    MenuItem("Edit").submenu()
    MenuItem("Display").submenu().highlighted()
  }
  .frame(width: 150)
  .position(x: 395, y: 190)
  Menu("Display", open: true) {
    MenuItem("Font").submenu()
    MenuItem("Font size").submenu()
    MenuItem("Line spacing").submenu()
    MenuItem("Margin").submenu()
    MenuItem("Invert")
    MenuItem("Window wrap", checked: true)
  }
  .frame(width: 160)
  .position(x: 550, y: 314)
  IconBar {
    DiscIcon(":0")
    DiscIcon("HardDisc4", icon: "harddisc")
    DiscIcon("Apps", icon: "apps")
    IconBarIcon(icon: "alarm")
    IconBarIcon(icon: "draw")
    IconBarIcon(icon: "edit")
    IconBarIcon(icon: "paint")
    IconBarIcon(icon: "palette")
    TaskManagerIcon()
  }
}
```

## Draw

Draw, the object drawing application every RISC OS computer came with: the toolbox down the left of its
window, the rectangle tool in use, and the save box popped up from its menu, ready for the drawing's icon to
be dragged to a Filer window.

```mockitdown source="true" chrome="none" title="Draw and its save box" height="512"
// Draw, RISC OS 3.11's object drawing application: a drawing with its toolbox down the left of the window (the
// rectangle tool in use), and the save box popped up from its menu to drag the drawing to a Filer window.
import RISCOS

Desktop {
  Window("ADFS::HardDisc4.$.Plan *") {
    HStack(alignment: .top, spacing: 6) {
      Toolbox {
        ActionButton(icon: "tool-line")
        ActionButton(icon: "tool-polygon")
        ActionButton(icon: "tool-curve")
        ActionButton(icon: "tool-closed-curve")
        ActionButton(icon: "tool-move")
        ActionButton(icon: "tool-rect").selected()
        ActionButton(icon: "tool-ellipse")
        ActionButton(icon: "tool-text")
        ActionButton(icon: "tool-select")
      }
      Canvas {
        Rectangle().fill(.cyan).frame(width: 400, height: 170).position(x: 230, y: 115)
        Ellipse().fill(.yellow).frame(width: 64, height: 64).position(x: 370, y: 80)
        Rectangle().fill(.green).frame(width: 400, height: 80).position(x: 230, y: 240)
        Rectangle().fill(.red).frame(width: 120, height: 90).position(x: 150, y: 165)
        Rectangle().fill(.orange).frame(width: 26, height: 44).position(x: 150, y: 188)
        Rectangle().fill(.blue).frame(width: 24, height: 24).position(x: 118, y: 150)
        Rectangle().fill(.blue).frame(width: 24, height: 24).position(x: 182, y: 150)
        Ellipse().fill(.green).frame(width: 70, height: 50).position(x: 300, y: 185)
        Text("The cottage garden").font(.title2).position(x: 230, y: 302)
      }
      .frame(width: 466, height: 330)
    }
  }
  .focused()
  .frame(width: 560, height: 400)
  .position(x: 300, y: 214)
  SaveBox("Plan", icon: "file-draw")
  .position(x: 500, y: 330)
  IconBar {
    DiscIcon(":0")
    DiscIcon("HardDisc4", icon: "harddisc")
    DiscIcon("Apps", icon: "apps")
    IconBarIcon(icon: "draw")
    IconBarIcon(icon: "palette")
    TaskManagerIcon()
  }
}
```

## Menus and dialogue boxes

A menu's title stands in a light grey bar; an arrow marks the items leading on. A dialogue box is a window
of icons: option icons, check icons and writable icons between bump icons; an error box names the
application in its title.

```mockitdown source="true" chrome="none" title="A menu, a dialogue box and an error box"
import RISCOS

HStack(alignment: .top, spacing: 24) {
  Menu("Filer", open: true) {
    MenuItem("Display").submenu()
    MenuItem("File 'Letter'").submenu().highlighted()
    MenuItem("Select all")
    MenuItem("Clear selection")
    Divider()
    MenuItem("Options").submenu()
    MenuItem("New directory").submenu()
  }
  .frame(width: 190)
  VStack(alignment: .leading, spacing: 16) {
    Dialogue("Screen", inline: true) {
      Text("Monitor type")
      HStack(spacing: 18) { OptionIcon("Normal"); OptionIcon("VGA", isOn: true); OptionIcon("Multiscan") }
      CheckIcon("Automatic mode selection", isOn: true)
      HStack { Text("Blank delay"); Spacer(); BumpIcon("arrow-left"); WritableIcon("Off").frame(width: 80); BumpIcon("arrow-right") }
    }
    .frame(width: 380)
    ErrorBox("Disc not present", title: "Error from Filer", inline: true)
    .frame(width: 380)
  }
}
```
