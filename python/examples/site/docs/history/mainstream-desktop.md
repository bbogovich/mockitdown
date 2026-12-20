# The mainstream desktop

From 1993 to 2007 the graphical desktop stopped being new and became the way most people used a
computer at work and at home. When Windows 95 went on sale in August 1995 Microsoft sold, by its own
count, 7 million copies in five weeks;[^win95][^win95-news] two years later Apple sold more than 1.2
million copies of Mac OS 8 in its first two weeks.[^macos8-sales] The windows, menus and icons of the
[previous page](personal-computers.md) stayed; what changed was how a person found and started a
program, how the screen looked, and which part of the computer drew it. This page follows the systems
in the order they appeared, shows each one that has a pack in a mockup drawn with it, and ends with
the move of drawing from the main processor to the graphics card.

Two threads run through the era. One is the look: plain grey gave way to themes a person could
change, to smooth letters and, from 2000, to windows that shone and let the desktop show through
them.[^ms-themes][^tn1142][^aqua-2000] The other is what lay underneath: Apple spent most of the
1990s looking for a modern foundation for the Macintosh and found it by buying NeXT, and Microsoft
gave its home users the foundation of its business systems with Windows XP.[^mw-road][^apple-next][^xp-ready]

## Words used on this page

- **Start menu and taskbar**: a button in a corner of the screen that opens a menu of every program,
  and a strip along one edge holding a button for each window that is open, so that a covered window
  is one click away. Windows 95 made both familiar.
- **Workstation**: a powerful desktop computer built for engineers, scientists and designers, usually
  running Unix, and priced well above a home computer.
- **Desktop environment**: the set of programs that together make a desktop: the window manager, a
  file manager, a panel to start programs, and the settings that make them look and behave alike.
- **Theme**: a set of settings, chosen together, for the look of the desktop: colours, fonts,
  pictures, pointers, sounds and, in later systems, the shapes of windows and buttons themselves.
- **Anti-aliased text**: letters drawn with pixels of in-between shades along their edges, so that
  curves and slopes look smooth instead of stepped. **Sub-pixel rendering** goes further on flat
  screens, using the separate red, green and blue parts of each pixel.
- **Translucency**: a window or menu that lets what lies behind it show through, faintly, like
  frosted glass.
- **Compositing**: drawing each window into its own picture held in memory, then putting the pictures
  together on the screen. It is what makes shadows, translucency and smooth animation possible.
- **Graphics card**: the part of a computer that drives the screen. From the late 1990s it was built
  to draw three-dimensional games quickly, and the desktop learned to use it.
- **Protected memory** and **pre-emptive multitasking**: the system keeps each program in its own
  part of memory, so that one program's crash cannot bring down the others, and decides itself when
  each program gets a turn, rather than waiting for programs to give way.
- **Free software**: programs whose source code anyone may read, change and pass on.

## IRIX and Indigo Magic

Silicon Graphics made workstations for computer graphics and engineering, and its Unix was called
IRIX. In September 1993 Personal Computer World reviewed a prototype of the Indy, a cheaper
Silicon Graphics machine at £4,350, and described what came with it: a new graphical front end,
built on the X Window System, called Indigo Magic.[^indy]

The review listed what made it unusual for Unix: drag and drop, for printing among other things;
"drop pockets" that held the names of things like an address book; a shelf for aliases of programs;
desktops that each person could arrange and save as an icon; and a camera, the IndyCam, as
standard, with sound and video tools to use it.[^indy] Indigo Magic was to come to Silicon Graphics'
other machines, but at first only with the Indy.[^indy] The [IRIX pack](../retro/irix.md) draws it
as IRIX 6.5 kept it, under the name IRIX Interactive Desktop.

```mockitdown pack="irix" chrome="none" appearance="both" height="1024" title="IRIX: the Indigo Magic desktop and the Toolchest"
IrixDesktop {
  Toolchest {
    ToolchestMenu("Desktop")
    ToolchestMenu("Selected")
    ToolchestMenu("Find")
    ToolchestMenu("System")
    ToolchestMenu("Demos")
    ToolchestMenu("Help")
  }
  .inactive()
  CameraIcon()
  MicIcon()
  HomeIcon("guest")
  DumpsterIcon()
  CdromIcon()
  DirectoryView("/usr/people/guest", subtitle: "10 of total 10 file(s) shown; last sorted by \"Name\"") {
    MenuBar {
      MenuTitle("Actions")
      MenuTitle("Selected")
      MenuTitle("Sort")
      MenuTitle("View")
      MenuTitle("Options")
      MenuTitle("Help")
    }
    TextField("Path", text: "/usr/people/guest")
    Thumbwheel(value: 0.3, orientation: .vertical)
    IconView {
      FolderIcon("Desktop")
      FolderIcon("mail")
      FolderIcon("models")
      FileIcon("notes.txt")
      FileIcon("todo", icon: "jot")
      FileIcon("render.rgb", icon: "image").selected()
      FileIcon("flyby.mov", icon: "movie")
      FileIcon("teapot.iv")
      FileIcon("Makefile")
      FileIcon("viewer", icon: "executable")
    }
    ContentViewer {
      FileIcon("render.rgb", icon: "image").iconSize(96)
    }
  }
  .frame(width: 660, height: 700)
  .position(x: 590, y: 420)
}
```

Drawn with the [IRIX pack](../retro/irix.md): the Toolchest menu at the top left, from which
programs are started, the desktop's icons for the camera, the microphone, a home folder, the
dumpster and a CD, and a Directory View of a home folder.

## Microsoft Bob and the social interface

On 7 January 1995, at the Consumer Electronics Show, Bill Gates showed **Microsoft Bob**, a program
for people new to computers that ran on Windows 3.1.[^bob-pcw] Microsoft called it a **social
interface**: in place of windows and menus, the rooms of a house with an object for each program, and
a cartoon **guide** who spoke in balloons.[^bob-pcw][^bob-nyt] Harry McCracken's history traces it to
the wizards of Microsoft Publisher and to the research of the Stanford professors Clifford Nass and
Byron Reeves, who toured with Microsoft to promote "social interfaces"; **Melinda French** was named
to head the work.[^bob-pcw] Bob held eight programs, among them a letter writer, a calendar, a
checkbook, an address book and a household manager, and twelve guides to choose from;[^bob-nyt] the
default was a dog named Rover, and each guide sat in the bottom right corner of the screen.[^bob-pcw]
Nathan Lineback describes signing in by the knocker of the front door, and the names of a room's
objects appearing while F1 is held down.[^bob-toasty]

Microsoft's support lifecycle gives Bob 1.0 a general availability date of 10 March 1995;[^bob-life]
McCracken writes that it reached stores on 31 March 1995, at $99.[^bob-pcw] It needed 8 megabytes of
memory and more than 30 megabytes of disk, the New York Times wrote, and the newspaper's reviewer found
its programs cut short, its guides irritating and its buttons inconsistent, OK and Cancel the wrong
way round, with no manual.[^bob-nyt] McCracken adds a 486 processor to the requirements and writes
that "Bob died just one year later";[^bob-pcw] Lineback gives, as possible reasons for its failure,
the hardware it needed, its price, and Windows 95 later in 1995.[^bob-toasty]

What Bob left behind, as its historians tell it: McCracken writes that Microsoft "continued to
Bob-ize major applications for years", most notably every version of Office from Office 97 to Office
2003 with the **Office Assistant**, and that Bob's patent was the first of many Microsoft sought for
animated helpers;[^bob-pcw] Lineback writes that the assistants of Office 97 "appear to be directly
evolved from the Bob Guides", and shows Rover again in Windows XP.[^bob-toasty] McCracken also tells
how Vincent Connare drew Comic Sans after seeing the Times New Roman of Bob's balloons; the face was
not in Bob, and was later bundled with Windows.[^bob-pcw]

```mockitdown pack="ms-bob" chrome="none" appearance="both" height="480" title="Microsoft Bob 1.0: a room of the house, its objects named, and the guide's balloon"
Room {
  Ornament("Window", icon: "window").wall()
  RoomObject("Calendar", icon: "calendar").wall()
  RoomObject("Letter Writer", icon: "letter")
  RoomObject("Checkbook", icon: "checkbook")
  RoomObject("Address Book", icon: "addressbook")
  GuideBalloon("To start a program, click on it.") {
    BalloonOption("Show me around the room")
    BalloonOption("Other options")
  }
  Guide("Tilly")
  ExitSign("EXIT")
}
.names()
```

Drawn with the [Microsoft Bob pack](../retro/ms-bob.md): a room with the objects that open the
programs, named as F1 shows them, and the guide's balloon. The guide, a teapot, and the room are the
pack's own drawings, not Bob's.

## Windows 95 and the Start menu

Microsoft released Windows 95 on 24 August 1995.[^win95] It needed a 386DX processor and 4
megabytes of memory, and Microsoft recommended a 486 and 8.[^kb-win95] Microsoft lists what it
brought: the Start button and the taskbar, the Recycle Bin, shortcuts on the desktop, long file names
and "plug and play" installation of hardware.[^win95-news]

The **Start menu** answered a plain question: where does a new user begin? Raymond Chen, a Windows
programmer, wrote in 2003 that early versions had three buttons in the corner, System, Find and Help,
and that people in usability tests sat there not knowing what to do, so the System button was
labelled "Start".[^chen-start] The **taskbar** beside it held a button for each open window, so that
nothing could be lost behind another window.[^win95-news]

