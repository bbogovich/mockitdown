# Personal computers

From 1984 to 1992 the graphical user interface left the laboratories and the expensive office systems
of the [previous page](research.md) and reached computers that people bought for their homes, schools
and small offices.[^lisa][^win31] The Macintosh came first, in January 1984; within two years the
Atari ST, the Amiga, the IBM PC with Windows or GEM, and even the Commodore 64 had a mouse,
windows and icons too.[^lisa][^gem-antic][^byte-amiga][^win1][^geos-guide] This page follows those
systems in the order they appeared, shows each one that has a pack in a mockup drawn with it, and ends
with the lawsuits about who owned the look of a screen.

The machines of this era were small by later standards. The first Macintosh had 128 kilobytes of
memory and a black-and-white screen of 512 by 342 dots.[^byte-mac] Much of the story is about what
their designers left out to make a graphical interface fit, and what they put back as memory became
cheaper: colour, and more than one program running at once.

## Words used on this page

- **Tiled and overlapping windows**: windows are **tiled** when they share the screen side by side and
  never cover one another, and **overlap** when one may lie over another, like papers on a desk. The
  [previous page](research.md#words-used-on-this-page) explains windows, menus and icons.
- **Multitasking**: more than one program running at the same time, so that a long job, such as
  printing or receiving a file, goes on while a person works in another window.
- **Desk accessory**: a small program, such as a calculator or a note pad, that can be opened over
  another program without leaving it.
- **Palette**: the set of colours a screen can show at once, chosen from the larger set the hardware
  can make.
- **ROM**: read-only memory, built into the computer. A system held in ROM is ready the moment the
  machine is switched on, but can only be changed by changing the chips.
- **Operating environment** or **shell**: a graphical program that runs on top of an older operating
  system, such as MS-DOS, and starts other programs. Windows began as one.
- **Window server**: a program that owns the screen and draws on it for other programs, which may run
  on other computers on a network.
- **Look and feel**: the way a system's screens look and respond: its windows, menus and icons, and
  what happens when they are clicked or dragged.

## The Macintosh

Apple shipped the Macintosh in January 1984 at $2,495, a quarter of the price of the Lisa a year
before it.[^lisa] Byte magazine's description gave it a Motorola 68000 processor at 7.83 MHz, 128
kilobytes of memory and a built-in 9-inch screen of 512 by 342 dots.[^byte-mac]

To fit in that memory, much of the system lived in the machine's 64 kilobytes of ROM. Andy Hertzfeld,
one of its programmers, wrote in the same issue that the User Interface Toolbox took two thirds of it;
the rest held QuickDraw, Bill Atkinson's graphics package, and the other parts of the
system.[^hertzfeld-byte] Every program
called the same Toolbox to draw its windows and menus, which is a large part of why Macintosh programs
looked and behaved alike. The makers of a later window system called QuickDraw "almost the first
system that took graphical design seriously".[^news-book]

The price was paid in what the Mac could do at once. Hertzfeld wrote that it ran only one program at
a time, mainly because there was too little memory for more, and that **desk accessories** filled the
gap: small programs, such as the calculator, the alarm clock and the note pad, that could run beside
the program in use and cut and paste into it.[^hertzfeld-byte]

```mockitdown pack="mac-classic" chrome="none" appearance="both" height="342" title="Macintosh: one program and its desk accessories"
import "mac-classic/desk" as desk

SystemMenuBar {
  Menu("File")
  Menu("Edit")
  Menu("Search")
  Menu("Format")
  Menu("Font")
  Menu("Style")
}
Desktop {
  DocumentWindow("Letter to Ana", position: .top) {
    VStack(alignment: .leading, spacing: 6) {
      Ruler()
      VStack(alignment: .leading, spacing: 6) {
        Text("Dear Ana,").font(.callout)
        Text("The club has the new boat at last. We row on Saturday at nine, weather allowing.").font(.callout)
        Text("Yours, Ben").font(.callout)
      }
      .padding(.horizontal, 8)
    }
  }
  .frame(width: 360, height: 200)
  .offset(x: 8, y: 26)
  Calculator(display: "128").offset(x: 300, y: 70)
  NotePad(page: 1, text: "Ask Ana about the oars.").offset(x: 180, y: 196)
  DesktopIcon("System Disk", kind: .floppy).offset(x: 440, y: 4)
  DesktopIcon("Trash", kind: .trash).offset(x: 440, y: 270)
}
```

Drawn with the [Macintosh pack](../retro/mac-classic.md): one program, a word processor with a letter,
and two desk accessories, the Calculator and the Note Pad, open over it. The letter is invented.

### More memory, more programs, then colour

Each Macintosh that followed had more memory, and the system software grew with it through the
versions numbered 1 to 6. Hertzfeld tells how the 512K Macintosh, with four times the memory of the
first, made room for Switcher, which Apple released in April 1985: it kept several programs in memory
and switched between them, one on the screen at a time. Its successor, MultiFinder, was written in
1987 by Phil Goldman with Erich Ringewald.[^switcher]

The Macintosh II of 1987 brought colour: Byte reported a 640 by 480 screen showing 16 colours at once,
or 256 with more video memory, from a palette of more than 16 million, drawn by a new Color
QuickDraw.[^byte-mac2] The [Macintosh
pack](../retro/mac-classic.md) draws the black-and-white Macintosh.

## The X Window System

Unix workstations, used in universities and laboratories, took another path. Each was usually on a
network, and the programs a person used might run on another, larger computer. The authors of NeWS
(below) describe how groups at Carnegie Mellon and at MIT built **window servers**, which let a program
running on one machine use windows on another machine's screen: the Andrew window system at Carnegie
Mellon, and the X Window System at MIT.[^news-book]

X became the common window system of Unix. Robert Scheifler of MIT described its version 11 in a
network standard of June 1987, and stated its principle as "mechanism, not policy": X draws windows
and passes on the keyboard and the mouse, but leaves what windows look like and how they are moved to
a separate program, the window manager.[^rfc1013] Version 11, release 1 was published in September
1987.[^x11r1] X itself therefore has no single look, and no pack draws it; the looks built on it
belong to later pages.

## GEM and the Atari ST

Digital Research made GEM, a graphical environment with a desktop, windows and icons, for the IBM PC
and for the Atari ST.[^byte-dri] The New York Times reported in July 1985 that Atari was shipping the
520ST, and ANTIC, an Atari magazine, wrote in October 1985 that the ST had gone on sale first in
Canada and Europe, and that its GEM was first released on disk rather than in
ROM.[^atari-nyt][^gem-antic]

The ST's GEM desktop looked much like the Macintosh's: a menu bar across the top, drives and a trash
can on the desktop, and overlapping windows showing the files of a disk. That likeness brought Apple's
lawyers: in October 1985 Digital Research agreed to change GEM so that it looked less like the
Macintosh, to avoid a court case (see [Look and feel in court](#look-and-feel-in-court)).[^byte-dri][^byte-threat]

```mockitdown pack="gem" chrome="none" appearance="both" height="400" title="GEM on the Atari ST: two drives in overlapping windows"
Desktop {
  MenuBar {
    MenuTitle("Desk")
    MenuTitle("File")
    MenuTitle("View")
    MenuTitle("Options")
  }
  DriveIcon("A")
  DriveIcon("B").selected()
  Window("A:\\") {
    InfoLine("312560 bytes used in 3 items.")
    HStack(alignment: .top, spacing: 8) {
      FolderIcon("AUTO")
      ProgramIcon("DESKTOP.PRG")
      FileIcon("CONTROL.ACC")
      Spacer()
    }
    Spacer()
  }
  .inactive()
  .frame(width: 330, height: 160)
  .position(x: 261, y: 112)
  Window("B:\\") {
    InfoLine("164020 bytes used in 6 items.")
    Grid(columns: 4, spacing: 6) {
      FolderIcon("LETTERS")
      FolderIcon("PICTURES")
      ProgramIcon("WRITER.PRG")
      ProgramIcon("PAINT.PRG")
      FileIcon("MEETING.DOC")
      FileIcon("ROWING.DOC")
    }
    Spacer()
  }
  .frame(width: 400, height: 240)
  .position(x: 420, y: 268)
  TrashIcon()
}
```

Drawn with the [Atari ST GEM pack](../retro/gem.md): the GEM desktop in the ST's medium resolution,
its two floppy drives on the green desktop, drive B's window open over drive A's. The pack draws a
later version of the ST's system; the files are invented.

## The Amiga and its Workbench

Commodore's Amiga went further than the Macintosh in two ways at once. Byte magazine's long article of
August 1985 described custom chips for graphics and sound beside a 68000 processor, pictures in any
32 of 4,096 colours, and Intuition, a user interface that supported multitasking and could show
screens of different resolutions at the same time.[^byte-amiga] The magazine's editorial summed up its
operating system as a "full-color, icon-based windowing system with true concurrency", and gave its
price as $1,295.[^byte-amiga]

The Amiga's desktop was called the **Workbench**: disks, drawers and programs shown as icons, and
windows that could be moved in front of or behind one another. A clock, a note pad and a command
shell could all be busy at once, which the Macintosh of 1985 could not do.[^byte-amiga][^hertzfeld-byte]
Its makers kept improving the system; COMPUTE! reported in April 1988 that Workbench 1.3 was nearly
completed.[^amiga]

```mockitdown pack="amiga" chrome="none" appearance="both" height="512" title="Amiga: several programs running at once"
WorkbenchScreen() {
  ScreenTitleBar() { Text("296312 free memory") }
  DiskIcon("Workbench1.3")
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
  Window("Notepad - Rowing") {
    VStack(alignment: .leading, spacing: 0) {
      Text("Saturday's crews:")
      Text("Boat one: Ana, Ben, Kate, Tom")
      Text("Boat two: Ruth, Sam, Joe, Lea")
      Text("Meet at the boat house at nine.")
    }
  }
  .variant(.tool)
  .frame(width: 340, height: 130)
  .position(x: 190, y: 262)
  Shell() {
    Text("1.Workbench1.3:> copy df0:Letters to ram:")
    Text("1.Workbench1.3:> dir ram:")
    Text("  Letters (dir)")
    Text("1.Workbench1.3:> ")
  }
  .inactive()
  .frame(width: 380, height: 120)
  .position(x: 210, y: 420)
  Clock()
  .inactive()
  .frame(width: 130, height: 120)
  .position(x: 560, y: 300)
}
```

Drawn with the [Amiga Workbench pack](../retro/amiga.md): the Workbench disk's window behind, a note
pad in front, and a command shell and the clock busy at the same time. The pack draws Workbench 1.3;
the notes and the files are invented.

## Windows 1.0

Microsoft announced Windows on 10 November 1983 as an extension of MS-DOS that let a person see
several programs at once and move data between them; it shipped two years later, on 20 November
1985.[^win-1983][^win1] It was an operating environment: MS-DOS started first, and Windows ran on top
of it.

Windows 1.0 **tiled** its windows: programs shared the screen side by side and top to bottom, none
covering another. When Apple later sued Microsoft, the court found that apart from overlapping windows and some changes
to icons, everything shown by Windows 2.03 and 3.0 was already in Windows 1.0.[^ninth] In 1985 Apple
and Microsoft had signed an agreement that licensed to Microsoft the visual displays of Windows 1.0
that came from the Lisa and the Macintosh.[^ninth]

```mockitdown pack="win1" chrome="none" appearance="light" height="350" title="Windows 1.0: tiled windows and the icon area"
import "win1/apps"

Desktop {
  TiledArea {
    TileColumn {
      AppWindow(title: "MS-DOS Executive", menus: ["File", "View", "Special"], inactive: true) {
        Executive(path: "C: \\WINDOWS",
                  columns: [["CALC.EXE", "CALENDAR.EXE", "CLOCK.EXE", "NOTEPAD.EXE"],
                            ["PAINT.EXE", "WRITE.EXE", "ROWING.TXT", "WIN.INI"]],
                  selected: "ROWING.TXT")
      }
      Window("Clock") {
        Clock("09:12:40").frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .variant(.inactive)
    }
    AppWindow(title: "Notepad - ROWING.TXT", menus: ["File", "Edit", "Search"]) {
      HStack(alignment: .stretch, spacing: 0) {
        VStack(alignment: .leading, spacing: 0) {
          Text("Saturday")
          Text("- boat house at nine")
          Text("- two crews of four")
          Text("- Ben brings the oars")
          Spacer()
        }
        .padding(4)
        .frame(maxWidth: .infinity)
        VScrollBar(value: 0)
      }
      .frame(maxHeight: .infinity)
    }
  }
  IconArea {
    IconicWindow("Calc", icon: "number")
    IconicWindow("Calendar", icon: "calendar")
    IconicWindow("Paint", icon: "palette")
    Spacer()
  }
}
```

Drawn with the [Windows 1.0 pack](../retro/win1.md): the file list, the clock and a note pad tiled
across the screen, none covering another, and three programs set aside as icons along the bottom.
The files are invented.

## GEOS

GEOS, from Berkeley Softworks, brought pull-down menus, windows and icons to the Commodore 64, an
Commodore's popular home computer. A COMPUTE! guide of 1986 introduced it to Commodore owners as a
system they could drive with a joystick or a mouse, with geoWrite for writing, geoPaint for drawing,
and desk accessories, and compared what it could print with the Macintosh's.[^geos-guide] Berkeley
Softworks published a reference guide for its programmers in 1987.[^geos-ref]

```mockitdown pack="geos" chrome="none" appearance="both" height="400" title="GEOS: the deskTop"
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
  Clock("03/08/87  10:15 AM")
  Notepad("WORK DISK", subtitle: "6 files    86 K bytes used    79 K bytes free") {
    NotepadPage("1") {
      FileIcon("GEOWRITE", icon: "geowrite")
      FileIcon("GEOPAINT", icon: "geopaint")
      FileIcon("Calculator", icon: "calculator")
      FileIcon("Note Pad", icon: "notepad")
      FileIcon("Club news").selected()
      FileIcon("Boat house")
    }
  }
  DriveIcon("WORK DISK", kind: "A").selected()
  BorderArea {
    PrinterIcon("Commodore")
    WasteBasket()
  }
}
```

Drawn with the [GEOS pack](../retro/geos.md): the deskTop, its menu bar at the top left, a disk's
files on the page of a note pad, the drive at the right and the printer and waste basket along the
bottom. The pack draws GEOS 2.0; the files are invented.

## NeWS

Sun Microsystems announced NeWS, the Network/extensible Window System, in October 1986.[^news-book]
Like X it was a window server, but it was built on PostScript, a page-description language made
for printing: programs sent the server PostScript, which it ran to draw on the
screen.[^news-book] The same language could thus draw a page on the printer and a window on the
screen.

Because NeWS drew with PostScript, a window was made of **canvases**, and its makers wrote that a
canvas, though often rectangular, could be of any shape; their book shows a round clock lying over a
terminal window.[^news-book]

```mockitdown pack="news" title="NeWS: a round clock over a terminal"
NewsDesktop {
  LiteIcon("heron").offset(x: 2, y: 2)
  LoadAverage("heron's load average") {
    Sparkline([0.3, 0.4, 0.3, 0.6, 1.0, 1.2, 0.9, 0.7, 0.5, 0.4])
  }
  .offset(x: 995, y: 4)
  Terminal("""
    heron% ls ps
    boat.ps      flag.ps      letter.ps
    heron% setenv NEWSSERVER `setnewshost curlew`
    heron% say -bNote -c -w "Crews are in /home/ben/rowing" &
    [1] 2014
    heron%
    """)
  .frame(width: 640, height: 420)
  .offset(x: 240, y: 200)
  RoundClock(hour: 9, minute: 12).offset(x: 800, y: 140)
  Console {
    Text("$")
  }
  .frame(width: 591, height: 116)
  .offset(x: 2, y: 779)
}
```

Drawn with the [NeWS pack](../retro/news.md): a terminal, its session sending a note to the screen of
another workstation, and the round clock, a canvas with no window, lying over the terminal's corner.
The pack draws release 1.1; the hosts and files are invented.

## Apple II DeskTop and MouseDesk

The eight-bit Apple II got a mouse desktop of its own. Version Soft wrote **MouseDesk**, a desktop of windows, icons and
pull-down menus for the eight-bit Apple II, in 1985; Apple released it under its own name as
MouseDesk 2.0 in September 1986 and as **Apple II DeskTop 1.1** in November 1986, for the enhanced
Apple IIe and the Apple IIc.[^a2-edwards] Its About box carries both names: "Copyright Apple
Computer Inc., 1986" and "Copyright Version Soft, 1985 – 1986".[^a2-about]

DeskTop drew on the Apple II's double high-resolution screen, "560 by 192, in black and
white",[^a2-iie] a screen whose dots were more than twice as tall as they were wide. On it Apple's
guide describes a desktop much like the Macintosh's Finder: disk icons, a Trash, windows with "a
title bar, a close box, a size box, and two scroll bars", the active one's title bar striped, views
by icon, name, date, size and type, and desk accessories such as a calculator and a puzzle. It also
kept what the Apple II needed: a **Startup** menu to start a disk by its slot, and a **Selector** of
programs to run without going to the desktop.[^a2-guide] Unlike [GEOS](#geos), which brought its own
applications, such as geoWrite and geoPaint, to the Commodore 64,[^geos-guide] DeskTop managed disks
and files and started programs. Apple also put it on the Apple IIgs's System Disks up to version
2.0, and documented it in their guide,[^a2-guide][^a2-edwards] before the IIgs's own Finder took its
place ([GS/OS](#gsos-on-the-apple-iigs)).

```mockitdown pack="apple2-desktop" device="screen" chrome="none" appearance="both" title="Apple II DeskTop: the desktop in black and white"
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

Drawn with the [Apple II DeskTop pack](../retro/apple2-desktop.md): the hard disk's window open by
icon in front of a folder's window by name, the volumes down the right edge and the Trash at the
bottom right, in black and white. The pack draws DeskTop 1.1; the disks and files are invented.

## Windows 2

Windows 2.0 and Windows/386 shipped to dealers on 9 December 1987.[^win2] Windows 2 let windows
**overlap**, as the Macintosh's did, and changed how icons looked and moved: these were the changes
the court later found beyond what Windows 1.0 had shown.[^ninth]

```mockitdown pack="win2" chrome="none" appearance="both" height="480" title="Windows 2: overlapping windows"
Desktop {
  Window("Write - CREWS.WRI") {
    MenuBar {
      MenuBarItem("File")
      MenuBarItem("Edit")
      MenuBarItem("Search")
      MenuBarItem("Character")
      MenuBarItem("Paragraph")
      MenuBarItem("Document")
    }
    HStack(alignment: .stretch, spacing: 0) {
      PageView {
        Text("Harbour Rowing Club").bold().frame(maxWidth: .infinity, alignment: .center)
        Text("Crews for the spring regatta")
        Text("Two crews of four will race. Costs for the boats and the trip are in BUDGET.XLS.")
        Spacer()
      }
      .padding(.horizontal, 8)
      .padding(.top, 4)
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      VScrollBar(value: 0)
    }
    .frame(maxHeight: .infinity)
    HStack(spacing: 0) {
      StatusLine {
        Text("Page 1")
      }
      .frame(width: 80)
      ScrollBar(value: 0).frame(maxWidth: .infinity)
      SizeBox()
    }
  }
  .variant(.inactive)
  .frame(width: 452, height: 290)
  .offset(x: 6, y: 6)
  Window("Microsoft Excel - BUDGET.XLS") {
    MenuBar {
      MenuBarItem("File")
      MenuBarItem("Edit")
      MenuBarItem("Formula")
      MenuBarItem("Format")
      MenuBarItem("Data")
      MenuBarItem("Options")
      MenuBarItem("Macro")
      MenuBarItem("Window")
    }
    HStack(alignment: .stretch, spacing: 0) {
      Worksheet(rows: [
        ["Item", "Boats", "Trip", "Total"],
        ["Hire", 120, 0, 120],
        ["Coach", 0, 85, 85],
        ["Fees", 40, 25, 65],
        ["Total", 160, 110, 270]
      ], headerRow: true, rowCount: 10, active: "D5", formula: "=SUM(B5:C5)", columnWidths: [80, 64, 64, 72, 64])
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      VScrollBar(value: 0)
    }
    .frame(maxHeight: .infinity)
    HStack(spacing: 0) {
      ScrollBar(value: 0).frame(maxWidth: .infinity)
      SizeBox()
    }
  }
  .frame(width: 470, height: 300)
  .offset(x: 150, y: 130)
  IconicWindow("MS-DOS Executive", icon: "executive").offset(x: 16, y: 340)
}
```

Drawn with the [Windows 2.x pack](../retro/win2.md): a spreadsheet in front, overlapping a letter
behind it, and the file list set aside as an icon on the desktop. The club and its figures are
invented.

## GS/OS on the Apple IIgs

Apple's older line, the Apple II, got a graphical desktop too. Byte's preview of the Apple IIgs in
October 1986 described new "super hi-res" screens of 320 by 200 dots in 16 colours or 640 by 200 in
4, chosen from 4,096, with up to 16 palettes on one screen; a Finder for working with disks and files
through windows, icons and a mouse, as on the Macintosh; and desk accessories, among them a Control
Panel open from any program.[^byte-iigs]

At its AppleFest show in September 1988 Apple announced GS/OS, a new operating system written for the
IIgs that replaced the older ProDOS 16. COMPUTE! reported that it reached the Finder in about half the
time and loaded programs up to three times faster, and that its file system translators would let
programs read files in other formats, one of the first of them for CD-ROMs.[^gsos-compute] inCider called it the real 16-bit
operating system Apple had promised since the IIgs came out in 1986.[^gsos-incider]

```mockitdown pack="gsos" device="screen" chrome="none" appearance="both" title="Apple IIgs: the Finder in colour"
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
  }
  HardDisk("System.Disk")
  Disk35("AppleWorks")
  RamDisk("RAM5")
  FinderWindow("System.Disk") {
    InfoBar("5 items", "1,204K available")
    ScrollArea {
      Grid(columns: 5, spacing: 4) {
        Folder("System").iconColor(.blue)
        Folder("Rowing").iconColor(.red).selected()
        Folder("Letters").iconColor(.yellow)
        ApplicationIcon("Teach").iconColor(.lightGreen)
        ApplicationIcon("AppleWorks").iconColor(.orange)
      }
    }
  }
  .inactive()
  .frame(width: 420, height: 140)
  .position(x: 235, y: 110)
  FinderWindow("Rowing") {
    InfoBar("3 items", "1,204K available")
    ScrollArea {
      FinderList(columns: ["Name", "Size", "Kind"], sortColumn: 0) {
        TableRow { Label("Crews", systemImage: "doc"); Text("2K"); Text("Teach Document") }
        TableRow { Label("Regatta.Budget", systemImage: "doc"); Text("4K"); Text("AppleWorks GS") }
        TableRow { Label("Boat.House", systemImage: "doc"); Text("9K"); Text("AppleWorks GS") }
      }
    }
  }
  .frame(width: 330, height: 150)
  .position(x: 340, y: 270)
  TrashIcon()
}
```

Drawn with the [GS/OS pack](../retro/gsos.md): the Finder on the IIgs's colour screen, folders
coloured from the Colors menu, a disk's window and a folder's list. The pack draws a later version of
the Finder; the files are invented.

## NeXTSTEP

NeXT, Steve Jobs's company, unveiled its first computer, "the cube", in October 1988. Byte described
a machine aimed first at universities, priced near $6,500, that ran Unix (the Mach system) under a
graphical interface drawn with Display PostScript, on a screen of 1120 by 832 dots in four shades of
grey.[^byte-next] As NeWS had done, NeXT used PostScript for the screen as well as for the
printer.

NeXTSTEP was built for programmers as much as for users: Byte described the Application Kit, a library
of ready-made objects, and Interface Builder, with which a programmer drew a program's windows instead
of writing code for them.[^byte-next] A NeXT document of March 1989 names the Workspace Manager as a part of
NextStep, describes programs started from the **dock**, and plans release 1.0 for the middle of that
year.[^next]

```mockitdown pack="nextstep" device="screen" chrome="none" appearance="both" title="NeXTSTEP: the Workspace Manager and the dock"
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
      FileIcon("ben", icon: "home")
      FileIcon("Rowing", icon: "folder")
      FileIcon("Mailboxes", icon: "folder")
    }
    Text("212MB available on hard disk").font(.caption).padding(.horizontal, 8)
    PathView {
      FileIcon("/", icon: "computer")
      FileIcon("ben", icon: "home").selected()
    }
    NXBrowser {
      BrowserColumn {
        BrowserCell("ben").selected()
        BrowserCell("NextApps")
        BrowserCell("NextLibrary")
      }
      BrowserColumn {
        BrowserCell("Mailboxes")
        BrowserCell("Rowing")
        BrowserLeaf("crews.rtf")
      }
      BrowserColumn {
        BrowserLeaf("")
      }
    }
    .padding(6)
    .frame(maxHeight: .infinity)
  }
  .frame(width: 600, height: 440)
  .position(x: 600, y: 470)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Preferences", icon: "Preferences")
    DockTile("Mail", icon: "Mail").variant(.idle)
    DockTile("Edit", icon: "Edit").variant(.idle)
    DockTile("Terminal", icon: "Terminal").variant(.idle)
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 832)
  .position(x: 1088, y: 416)
}
```

Drawn with the [NeXTSTEP pack](../retro/nextstep.md): the Workspace Manager's menu at the top left,
the File Viewer browsing a home folder in columns, and the dock down the right edge of the screen. The
pack draws NeXTSTEP 3; the files are invented.

## RISC OS

In Britain, Acorn built the Archimedes around a RISC processor, the ARM. Acorn User reported in August
1987 that its operating system, Arthur, had a windowing system that any program could use, with
windows, icons, menus and a pointer like those of the Macintosh and of PCs running Windows or
GEM.[^arthur] Its successor, RISC OS, was advertised in March 1989 as a new multitasking system to be
released that spring;[^riscos-2] by May, Acorn User was reviewing a program that went on running as
an icon on the **icon bar** while a person used other programs.[^riscos-icon] RISC OS 3 came with the
A5000 in 1991.[^riscos]

```mockitdown pack="riscos" chrome="none" appearance="both" height="512" title="RISC OS: Edit, its menu, the Task Manager and the icon bar"
Desktop {
  Window("ADFS::HardDisc4.$.Crews *") {
    Text("Harbour Rowing Club")
    Text("")
    Text("Crews for Saturday:")
    Text("Boat one: Ana, Ben, Kate, Tom")
    Text("Boat two: Ruth, Sam, Joe, Lea")
    Text("")
    Text("Meet at the boat house at nine.")
  }
  .variant("document")
  .focused()
  .frame(width: 400, height: 250)
  .position(x: 430, y: 153)
  TaskManager() {
    Text("Application tasks")
    ProgressView("Draw", value: 0.22, currentValueLabel: "176K")
    ProgressView("Edit", value: 0.16, currentValueLabel: "128K")
    ProgressView("Paint", value: 0.2, currentValueLabel: "160K")
    Text("Memory")
    ProgressView("Next", value: 0.08, currentValueLabel: "640K")
    ProgressView("Free", value: 0.7, currentValueLabel: "2240K")
  }
  .frame(width: 320, height: 210)
  .position(x: 168, y: 312)
  Menu("Edit", open: true) {
    MenuItem("Misc").submenu()
    MenuItem("Save", shortcut: "F3").submenu()
    MenuItem("Select").submenu()
    MenuItem("Edit").submenu()
    MenuItem("Display").submenu()
  }
  .frame(width: 150)
  .position(x: 420, y: 220)
  IconBar {
    DiscIcon(":0")
    DiscIcon("HardDisc4", icon: "harddisc")
    IconBarIcon(icon: "draw")
    IconBarIcon(icon: "edit")
    IconBarIcon(icon: "paint")
    TaskManagerIcon()
  }
}
```

Drawn with the [RISC OS 3 pack](../retro/riscos.md): a text editor with the input focus, its menu
popped up at the pointer (RISC OS has no menu bar), the Task Manager showing the programs running and
their memory, and those programs' icons on the icon bar. The pack draws RISC OS 3.11; the text is
invented.

## Windows 3.0 and 3.1

Microsoft announced Windows 3.0 on 22 May 1990, and said later that its memory management made it the
version for which other companies finally built programs in numbers.[^win30] It ran the processor in
protected mode, so that programs could use memory beyond the 640 kilobytes MS-DOS allowed, and
Microsoft's magazine wrote that it sold more than 10 million copies in two years.[^msdn-30]

Windows 3.1 followed on 6 April 1992, with more than a thousand changes and over a million copies
ordered in advance.[^win31] Byte's review listed TrueType, outline fonts that printed without large
bitmaps; Program Manager, which arranged programs in groups of icons; and object linking and
embedding, which let one program's document hold another's.[^byte-win31] Microsoft counted 25 million
licensed Windows users in 1993.[^win-1993]

```mockitdown pack="win31" chrome="none" appearance="both" height="600" title="Windows 3.1: Program Manager and its groups"
Desktop {
  ProgramManager {
    MenuBar {
      Menu("File")
      Menu("Options")
      Menu("Window")
      Menu("Help")
    }
    MDIClient {
      ProgramGroup("Main") {
        ProgramItem("File Manager", icon: "FileManager").selected()
        ProgramItem("Control Panel", icon: "ControlPanel")
        ProgramItem("Print Manager", icon: "PrintManager")
        ProgramItem("Clipboard Viewer", icon: "Clipboard")
        ProgramItem("MS-DOS Prompt", icon: "MSDOS")
        ProgramItem("Windows Setup", icon: "Setup")
      }
      .frame(width: 520, height: 250)
      .offset(x: 4, y: 4)
      HStack(spacing: 4) {
        ProgramGroupIcon("Accessories")
        ProgramGroupIcon("Games")
        ProgramGroupIcon("StartUp")
        Spacer()
      }
      .padding(8)
    }
  }
  .frame(width: 640, height: 420)
  .offset(x: 80, y: 60)
}
```

Drawn with the [Windows 3.1 pack](../retro/win31.md): Program Manager with its Main group open and
the other groups shrunk to icons inside it.

## Look and feel in court

The systems on this page looked alike, and Apple, whose Macintosh most of them resembled, went to
court to protect the look of its screens. The cases mattered because they asked whether the
appearance of a program, and not only its code, could be owned, and so whether every other maker would
have to find a different way to show windows and menus.[^byte-threat][^ninth]

**Digital Research.** In October 1985 Digital Research agreed to change GEM to look less like the
Macintosh rather than face Apple in court.[^byte-dri][^byte-threat] In January 1986 a Byte editorial
by Gregg Williams called this a threat to future software. It quoted Apple's associate general
counsel, Irving Rappaport, as saying a product crossed the line if people looked at it and said "Gee,
that's like the Mac— I can operate that".[^byte-threat]

**Microsoft.** On 17 March 1988, after Windows 2 overlapped its windows, Apple sued Microsoft and
Hewlett-Packard, whose NewWave ran on Windows.[^xerox-apple][^ninth] Judge Vaughn Walker ruled against
Apple in 1992, and in September 1994 the appeals court upheld him.[^win31][^ninth] It found that the
1985 agreement licensed the displays of Windows 1.0, and that licensed displays made up more than 90 %
of the features Apple complained of in Windows 2.03 and 3.0. It held that ideas such as a desktop of
windows, which came from Xerox, could not be owned, and that, since a designer has only two choices,
tiling or overlapping, the mere use of overlapping windows could not be either: only Apple's particular
way of drawing them was protected, and only against copying that was virtually identical.[^ninth] In
August 1997 the two companies agreed a patent cross-licence, and Microsoft invested $150 million in
Apple.[^ms-1997]

**Xerox.** Xerox in turn sued Apple, claiming that the Lisa and the Macintosh Finder derived from its
Star. In April 1990 Judge Walker gave judgment for Apple on five of Xerox's six claims, leaving open the
first, that Xerox was the sole owner of the Star work.[^xerox-apple]

## Which came first

Claims that a system was "the first" are common in this story, and most need a qualification:

- **A graphical interface on an affordable personal computer**: the Macintosh is usually named, but
  the Computer History Museum gives the Lisa of 1983, at four times the price, the place of the first
  from a personal-computer company.[^lisa] The [previous page](research.md#which-came-first) follows
  the earlier claims.
- **Several programs running at once under a graphical interface on a home computer**: Byte described
  the Amiga's multitasking in August 1985;[^byte-amiga] the Macintosh ran one program at a time with
  its desk accessories, Switcher of April 1985 kept several but showed one, and MultiFinder came in
  1987.[^hertzfeld-byte][^switcher] This page found no source that settles which home computer was
  first.
- **A window server on a network**: the makers of NeWS write that the Andrew system at Carnegie Mellon
  and X at MIT came before it.[^news-book]
- **Colour**: the Amiga of 1985 and the Apple IIgs of 1986 had colour desktops before the Macintosh II
  of 1987.[^byte-amiga][^byte-iigs][^byte-mac2]

## Where the sources differ

**Windows 1.0.** Microsoft gives 20 November 1985 for its release;[^win1] a Computer History Museum
exhibition page says Microsoft introduced it in 1986.[^chm-windows] This page follows Microsoft.

**GEM on the ST after the agreement.** Byte reported in December 1985 that Digital Research would
change its GEM programs for the IBM PC and the Atari ST, and an editor's note in January 1986 said
that, according to Apple, the agreement covered the modified GEM Atari used.[^byte-dri][^byte-threat]
This page found no document from Atari or Digital Research that says what, if anything, was changed
on the ST.

**The Amiga's first day.** Byte described the Amiga in its August 1985 issue.[^byte-amiga] This page
found no maker's document that gives the day it was first shown or sold.

**NeWS.** Sun announced it in October 1986;[^news-book] the oldest manuals in the Bitsavers archive
are for release 1.1, dated January 1988.[^news-manuals] When it first shipped is not settled.

**RISC OS.** An advertisement in March 1989 gave March or April for its release;[^riscos-2] the day
it reached users is not settled.

## Sources

Each source was opened, and the fact it supports checked, on the date given.

[^lisa]: "The Lisa: Apple's Most Influential Failure", Computer History Museum blog: the Lisa released on 19 January 1983 at $9,995, the first GUI computer from a personal-computer company; the Macintosh shipped in January 1984 at $2,495. <https://computerhistory.org/blog/the-lisa-apples-most-influential-failure/> (checked 2026-12-16).
[^byte-mac]: Gregg Williams, "The Apple Macintosh Computer", Byte, February 1984: a 68000 processor at 7.83 MHz, 128K bytes of RAM, 64K bytes of ROM, a 9-inch screen of 512 by 342 pixels. Internet Archive. <https://archive.org/details/byte-magazine-1984-02> (checked 2026-12-16).
[^hertzfeld-byte]: Andy Hertzfeld, "Macintosh System Software Overview", Byte, February 1984: 64K bytes of system software in ROM, holding QuickDraw, by Bill Atkinson, and the User Interface Toolbox, which takes two thirds of it; only one application running at a time, mainly because of limited memory; desk accessories running concurrently with it and able to cut and paste. Internet Archive. <https://archive.org/details/byte-magazine-1984-02> (checked 2026-12-16).
[^switcher]: Andy Hertzfeld, "Switcher", Folklore.org: the 512K Macintosh with four times the memory of the first; Switcher officially released in April 1985; MultiFinder, its eventual successor, written in 1987 by Phil Goldman with Erich Ringewald. <https://www.folklore.org/Switcher.html> (checked 2026-12-16).
[^byte-mac2]: Byte, April 1987: Gregg Williams and Tom Thompson's preview of the Macintosh II: Color QuickDraw; a 640 by 480 video board showing 16 colours at once, or 256 with more memory, from a palette of more than 16 million. Internet Archive. <https://archive.org/details/byte-magazine-1987-04> (checked 2026-12-16).
[^news-book]: James Gosling, David S. H. Rosenthal and Michelle J. Arden, "The NeWS Book", Sun Technical Reference Library, Springer-Verlag (1989): window servers, the Andrew window system at Carnegie Mellon and X at MIT; Sun announced NeWS in October 1986, a synthesis of the window server and the page-description language; canvases often rectangular but of any shape, and a round clock over a terminal; QuickDraw almost the first system that took graphical design seriously. Bitsavers copy at the Internet Archive. <https://archive.org/details/bitsavers_sunNeWSThe_11666863> (checked 2026-12-16).
[^a2-edwards]: Jay Edwards, "History of Mouse Desk/Apple II DeskTop Versions": MouseDesk 1.02 by Version Soft, © 1985; Apple's MouseDesk 2.0 of 14 September 1986; Apple II DeskTop 1.1 of 26 November 1986, on the Apple IIgs System Disks up to 2.0; it runs on the //e and the //c. Apple II archive at the University of Iowa, mirrored by apple2.org.za. <https://mirrors.apple2.org.za/ground.icaen.uiowa.edu/MiscInfo/Misc/mousedesk.info> (checked 2026-12-17).
[^a2-about]: Apple II DeskTop 1.1, About Apple II DeskTop: "Copyright Apple Computer Inc., 1986", "Copyright Version Soft, 1985 – 1986", "November 26, 1986", "Version 1.1". Screenshot in "Apple II DeskTop 1.1", GUIdebook. <https://guidebookgallery.org/screenshots/apple2desktop11> (checked 2026-12-17).
[^a2-iie]: "Apple IIe Technical Reference Manual", Apple Computer, Addison-Wesley, 1987 edition: double high-resolution graphics, "560 by 192, in black and white". Internet Archive. <https://archive.org/details/apple-iie-technical-reference-manual-1987-edition> (checked 2026-12-17).
[^a2-guide]: "Apple IIgs System Disk User's Guide", Apple Computer, © 1986, Chapter 2, "The DeskTop": the desktop, its icons and Trash; a window's title bar, close box, size box and two scroll bars, the active window's title bar striped; the View menu's views; the Calculator and the Puzzle; the Startup menu, which starts a non-ProDOS disk by its slot, and the Selector's Run list. Asimov archive, mirrored by apple2.org.za. <https://mirrors.apple2.org.za/ftp.apple.asimov.net/documentation/misc/Apple%20IIgs%20System%20Disk%20Users%20Guide%20%281986%29.pdf> (checked 2026-12-17).
[^rfc1013]: Robert W. Scheifler, "X Window System Protocol, Version 11, Alpha Update", RFC 1013, June 1987: "mechanism, not policy"; window management left to a separate client, the window manager. <https://www.rfc-editor.org/rfc/rfc1013> (checked 2026-12-16).
[^x11r1]: "X11R1", X.Org Foundation wiki: X Version 11, release 1, published in September 1987. <https://www.x.org/wiki/X11R1/> (checked 2026-12-16).
[^gem-antic]: "ST Product News: Presenting the Atari ST", ANTIC, October 1985: the ST released first in Canada and Europe; the 520ST's GEM first released on disk, not in ROM. <https://www.atarimagazines.com/v4n6/STproductnews.php> (checked 2026-12-16).
[^atari-nyt]: "Atari Is Shipping 520 ST Computer", The New York Times, 10 July 1985. Internet Archive copy. <https://web.archive.org/web/20201130022605/https://www.nytimes.com/1985/07/10/business/atari-is-shipping-520-st-computer.html> (checked 2026-12-16).
[^byte-dri]: Byte, December 1985, news: to avoid a court battle with Apple, Digital Research agreed to change its GEM programs, available on the IBM PC and the Atari ST, to look less like the Macintosh's. Internet Archive. <https://archive.org/details/byte-magazine-1985-12> (checked 2026-12-16).
[^byte-threat]: Gregg Williams, "A Threat to Future Software", Byte, January 1986, editorial: Digital Research yielded in October; Irving Rappaport, Apple's associate general counsel, on what crosses the line; an editor's note that Apple counts GEM Desktop and the modified GEM in Atari's 520ST under the agreement. Internet Archive. <https://archive.org/details/byte-magazine-1986-01> (checked 2026-12-16).
[^byte-amiga]: Gregg Williams, Jon Edwards and Phillip Robinson, "The Amiga Personal Computer", Byte, August 1985, and the issue's editorial: custom chips beside a 68000; any 32 of 4,096 colours; Intuition running programs simultaneously, each in its own window, and showing different resolutions at once; the Workbench display; a full-colour, icon-based windowing system with true concurrency, at $1,295. Internet Archive. <https://archive.org/details/byte-magazine-1985-08> (checked 2026-12-16).
[^amiga]: "AmigaView: Another Month, Another Show", COMPUTE!, April 1988: Workbench 1.3 nearly completed. <https://www.atarimagazines.com/compute/issue95/052_1_AMIGA_VIEW_ANOTHER_MONTH_ANOTHER_SHOW.php> (checked 2026-12-16).
[^win-1983]: "The History of Microsoft - 1983", Microsoft Learn: Windows unveiled on 10 November 1983, an extension of MS-DOS showing unrelated programs at once and moving data between them; shipped two years later. <https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1983> (checked 2026-12-16).
[^win1]: "The History of Microsoft - 1985", Microsoft Learn: Windows 1.0 ships on 20 November 1985. <https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1985> (checked 2026-12-16).
[^ninth]: Apple Computer, Inc. v. Microsoft Corporation, 35 F.3d 1435 (9th Cir. 1994), decided 19 September 1994: the 1985 agreement licensed the visual displays of Windows 1.0; everything in Windows 2.03 and 3.0 already in Windows 1.0 except overlapping windows and some changes to icons; licensed copying more than 90 % of the features complained of; Hewlett-Packard's NewWave; the desktop metaphor from Xerox not protectable; tiling or overlapping the only two choices; protection only against virtually identical copying; the district court affirmed. Public.Resource.Org. <https://law.resource.org/pub/us/case/reporter/F3/035/35.F3d.1435.93-16883.93-16869.93-16867.html> (checked 2026-12-16).
[^chm-windows]: "Saying it With Pictures", Revolution exhibition, Computer History Museum: "In 1986, Microsoft introduced Windows 1.0". <https://www.computerhistory.org/revolution/personal-computers/17/303> (checked 2026-12-16).
[^geos-guide]: Neil J. Salkind, "COMPUTE!'s User's Guide to GEOS", COMPUTE! Publications, copyright 1986: pull-down menus, windows and icons on Commodore home computers with a joystick or a mouse; geoWrite, geoPaint and the desk accessories; Mac-like documents at a fraction of the cost. Internet Archive. <https://archive.org/details/Computes_Users_Guide_to_GEOS> (checked 2026-12-16).
[^geos-ref]: Michael Farr, "The Official GEOS Programmer's Reference Guide", Berkeley Softworks, 1987. Internet Archive. <https://archive.org/details/The_Official_GEOS_Programmers_Reference_Guide> (checked 2026-12-16).
[^win2]: "The History of Microsoft - 1987", Microsoft Learn: Windows 2.0 and Windows/386 ship to dealers on 9 December 1987. <https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1987> (checked 2026-12-16).
[^win30]: "The History of Microsoft - 1990", Microsoft Learn: Windows 3.0 announced on 22 May 1990; its memory management the breakthrough that got third-party programs built for Windows. <https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1990> (checked 2026-12-16).
[^msdn-30]: Michael Desmond, "Editor's Note: The Road from 3.0", MSDN Magazine, Windows 10 special issue, 2015: Windows made to run in protected mode, freed from the 640KB barrier; more than 10 million copies sold in two years. <https://learn.microsoft.com/en-us/archive/msdn-magazine/2015/windows-10-special-issue/editor-s-note-the-road-from-3-0> (checked 2026-12-16).
[^win31]: "The History of Microsoft - 1992", Microsoft Learn: Windows 3.1 released on 6 April 1992, with more than 1,000 enhancements and over a million advance orders; Judge Vaughn Walker's ruling in Apple's suit against Microsoft. <https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1992> (checked 2026-12-16).
[^byte-win31]: Jon Udell, "Windows 3.1 Is Ready to Roll", Byte, April 1992: TrueType scalable fonts printing without large bitmaps; Program Manager's groups; object linking and embedding. Internet Archive. <https://archive.org/details/byte-magazine-1992-04> (checked 2026-12-16).
[^win-1993]: "The History of Microsoft - 1993", Microsoft Learn: 25 million licensed users of Windows. <https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1993> (checked 2026-12-16).
[^byte-iigs]: Byte, October 1986, preview of the Apple IIgs: super hi-res modes of 320 by 200 in 16 colours and 640 by 200 in 4, from 4,096, up to 16 palettes per screen; the Finder with windows, icons and a mouse; Macintosh-like desk accessories and the Control Panel. Internet Archive. <https://archive.org/details/byte-magazine-1986-10> (checked 2026-12-16).
[^gsos-compute]: COMPUTE!, November 1988: System Update 4.0, announced at AppleFest in September 1988, with GS/OS, which supersedes ProDOS 16; booting to the Finder in about half the time, programs loading up to three times faster; File System Translators, one of the first of them to be for CD-ROMs. Internet Archive. <https://archive.org/details/1988-11-compute-magazine> (checked 2026-12-16).
[^gsos-incider]: inCider, November 1988: GS/OS, the real 16-bit operating system Apple had promised since it released the IIgs in 1986. Internet Archive. <https://archive.org/details/inCider_1988-11> (checked 2026-12-16).
[^byte-next]: Tom Thompson and Nick Baran, "The NeXT Computer", Byte, November 1988: Steve Jobs's NeXT unveiled "the cube" in early October 1988; aimed first at higher education, about $6,500; the Mach Unix kernel; Display PostScript; a 1120 by 832 screen, 2 bits (four grey levels) deep; the Application Kit and Interface Builder. Internet Archive. <https://archive.org/details/byte-1988-11-next> (checked 2026-12-16).
[^next]: "NeXT 0.9/1.0 Release Description", NeXT, Inc., March 1989: NextStep comprising the Window Server, the Application Kit, Interface Builder and the Workspace Manager; applications launched from the dock; release 1.0 to be sent out late in the second quarter of 1989. Vintage Technology Digital Archive. <https://vtda.org/docs/computing/NeXT/NeXT%200.9-1.0%20Release%20Description.pdf> (checked 2026-12-16).
[^arthur]: "New Acorn Micro", Acorn User, August 1987: Acorn's RISC-based Archimedes, with the ARM chip; its operating system Arthur, with a full windowing system any program can use, windows, icons, menus and a pointer as on the Macintosh and on PCs with Windows or GEM. Internet Archive. <https://archive.org/details/AcornUser061-Aug87> (checked 2026-12-16).
[^riscos-2]: Acorn User, March 1989, advertisement: RISC OS, the new multitasking operating system for the Archimedes, to be released in March or April. Internet Archive. <https://archive.org/details/AcornUser080-Mar89> (checked 2026-12-16).
[^riscos-icon]: Acorn User, May 1989, review of ArcComm: the program remaining running as an icon on the icon bar while other desktop software is used. Internet Archive. <https://archive.org/details/AcornUser082-May89> (checked 2026-12-16).
[^riscos]: Acorn User, November 1991: Acorn launches the A5000 with RISC OS 3. Internet Archive. <https://archive.org/details/AcornUser112-Nov91> (checked 2026-12-16).
[^xerox-apple]: Xerox Corporation v. Apple Computer, Inc., 734 F. Supp. 1542 (N.D. Cal. 1990), Judge Vaughn Walker, 10 April 1990: Xerox's claim that the Lisa and the Finder derived from the Star; Apple's suit against Microsoft and Hewlett-Packard filed on 17 March 1988; Apple's motion for judgment on the pleadings granted on counts II to VI; count I, sole ownership of the Star work, left open. Caselaw Access Project. <https://static.case.law/f-supp/734/cases/1542-01.json> (checked 2026-12-16).
[^ms-1997]: "Microsoft and Apple Affirm Commitment to Build Next Generation Software for Macintosh", Microsoft, 6 August 1997: a patent cross-licence and a $150 million investment in Apple. <https://news.microsoft.com/1997/08/06/microsoft-and-apple-affirm-commitment-to-build-next-generation-software-for-macintosh/> (checked 2026-12-16).
[^news-manuals]: "Index of /pdf/sun/NeWS", Bitsavers: manuals of NeWS 1.1 dated January 1988. <https://www.bitsavers.org/pdf/sun/NeWS/> (checked 2026-12-16).
