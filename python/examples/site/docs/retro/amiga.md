# Amiga Workbench 1.3

The **amiga** pack imitates the **Commodore Amiga Workbench 1.3** (Kickstart 1.3, 1988) on its
four-colour high-resolution screen. The PAL screen is 640 × 256 pixels, each twice as tall as it is
wide, drawn here as 640 × 512 points — so horizontal rules are two points thick and vertical rules one.
Four pens make up everything: the blue background `#0055AA`, white, black and orange `#FF8800`. The
screen title bar runs white across the top with "Workbench release." and the free memory in blue at
its left and the screen depth gadgets at its right. Windows have a white frame and a title bar with the
close gadget at the left and the two overlapping depth gadgets at the right; the active window's title
bar is filled white with its title and drag-bar lines in blue, an inactive one is left blue with white
lines. The sizing gadget sits at the bottom right, and windows that scroll carry proportional gadgets — a
white knob in a blue well — on the right and bottom borders. Menus open from the title bar, blue on white,
the highlighted item complemented to orange on black as Intuition drew it, each shortcut shown as the
Amiga key followed by its letter. Disks, drawers, tools, projects and the Trashcan are drawn as the pack's
own icons in the four pens, each tool with its own (the Clock, Notepad, Calculator, Shell). Text is Topaz,
the Amiga's fixed-pitch font, falling back to monospace fonts. Every shared example keeps to the four pens
(and the alert's red): pictures are dithered to them, segmented controls and switches become toggle
gadgets, and a toast is a white-framed box in the middle of the screen.

How the Amiga brought colour and several programs at once to a home computer is told on the History page
[Personal computers](../history/personal-computers.md#the-amiga-and-its-workbench).

[Select it](../tour.md#choosing-a-pack) with `import Amiga` (also `Workbench`, `Intuition`, `AmigaOS`) or `pack="amiga"` on the
fence. The default device is the whole 640 × 512 screen with no chrome, for a `WorkbenchScreen` holding
a `ScreenTitleBar` (or a `MenuStrip` while the right mouse button is held), windows and icons placed with
`.position(x:y:)`; the disk and RAM disk icons line up down the right edge when they are not positioned.
`device="window"` draws a single window with the pack's own title bar. The elements are
`Window` (`.workbench`, `.drawer`, `.tool`; `.inactive()`), `DiskIcon`, `RamDiskIcon`, `DrawerIcon`,
`ToolIcon`, `ProjectIcon`, `TrashcanIcon`, `Shell` (the AmigaShell window), `Requester`,
`GuruMeditation`, `Menu`, `MenuItem`, `CheckMarkItem`, `BoolGadget`, `StringGadget`, `PropGadget`,
`Preferences` and `Clock`. The Workbench had no dark mode, so the dark appearance repeats the same four
colours.

## The desktop

The Workbench as it starts: the screen title bar with the free memory, the Workbench and Extras disks and
the RAM disk down the right edge, the Workbench disk's window — its drawers, the Shell and the Trashcan —
left inactive behind the Utilities drawer, open with the Workbench tools. This is the gallery's
`amiga-desktop` example.

```mockitdown source="true" chrome="none" title="The Workbench 1.3 desktop" appearance="both" height="512"
// The Amiga Workbench 1.3 desktop on the 640 x 256 PAL screen: the screen title bar with the free memory, the
// Workbench and Extras disks and the RAM disk down the right edge, the Workbench disk's window (its drawers,
// the Shell and the Trashcan) left inactive behind the Utilities drawer, open with the Workbench tools.
import Amiga

WorkbenchScreen() {
  ScreenTitleBar() { Text("427552 free memory") }
  DiskIcon("Workbench1.3")
  DiskIcon("Extras1.3")
  RamDiskIcon()
  Window("Workbench1.3") {
    DrawerIcon("System")
    DrawerIcon("Utilities")
    DrawerIcon("Prefs")
    DrawerIcon("Expansion")
    DrawerIcon("Empty")
    ToolIcon("Shell", icon: "shell")
    TrashcanIcon()
  }
  .variant(.drawer)
  .inactive()
  .frame(width: 470, height: 190)
  .position(x: 245, y: 130)
  Window("Utilities") {
    ToolIcon("Clock", icon: "clock")
    ToolIcon("Notepad", icon: "notepad")
    ToolIcon("Calculator", icon: "calculator")
    ToolIcon("CMD")
    ToolIcon("Say")
    ToolIcon("PrintFiles", icon: "printer")
    ToolIcon("GraphicDump")
    ToolIcon("ShowConfig")
  }
  .variant(.drawer)
  .frame(width: 440, height: 200)
  .position(x: 290, y: 372)
}
```

## Applications running

The Notepad has the active window — its title bar filled white — with a letter in it; the Calculator, the
AmigaShell listing the Extras disk and the Clock run beside it, their title bars left blue, over the
Workbench disk's window. This is the gallery's `amiga-running` example.

```mockitdown source="true" chrome="none" title="Notepad, the Calculator, the AmigaShell and the Clock" appearance="both" height="512"
// The Amiga Workbench 1.3 with applications running: the Notepad holding a letter in the active window, the
// AmigaShell listing the Extras disk and the Calculator inactive beside it, the Clock, and the Workbench
// disk's window behind them all.
import Amiga

WorkbenchScreen() {
  ScreenTitleBar() { Text("382104 free memory") }
  DiskIcon("Workbench1.3")
  DiskIcon("Extras1.3")
  RamDiskIcon()
  Window("Workbench1.3") {
    DrawerIcon("System")
    DrawerIcon("Utilities")
    DrawerIcon("Prefs")
    ToolIcon("Shell", icon: "shell")
    TrashcanIcon()
  }
  .variant(.drawer)
  .inactive()
  .frame(width: 400, height: 150)
  .position(x: 210, y: 104)
  Window("Notepad - Letter") {
    VStack(alignment: .leading, spacing: 0) {
      Text("Dear Kate,")
      Text("the new disks came today. Extras1.3")
      Text("has the BASIC demos you asked for,")
      Text("and the Clock keeps time at last.")
      Text("See you at the club on Friday.")
      Text("Tom")
    }
  }
  .variant(.tool)
  .frame(width: 340, height: 160)
  .position(x: 180, y: 272)
  Window("Calculator") {
    Text("1988").frame(maxWidth: .infinity, alignment: .trailing)
    Grid(columns: 4, spacing: 2) {
      BoolGadget("CA").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("CE").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("←").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("÷").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("7").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("8").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("9").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("*").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("4").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("5").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("6").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("-").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("1").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("2").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("3").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("+").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("0").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget(".").frame(minWidth: 34, maxWidth: .infinity)
      BoolGadget("=").frame(minWidth: 34, maxWidth: .infinity)
    }
  }
  .variant(.tool)
  .inactive()
  .frame(width: 180, height: 196)
  .position(x: 450, y: 290)
  Shell() {
    Text("1.Workbench1.3:> cd df1:")
    Text("1.Extras1.3:> list")
    Text("BasicDemos      Dir ----rwed 17-Oct-88")
    Text("Tools           Dir ----rwed 17-Oct-88")
    Text("ReadMe          612 ----rwed 17-Oct-88")
    Text("1.Extras1.3:> ")
  }
  .inactive()
  .frame(width: 380, height: 136)
  .position(x: 200, y: 436)
  Clock()
  .inactive()
  .frame(width: 130, height: 120)
  .position(x: 572, y: 440)
}
```

## A paint program

In the style of Deluxe Paint, on its own high-resolution screen in the same four pens: the picture fills
the screen under the title bar, which shows the picture's name and the pointer's position, and the toolbox
runs down the right edge — the brush sizes, the drawing tools in two columns with the rectangle chosen, the
current colour and the palette. This is the gallery's `amiga-paint` example.

```mockitdown source="true" chrome="none" title="A paint program" height="512"
// A paint program in the style of Deluxe Paint on its own high-resolution screen: the screen title bar with the
// picture's name and the pointer's position, a harbour at sunset drawn in the four pens, and the toolbox down
// the right edge (brush sizes, the drawing tools in two columns, the rectangle tool chosen) above the palette.
import Amiga

WorkbenchScreen() {
  ScreenTitleBar(title: "Harbour") { Text("x 412  y 188") }
  Canvas {
    Circle().fill(.wbOrange).frame(width: 96, height: 96).position(x: 400, y: 262)
    Rectangle().fill(.wbWhite).frame(width: 150, height: 150).rotationEffect(.degrees(45)).position(x: 140, y: 250)
    Rectangle().fill(.wbWhite).frame(width: 110, height: 110).rotationEffect(.degrees(45)).position(x: 250, y: 270)
    Rectangle().fill(.wbBlack).frame(width: 576, height: 220).position(x: 288, y: 380)
    Rectangle().fill(.wbOrange).frame(width: 200, height: 4).position(x: 400, y: 290)
    Rectangle().fill(.wbOrange).frame(width: 140, height: 4).position(x: 400, y: 306)
    Rectangle().fill(.wbOrange).frame(width: 90, height: 4).position(x: 400, y: 322)
    Rectangle().fill(.wbWhite).frame(width: 120, height: 18).position(x: 160, y: 330)
    Rectangle().fill(.wbWhite).frame(width: 4, height: 70).position(x: 160, y: 286)
    Rectangle().fill(.wbWhite).frame(width: 40, height: 46).position(x: 184, y: 292)
    Ellipse().fill(.wbWhite).frame(width: 110, height: 26).position(x: 220, y: 70)
    Ellipse().fill(.wbWhite).frame(width: 70, height: 20).position(x: 270, y: 54)
    Pointer(.crosshair).position(x: 412, y: 166)
  }
  .frame(width: 576, height: 490)
  .position(x: 288, y: 267)
  VStack(spacing: 2) {
    Text("· • ● ⬤")
    Grid(columns: 2, spacing: 0) {
      BoolGadget("⁘").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("∿").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("╲").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("⌒").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("◣").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("∴").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("□").frame(minWidth: 28, maxWidth: .infinity).selected()
      BoolGadget("○").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("⬭").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("⬠").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("⬚").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("A").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("#").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("✳").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("⊕").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("±").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("U").frame(minWidth: 28, maxWidth: .infinity)
      BoolGadget("CLR").frame(minWidth: 28, maxWidth: .infinity)
    }
    Spacer()
    HStack { Rectangle().fill(.wbOrange).frame(width: 40, height: 24).border(.wbWhite, width: 6); Spacer() }
    Grid(columns: 2, spacing: 2) {
      Rectangle().fill(.wbBlue).frame(width: 28, height: 22).border(.wbWhite, width: 1)
      Rectangle().fill(.wbWhite).frame(width: 28, height: 22)
      Rectangle().fill(.wbBlack).frame(width: 28, height: 22).border(.wbWhite, width: 1)
      Rectangle().fill(.wbOrange).frame(width: 28, height: 22)
    }
  }
  .padding(.vertical, 4)
  .frame(width: 64, height: 490)
  .position(x: 608, y: 267)
}
```

## A BASIC interpreter

In the style of AmigaBASIC, which came on the Extras disk: the List window holds the program being edited,
and the output window, titled BASIC, shows what it drew. This is the gallery's `amiga-basic` example.

```mockitdown source="true" chrome="none" title="A BASIC interpreter" height="512"
// A BASIC interpreter in the style of AmigaBASIC on the Workbench screen: its output window, titled BASIC,
// drawing the program's boxes and circles, and the List window in front with the program being edited.
import Amiga

WorkbenchScreen() {
  ScreenTitleBar() { Text("291448 free memory") }
  Window("BASIC") {
    Canvas {
      Rectangle().stroke(.wbWhite, lineWidth: 2).frame(width: 160, height: 160).position(x: 100, y: 100)
      Rectangle().stroke(.wbBlack, lineWidth: 2).frame(width: 120, height: 120).position(x: 100, y: 100)
      Rectangle().stroke(.wbOrange, lineWidth: 2).frame(width: 80, height: 80).position(x: 100, y: 100)
      Circle().stroke(.wbWhite, lineWidth: 2).frame(width: 90, height: 90).position(x: 470, y: 80)
      Circle().stroke(.wbBlack, lineWidth: 2).frame(width: 60, height: 60).position(x: 470, y: 80)
      Circle().stroke(.wbOrange, lineWidth: 2).frame(width: 30, height: 30).position(x: 470, y: 80)
      Text("Box 3 of 3").position(x: 276, y: 152)
    }
  }
  .variant(.drawer)
  .inactive()
  .frame(width: 632, height: 240)
  .position(x: 320, y: 144)
  Window("List") {
    VStack(alignment: .leading, spacing: 0) {
      Text("REM Boxes and circles").monospaced()
      Text("CLS").monospaced()
      Text("FOR i = 1 TO 3").monospaced()
      Text("\u{a0}\u{a0}LINE (20*i,10*i)-(200-20*i,100-10*i),i,b").monospaced()
      Text("\u{a0}\u{a0}CIRCLE (470,40),60-15*i,i").monospaced()
      Text("\u{a0}\u{a0}LOCATE 10,30 : PRINT \"Box\";i;\"of 3\"").monospaced()
      Text("NEXT i").monospaced()
      Text("END").monospaced()
    }
  }
  .variant(.workbench)
  .frame(width: 440, height: 230)
  .position(x: 240, y: 384)
}
```

## Menus and requesters

The menu strip replaces the screen title while the right mouse button is held; a system requester
asks for a disk with Retry and Cancel at its bottom corners.

```mockitdown source="true" chrome="none" title="Menus and a requester"
import Amiga

WorkbenchScreen() {
  MenuStrip() {
    Menu("Workbench", open: true) {
      MenuItem("Open", shortcut: "O")
      MenuItem("Close", shortcut: "Q").highlighted()
      MenuItem("Duplicate")
      MenuItem("Rename")
      MenuItem("Info", shortcut: "I")
      MenuItem("Discard").disabled()
    }
    Menu("Disk")
    Menu("Special")
  }
  Requester("Please insert volume Extras1.3 in any drive")
  .frame(width: 300)
  .position(x: 420, y: 300)
}
```

## The Guru Meditation

When software failed, Kickstart replaced the screen with its alert: red text on black inside a red
border.

```mockitdown source="true" chrome="none" title="Guru Meditation"
import Amiga

GuruMeditation(message: "Guru Meditation #00000004.0000AAC0")
```