```mockitdown pack="win95" chrome="none" appearance="both" height="600" title="Windows 95: the Start menu and the taskbar"
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("My Computer", systemImage: "my.computer").position(x: 38, y: 38)
    DesktopIcon("Network Neighborhood", systemImage: "network").position(x: 38, y: 112)
    DesktopIcon("Inbox", systemImage: "inbox").position(x: 38, y: 186)
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 38, y: 260)
    DesktopIcon("My Briefcase", systemImage: "briefcase").position(x: 38, y: 334)
    Window("My Computer", systemImage: "my.computer") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Help")
      }
      IconView {
        FileIcon("3½ Floppy (A:)", systemImage: "floppy")
        FileIcon("(C:)", systemImage: "drive").selected()
        FileIcon("(D:)", systemImage: "cdrom")
        FileIcon("Control Panel", systemImage: "control.panel")
        FileIcon("Printers", systemImage: "printers")
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      StatusBar {
        StatusBarPanel("1 object(s) selected").frame(width: 150)
        StatusBarPanel("Free Space: 312MB, Capacity: 520MB")
      }
    }
    .variant(.inactive)
    .frame(width: 400, height: 250)
    .position(x: 540, y: 150)
    StartMenu {
      StartMenuItem("Programs", systemImage: "programs", submenu: true).selected()
      StartMenuItem("Documents", systemImage: "documents", submenu: true)
      StartMenuItem("Settings", systemImage: "settings", submenu: true)
      StartMenuItem("Find", systemImage: "find", submenu: true)
      StartMenuItem("Help", systemImage: "help")
      StartMenuItem("Run...", systemImage: "run")
      Divider()
      StartMenuItem("Shut Down...", systemImage: "shut.down")
    }
    .position(x: 92, y: 432)
    CascadeMenu {
      MenuItem("Accessories", systemImage: "programs") { MenuItem("Calculator", systemImage: "calculator") }
      MenuItem("StartUp", systemImage: "programs") { MenuItem("(Empty)") }
      MenuItem("Microsoft Exchange", systemImage: "inbox")
      MenuItem("MS-DOS Prompt", systemImage: "msdos")
      MenuItem("The Microsoft Network", systemImage: "network")
      MenuItem("Windows Explorer", systemImage: "explorer")
    }
    .position(x: 252, y: 350)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton().selected()
    TaskbarButton("My Computer", systemImage: "my.computer")
    Tray {
      TrayIcon("volume")
      Clock("10:42 AM")
    }
  }
}
```

Drawn with the [Windows 95 pack](../retro/win95.md): the Start menu open with its Programs menu, the
taskbar along the bottom with the Start button, a button for the open My Computer window and the
clock.

Windows 95 still rested on MS-DOS. Microsoft's other line, Windows NT, built for businesses and
servers, took the same interface in Windows NT Workstation 4.0, released in July 1996: Microsoft
described it as the power of NT with the Windows 95 user interface, the Start button and the taskbar
included.[^nt4] Windows XP would later bring the two lines together.[^xp-ready]

## CDE and Motif

Each maker of Unix workstations had its own desktop. In June 1993
Hewlett-Packard, IBM, SunSoft and UNIX System Laboratories announced the first release of a common
desktop specification, sent to the standards body X/Open, built from parts each of them already had:
HP's VUE desktop, IBM's user-interface guidelines and Workplace Shell, the Motif toolkit, SunSoft's
ToolTalk and DeskSet, and USL's desktop manager.[^cose] It named a **front panel** to start programs
and change workspaces, and drag and drop between programs.[^cose]

The Open Group, which later looked after it, says the Common Desktop Environment was introduced in
1995, developed by Hewlett-Packard, IBM, Novell and SunSoft.[^cde] Its version 2.1, of February 1997,
took in Motif 2.0, so that the style guides of CDE and Motif became one; a full source licence cost
$40,000.[^cde] Matthias Ettrich, starting KDE in October 1996, wrote that CDE had come too late, when
Windows already ran on most desktops.[^kde-announce]

```mockitdown pack="cde" device="desktop" chrome="none" appearance="both" title="CDE: the Front Panel and the File Manager"
Workspace {
  DtWindowIcon("Terminal", icon: "terminal").position(x: 40, y: 46)
  DtWindowIcon("Calculator", icon: "calculator").position(x: 40, y: 128)
  DtWindow("File Manager - dana") {
    XmMainWindow {
      XmMenuBar {
        XmCascadeButton("File")
        XmCascadeButton("Selected")
        XmCascadeButton("View")
        Spacer()
        XmCascadeButton("Help")
      }
      IconPath {
        DtIcon("/", icon: "folder")
        DtIcon("export", icon: "folder")
        DtIcon("home", icon: "folder")
        DtIcon("dana", icon: "folder")
      }
      XmTextField(text: "/export/home/dana")
      DtIconGrid {
        DtIcon("..(go up)", icon: "goUp")
        DtIcon("Mail", icon: "folder")
        DtIcon("projects", icon: "folder")
        DtIcon("survey", icon: "folder")
        DtIcon("budget.txt", icon: "textFile").selected()
        DtIcon("notes.txt", icon: "textFile")
        DtIcon("plot.pm", icon: "image")
        DtIcon("logo.bm", icon: "bitmap")
        DtIcon("report.ps", icon: "document")
        DtIcon("build.sh", icon: "executable")
        DtIcon("regress", icon: "executable")
      }
      .frame(maxHeight: .infinity)
      StatusLine {
        XmLabel("11 Items 2 Hidden")
      }
    }
  }
  .frame(width: 640, height: 560)
  .position(x: 560, y: 310)
  FrontPanel {
    FrontPanelControl("Links", icon: "globe")
    FrontPanelControl("Calendar", icon: "calendar")
    FrontPanelControl("Files", icon: "homeFolder")
    FrontPanelControl("Text Editor", icon: "textEditor")
    FrontPanelControl("Mail", icon: "mailbox")
    WorkspaceSwitch {
      SwitchControl("Lock", icon: "lock")
      WorkspaceButton("One").selected()
      WorkspaceButton("Two")
      SwitchControl("Busy", icon: "globe")
      Spacer()
      WorkspaceButton("Three")
      WorkspaceButton("Four")
      SwitchControl("Exit", icon: "exit")
    }
    FrontPanelControl("Printer", icon: "printer")
    FrontPanelControl("Style Manager", icon: "styleManager")
    FrontPanelControl("Applications", icon: "appManager")
    FrontPanelControl("Help", icon: "help")
    FrontPanelControl("Trash", icon: "trash")
  }
}
```

Drawn with the [CDE pack](../retro/cde.md): the Front Panel along the bottom, with the workspace
switch, One to Four, at its middle, and the File Manager open above it.

## OS/2 and the Workplace Shell

In 1987 IBM introduced a new family of personal computers, the Personal System/2, and with it
a new operating system, **Operating System/2**.[^os2-ibm87] Byte called it "the operating system
jointly developed by Microsoft and IBM".[^os2-byte87] Its first version had no windows; the next,
IBM said, would bring the **Presentation Manager**, based on Microsoft's Windows and on the graphics
interface of IBM's 3270 systems, "about two-thirds Microsoft Windows and one-third
proprietary".[^os2-byte87]

OS/2 2.0 brought the **Workplace Shell**. Reviewing its
limited availability release in May 1992, Byte called it "Mac-like" and described its
"object-oriented, drag-and-drop features": "Everything is bound together with a clever drag-and-drop
metaphor", and "to delete something, you just drag it to the shredder".[^os2-byte92] The same review
reported that IBM believed the Workplace Shell would be the one part of 2.0 not covered by its joint
development agreements with Microsoft.[^os2-byte92]

IBM announced **OS/2 Warp 4** on 25 September 1996, a year after Windows 95, at $249, or $149 as an
upgrade.[^os2-warp4] It ran "OS/2, DOS and most Windows 3.x programs";[^os2-warp4] programs written
for Windows 95's Win32 interface had to be recompiled with IBM's Open32 to run on it.[^os2-byte96]
IBM called it the first PC operating system to include Sun's Java,[^os2-warp4] and Byte's review led
with its speech recognition, VoiceType.[^os2-byte96] The new look brought "3-D shadowed icons" and
the **WarpCenter**, a bar with the window list, the drives' free space
and a clock,[^os2-warp4][^os2-gui] and the settings notebooks gained coloured tabs.[^os2-gui]
OS/2, OS/2 Warp and Workplace Shell were trademarks of IBM.[^os2-tm]

```mockitdown pack="os2" chrome="none" appearance="both" height="480" title="OS/2 Warp 4: the WarpCenter, the desktop's objects and a folder"
Desktop() {
  VStack(alignment: .center, spacing: 14) {
    DesktopObject("OS/2 System", icon: "os2system")
    DesktopObject("Programs", icon: "programs")
  }
  .position(x: 44, y: 130)
  DesktopObject("Shredder", icon: "shredder")
  .position(x: 596, y: 440)
  Folder("Drives - Icon View") {
    IconView {
      FolderObject("Drive A", icon: "drive")
      FolderObject("Drive C", icon: "drive").selected()
      FolderObject("Drive D", icon: "drive")
    }
  }
  .focused()
  .frame(width: 360, height: 180)
  .position(x: 330, y: 220)
  WarpCenter {
    WarpButton()
    WindowList()
    WarpCenterButton(icon: "shutdown")
    DriveMonitor("C:(HPFS)", value: "302 MB")
    Spacer()
    WarpCenterClock()
  }
}
```

Drawn with the [OS/2 Warp 4 pack](../retro/os2.md): the WarpCenter along the top, the objects of
the desktop with the Shredder at the bottom right, and the Drives folder open with the focus.

## OPENSTEP and the purchase of NeXT

