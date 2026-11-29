# Amiga Workbench 1.3

The **amiga** pack imitates the **Commodore Amiga Workbench 1.3** (Kickstart 1.3, 1988) on its
four-colour high-resolution screen. The PAL screen is 640 × 256 pixels, each twice as tall as it is
wide, drawn here as 640 × 512 points — so horizontal rules are two points thick and vertical rules one.
Four pens make up everything: the blue background `#0055AA`, white, black and orange `#FF8800`. The
screen title bar runs white across the top with "Workbench release." and the free memory in blue at
its left and the screen depth gadgets at its right. Windows have a white frame and a title bar with the
close gadget at the left and the two overlapping depth gadgets at the right; the active window's title
bar is filled white, an inactive one is left blue. The sizing gadget sits at the bottom right, and
windows that scroll carry proportional gadgets — a white knob in a blue well — on the right and bottom
borders. Menus open from the title bar, black on white, the highlighted item in orange, each shortcut
shown as the Amiga-key glyph (a neutral outlined "A") followed by its letter. Text is Topaz, the
Amiga's fixed-pitch font, falling back to monospace fonts.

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

## The Workbench screen

The Workbench disk open in a drawer window behind the AmigaShell, the disks and the RAM disk down the
right edge, and the Clock.

```mockitdown source="true" chrome="none" title="Workbench 1.3"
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
    ToolIcon("Shell")
    ToolIcon("Clock")
    TrashcanIcon()
  }
  .variant(.drawer)
  .inactive()
  .frame(width: 420, height: 180)
  .position(x: 230, y: 136)
  Shell() {
    Text("1.Workbench1.3:> dir")
    Text("     c (dir)   devs (dir)   l (dir)   libs (dir)")
    Text("     Prefs (dir)   s (dir)   System (dir)")
    Text("1.Workbench1.3:> ")
  }
  .frame(width: 470, height: 130)
  .position(x: 270, y: 320)
  Clock()
  .frame(width: 140, height: 120)
  .position(x: 548, y: 432)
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
