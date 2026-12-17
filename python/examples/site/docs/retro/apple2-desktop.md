# Apple II DeskTop

The **apple2-desktop** pack imitates **Apple II DeskTop 1.1** (1986), the mouse desktop Apple shipped
for the eight-bit Apple II: the **enhanced Apple IIe** and the **Apple IIc**, with 128K of memory and
ProDOS 8. It began as **MouseDesk**, by **Version Soft**: its About box reads "Copyright Apple Computer
Inc., 1986 / Copyright Version Soft, 1985 – 1986" and gives "Version 1.1" and the date
"November 26, 1986", with the names of its authors.[^about] Jay Edwards' history of the versions dates
MouseDesk 1.02 to 1985, Apple's MouseDesk 2.0 to 14 September 1986 and DeskTop 1.1 to 26 November 1986,
says it ran on the //e and the //c, and that it was the DeskTop of the Apple IIgs System Disks up to
2.0.[^edwards] Apple's *Apple IIgs System Disk User's Guide*, © 1986, documents it in its chapter "The
DeskTop".[^guide] The a2d project, a later disassembly and continuation of DeskTop, describes it as a
"Finder"-like program for eight-bit Apples with 128K that Apple licensed from Version Soft and released
first as MouseDesk 2.0, then as Apple II DeskTop;[^a2d] those statements are a2d's, and the pack takes
nothing else from it. MouseDesk's own year (1985) and DeskTop 1.1's (1986) are different releases; the
pack draws DeskTop 1.1. How DeskTop stood beside GEOS and the Apple IIgs's Finder is told on the History
page [Personal computers](../history/personal-computers.md#apple-ii-desktop-and-mousedesk).

[Select it](../tour.md#choosing-a-pack) with `import AppleIIDeskTop` (also `MouseDesk` and
`A2Desktop`) or `pack="apple2-desktop"`. DeskTop drew on the Apple II's **double high-resolution**
screen, which Apple's *Apple IIe Technical Reference Manual* gives as "560 by 192, in black and
white".[^iie] On the period's 4:3 monitor those 560 dots across and 192 down filled the same picture,
so each dot was about 2.2 times as tall as it was wide (4/560 across against 3/192 down; our
arithmetic). The pack draws the screen at **560 × 384** points, each row of dots twice as tall as a
dot is wide, as the screenshots of DeskTop 1.1 in GUIdebook's gallery are kept;[^gbg] every device
(`desktop`, the default, `screen`, `wide`, `tablet` and `phone`) is that one screen, with chrome
`none`. A `Desktop` holds the menu bar, the volumes, the windows and the Trash, placed with
`.position(x:y:)`.

Elements:

- the desktop: `Desktop`, its grey of fine dots below the menu bar; `MenuBar` with `AppleMenu`,
  `Menu`, `MenuItem` (`shortcut: "⌘O"`, the ⌘ standing for the open-apple key) and `MenuSeparator`,
  the empty line DeskTop leaves between the groups of a menu;
- the icons: `HardDisk`, `Disk525`, `Disk35` and `RamDisk`, which stack down the right edge, and
  `TrashIcon` at the bottom right; in windows `Folder`, `SystemFile`, `BasicFile`, `BinaryFile`,
  `TextFile` and `ApplicationIcon`. `.selected()` inverts an icon's name;
- windows: `Window`, `DiskWindow` with its `InfoBar` (the items, the space used and the space left)
  and a `ScrollArea` of icons or a `FileList` (the views by name, date, size or type), and
  `DeskAccessory` with `CalcKey`; `.inactive()` clears the stripes of the title bar and hides the
  close box;
- dialogs: `Dialog` and `Alert` in their double frame, `Button`, `DefaultButton`, `CheckBox`,
  `RadioButton`, `TextField`, `ListBox` with `ListItem`, `ProgressBar` and `Separator`.

The pack follows the guide: windows have "a title bar, a close box, a size box, and two scroll bars",
and "the active window's title bar is striped".[^guide] The letters are a **stand-in**: DeskTop drew its
own bitmap letters, which the pack does not copy; it names a narrow sans-serif (Arial Narrow, Avenir
Next Condensed, Liberation Sans Narrow, Nimbus Sans Narrow) and falls back to the installed sans-serif.
No font is downloaded. The Apple logo of the Apple menu and every icon are the pack's own one-bit
drawings, not copies of Apple's. Shared examples are drawn in DeskTop's forms: icons it had no picture
for as their words, pictures dithered to black and white, a segmented control as a row of radio buttons,
a switch as a check box crossed when on, a toast as a message box in the alert's double frame in the
middle of the screen; three columns side by side get a narrower sidebar and list so the detail column
keeps its share of the 560 points. The disks, files, figures and dates of the examples are invented.
Apple, the Apple logo, Apple II, Apple IIe, Apple IIc and ProDOS are trademarks of Apple Inc.

## The menus

The menu bar of DeskTop 1.1, from the guide's command reference[^guide] and the screenshots:[^gbg]

| Menu | Commands (open-apple key) |
|---|---|
| Apple logo | About Apple II DeskTop …, and the desk accessories: Calculator, Date, Puzzle, Show Text File, Sort Directory |
| File | New Folder … (F), Open (O), Close (C), Close All (B), Select All (A), Copy a File … (Y), Delete a File … (D), Eject (E), Quit (Q) |
| View | By Icon (J), By Name (N), By Date (T), By Size (K), By Type (L) |
| Special | Check Drives, Format a Disk … (S), Erase a Disk … (Z), Disk Copy …, Lock …, Unlock …, Get Info … (I), Get Size …, Rename an Icon … |
| Startup | the slots of the disk drives, such as Slot 6, to start a disk that is not ProDOS |
| Selector | Add an Entry …, Edit an Entry …, Delete an Entry …, Run an Entry … |

## Where the colours come from

DeskTop 1.1 drew in **one bit per dot**, white dots and black dots, on a monochrome monitor; the
double high-resolution screen it used is "in black and white".[^iie] The pack names those two
colours and no others. DeskTop had **no dark mode**: `appearance: dark` turns the screen round,
white on black, as a reversed monitor would; the pack's own choice.

| Token | Light | Dark | Source |
|---|---|---|---|
| `ink`, `fg`, the frames, the stripes, the selection | `#000000` | `#ffffff` | the black dots of the screen[^iie][^gbg] |
| `paper`, `bg`, the windows, the menus | `#ffffff` | `#000000` | the white dots of the screen[^iie][^gbg] |
| `desktop` | the two dots in a fine pattern | the same, turned round | the desktop's pattern of dots in the screenshots[^gbg] |

**What the sources do not settle.** The guide gives no measures; the dot pattern of the desktop
and the widths of the menus and windows are drawn to match the screenshots, and the letters are a stand-in, so
text runs a little wider or narrower than DeskTop's.

## The desktop

The whole screen: the menu bar with the Apple logo and DeskTop's five menus, the hard disk selected
and its window open by icon, its title bar striped with the close box, the line of items and space
under it and the size box at the corner of the scroll bars; a folder of letters open behind it by
name, inactive, its title bar plain. The volumes stand down the right edge, the Trash at the bottom
right.

```mockitdown pack="apple2-desktop" device="screen" chrome="none" title="DeskTop" source="true" appearance="both"
// Apple II DeskTop 1.1 (1986) on an enhanced Apple IIe: the desktop in double high resolution, black on white.
// The hard disk is open (its name inverted at the right) in an icon-view window, the striped title bar with
// the close box, the line of items and space under it, the icons in rows; a folder of letters lies open
// behind it, inactive, by name. The volumes stand down the right edge, the Trash at the bottom right.
import AppleIIDeskTop

Desktop() {
  MenuBar {
    AppleMenu()
    Menu("File")
    Menu("View")
    Menu("Special")
    Menu("Startup")
    Menu("Selector")
  }
  HardDisk("Hdd").selected()
  Disk525("System.Disk")
  RamDisk("Ram")
  DiskWindow("Letters") {
    InfoBar { Text("4 Items"); Text("31K in disk"); Text("32410K available") }
    ScrollArea {
      FileList(rows: [["Harbour.Office", "TXT", "6 Blocks", "October 2 1986"], ["Lamp.Order", "TXT", "3 Blocks", "October 9 1986"], ["Readings", "TXT", "14 Blocks", "October 30 1986"], ["Old", "DIR", "1 Block", "September 4 1986"]])
    }
  }
  .inactive()
  .frame(width: 340, height: 124)
  .position(x: 270, y: 296)
  DiskWindow("Hdd") {
    InfoBar { Text("6 Items"); Text("358K in disk"); Text("32410K available") }
    ScrollArea {
      HStack(alignment: .top, spacing: 4) {
        SystemFile("Prodos")
        Folder("System")
        ApplicationIcon("AppleWorks")
        Folder("Letters").selected()
        BasicFile("Startup")
        TextFile("Read.Me")
      }
    }
  }
  .frame(width: 400, height: 186)
  .position(x: 222, y: 132)
  TrashIcon()
}
```

## Copying files

The File menu pulled down, its groups parted by empty lines and the open-apple key's letters at the
right, and the dialog of Copy a File counting the files still to copy and filling its bar, in front
of the hard disk's window by name.

```mockitdown pack="apple2-desktop" device="screen" chrome="none" title="Copy a File" source="true" appearance="both"
// Apple II DeskTop 1.1 (1986): files being copied. The File menu is pulled down over the desktop, its
// groups parted by empty lines and the open-apple key's letters at the right; in front, the dialog of
// Copy a File counts the files still to copy and fills its bar. The hard disk's window lies behind,
// inactive, by name: its title bar plain, without the stripes or the close box.
import AppleIIDeskTop

Desktop() {
  MenuBar {
    AppleMenu()
    Menu("File", open: true) {
      MenuItem("New Folder ...", shortcut: "⌘F")
      MenuSeparator()
      MenuItem("Open", shortcut: "⌘O")
      MenuItem("Close", shortcut: "⌘C")
      MenuItem("Close All", shortcut: "⌘B")
      MenuItem("Select All", shortcut: "⌘A")
      MenuSeparator()
      MenuItem("Copy a File ...", shortcut: "⌘Y")
      MenuItem("Delete a File ...", shortcut: "⌘D")
      MenuSeparator()
      MenuItem("Eject", shortcut: "⌘E")
      MenuItem("Quit", shortcut: "⌘Q")
    }
    Menu("View")
    Menu("Special")
    Menu("Startup")
    Menu("Selector")
  }
  HardDisk("Hdd").selected()
  Disk525("System.Disk")
  Disk35("Work")
  DiskWindow("Hdd") {
    InfoBar { Text("6 Items"); Text("358K in disk"); Text("32410K available") }
    ScrollArea {
      FileList(rows: [["Prodos", "SYS", "35 Blocks", "September 18 1986"], ["System", "DIR", "1 Block", "November 26 1986"], ["AppleWorks", "DIR", "1 Block", "October 2 1986"], ["Letters", "DIR", "1 Block", "October 30 1986"], ["Startup", "BAS", "2 Blocks", "October 2 1986"]])
    }
  }
  .inactive()
  .frame(width: 300, height: 150)
  .position(x: 330, y: 142)
  Dialog("Copy a File") {
    Text("Now copying")
    Text("Files remaining to copy: 4")
    Text("/HDD/LETTERS/READINGS")
    ProgressBar(value: 0.6)
  }
  .frame(width: 300)
  .position(x: 340, y: 300)
  TrashIcon()
}
```

## The Calculator

The Calculator desk accessory, from the Apple menu, in front of the hard disk's window: a figure in
its display and its keys in four columns, each a framed square with a shadow. The guide calls it "a
four-function calculator".[^guide]

```mockitdown pack="apple2-desktop" device="screen" chrome="none" title="Calculator" source="true" appearance="both"
// Apple II DeskTop 1.1 (1986): the Calculator desk accessory, from the Apple menu, in front of a disk's
// window. Its own little window has the striped title bar and close box; under it, the display and the
// keys, each a framed square with a shadow. The figures are invented.
import AppleIIDeskTop

Desktop() {
  MenuBar {
    AppleMenu()
    Menu("File")
    Menu("View")
    Menu("Special")
    Menu("Startup")
    Menu("Selector")
  }
  HardDisk("Hdd").selected()
  Disk525("System.Disk")
  DiskWindow("Hdd") {
    InfoBar { Text("6 Items"); Text("358K in disk"); Text("32410K available") }
    ScrollArea {
      HStack(alignment: .top, spacing: 4) {
        SystemFile("Prodos")
        Folder("System")
        ApplicationIcon("AppleWorks")
        Folder("Letters")
        BasicFile("Startup")
        BinaryFile("Tides")
      }
    }
  }
  .inactive()
  .frame(width: 400, height: 186)
  .position(x: 222, y: 132)
  DeskAccessory("Calc") {
    TextField(text: "1284.5")
    Grid(columns: 4, spacing: 4) {
      CalcKey("C"); CalcKey("E"); CalcKey("="); CalcKey("*")
      CalcKey("7"); CalcKey("8"); CalcKey("9"); CalcKey("/")
      CalcKey("4"); CalcKey("5"); CalcKey("6"); CalcKey("-")
      CalcKey("1"); CalcKey("2"); CalcKey("3"); CalcKey("+")
      CalcKey("0"); CalcKey("."); CalcKey("±"); CalcKey("%")
    }
  }
  .frame(width: 170, height: 214)
  .position(x: 330, y: 254)
  TrashIcon()
}
```

[^about]: Apple II DeskTop 1.1, About Apple II DeskTop: "Copyright Apple Computer Inc., 1986", "Copyright Version Soft, 1985 – 1986", "November 26, 1986", "Version 1.1", and its authors. Screenshot in "Apple II DeskTop 1.1", GUIdebook. <https://guidebookgallery.org/screenshots/apple2desktop11> (checked 2026-12-17).
[^edwards]: Jay Edwards, "History of Mouse Desk/Apple II DeskTop Versions": MouseDesk 1.02, © 1985; Apple's MouseDesk 2.0 of 14 September 1986; Apple II DeskTop 1.1 of 26 November 1986, on the Apple IIgs System Disks up to 2.0; it runs on the //e and the //c. Apple II archive at the University of Iowa, mirrored by apple2.org.za. <https://mirrors.apple2.org.za/ground.icaen.uiowa.edu/MiscInfo/Misc/mousedesk.info> (checked 2026-12-17).
[^guide]: "Apple IIgs System Disk User's Guide", Apple Computer, © 1986, Chapter 2, "The DeskTop": a window's title bar, close box, size box and two scroll bars; the active window's title bar striped; the DeskTop command reference of the File, View, Special, Startup and Selector menus with their open-apple keys, and the Calculator and the Puzzle. Asimov archive, mirrored by apple2.org.za. <https://mirrors.apple2.org.za/ftp.apple.asimov.net/documentation/misc/Apple%20IIgs%20System%20Disk%20Users%20Guide%20%281986%29.pdf> (checked 2026-12-17).
[^a2d]: a2stuff, "Apple II DeskTop" (a2d), README, GitHub: a "Finder"-like application for eight-bit Apples with 128k, double hi-res monochrome graphics (560x192), an optional mouse and ProDOS 8; Mouse Desk by Version Soft, licensed by Apple and released as Mouse Desk 2.0, then rebranded Apple II DeskTop. A later disassembly and continuation, not a source of 1986. <https://github.com/a2stuff/a2d> (checked 2026-12-17).
[^iie]: "Apple IIe Technical Reference Manual", Apple Computer, Addison-Wesley, 1987 edition: double high-resolution graphics, "560 by 192, in black and white", on the enhanced Apple IIe with the extended 80-column card. Internet Archive. <https://archive.org/details/apple-iie-technical-reference-manual-1987-edition> (checked 2026-12-17).
[^gbg]: "Apple II DeskTop 1.1", GUIdebook screenshot gallery: the desktop, its menus and disk windows, the file dialogs, the Calculator, the Date and the About box, each kept at 560 × 384. <https://guidebookgallery.org/screenshots/apple2desktop11> (checked 2026-12-17).