NeXT's own system, NeXTSTEP, had been drawn in four greys on the MegaPixel display of NeXT's
computers (see [Personal computers](personal-computers.md#nextstep)). Its last release was
**OPENSTEP 4.2 for Mach**, of 1997, in NeXT's words primarily a bug-fix release. Its release notes
cover OPENSTEP for Mach, OPENSTEP Enterprise and PDO, those of Project Builder OPENSTEP for Mach and
for Windows, and 4.2 added Windows 95 as a platform to deploy programs on.[^os-rn][^os-feb][^os-pb]
The notes were on NeXT's web site by January 1997,[^os-feb] and a dealer announced the release as
shipping in June, for Intel, Sun and NeXT's own black hardware, for which it was the last.[^os-jun]

On a colour display, OPENSTEP kept NeXTSTEP's grey windows, menus and controls; colour went into the
icons, the workspace behind the windows, pictures and documents. Its Application Kit named the
colours a program could ask for, from light grey, two thirds of white, to orange, purple and
brown.[^os-nscolor] Programmers built applications with Project Builder, whose main window combined
a browser of the project with a code editor.[^os-pb]

By then NeXT belonged to Apple. Apple announced on 20 December 1996 that it would buy NeXT for $400
million, that Steve Jobs would return, and that elements of NeXT's system would become part of the
Mac OS.[^apple-next] The release notes of 4.2 are copyright Apple Computer, 1997, and the disc kept by the
Computer History Museum is copyright Apple but still carries the NeXT logo.[^os-rn][^os-chm] What
followed was [Mac OS X](#mac-os-x-and-aqua), built on NeXT's system with a new interface.

```mockitdown pack="openstep" device="desktop" chrome="none" appearance="both" title="OPENSTEP 4.2: the File Viewer in colour and the Dock"
Workspace {
  Window("File Viewer") {
    PathView {
      FileIcon("/", icon: "computer")
      FileIcon("mara", icon: "home").selected()
    }
    ScrollView {
      VStack(alignment: .leading, spacing: 10) {
        HStack(spacing: 28) {
          FileIcon("Apps", icon: "folder")
          FileIcon("Mailboxes", icon: "folder")
          FileIcon("estuary.rtf", icon: "document")
        }
        HStack(spacing: 28) {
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
  .frame(width: 440, height: 330)
  .position(x: 270, y: 250)

  Dock {
    DockTile(icon: "Workspace")
    DockTile("Clock", icon: "Clock")
    DockTile("Mail", icon: "Mail")
    DockTile("Edit", icon: "Edit").variant(.idle)
    DockTile("Terminal", icon: "Terminal").variant(.idle)
    Spacer()
    DockTile("Recycler", icon: "Recycler")
  }
  .frame(height: 480)
  .position(x: 608, y: 240)
}
```

Drawn with the [OPENSTEP 4.2 pack](../retro/openstep.md): the File Viewer and the Dock in the greys
of NeXTSTEP, the icons, the NeXT logo and the workspace behind them in colour.

## Mac OS 8 and 9

In March 1994 Apple announced Copland, the system that was to give the Macintosh what it lacked:
protected memory and pre-emptive multitasking.[^mw-road] A retrospective by CNET says Copland was
Apple's answer to Microsoft's Chicago, which became Windows 95.[^cnet-osx] Its interface was first
shown in June 1995 and a test version went to developers that November, but its release slipped
year after year, and in August 1996, according to Macworld, Apple's chief technology officer Ellen
Hancock stopped it.[^mw-road]

Apple looked outside for a new foundation. Rumours at Macworld Expo in August 1996 had it joining Be,
the company of the next section;[^cnet-osx] on 20 December 1996 Apple announced instead that it would
buy NeXT, and that Steve Jobs, a founder of Apple who had left it, would return.[^apple-next] NeXT's system
became the base of Mac OS X; in the meantime the old Mac OS was improved year by year.[^apple-next][^mw-road]

Mac OS 8, announced on 22 July 1997, was in Apple's words the most significant release since 1984.
It brought a new **Platinum** appearance, a Finder that could copy files while a person went on
working, spring-loaded folders that open when a file is dragged over them, and contextual menus,
opened with the Control key.[^macos8] It went on sale on 26 July for $99.[^macos8][^macos8-sales]
Macworld noted that it shipped without the protected memory and new kernel planned for
Copland.[^mw-road]

Mac OS 8.5, which shipped on 17 October 1998, added Sherlock, a search tool.[^macos85] Apple's notes
for developers show what changed in the look: appearances could be switched, and themes made from
data files, though Mac OS 8.5 shipped with no theme files; and the system could smooth the edges of
large letters, on screens of 256 colours or more.[^tn1142] Mac OS 9 followed in October 1999 at
$99.[^macos9]

```mockitdown pack="macos9" device="screen" chrome="none" appearance="both" title="Mac OS 9: smooth fonts in the Appearance control panel"
Desktop {
  MenuBar {
    AppleMenu()
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Help")
    Spacer()
    Text("2:04 PM")
    ApplicationMenu("Appearance")
  }
  Finder("Macintosh HD", systemImage: "hardDisk") {
    InfoBar("6 items", "2.4 GB available")
    ScrollArea {
      Grid(columns: 3, spacing: 14) {
        Folder("Applications")
        Folder("Documents")
        Folder("System Folder")
        Folder("Utilities")
        Folder("Internet")
        Folder("Apple Extras")
      }
      .padding(8)
    }
  }
  .inactive()
  .frame(width: 360, height: 250)
  .position(x: 560, y: 170)
  ControlPanel("Appearance") {
    Tabs(selection: "Fonts") {
      Tab("Themes")
      Tab("Appearance")
      Tab("Fonts") {
        PopupMenu("Large System Font:", items: ["Charcoal", "Chicago"], selection: "Charcoal")
        PopupMenu("Small System Font:", items: ["Geneva"], selection: "Geneva")
        PopupMenu("Views Font:", items: ["Geneva"], selection: "Geneva")
        CheckBox("Smooth all fonts on screen", isOn: true)
        PopupMenu("Only at sizes of:", items: ["12 points and above"], selection: "12 points and above")
      }
      Tab("Desktop")
      Tab("Sound")
      Tab("Options")
    }
  }
  .frame(width: 520, height: 330)
  .position(x: 300, y: 360)
  Disk("Macintosh HD").position(x: 750, y: 52)
  TrashIcon().position(x: 750, y: 548)
}
```

Drawn with the [Mac OS 8–9 pack](../retro/macos9.md): the Appearance control panel open at its Fonts
panel, with Charcoal as the system font and smoothing of fonts on screen turned on, in front of a
Finder window that is not active.

## BeOS

Jean-Louis Gassée, who had run Apple's product division, founded Be in 1990, and the company made its
plans public in October 1995.[^be-company] Its system, the BeOS, was
designed for sound, video and computers with several processors: a program was split into many
threads that could run on any processor.[^be-company] Be licensed the system to makers of Macintosh
clones and, in January 1997, stopped making hardware of its own.[^be-company]

The BeOS looked like no other desktop. Each window's title sat in a tab, only as wide as the title,
and the tab of the active window was highlighted;[^bebook-window] the Deskbar in a corner of the
screen listed the running programs and held a shelf of small live views, such as a clock.[^bebook-deskbar]
On 28 March 2000 Be gave away BeOS 5 Personal Edition as a free download, and by 9 May reported a
million downloads.[^be-free][^beos5] It did not save the company: in August 2001 Be
agreed to sell its technology to Palm for $11 million in Palm shares.[^be-palm]

```mockitdown pack="beos" chrome="none" appearance="both" height="768" title="BeOS: window tabs and the Deskbar"
Desktop {
  DesktopIcon("Personal Edition", icon: "volume").position(x: 50, y: 34)
  DesktopIcon("home", icon: "home").position(x: 140, y: 34)
  DesktopIcon("Welcome to BeOS", icon: "netpositive").position(x: 240, y: 34)
  DesktopIcon("BeOS Cool Stuff", icon: "netpositive").position(x: 350, y: 34)
  DesktopIcon("Trash", icon: "trash").position(x: 450, y: 34)
  DesktopIcon("The World of Be", icon: "bookmark").position(x: 140, y: 104)
  DesktopIcon("Register BeOS 5", icon: "bookmark").position(x: 250, y: 104)
  TrackerWindow("Applications", subtitle: "12 items") {
    MenuBar { MenuTitle("File"); MenuTitle("Window") }
    TrackerIcon("BeMail", icon: "mail")
    TrackerIcon("Clock", icon: "clock")
    TrackerIcon("MediaPlayer", icon: "mediaplayer")
    TrackerIcon("NetPositive", icon: "netpositive")
    TrackerIcon("People", icon: "people")
    TrackerIcon("Pulse", icon: "pulse")
    TrackerIcon("StyledEdit", icon: "styled-edit")
    TrackerIcon("Terminal", icon: "terminal")
  }
  .frame(width: 420, height: 230)
  .position(x: 690, y: 250)
  TrackerWindow("home", subtitle: "7 items") {
    MenuBar { MenuTitle("File"); MenuTitle("Window"); MenuTitle("Attributes") }
    Table {
      TableColumn("Name"); TableColumn("Size"); TableColumn("Modified")
      TableRow { Label("config", systemImage: "folder"); Text("-"); Text("Fri, Mar 24 2000, 07:15 PM") }
      TableRow { Label("mail", systemImage: "folder"); Text("-"); Text("Sat, Mar 25 2000, 10:02 AM") }
      TableRow { Label("people", systemImage: "folder"); Text("-"); Text("Sat, Mar 25 2000, 10:04 AM") }
      TableRow { Label("queries", systemImage: "folder"); Text("-"); Text("Mon, Mar 27 2000, 09:30 AM") }
      TableRow { Label("Desktop", systemImage: "folder"); Text("-"); Text("Mon, Mar 27 2000, 09:31 AM") }
      TableRow { Label("Notes", systemImage: "doc"); Text("2 K"); Text("Tue, Mar 28 2000, 04:12 PM") }.selected()
      TableRow { Label("Budget", systemImage: "doc"); Text("6 K"); Text("Wed, Mar 29 2000, 11:47 AM") }
    }
  }
  .focused()
  .frame(width: 480, height: 250)
  .position(x: 330, y: 420)
  Deskbar {
    BeMenu()
    DeskbarTray { Icon("mail"); DeskbarClock("7:17 PM") }
    DeskbarItem("Tracker", icon: "tracker")
  }
}
```

Drawn with the [BeOS pack](../retro/beos.md): two Tracker windows, the one with the focus showing its
yellow tab, and the Deskbar at the top right listing the running programs.

## Mac OS X and Aqua

On 5 January 2000, at Macworld Expo, Apple showed Mac OS X and its new interface, **Aqua**: the Dock,
a strip of icons for programs and documents, and, in Apple's words, buttons, scroll bars and windows
that were luminous and semi-transparent.[^aqua-2000] Beneath it was Quartz, a new drawing system based
on PDF, with anti-aliasing and compositing built in; Apple called that a first for any operating
system.[^aqua-2000]

TidBITS, reporting from the show, described what was new to a Macintosh user: white with fine
horizontal lines instead of grey, soft shadows under windows and menus, the close, minimise and zoom
buttons as round red, yellow and green lights at the left of the title bar, and dialogs attached to
their document's title bar rather than floating free, which Apple called sheets.[^tidbits-aqua]
Mac OS X 10.0 went on sale on 24 March 2001 at $129.[^osx-ship][^osx-stores]

```mockitdown pack="aqua" device="screen" chrome="none" appearance="both" title="Mac OS X: a translucent menu and the Dock"
Desktop {
  MenuBar {
    AppleMenu(open: true) {
      MenuItem("About This Mac")
      MenuItem("Get Mac OS X Software…")
      Divider()
      MenuItem("System Preferences…")
      MenuItem("Dock") {
        MenuItem("Turn Hiding On")
      }
      MenuItem("Location") {
        MenuItem("Automatic")
      }
      Divider()
      MenuItem("Recent Items") {
        MenuItem("TextEdit")
      }
      Divider()
      MenuItem("Force Quit…", shortcut: "⌥⌘⎋")
      Divider()
      MenuItem("Sleep")
      MenuItem("Restart…")
      MenuItem("Shut Down…")
      Divider()
      MenuItem("Log Out…", shortcut: "⇧⌘Q")
    }
    AppMenu("Finder")
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("View")
    MenuTitle("Go")
    MenuTitle("Window")
    MenuTitle("Help")
    Spacer()
    MenuExtra(icon: "sound")
    MenuExtra(icon: "airport")
    MenuExtra(icon: "battery")
    Text("Tue 9:41 AM")
  }
  DiskIcon("Macintosh HD").position(x: 972, y: 64)
  Window("Macintosh HD", systemImage: "hardDisk") {
    Toolbar {
      ToolbarButton("Back", icon: "goBack")
      VStack(spacing: 2) {
        SegmentedControl(items: [["icon": "iconView"], ["icon": "listView"], ["icon": "columnView"]], selection: 0)
        Text("View").font(.caption)
      }
      Divider()
      ToolbarButton("Computer", icon: "computer")
      ToolbarButton("Home", icon: "home")
      ToolbarButton("Favorites", icon: "favorites")
      ToolbarButton("Applications", icon: "applications")
      Spacer()
    }
    InfoBar("7 items", "3.2 GB available")
    ScrollView {
      VStack(alignment: .leading, spacing: 18) {
        HStack(spacing: 34) {
          FolderIcon("Applications", icon: "applications")
          FolderIcon("Applications (Mac OS 9)")
          FolderIcon("Documents")
          FolderIcon("Library")
        }
        HStack(spacing: 34) {
          FolderIcon("System")
          FolderIcon("System Folder")
          FolderIcon("Users")
        }
      }
      .padding(.horizontal, 26)
      .padding(.vertical, 16)
    }
  }
  .frame(width: 560, height: 380)
  .position(x: 470, y: 290)
  Dock {
    DockItem("Finder", icon: "finder").running()
    DockItem("Mail", icon: "mail")
    DockItem("iChat", icon: "ichat")
    DockItem("Safari", icon: "safari")
    DockItem("iTunes", icon: "itunes")
    DockItem("iPhoto", icon: "iphoto")
    DockItem("iCal", icon: "ical")
    DockItem("QuickTime Player", icon: "quickTime")
    DockItem("Sherlock", icon: "sherlock")
    DockItem("System Preferences", icon: "systemPreferences")
    DockSeparator()
    DockItem("Documents", icon: "folder")
    DockItem("Trash", icon: "trash")
  }
  .position(x: 512, y: 735.5)
}
```

Drawn with the [Mac OS X Aqua pack](../retro/aqua.md): the Apple menu open over a Finder window,
translucent so that the window shows through, and the Dock along the bottom of the screen.

## Windows XP

Windows XP, released on 25 October 2001, brought what Microsoft called the solid foundation of
Windows 2000, its system for businesses, to home computers, and was "the new Windows with a new
look", as its maker put it.[^xp][^xp-ready] The
new look came from **visual styles**: Microsoft's guide for programmers said that windows and controls
could now be given colours, textures and shapes by a style rather than by each program.[^xp-styles]
Themes themselves were older; Microsoft dates them from Microsoft Plus! for Windows 95, as sets of
wallpaper, pointers, fonts, sounds and icons.[^ms-themes]

Windows XP also came with **ClearType**, Microsoft's way of smoothing letters on flat screens.[^cleartype]
Each pixel of a flat screen is made of three thin stripes, red, green and blue, and ClearType draws
the edges of letters on the stripes, finer than a whole pixel.[^cleartype-how] Microsoft's ClearType
page said its first product had been Microsoft Reader on the Pocket PC.[^cleartype]

```mockitdown pack="winxp" chrome="none" appearance="both" height="600" title="Windows XP: Luna and the start menu"
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 758, y: 534)
    Window("My Computer", systemImage: "my.computer") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Favorites")
        MenuBarItem("Tools")
        MenuBarItem("Help")
        Spacer()
        Throbber()
      }
      ToolBar {
        BackButton()
        ForwardButton()
        UpButton()
        Divider()
        ToolBarButton("Search", systemImage: "search")
        ToolBarButton("Folders", systemImage: "folders")
        Divider()
        ToolBarButton(systemImage: "views")
      }
      HStack(spacing: 4) {
        AddressBar("My Computer", systemImage: "my.computer")
        GoButton()
      }
      HStack(spacing: 0) {
        TaskPane {
          TaskPaneSection("System Tasks") {
            TaskLink("View system information", systemImage: "system.info")
            TaskLink("Add or remove programs", systemImage: "add.remove")
            TaskLink("Change a setting", systemImage: "change.setting")
          }
          TaskPaneSection("Other Places") {
            TaskLink("My Network Places", systemImage: "network")
            TaskLink("My Documents", systemImage: "my.documents")
            TaskLink("Shared Documents", systemImage: "shared.documents")
            TaskLink("Control Panel", systemImage: "control.panel")
          }
          TaskPaneSection("Details") {
            Text("**My Computer**")
            Text("System Folder")
          }
        }
        .frame(width: 168)
        .frame(maxHeight: .infinity)
        VStack(alignment: .leading, spacing: 4) {
          GroupHeader("Files Stored on This Computer")
          IconView {
            FileIcon("Shared Documents", systemImage: "shared.documents").variant(.tiles)
            FileIcon("Nathan's Documents", systemImage: "folder").variant(.tiles)
          }
          GroupHeader("Hard Disk Drives")
          IconView {
            FileIcon("Local Disk (C:)", systemImage: "drive").variant(.tiles)
          }
          GroupHeader("Devices with Removable Storage")
          IconView {
            FileIcon("3½ Floppy (A:)", systemImage: "floppy").variant(.tiles)
            FileIcon("CD Drive (D:)", systemImage: "cdrom").variant(.tiles)
          }
          Spacer()
        }
        .padding(8)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .variant(.inactive)
    .frame(width: 414, height: 496)
    .position(x: 590, y: 254)
    StartMenu("Nathan", systemImage: "user.picture") {
      StartMenuPrograms {
        StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet")
        StartMenuItem("E-mail", subtitle: "Outlook Express", systemImage: "email")
        Divider()
        StartMenuItem("Windows Media Player", systemImage: "media.player")
        StartMenuItem("Paint", systemImage: "paint")
        StartMenuItem("Notepad", systemImage: "notepad")
        StartMenuItem("Calculator", systemImage: "calculator")
        StartMenuItem("Command Prompt", systemImage: "command.prompt")
        Spacer()
        AllProgramsButton().selected()
      }
      StartMenuPlaces {
        StartMenuItem("My Documents", systemImage: "my.documents")
        StartMenuItem("My Pictures", systemImage: "my.pictures")
        StartMenuItem("My Music", systemImage: "my.music")
        StartMenuItem("My Computer", systemImage: "my.computer")
        Divider()
        StartMenuItem("Control Panel", systemImage: "control.panel")
        StartMenuItem("Printers and Faxes", systemImage: "printers.faxes")
        Divider()
        StartMenuItem("Help and Support", systemImage: "help")
        StartMenuItem("Search", systemImage: "search")
        StartMenuItem("Run...", systemImage: "run")
      }
    } actions: {
      LogOffButton()
      TurnOffButton()
    }
    .frame(width: 380, height: 476)
    .position(x: 190, y: 332)
    CascadeMenu {
      MenuItem("Windows Catalog", systemImage: "windows.catalog")
      MenuItem("Windows Update", systemImage: "windows.update")
      Divider()
      MenuItem("Accessories", systemImage: "programs") { MenuItem("Calculator", systemImage: "calculator") }
      MenuItem("Games", systemImage: "programs") { MenuItem("Solitaire") }
      MenuItem("Startup", systemImage: "programs") { MenuItem("(Empty)") }
      MenuItem("Internet Explorer", systemImage: "internet")
      MenuItem("Outlook Express", systemImage: "outlook.express")
      MenuItem("Remote Assistance", systemImage: "help")
      MenuItem("Windows Media Player", systemImage: "media.player")
      MenuItem("Windows Messenger", systemImage: "messenger")
    }
    .frame(width: 214)
    .position(x: 297, y: 400)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton().selected()
    TaskbarButton("My Computer", systemImage: "my.computer")
    NotificationArea {
      TrayIcon("volume")
      TrayIcon("security")
      Clock("10:35 AM")
    }
  }
}
```

Drawn with the [Windows XP pack](../retro/winxp.md): the Luna style, with its blue taskbar and green
start button, and the start menu open in its two columns, with All Programs at the bottom.

## QNX and Photon

QNX Software Systems, founded in 1980 and based in Ottawa, made **real-time** operating systems built
round a **microkernel**: the parts of the system talk to one another through the kernel's messages,
and "the performance of the whole OS rests on this message-based IPC".[^qnx-621][^qnx-photon-arch]
Its windowing system, the **Photon microGUI**, was built the same way: a graphical "microkernel"
process "with a team of cooperating processes around it", the window manager among them and
"entirely optional", so that an embedded device could leave out what it did not
need.[^qnx-photon-arch] In 1999 QNX offered a demo of its system on a single 1.44 MB **floppy**
disk, with which one could surf the web and serve web pages.[^qnx-demo]

On a desktop computer the same pieces made a whole desktop. QNX Momentics 6.2.1 was shipping from
18 February 2003; the release was about tools for embedded developers, and it gave Photon an
interface for multilayer graphics.[^qnx-621] On the screen, pwm, the Photon window manager, drew the
window frames, the shelf of programs ran down the right edge and the taskbar with its Launch menu
along the bottom.[^qnx-gbg] QNX and Photon microGUI are now trademarks of BlackBerry
Limited.[^qnx-tm]

```mockitdown pack="qnx-photon" chrome="none" appearance="both" height="768" title="QNX 6.2.1: the shelf, the taskbar and pwm's windows"
Desktop() {
  Window("ttyp0: sh") {
    PtTerminal("# pidin -f an | head -5\n   pid name\n     1 procnto\n     2 slogger\n     4 io-net\n# ")
  }
  .focused()
  .frame(width: 470, height: 200)
  .position(x: 420, y: 300)
  Shelf {
    ShelfSection("Applications") {
      ShelfItem("Help", icon: "helpviewer")
      ShelfItem("File Manager", icon: "filemanager")
      ShelfItem("Terminal", icon: "terminal")
      ShelfItem("Voyager", icon: "voyager")
    }
    ShelfSection("Utilities") {
      ShelfItem("Calculator", icon: "calculator")
    }
    .variant(.collapsed)
  }
  Taskbar {
    LaunchMenu()
    TaskButton("ttyp0: sh", icon: "terminal").selected()
    Spacer()
    TaskbarClock("Wed-19 10:42AM")
  }
}
```

Drawn with the [QNX Photon pack](../retro/qnx-photon.md): a terminal with the focus, its title bar
blue, the shelf at the right and the taskbar along the bottom.

## Windows Vista

Windows Vista reached shops on 30 January 2007.[^vista] Its **Aero** look had window frames of
translucent glass, which Microsoft described as glass with reflections and smooth
animations.[^vista-aero] Aero needed a graphics card able to provide it and one of the higher
editions; Microsoft recommended 1 gigabyte of memory and 128 megabytes of graphics memory for them,
and the basic edition drew the plainer look.[^vista-req][^vista-aero]

The reason is in how Vista drew. Its Desktop Window Manager no longer let windows draw straight onto
the screen: each window drew into a surface in the graphics card's memory, and the manager put these
together into the picture on the screen, which allowed the glass frames, animated transitions and
Windows Flip 3D, a way of choosing among the open windows.[^dwm]

```mockitdown pack="vista" chrome="none" appearance="both" height="768" title="Windows Vista: glass frames"
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 40, y: 42)
    Window("Pictures", systemImage: "pictures") {
      NavigationBar {
        BackButton()
        ForwardButton()
        BreadcrumbBar(["Nathan", "Pictures"])
        RefreshButton()
        SearchBox()
      }
      CommandBar {
        CommandButton("Organize", systemImage: "organize", dropdown: true)
        CommandButton("Views", systemImage: "views", dropdown: true)
        CommandButton("Slide Show", systemImage: "slide.show")
      }
      HStack(spacing: 0) {
        NavigationPane("Favorite Links") {
          FavoriteLink("Documents", systemImage: "documents")
          FavoriteLink("Pictures", systemImage: "pictures").selected()
          FavoriteLink("Music", systemImage: "music")
        }
        IconView {
          Thumbnail("Harbor at dawn").variant(.sea)
          Thumbnail("Maple walk").variant(.autumn)
          Thumbnail("Garden").variant(.flower)
          Thumbnail("Ridge trail").variant(.hills)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .variant(.inactive)
    .frame(width: 520, height: 360)
    .position(x: 370, y: 214)
    MediaPlayer("Windows Media Player") {
      PlayerTabs {
        PlayerTab("Now Playing")
        PlayerTab("Library").selected()
        PlayerTab("Rip")
        PlayerTab("Burn")
      }
      HStack(spacing: 0) {
        Thumbnail().variant(.hills).frame(width: 96)
        VStack(alignment: .leading, spacing: 2) {
          Text("**Harbour Lights**")
          Text("The Lanterns")
          Text("Northern Road")
          Spacer()
        }
        .padding(8)
        Spacer()
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      SeekBar(value: 35, in: 0...100)
      TransportBar {
        TransportButton(systemImage: "stop")
        TransportButton(systemImage: "previous")
        TransportButton(systemImage: "pause").variant(.large)
        TransportButton(systemImage: "next")
        TransportButton(systemImage: "mute")
      }
    }
    .variant(.inactive)
    .frame(width: 420, height: 284)
    .position(x: 650, y: 178)
    Window("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery") {
      NavigationBar {
        BackButton()
        ForwardButton()
        Spacer()
        SearchBox()
      }
      CommandBar {
        CommandButton("File", dropdown: true)
        CommandButton("Fix", systemImage: "fix")
        CommandButton("Info", systemImage: "info")
        CommandButton("Print", systemImage: "printer", dropdown: true)
        CommandButton("E-mail", systemImage: "email")
      }
      HStack(spacing: 0) {
        TreeView {
          TreeViewItem("All Pictures and Videos", systemImage: "photo.gallery", expanded: true) {
            TreeViewItem("Pictures", systemImage: "photo").selected()
            TreeViewItem("Videos", systemImage: "video")
          }
          TreeViewItem("Tags", systemImage: "tag")
          TreeViewItem("Date Taken", systemImage: "date.taken")
        }
        .frame(width: 160)
        .frame(maxHeight: .infinity)
        VStack(alignment: .leading, spacing: 6) {
          GroupHeader("2007 - 4 items")
          IconView {
            Thumbnail("Lighthouse").variant(.sea)
            Thumbnail("Dunes").variant(.desert)
            Thumbnail("First snow").variant(.winter)
            Thumbnail("Tulips").variant(.flower)
          }
          Spacer()
        }
        .padding(8)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      TransportBar {
        TransportButton(systemImage: "zoom")
        TransportButton(systemImage: "previous")
        TransportButton(systemImage: "slide.show").variant(.large)
        TransportButton(systemImage: "next")
        TransportButton(systemImage: "rotate.left")
        TransportButton(systemImage: "rotate.right")
        TransportButton(systemImage: "delete.item")
      }
    }
    .frame(width: 580, height: 410)
    .position(x: 420, y: 526)
    GadgetSidebar {
      ClockGadget("")
      SlideShowGadget {
        Thumbnail().variant(.flower)
      }
      FeedGadget("View headlines")
      Spacer()
    }
    .frame(width: 150, height: 738)
    .position(x: 949, y: 369)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartOrb()
    QuickLaunch {
      IconButton("show.desktop")
      IconButton("switch.windows")
    }
    TaskbarButton("Pictures", systemImage: "pictures")
    TaskbarButton("Media Player", systemImage: "media.player")
    TaskbarButton("Photo Gallery", systemImage: "photo.gallery").selected()
    NotificationArea {
      TrayIcon("wifi")
      TrayIcon("volume")
      TrayIcon("security")
      Clock("3:14 PM")
    }
  }
}
```

Drawn with the [Windows Vista pack](../retro/vista.md): three overlapping windows with glass frames,
a photo gallery, a media player and a folder of pictures, over the desktop.

## KDE and GNOME

Linux and other free versions of Unix had window managers but no desktop to compare with Windows or
CDE. On 14 October 1996 Matthias Ettrich proposed one, the Kool Desktop Environment, KDE, built with
the Qt toolkit of the company Troll Tech, free for the writing of free software.[^kde-announce]
KDE 1.0 was released on 12 July 1998.[^kde1]

In August 1997 Miguel de Icaza announced the GNOME project, to build a desktop like CDE and KDE "based entirely on free software", with the GTK toolkit.[^gnome-1997]
GNOME 1.0 was released in March 1999, offering its programmers an anti-aliased drawing
canvas.[^gnome1] In September 2000 Trolltech announced that Qt for Unix would also be available
under the GNU General Public License.[^qt-gpl] Neither early desktop has a pack, so they are not drawn here.

## Drawing moves to the graphics card

In the older systems on this page each program drew its windows straight onto the screen.[^dwm]
When a window moved, the programs behind it had to draw again whatever it had uncovered, and nothing
could be partly see-through, because nothing was kept of what lay behind a window. Compositing keeps a picture of every window, so that a shadow, a translucent menu or a
window shrinking into the Dock is a matter of mixing pictures.[^aqua-2000][^dwm]

Mixing pictures many times a second takes memory and arithmetic, and graphics cards, built for
three-dimensional games, were very good at both. Mac OS X composited from its first version;[^aqua-2000]
with Mac OS X 10.2 in August 2002 Apple's Quartz Extreme handed the work to the graphics card, given an
NVIDIA GeForce2 MX or later or an ATI Radeon, with at least 16 megabytes of memory on the
card.[^jaguar] Exposé, in Mac OS X 10.3 of October 2003, drew on Quartz to spread every open window
across the screen at once.[^panther] On Linux, Compiz used OpenGL, the standard way to program graphics cards, for the
same purpose, and among its plugins was one that turned the workspaces into a cube; in early 2006 it
ran only on the Xgl server.[^compiz] Windows followed with Vista.[^dwm]

## Which came first

Claims that a system was "the first" are common in this story, and most need a qualification:

- **Themes**: Microsoft dates themes from Microsoft Plus! for Windows 95;[^ms-themes] Mac OS 8.5 of
  1998 could switch appearances but shipped with no theme files,[^tn1142] and Windows XP of 2001 let
  a style change the shapes of windows and controls.[^xp-styles] This page found no source that
  names the first desktop with themes.
- **Smooth letters across the system**: Mac OS 8.5 smoothed large letters in 1998;[^tn1142] GNOME
  1.0 offered an anti-aliased canvas to its programs in 1999;[^gnome1] Apple called Quartz's
  anti-aliasing and compositing a first for any operating system when it showed Mac OS X in
  2000;[^aqua-2000] Windows XP brought ClearType in 2001.[^cleartype] Each did something different,
  and no source found here compares them.
- **The desktop drawn by the graphics card**: Quartz Extreme in 2002 came before Compiz, in 2006, and
  Windows Vista, in 2007.[^jaguar][^compiz][^dwm] This page found no source that settles whether an
  earlier system did it first.

## Where the sources differ

**Microsoft Bob's first day.** Microsoft's support lifecycle gives 10 March 1995 for Bob
1.0;[^bob-life] McCracken writes that it reached stores on 31 March 1995;[^bob-pcw] the New York Times
of January 1995 expected it no earlier than the end of March.[^bob-nyt] The menu, this page and the
overview give 1995.

**CDE.** The first release of its specification was announced in June 1993;[^cose] The Open Group
says CDE was introduced in 1995, and announced CDE 2.1, which brought the style guides of CDE and Motif
together, in 1997.[^cde] The menu, this page and the overview follow The Open Group's 1995.

**BeOS.** Be made its plans public in October 1995 and released BeOS 5, the version the
[BeOS pack](../retro/beos.md) imitates, in March 2000.[^be-company][^be-free] The menu gives 1995,
the year the system first appeared, as it does for the other packs, and the pack page names the
version.

**The price of NeXT.** Apple's announcement of December 1996 gives $400 million;[^apple-next] CNET's
retrospective of 2001 says $425 million.[^cnet-osx] This page follows Apple.

**Mac OS 8's first day.** Apple gives 26 July 1997;[^macos8-sales] Macworld's timeline of 2000 puts
it in August.[^mw-road] This page follows Apple.

**Copland's end.** Macworld puts it in August 1996;[^mw-road] CNET says late 1996.[^cnet-osx]

Some figures often repeated about this era are left out because no maker's document gives them: what
Microsoft spent to launch Windows 95, and what Be asked Apple for.

## Sources

Each source was opened, and the fact it supports checked, on the date given.

[^bob-life]: "Obsolete Products", Microsoft Support Lifecycle: "Microsoft Bob 1.0 Standard Edition", general availability 3/10/1995; 1.0a 8/30/1995; the Bob Plus Pack 9/12/1995. Internet Archive copy. <https://web.archive.org/web/20050814234847/http://support.microsoft.com/gp/lifeobsoleteproducts> (checked 2026-12-20).
[^bob-pcw]: Harry McCracken, "The Bob Chronicles", PC World, 31 March 2010: Gates at CES on 7 January 1995 and the "social interface"; Publisher's wizards, Nass and Reeves, Melinda French named to head the work; in stores on 31 March 1995 at $99, a 486 required; the guides, Rover the default, in the bottom right corner; "Bob died just one year later"; the Office Assistant from Office 97 through Office 2003; the patent, "the first of many patents the company would seek for animated helpers"; Times New Roman in the balloons and Comic Sans. A retrospective. Internet Archive copy. <https://web.archive.org/web/20180602125205/http://www.pcworld.com/article/193006/the_bob_chronicles.html> (checked 2026-12-20).
[^bob-nyt]: Stephen Manes, "Bob: Your New Best Friend's Personality Quirks", The New York Times, 17 January 1995: not on the shelves before the end of March; eight programs; a dozen guides speaking through dialogue balloons; the "social interface"; 8 megabytes of memory and more than 30 megabytes of disk; OK and Cancel reversed; no manuals. Internet Archive copy. <https://web.archive.org/web/20170503061251/http://www.nytimes.com/1995/01/17/science/personal-computers-bob-your-new-best-friend-s-personality-quirks.html> (checked 2026-12-20).
[^bob-toasty]: Nathan Lineback, "Microsoft Bob", Toasty Tech GUI Gallery, pages 1 to 5: made "to replace the desktop of Windows 3.1 and 95"; possible reasons it flopped; the knocker; the F1 key; "The Office Assistance included with Office 97 appear to be directly evolved from the Bob Guides"; Rover in Windows XP. Internet Archive copies. <https://web.archive.org/web/20241231012524/http://toastytech.com/guis/bob.html>, <https://web.archive.org/web/20241231012541/http://toastytech.com/guis/bob2.html>, <https://web.archive.org/web/20241231012541/http://toastytech.com/guis/bob4.html>, <https://web.archive.org/web/20241231012541/http://toastytech.com/guis/bob5.html> (checked 2026-12-20).
[^win95]: "Looking back: the 25th anniversary of Windows 95", Windows Insider Blog, Microsoft, 24 August 2020: Windows 95 released on 24 August 1995, with the Start menu and the taskbar. A retrospective. <https://blogs.windows.com/windows-insider/2020/08/24/looking-back-the-25th-anniversary-of-windows-95/> (checked 2026-12-16).
[^win95-news]: "Launch of Windows 95", Microsoft Stories, Microsoft: the Start button and task bar, the recycle bin and desktop shortcuts, long file names and plug and play; 7 million copies sold in its first five weeks. A retrospective. <https://news.microsoft.com/announcement/launch-of-windows-95/> (checked 2026-12-16).
[^macos8-sales]: "Mac OS 8 Sales Exceed Expectations", press release, Apple, 8 August 1997: more than 1.2 million copies sold since its retail introduction on 26 July. Internet Archive copy. <https://web.archive.org/web/20090423083234/http://www.apple.com/ca/press/1997/08/MacOS8Sales.html> (checked 2026-12-16).
[^ms-themes]: "Visual Styles Overview", Microsoft Learn: themes introduced in Microsoft Plus! for Windows 95, a collection of settings including wallpaper, cursors, fonts, sounds and icons. <https://learn.microsoft.com/en-us/windows/win32/controls/visual-styles-overview> (checked 2026-12-16).
[^tn1142]: "Mac OS 8.5", Technical Note TN1142, Apple Developer Connection: Appearance Manager 1.1 with switchable visual appearances and data-driven appearances, no appearance files included with Mac OS 8.5; folders for theme files; anti-aliased text in QuickDraw Text at 8-bit depth or more, for outline fonts above a minimum size. Internet Archive copy. <https://web.archive.org/web/20010803114756/http://developer.apple.com/technotes/tn/tn1142.html> (checked 2026-12-16).
[^aqua-2000]: "Apple Unveils Mac OS X", Apple Newsroom, 5 January 2000: shown at Macworld Expo; Aqua with the Dock and luminous, semi-transparent buttons, scroll bars and windows; Quartz based on PDF with anti-aliasing and compositing, "a first for any operating system". <https://www.apple.com/newsroom/2000/01/05Apple-Unveils-Mac-OS-X/> (checked 2026-12-16).
[^mw-road]: Macworld Staff, "The Long and Winding Road", Macworld, September 2000: a timeline; Copland announced in March 1994, its interface first shown in June 1995, a beta to 50 developers in November 1995, stopped by Ellen Hancock in August 1996; Mac OS 8 shipping in August 1997 without the protected memory and microkernel planned for Copland. A retrospective. Internet Archive copy. <https://web.archive.org/web/20080510210554/http://www.macworld.com/article/14568/2000/09/buzzwindingroad.html> (checked 2026-12-16).
[^apple-next]: "Apple Computer, Inc. Agrees to Acquire NeXT Software Inc.", press release, Apple, 20 December 1996: a friendly acquisition for $400 million; Steve Jobs returns to Apple; elements of NEXTSTEP to become part of the Mac OS. Internet Archive copy. <https://web.archive.org/web/19990116225648/http://product.info.apple.com/pr/press.releases/1997/q1/961220.pr.rel.next.html> (checked 2026-12-16).
[^xp-ready]: "Windows XP to Take the PC to New Heights", Microsoft, 24 August 2001: "the new Windows with a new look"; Home Edition for homes and Professional for businesses. <https://news.microsoft.com/source/2001/08/24/windows-xp-to-take-the-pc-to-new-heights/> (checked 2026-12-16).
[^indy]: Simon Rockman, "Silicon Graphics Indy", Personal Computer World, September 1993: a review of a prototype; £4,350 for the entry model; Indigo Magic, a new front end based on X Windows, with drag and drop, drop pockets and a shelf; desktops customised and saved as an icon; at first only on the Indy; the IndyCam as standard. Copy kept by Ian Mapleson, Internet Archive copy. <https://web.archive.org/web/20050404163148/http://futuretech.blinkenlights.nl/pcw9-93indy.html> (checked 2026-12-16).
[^kb-win95]: "Windows 95 Installation Requirements", Microsoft Knowledge Base Q138349: a 386DX or higher (486 recommended) and 4 MB of memory (8 MB recommended). Copy of the MSDN library. <https://techshelps.github.io/MSDN/KB/Source/win95x/q138349.htm> (checked 2026-12-16).
[^chen-start]: Raymond Chen, "Why do you have to click the Start button to shut down?", The Old New Thing, Microsoft, 22 July 2003: three buttons, System, Find and Help, before the Start button; in usability tests people did not know what to do, so the System button was labelled Start. <https://devblogs.microsoft.com/oldnewthing/20030722-00/?p=43083> (checked 2026-12-16).
[^nt4]: "Microsoft Announces the Release of Windows NT Workstation 4.0", Microsoft, 31 July 1996: the power of Windows NT with the Windows 95 user interface, including the Start button and the Taskbar. <https://news.microsoft.com/1996/07/31/microsoft-announces-the-release-of-windows-nt-workstation-4-0/> (checked 2026-12-16).
[^cose]: "COSE Update FYI": press release of Hewlett-Packard, IBM, SunSoft and UNIX System Laboratories, 30 June 1993: first release of the common desktop environment specification, submitted to X/Open; built from HP VUE, IBM CUA and Workplace Shell, OSF Motif, SunSoft ToolTalk and DeskSet, and the USL desktop manager; a front panel and drag and drop. Kept by BUBL, Internet Archive copy. <https://web.archive.org/web/20110517235056/http://bubl.ac.uk/ARCHIVE/subject/computing/misc/coseup6.htm> (checked 2026-12-16).
[^cde]: "CDE 2.1", press release, The Open Group, 5 February 1997: CDE 2.1 incorporates Motif 2.0 and the style guides of CDE and Motif converge; a source licence at $40,000; CDE introduced in 1995, developed by Hewlett-Packard, IBM, Novell and SunSoft. Internet Archive copy. <https://web.archive.org/web/20160304054210/http://www.opengroup.org/desktop/Press_Releases/cde2.1ga.htm> (checked 2026-12-16).
[^kde-announce]: Matthias Ettrich, "New Project: Kool Desktop Environment (KDE)", 14 October 1996, kept by KDE: a free desktop for Unix built with Qt, free for free software; Motif completed with CDE "but too late". <https://kde.org/announcements/announcement/> (checked 2026-12-16).
[^os2-ibm87]: "IBM Archives: 1987", IBM: the Personal System/2 introduced; "IBM introduces a new operating system - IBM Operating System/2 (OS/2)". Internet Archive copy. <https://web.archive.org/web/20081015200503/http://www-03.ibm.com/ibm/history/history/year_1987.html> (checked 2026-12-19).
[^os2-byte87]: Byte, June 1987: the editorial "Liberation and Fragmentation", p. 5, "OS/2, the operating system jointly developed by Microsoft and IBM"; the report on the Personal System/2, p. 112: Standard Edition 1.0 without graphics or windows, Standard Edition 1.1 with the Presentation Manager, "based on Microsoft's Windows and on the Graphical Data Display Manager (GDDM)", "about two-thirds Microsoft Windows and one-third proprietary". Internet Archive. <https://archive.org/details/byte-magazine-1987-06> (checked 2026-12-19).
[^os2-byte92]: Douglas A. Hamilton, "OS/2 2.0 Goes Down to the Wire", Byte, May 1992, pp. 301–302, on the Limited Availability release: "The new Mac-like Workplace Shell (WPS)", its "object-oriented, drag-and-drop features", "Everything is bound together with a clever drag-and-drop metaphor", "you just drag it to the shredder"; "according to one report", the WPS not covered by IBM's joint development agreements with Microsoft. Internet Archive. <https://archive.org/details/byte-magazine-1992-05> (checked 2026-12-19).
[^os2-warp4]: "IBM announces availability of OS/2 Warp 4", press release, IBM, San Francisco, 25 September 1996: $249, $149 to upgrade; "OS/2, DOS and most Windows 3.x programs"; "the first PC operating system solution to incorporate Sun Microsystems' Java technology"; "3-D shadowed icons" and the WarpCenter. Internet Archive copy. <https://web.archive.org/web/19961225074444/http://www.software.ibm.com:80/os/warp/html2/announce.htm> (checked 2026-12-19).
[^os2-byte96]: Barry Nance, "You Talk, Warp Listens", Byte, September 1996: VoiceType; Open32, which "emulates much of the Win32 API so programs written for Windows can be recompiled and run on Warp". IBM's reprint, Internet Archive copy. <https://web.archive.org/web/19961225144831/http://www.software.ibm.com:80/os/warp/byte/warp.htm> (checked 2026-12-19).
[^os2-gui]: "OS/2 Warp 4 / Interface", IBM: the WarpCenter, its task list, its indicators of disk space and its clock; "customizable colored tabs in a newly-designed settings folder". Internet Archive copy. <https://web.archive.org/web/19961225144616/http://www.software.ibm.com:80/os/warp/html2/gui.htm> (checked 2026-12-19).
[^os2-tm]: "IBM copyright and trademark information", IBM, 2008: OS/2, OS/2 WARP and Workplace Shell among IBM's registered trademarks. Internet Archive copy. <https://web.archive.org/web/20080528150623/http://www.ibm.com/legal/copytrade.shtml> (checked 2026-12-19).
[^cnet-osx]: Stephen Shankland, "Mac's new OS: Seven years in the making", CNET, 21 March 2001: Copland's roots in 1994 against Microsoft's Chicago; rumours of a link with Be at Macworld Expo in August 1996; Next bought in a $425 million deal; Copland cancelled late in 1996. A retrospective. <https://www.cnet.com/news/macs-new-os-seven-years-in-the-making/> (checked 2026-12-16).
[^macos8]: "Apple Introduces Mac OS 8", press release, Apple, 22 July 1997: the most significant Macintosh operating system release since 1984; a new, platinum appearance; a multi-threaded Finder; spring-loaded folders, pop-up windows and contextual menus; available on 26 July at $99. Internet Archive copy. <https://web.archive.org/web/19990117000706/http://product.info.apple.com/pr/press.releases/1997/q4/970722.pr.rel.macos8.html> (checked 2026-12-16).
[^macos85]: "Apple Introduces Mac OS 8.5", press release, Apple, 14 October 1998: Sherlock; ships on Saturday, 17 October. Internet Archive copy. <https://web.archive.org/web/19991117104132/http://www.apple.com:80/pr/library/1998/oct/14macos8.5.html> (checked 2026-12-16).
[^macos9]: "Apple Ships Mac OS 9", press release, Apple, 22 October 1999: in U.S. stores that weekend at $99, with Sherlock 2. Internet Archive copy. <https://web.archive.org/web/20001206175000/http://www.apple.com:80/pr/library/1999/oct/22macos9.html> (checked 2026-12-16).
[^be-company]: "Corporate Background", Be, Inc., 1997: founded in 1990 by Jean-Louis Gassée, former president of Apple's product division; product plans first public in October 1995; a heavily threaded system using several processors; licensed to Power Computing and Motorola; hardware operations discontinued in January 1997. Internet Archive copy. <https://web.archive.org/web/19970218175746/http://www.be.com/aboutbe/company.html> (checked 2026-12-16).
[^bebook-window]: "BWindow", The Be Book, Be, Inc., kept by Haiku: the window's title shown in its title tab; the active window's tab highlighted. <https://www.haiku-os.org/legacy-docs/bebook/BWindow.html> (checked 2026-12-16).
[^bebook-deskbar]: "BDeskbar", The Be Book, Be, Inc., kept by Haiku: the Deskbar's shelf of replicants, small views that monitor or control a service. <https://www.haiku-os.org/legacy-docs/bebook/BDeskbar.html> (checked 2026-12-16).
[^be-free]: "Be Incorporated to Make BeOS 5 Personal Edition Available Free", press release, Be Incorporated, 16 March 2000: a free download from 28 March 2000. Internet Archive copy. <https://web.archive.org/web/20011107175336/http://www.be.com/press/pressreleases/00-03-16_beos5.html> (checked 2026-12-16).
[^beos5]: "Be Goes Platinum with BeOS 5", press release, Be Incorporated, 9 May 2000: one million copies of BeOS 5 Personal Edition downloaded since its release on 28 March. Internet Archive copy. <https://web.archive.org/web/20000815093516/http://www.be.com/press/pressreleases/00-05-09_platinum.html> (checked 2026-12-16).
[^be-palm]: "Be Announces Sale of Intellectual Property and Technology Assets to Palm", press release, Be Incorporated, 16 August 2001: $11 million in Palm common stock. Internet Archive copy. <https://web.archive.org/web/20010821024413/http://www.be.com/press/pressreleases/01-08-16_assetsale.html> (checked 2026-12-16).
[^tidbits-aqua]: Jeff Carlson, "A Quick Dip into Aqua, the Mac OS X Interface", TidBITS, 17 January 2000: white with a fine line pattern instead of grey, soft drop shadows, round red, yellow and green window buttons at the left of the title bar, dialogs attached to the title bar. Internet Archive copy. <https://web.archive.org/web/20210505041645/https://tidbits.com/2000/01/17/a-quick-dip-into-aqua-the-mac-os-x-interface/> (checked 2026-12-16).
[^osx-ship]: "Apple's Mac OS X to Ship on March 24", Apple Newsroom, 9 January 2001: at a suggested price of US$129. <https://www.apple.com/newsroom/2001/01/09Apples-Mac-OS-X-to-Ship-on-March-24/> (checked 2026-12-16).
[^osx-stores]: "Mac OS X Hits Stores This Weekend", Apple Newsroom, 21 March 2001: in stores on 24 March 2001, with Aqua. <https://www.apple.com/newsroom/2001/03/21Mac-OS-X-Hits-Stores-This-Weekend/> (checked 2026-12-16).
[^xp]: "Windows XP Is Here!", Microsoft, 25 October 2001: Home Edition and Professional available. <https://news.microsoft.com/source/2001/10/25/windows-xp-is-here/> (checked 2026-12-16).
[^xp-styles]: "Using Windows XP Visual Styles", MSDN Library, Microsoft: with Windows XP the visual style of controls and windows can be defined, from simple colours to textures and shapes. Internet Archive copy. <https://web.archive.org/web/20020402143409/http://msdn.microsoft.com/library/en-us/dnwxp/html/xptheming.asp> (checked 2026-12-16).
[^cleartype]: "Microsoft ClearType", Microsoft Typography: Windows XP launches with ClearType support; Microsoft Reader on the Pocket PC the first product to include ClearType. Internet Archive copy. <https://web.archive.org/web/20030211035601/http://www.microsoft.com/typography/cleartype/> (checked 2026-12-16).
[^cleartype-how]: "Microsoft ClearType", Microsoft Learn: ClearType uses the vertical red, green and blue stripes of each pixel of an LCD screen. <https://learn.microsoft.com/en-us/typography/cleartype/> (checked 2026-12-16).
[^vista]: "Microsoft Launches Windows Vista and Microsoft Office 2007 to Consumers Worldwide", Microsoft, 29 January 2007: available from 30 January 2007. <https://news.microsoft.com/source/2007/01/29/microsoft-launches-windows-vista-and-microsoft-office-2007-to-consumers-worldwide/> (checked 2026-12-16).
[^vista-aero]: "Windows Aero", Microsoft: Aero needs a compatible graphics adapter and a Premium or Business edition, Home Basic uses the basic interface; the translucent effect of Aero Glass with reflections and smooth animations. Internet Archive copy. <https://web.archive.org/web/20070213033950/http://www.microsoft.com/windows/products/windowsvista/features/experiences/aero.mspx> (checked 2026-12-16).
[^vista-req]: "Windows Vista: recommended system requirements", Microsoft: Home Premium, Business and Ultimate 1 GB of memory and 128 MB of graphics memory with a WDDM driver; Home Basic 512 MB. Internet Archive copy. <https://web.archive.org/web/20070202125712/http://www.microsoft.com/windows/products/windowsvista/editions/systemrequirements.mspx> (checked 2026-12-16).
[^dwm]: "Desktop Window Manager", Microsoft Learn: desktop composition, introduced in Windows Vista; windows no longer draw directly to the screen but to off-screen surfaces in video memory, rendered into a desktop image; glass frames, 3-D transitions, Windows Flip and Flip3D. <https://learn.microsoft.com/en-us/windows/win32/dwm/dwm-overview> (checked 2026-12-16).
[^kde1]: "KDE 1.0 Release Announcement", KDE, 12 July 1998. <https://kde.org/announcements/1-2-3/1.0/> (checked 2026-12-16).
[^gnome-1997]: Miguel de Icaza, "The GNOME Desktop project.", gtk-list, 15 August 1997: user-friendly applications and desktop tools "similar to CDE and KDE but based entirely on free software", written with GTK. <https://mail.gnome.org/archives/gtk-list/1997-August/msg00123.html> (checked 2026-12-16).
[^gnome1]: "GNOME 1.0 Released", press release, GNOME, 3 March 1999: the anti-aliased canvas display system among its features for developers. Internet Archive copy. <https://web.archive.org/web/19991104154631/http://www.gnome.org:80/news/pr-gnome-1.0.txt> (checked 2026-12-16).
[^qt-gpl]: "Trolltech offers a choice in licensing with the addition of GPL licensing for the upcoming release of Qt", Trolltech, 4 September 2000: Qt/Unix 2.2 under the GPL. Internet Archive copy. <https://web.archive.org/web/20001206031200/http://www.trolltech.com/company/announce/gpl.html> (checked 2026-12-16).
[^jaguar]: "Apple Introduces Jaguar, the Next Major Release of Mac OS X", Apple Newsroom, 17 July 2002: available on 24 August; Quartz Extreme requires an NVIDIA GeForce2 MX, GeForce3 or GeForce4 card or an ATI AGP Radeon, with at least 16 MB of video memory. <https://www.apple.com/newsroom/2002/07/17Apple-Introduces-Jaguar-the-Next-Major-Release-of-Mac-OS-X/> (checked 2026-12-16).
[^panther]: "Apple Announces Mac OS X Panther", Apple Newsroom, 8 October 2003: available on 24 October; Exposé shows all open windows at once, powered by Quartz. <https://www.apple.com/newsroom/2003/10/08Apple-Announces-Mac-OS-X-Panther/> (checked 2026-12-16).
[^compiz]: "Compiz", openSUSE wiki, Novell, February 2006: a window manager and composite manager rendering with OpenGL, working only on Xgl; its cube plugin. Internet Archive copy. <https://web.archive.org/web/20060215071653/https://en.opensuse.org/Compiz> (checked 2026-12-16).
[^os-rn]: "OPENSTEP 4.2 Developer Release Notes: An Introduction", NeXT, "OPENSTEP 4.2 Copyright 1997 by Apple Computer, Inc.": the notes apply to Releases 4.2 and 4.1, for OPENSTEP for Mach, OPENSTEP Enterprise and PDO. On the OPENSTEP Developer 4.2 CD-ROM. Discmaster. <https://discmaster.textfiles.com/browse/11413/Openstep%20Developer%204.2.iso> (checked 2026-12-17).
[^os-feb]: Rob Blessin, "Openstep version 4.2 release notes", Usenet, 24 February 1997: the notes had been on NeXT's web site for about a month; "Release 4.2 is primarily a bug-fix release", which "also supports Windows 95 as a deployment platform". Discmaster. <https://discmaster.textfiles.com/view/30708/BGCD_8_Lib.iso/News/1997/Advocacy/02-Feb/Openstep_version_4_2_release_notes> (checked 2026-12-17).
[^os-jun]: Rob Blessin, Black Hole, Incorporated, "Announcing 4.2 Openstep available here..Now Shipping!", Usenet, 5 June 1997: for Intel, NeXT and Sun hardware; "4.2 will be the last release for Black Hardware". Discmaster. <https://discmaster.textfiles.com/view/30708/BGCD_8_Lib.iso/News/1997/Market/06-Jun/Announcing_4_2_Openstep_available_here__Now_Shipping!> (checked 2026-12-17).
[^os-nscolor]: "NSColor", OPENSTEP 4.2 Application Kit reference, NeXT, 1997: the named colours and their components. Discmaster. <https://discmaster.textfiles.com/view/11413/Openstep%20Developer%204.2.iso/NextLibrary/Frameworks/AppKit.framework/Versions/B/Resources/English.lproj/Documentation/Reference/Classes/NSColor.rtfd/TXT.rtf> (checked 2026-12-17).
[^os-pb]: "OPENSTEP 4.2 Release Notes: Project Builder", Apple Computer, 1997: its main window "combines a project browser with a full-featured code editor". Discmaster. <https://discmaster.textfiles.com/view/11413/Openstep%20Developer%204.2.iso/NextLibrary/Documentation/NextDev/ReleaseNotes/ProjectBuilder.rtfd/TXT.rtf> (checked 2026-12-17).
[^os-chm]: "Loose NextStep and OpenStep CDs", catalog number 102707236, Computer History Museum: "OpenStep Release 4.2 for Mach (CD-ROM) (1997) (Copyrighted Apple, but still uses NeXT logo)". <https://www.computerhistory.org/collections/catalog/102707236> (checked 2026-12-17).
[^qnx-621]: "QNX Rolls Out New Edition of QNX Momentics Development Suite", press release, QNX Software Systems, Embedded World, Nürnberg, 18 February 2003: "QNX Momentics v6.2.1 is shipping now"; a multilayer graphics API for the Photon microGUI; QNX Software Systems founded in 1980, "the industry leader in realtime, microkernel OS technology", headquartered in Ottawa. Internet Archive copy. <https://web.archive.org/web/20030306142909/http://www.qnx.com:80/news/pr/feb18_03_momentics.html> (checked 2026-12-17).
[^qnx-photon-arch]: "The Photon microGUI", QNX Neutrino System Architecture, QNX Momentics 6.2.1 documentation: "a graphical microkernel"; the Photon event space of regions; the window manager "entirely optional"; the widget library. Internet Archive copy. <https://web.archive.org/web/20040326124914/http://www.qnx.com:80/developers/docs/momentics621_docs/neutrino/sys_arch/photon.html> (checked 2026-12-17).
[^qnx-demo]: "Welcome to the QNX Incredible 1.44M Demo", QNX Software Systems, © 1999: the network and modem versions of the 1.44M QNX Demo 4.0, made on one 1.44M floppy, to surf the web and serve HTML pages. Internet Archive copy. <https://web.archive.org/web/20000816100341/http://www.qnx.com:80/demodisk/> (checked 2026-12-17).
[^qnx-tm]: "Copyright and trademarks", QNX Software Development Platform 8.0 documentation, BlackBerry: QNX and Photon microGUI named among the trademarks of BlackBerry Limited. <https://www.qnx.com/developers/docs/8.0/com.qnx.doc.neutrino.getting_started/topic/copyright.html> (checked 2026-12-17).
[^qnx-gbg]: "QNX 6.2.1", GUIdebook screenshot gallery: the desktop with the shelf at the right and the taskbar at the bottom, pwm's window frames, the File Manager and the Voyager browser. <https://guidebookgallery.org/screenshots/qnx621> (checked 2026-12-17).
