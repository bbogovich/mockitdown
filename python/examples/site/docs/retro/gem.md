# Atari ST GEM

The **gem** pack imitates the **GEM Desktop of the Atari ST** — TOS 1.0 to 1.04 (1985–1989), with
Digital Research's GEM held in ROM (the first STs of 1985 loaded it from disk) — in **medium resolution**. That screen is 640 × 200 pixels, each twice
as tall as it is wide, drawn here as 640 × 400 points: horizontal rules are two points thick and vertical
rules one, and the 32 × 32 icon bitmaps stand 64 points tall. Four colours make up everything: white,
green `#00E000` (the desktop), red `#E00000` and black. The **dark** appearance is the monochrome
high-resolution monitor: black on white windows over a grey dither desktop.

How GEM came to the ST, and how Apple made Digital Research change it, is told on the History page
[Personal computers](../history/personal-computers.md#gem-and-the-atari-st).

The menu bar runs white across the top with Desk, File, View and Options; a menu drops when the pointer
rests on its title — no click — as a white box with a black border and a one-point shadow, its disabled
items under a grey dither and its separators a dimmed row of dashes. The drives are **file drawers**
down the left of the desktop, each labelled FLOPPY DISK, with the trash can at the bottom left. A window
has the close box at the left of its title bar, the **mover** dithered while the window is active with
the title centred on it, and the full box at the right; an info line under the title ("123456 bytes used
in 12 items."), scroll arrows and dithered slider wells on the right and bottom, and the size box in the
corner. An inactive window keeps a plain white title bar without its boxes. Dialog boxes have a thick
black frame round a thin one, exit buttons are rectangles, the default one with a thick border, and a
selected button is inverted. Text is the ST's fixed-pitch system font (a monospace stack).

[Select it](../tour.md#choosing-a-pack) with `import GEM` (also `AtariST`, `TOS`, `GEMDesktop`) or `pack="gem"`. The default device is
the whole 640 × 400 screen with no chrome, for a `Desktop` holding the `MenuBar` (`MenuTitle`,
`MenuItem`, `MenuSeparator`), the desktop icons (`DriveIcon`, `TrashIcon`) and windows placed with
`.position(x:y:)`; drives line up down the left and the trash at the bottom left when they are not
positioned. The other elements are `Window` (`.inactive()`), `InfoLine`, `FolderIcon`, `ProgramIcon`,
`FileIcon`, `Alert` (the exclamation, question or stop icon), `Dialog`, `ExitButton`, `DefaultButton`,
`ItemSelector` (the file selector), `ControlPanel` (the desk accessory), `Slider` and `DesktopInfo`, the
Desk menu's box with the Atari logo. Shared examples are drawn in the four colours, with the pack's own
icons and its controls; pictures are dithered to black and white.

## The desktop

Drive A's window, active, open over drive B's: folders, programs and files as the ST's bitmaps, the info
line counting the bytes, the drives down the left of the green desktop and the trash can at the bottom
left. This is the gallery's `gem-desktop` example.

```mockitdown source="true" chrome="none" title="The GEM Desktop" appearance="both" height="400"
// The GEM Desktop of TOS 1.04 in medium resolution: the white menu bar, the two floppy drives down the left
// of the green desktop and the trash can at the bottom left; drive A's window, active, open over drive B's.
import GEM

Desktop {
  MenuBar {
    MenuTitle("Desk")
    MenuTitle("File")
    MenuTitle("View")
    MenuTitle("Options")
  }
  DriveIcon("A").selected()
  DriveIcon("B")
  Window("B:\\") {
    InfoLine("41982 bytes used in 2 items.")
    HStack(alignment: .top, spacing: 8) {
      ProgramIcon("NEOCHROM.PRG")
      FileIcon("PICTURE.NEO")
      Spacer()
    }
    Spacer()
  }
  .inactive()
  .frame(width: 290, height: 160)
  .position(x: 241, y: 112)
  Window("A:\\") {
    InfoLine("418230 bytes used in 7 items.")
    Grid(columns: 4, spacing: 6) {
      FolderIcon("AUTO")
      FolderIcon("LETTERS")
      ProgramIcon("1STWORD.PRG")
      ProgramIcon("GFABASIC.PRG")
      FileIcon("CONTROL.ACC")
      FileIcon("DESKTOP.INF")
      FileIcon("README.DOC")
    }
    Spacer()
  }
  .frame(width: 410, height: 260)
  .position(x: 425, y: 268)
  TrashIcon()
}
```

## Applications running

The ST ran one application at a time, with desk accessories over it: a word processor in the style of
**1st Word Plus** owns the menu bar, its letter open in a window over the desktop, and the **Control
Panel** accessory — the clock, the key-repeat and double-click sliders, the palette's colour boxes with
their red, green and blue sliders — is open on top. This is the gallery's `gem-running` example.

```mockitdown source="true" chrome="none" title="A word processor and the Control Panel" appearance="both" height="400"
// A word processor in the style of 1st Word Plus running on the Atari ST: it owns the menu bar, its letter is
// open in a GEM window over the green desktop, and the Control Panel desk accessory is open on top of it.
import GEM

Desktop {
  MenuBar {
    MenuTitle("Desk")
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Block")
    MenuTitle("Style")
    MenuTitle("Layout")
  }
  Window("A:\\LETTER.DOC") {
    InfoLine("Page 1  Line 6  Column 22   Insert  Justify")
    Text("[----!-------!-------!-------!-------!-------]").monospaced()
    VStack(alignment: .leading, spacing: 2) {
      Text("Mr. J. Harper")
      Text("14 Mill Lane, Reading")
      Text("")
      Text("Dear Mr. Harper,")
      Text("")
      Text("Thank you for the order of the twelve")
      Text("disks. They were sent today by post")
      Text("and should reach you by Friday.")
      Text("")
      Text("Yours sincerely,")
    }
    Spacer()
  }
  .inactive()
  .frame(width: 620, height: 360)
  .position(x: 320, y: 206)
  ControlPanel() {
    HStack { Text("12:04 PM"); Spacer(); Text("11-29-86") }
    Slider("Key repeat", value: 0.4)
    Slider("Double click", value: 0.6)
    ColorSwatches(colors: [.white, .red, .green, .black], selection: 2)
    HStack(spacing: 6) {
      Slider("R", value: 0).frame(width: 84)
      Slider("G", value: 1).frame(width: 84)
      Slider("B", value: 0).frame(width: 84)
    }
    HStack { Checkbox("Click", isOn: true); Checkbox("Bell", isOn: true) }
  }
  .frame(width: 300)
  .position(x: 466, y: 214)
}
```

## A BASIC editor

A BASIC editor in the style of **GFA BASIC 3**: the two rows of function-key boxes with the Atari logo
and the clock, and the program listing below, indented by its structure. This is the gallery's
`gem-basic` example.

```mockitdown source="true" chrome="none" title="A BASIC editor" height="400"
// A BASIC editor in the style of GFA BASIC 3 on the Atari ST: the two rows of function-key boxes with the
// Atari logo and the clock across the top, and the program listing, indented by its structure, below.
import GEM

VStack(alignment: .leading, spacing: 0) {
  Grid(columns: 10, spacing: 0) {
    ExitButton(icon: "atari-logo")
    ExitButton("Load")
    ExitButton("Save,A")
    ExitButton("Merge")
    ExitButton("Llist")
    ExitButton("Quit")
    ExitButton("Blk Sta")
    ExitButton("Find")
    ExitButton("Pg down")
    ExitButton("Insert")
    ExitButton("12:04")
    ExitButton("Save")
    ExitButton("Deflist")
    ExitButton("New")
    ExitButton("Block")
    ExitButton("Blk End")
    ExitButton("Replace")
    ExitButton("Pg up")
    ExitButton("Direct")
    ExitButton("Run").selected()
  }
  .frame(width: 640)
  VStack(alignment: .leading, spacing: 0) {
    Text("' Bouncing box").monospaced()
    Text("DEFFILL 1,2,8").monospaced()
    Text("x%=20").monospaced()
    Text("dx%=4").monospaced()
    Text("DO").monospaced()
    Text("\u{a0}\u{a0}PBOX x%,100,x%+40,120").monospaced()
    Text("\u{a0}\u{a0}ADD x%,dx%").monospaced()
    Text("\u{a0}\u{a0}IF x%<0 OR x%>600").monospaced()
    Text("\u{a0}\u{a0}\u{a0}\u{a0}dx%=-dx%").monospaced()
    Text("\u{a0}\u{a0}ENDIF").monospaced()
    Text("\u{a0}\u{a0}@wait").monospaced()
    Text("LOOP").monospaced()
    Text("PROCEDURE wait").monospaced()
    Text("\u{a0}\u{a0}PAUSE 2").monospaced()
    Text("RETURN").monospaced()
  }
  .padding(8)
  Spacer()
}
```

## Alerts, dialogs and the item selector

An alert carries one of three icons — exclamation, question or stop — and up to three exit buttons, the
default one with a thick border. The item selector is GEM's file dialog: the Directory field, the file
list with its scroll bar, the Selection field, OK and Cancel.

```mockitdown source="true" chrome="none" title="An alert and the item selector"
import GEM

VStack(alignment: .leading, spacing: 16) {
  Alert(message: "Delete the item\nLETTER.DOC?", icon: "question", buttons: ["OK", "Cancel"], primary: "OK", inline: true)
  ItemSelector() {
    TextField(label: "Directory:", text: "A:\\\\*.DOC")
    HStack(alignment: .top, spacing: 16) {
      List {
        ListItem("♦ LETTERS")
        ListItem("BUDGET.DOC")
        ListItem("LETTER.DOC").selected()
        ListItem("README.DOC")
      }
      .frame(width: 170, height: 90)
      TextField(label: "Selection:", text: "LETTER.DOC")
    }
  }
}
```
