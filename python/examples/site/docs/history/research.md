# Research and first products

From 1963 to 1983 the graphical user interface went from a drawing program in a laboratory to computers
sold to offices.[^sketchpad][^lisa] Most of it happened in a few places: a laboratory at MIT, Douglas
Engelbart's group at the Stanford Research Institute (SRI), and the Xerox Palo Alto Research Center
(PARC). People moved between them, and what one group showed, the next one built on. This page follows
the systems in the order they appeared, and shows each one that has a pack in a mockup drawn with it.

Before these systems, most people who used a computer typed commands and read text, or handed in
punched cards and collected a printout weeks later.[^lisa][^chm-altosrc] The systems on this page let
people point at things on a screen instead, and so opened computing to people who were not
specialists, children among them.[^chm-alto]

## Words used on this page

- **Display**: the screen. Most screens of the 1960s drew lines, or showed only letters.
- **Bitmap**: a picture held in the computer's memory as a grid of dots, one bit for each dot of the
  screen. With a bitmap, a screen can show any letters, pictures and shapes, mixed freely.
- **Pointing device**: what a person points at the screen with: a **light pen** held against the
  glass, or a **mouse** moved on the desk beside the keyboard, whose movements move a pointer.
- **Window**: a framed area of the screen showing one document or task. Windows **overlap** when one
  may lie over another, like papers on a desk, and are **tiled** when they share the screen side by
  side.
- **Menu**: a list of commands shown on the screen, chosen by pointing instead of typed. A **pop-up
  menu** appears where the pointer is; a **pull-down menu** drops from a bar of menu titles.
- **Icon**: a small picture that stands for a document, a folder or a device.
- **WYSIWYG**: "what you see is what you get". Text on the screen looks as it will when printed, with
  its fonts, sizes and line breaks, instead of plain letters mixed with formatting codes.
- **Workstation**: a powerful computer for one person, usually linked to others by a network.
- **Desktop metaphor**: a screen made to look like an office desk, with documents, folders and
  baskets you can pick up, open and file.

## Sketchpad

In January 1963 Ivan Sutherland completed his doctoral thesis at MIT on Sketchpad, a drawing program
for the TX-2, a large experimental computer at MIT's Lincoln Laboratory.[^sketchpad-ieee] A person drew
directly on the screen with a light pen and chose what to do with a set of push buttons, such as
"erase" or "move"; apart from labels, nothing was written in words.[^sketchpad]

Sketchpad could complete shapes, resize them, and copy and repeat parts of a
drawing.[^sketchpad-ieee] Alan Kay, who later led the Smalltalk work at PARC, wrote that it was the
first program with windows that clipped and zoomed, onto a virtual sheet about a third of a mile
square.[^kay] Butler Lampson of PARC traced to Sketchpad the idea that a picture on the screen can
stand for a structure underneath it, which a person changes by changing the picture.[^lampson]

Sutherland went on to direct the computing research office of ARPA, the research agency of the United
States Department of Defense.[^sketchpad-ieee] No pack draws Sketchpad: its screen drew lines for a
light pen, not the windows and controls mockitdown draws.

## NLS and the 1968 demo

Douglas Engelbart's Augmentation Research Center at SRI built NLS, the oN-Line System, to help groups
of people think and work together with a computer. On 9 December 1968 he showed it for ninety minutes
to about two thousand people at the Fall Joint Computer Conference in San Francisco, using the computer
in his laboratory at SRI from the stage. The audience gave him a standing ovation, and the event came to
be known as "the Mother of All Demos".[^nls]

The demonstration showed, among much else:[^nls-interactive]

- the **mouse**, "a pointing device with control buttons", and a **keyset** of five keys for the
  other hand, pressed in combinations to give 31 different keystrokes;
- **commands** made of a verb and a noun, typed as letters, such as "dw" for Delete Word, and
  **views** of a document changed with a single keystroke;
- two people in different places working in **one file**, each with a pointer of their own, talking
  over a video link: Bill Paxton joined from SRI, and a "bug fight" between their pointers followed.

NLS also linked documents, so that a reader could follow a cross-reference from one to
another.[^lampson]

The mouse had been worked on for years. Engelbart reportedly thought of it during a conference lecture
in 1961, and his first design dates from 1963. Bill English, an engineer at SRI, built the first
prototype, which ran on two wheels. Engineers at Telefunken in Germany invented a mouse of their own in
the mid-1960s; theirs used a rolling ball, which became the standard for decades.[^chm-mouse]

NLS was too expensive to be practical then, but it made a profound impression on many of the people
who later built the Xerox Alto.[^lampson] Bill English himself moved to PARC in 1971.[^chm-mouse]

```mockitdown pack="nls" appearance="both" width="1040" height="460" title="NLS: one file, two people"
Display(file: "<ARC>PLAN, 1", viewspec: "bm") {
  SplitScreen {
    DisplayArea("<ARC>PLAN, 1", viewspec: "bm") {
      StatementFile(levels: 2) {
        Statement("Saturday: fair for the school") {
          Statement("tables — six borrowed, two missing") { Bug() }
          Statement("signs to paint")
        }
        Statement("people") {
          Statement("Ada takes the cake stall")
          Statement("Ben takes the raffle") { PartnerBug() }
        }
      }
    }
    DisplayArea("<ARC>PLAN, 1b", viewspec: "atm") {
      StatementFile(levels: 1, lines: 1) {
        Statement("signs: three for the gate, one for the hall")
        Statement("paint: borrow from the art room")
        Statement("deadline Friday noon")
      }
    }
  }
} header: {
  FeedbackLine("SHARE SCREEN") {
    Echo("control: you")
    Spacer()
    Register("ARC 940")
  }
}
```

Drawn with the [NLS pack](../retro/nls.md): a plan kept as an outline of numbered statements, shown
in two views side by side: the whole plan on the left, and on the right the statements under 1b, the
signs, in a view of their own. Two people share the screen: the
solid pointer, which NLS called a bug, belongs to the person in control, the hollow one to their
partner. The plan is invented.

## The Xerox Alto

Xerox, then best known for its copiers, opened PARC in 1970.[^chm-altosrc] Early in 1973 researchers
there designed the Alto, a computer for one person.[^alto] At a time when one computer was shared by
many people, that was a bold bet: the first Alto cost Xerox $12,000.[^chm-alto]

The Alto's screen stood upright and was almost exactly the size of a sheet of paper: 606 dots wide and
808 high, drawn entirely from a bitmap whose lines were 608 bits long.[^alto-hw] It had a mouse with
three buttons and, like NLS, a five-key keyset, and Altos were linked to each other and to printers by a
network, the Ethernet. By the summer of 1979 nearly a thousand were in use.[^alto] The Computer History
Museum says the Alto was the first to combine these features, and others now familiar, in one small
computer.[^chm-alto] Xerox never sold it as a product; about 1,500 were built.[^chm-altosrc]

### Smalltalk: overlapping windows and pop-up menus

Alan Kay's Learning Research Group at PARC, which he started in 1971, wanted computers that children
could use.[^chm-alto] Its Smalltalk was both a programming language and the whole screen it ran on.
Butler Lampson of PARC wrote that Smalltalk was the first system to use overlapping windows and pop-up
menus.[^lampson] Kay's own account places overlapping windows in his group's work of 1970 to 1972.[^kay]

Overlapping windows let a small screen hold more work than it can show at once: the window you are
using comes to the front, and the others stay where you left them, partly hidden. A pop-up menu appears
where you press a mouse button and lists the commands that apply to what you pointed at, so the screen
needs no permanent row of commands.

```mockitdown pack="xerox-alto" title="Smalltalk-76: overlapping windows and a pop-up menu"
SmalltalkScreen {
  SmalltalkWindow("Workspace") {
    Text("\"try the new message\"")
    Text("a ← 3 ☉ 4.")
    Text("b ← 9 ☉ 12.")
    Text("a dist: b")
    Text("**10.0**")
  }
  .frame(width: 300, height: 180)
  .position(x: 220, y: 180)
  SmalltalkWindow("To do") {
    Text("dist: in Point, then nearest: can use it")
    Text("the turtle demonstration for Thursday")
    Text("new cursor for the paint brush")
  }
  .frame(width: 320, height: 120)
  .position(x: 190, y: 640)
  SmalltalkBrowser("Classes") {
    BrowserPane {
      BrowserItem("'Numbers'")
      BrowserItem("'Graphical Objects'").selected()
      BrowserItem("'Text Objects'")
      BrowserItem("'Windows'")
    }
    BrowserPane {
      BrowserItem("Form")
      BrowserItem("Point").selected()
      BrowserItem("Rectangle")
    }
    BrowserPane {
      BrowserItem("'Arithmetic'")
      BrowserItem("'Measuring'").selected()
      BrowserItem("'Printing'")
    }
    BrowserPane {
      BrowserItem("dist:").selected()
      BrowserItem("nearest:")
    }
    CodePane {
      Text("**dist:** other | dx dy")
      Text("    [dx ← other x - x.")
      Text("    dy ← other y - y.")
      Text("    ⇑((dx * dx) + (dy * dy)) sqrt]")
    }
  }
  .frame(width: 506, height: 400)
  .position(x: 303, y: 440)
  PopUpMenu {
    MenuItem("again")
    MenuItem("copy")
    MenuItem("cut")
    MenuItem("paste")
    MenuItem("doit")
    MenuItem("compile").highlighted()
    MenuItem("undo")
    MenuItem("cancel")
  }
  .position(x: 400, y: 500)
  Image(systemName: "cursorarrow")
    .position(x: 434, y: 518)
}
```

Drawn with the [Xerox Alto pack](../retro/xerox-alto.md): Smalltalk-76 on the Alto's tall screen. A
workspace and a to-do list lie behind the browser, where a programmer reads a method; a mouse button has
opened the pop-up menu over it, on the command that compiles a change.

### Bravo and Gypsy: text as it will print

Bravo, designed by Butler Lampson and Charles Simonyi, was probably the most used program on the
Alto. It showed a document formatted on the screen, with its fonts, italics and justified lines, and a
change to the formatting showed at once: what came to be called WYSIWYG. The screen showed the text
but not how it fell into pages: Lampson wrote that page layout should have appeared too, but was too
hard for the Alto, and only later versions of Bravo showed laid-out pages.[^lampson]

Lampson also called Bravo's user interface clumsy. Larry Tesler and Tim Mott built Gypsy on much of
Bravo's program with a simpler one, without modes: you selected text with the mouse, then gave a
command.[^lampson] Kay names an earlier editor of Tesler's,
miniMOUSE, as the first real WYSIWYG editor at PARC.[^kay]

The editor of the Xerox Star grew from Bravo and Gypsy, and Microsoft Word from later versions of
Bravo.[^lampson]

```mockitdown pack="xerox-alto" title="Bravo: two documents, formatted on the screen"
AltoScreen {
  Bravo(status: "4718 bytes read from Newsletter.bravo") {
    BravoWindow("Newsletter.bravo") {
      BravoHeading("The Garden Club in Spring")
      BravoParagraph {
        Text("The club met on the first warm evening of the year, and more of us came than there were chairs. Plans were made for the long bed beside the library, which has been bare since the pipes were laid. ")
        Text("Seedlings are wanted by the end of April.").selected()
      }
      BravoParagraph("Ruth has offered her greenhouse for the tomatoes again. Anyone who can water them on a weekend should put a name on the list by the coffee machine; *two people a day* are enough, and the key hangs behind the door.")
    }
    .frame(height: 404)
    BravoWindow("Agenda.bravo") {
      BravoHeading("Meeting of 12 April")
      BravoParagraph("1. Seedlings: who grows what, and how many of each.")
      BravoParagraph("2. The long bed. Walter will show his drawing of the paths.")
      BravoParagraph("3. Any other business, and cake.")
    }
  }
}
```

Drawn with the [Xerox Alto pack](../retro/xerox-alto.md): Bravo with two documents in windows tiled
one above the other, a heading in a larger font, words in italics, and a selected sentence underlined.
The texts are invented.

### Who saw what at PARC

Many people came to see the Alto, and some of them carried its ideas elsewhere.

- **From SRI to PARC.** Bill English, who built the first prototype of the mouse, moved to PARC in
  1971.[^chm-mouse]
  Charles Irby, who joined Engelbart's team after seeing the 1968 demo,[^nls] was later one of the
  designers of the Xerox Star.[^star]
- **Apple, 1979.** Late in 1979 Steve Jobs and colleagues from Apple visited PARC and were shown
  Smalltalk.[^ieee-st] Andy Hertzfeld, of Apple, places the visit in mid-December 1979.[^folklore]
  Larry Tesler gave the main part of the demonstration.[^kay] What it changed at Apple is told under
  the Lisa below.
- **From PARC to Apple.** By 1983 Tesler was himself at Apple, one of the engineers who spoke for the
  Lisa.[^byte-lisa-interview]

The sources disagree about the machine Apple was shown. The Computer History Museum and IEEE Spectrum
say it was the Alto;[^lisa][^ieee-st] Kay, who was at PARC, wrote that it was the Dorado, a much faster
successor of the Alto.[^kay]

## The PERQ

The PERQ, made by Three Rivers Computer Corporation, was a workstation whose design drew heavily on the
Alto: a tall bitmapped screen of 768 by 1024 dots, and a graphics tablet for pointing. Its first order
came from the Rutherford Appleton Laboratory in Britain, and ICL bought the design to make it
there.[^perq-york] The University of York, which keeps one, says it was launched at the SIGGRAPH
conference in August 1979; the Computer History Museum dates its PERQ 1 to 1980.[^perq-york][^perq-chm]

The system the PERQ pack draws, POS, has no desktop: a person types commands, or chooses them from a
pop-up menu with the pointer.

```mockitdown pack="perq" title="PERQ: the command line and its pop-up menu"
PerqScreen {
  TitleLine("sys:User>Guest>", system: "POS F.1  a-boot", time: "14 Sep 84 08:58:11")
  ShellLog {
    ShellLine("Initializing for user: Guest")
    ShellLine("Reading profile file >Default.Profile")
    ShellLine(" ")
    ShellLine("DIRECTORY", variant: .command)
    ShellLine(" ")
    ShellLine("   --- In sys:User>Guest> ---")
    ShellLine(" ")
    ShellLine("budget.pas\tbudget.seg\tbudget.run\tlatch.dp", variant: .listing)
    ShellLine("memo.mss\tplot.pas\tplot.run\tplot.seg", variant: .listing)
    ShellLine(" ")
    ShellLine("8 files found.")
    ShellLine(" ")
    ShellLine(variant: .prompt)
  }
  PopUpMenu("Pick a command:", scrollCursor: true) {
    MenuItem("?")
    MenuItem("COMPILE")
    MenuItem("COPY")
    MenuItem("DELETE")
    MenuItem("DIRECTORY")
    MenuItem("HELP")
    MenuItem("EDIT")
    MenuItem("LINK")
    MenuItem("LOGIN")
    MenuItem("PATH")
  }
  .frame(width: 141, height: 240)
  .offset(x: 172, y: 140)
}
```

Drawn with the [PERQ pack](../retro/perq.md): the shell after a directory is listed, with its menu of
commands open over the log. The pack draws a later version of the system; the files are invented.

## The Xerox Star

In April 1981 Xerox announced the 8010 Star Information System, a computer for offices, meant for
business people rather than programmers. Its hardware was modelled on the Alto.[^star] It cost
$16,595.[^lisa]

Its designers spent about thirty work-years on its user interface, and designed it before the hardware was
built. Its screen was made to look like the top of an office desk:[^star]

- documents, folders, in and out baskets, file drawers and printers stood on it as **icons**;
- opening an icon showed its contents in a **window**;
- a few commands worked the same way on anything, from a word to a document: MOVE, COPY, DELETE and
  SHOW PROPERTIES, among others, each had its own key;
- a **property sheet** showed the settings of what was selected, a character's font or a paragraph's
  margins, as a form to fill in;
- every document was shown as it would print (**WYSIWYG**).

The idea was that office workers already knew how to work in an office, so the Star's version of one
would make sense to them. Its mouse had two buttons.[^star]

```mockitdown pack="xerox-star" chrome="none" appearance="both" height="808" title="Xerox Star: the desktop"
VStack(alignment: .stretch, spacing: 0) {
  MessageLine {
    Text("")
  }
  Desktop {
    HStack(alignment: .top, spacing: 0) {
      StarWindow("Projects") {
        HStack(alignment: .top, spacing: 0) {
          FolderList {
            FolderEntry("Budget", icon: "Document", detail: "6 Pages, 12-Mar-81")
            FolderEntry("Office move", icon: "Document", detail: "2 Pages, 11-Mar-81").selected()
            FolderEntry("Price list", icon: "Record", detail: "48 Records, 10-Mar-81")
            FolderEntry("Sales by region", icon: "Graphics", detail: "1 Page, 9-Mar-81")
            FolderEntry("Status reports", icon: "Folder", detail: "7 Items, 6-Mar-81")
          }
          .frame(maxWidth: .infinity)
          ScrollBar(value: 0)
        }
        .frame(maxHeight: .infinity)
      } headerAction: {
        WindowCommand("?")
        WindowCommand("Close")
      }
      .frame(width: 636, height: 404)
      .padding(.leading, 2)
      Spacer()
      IconColumn {
        DesktopIcon("Out", icon: "OutBasket")
        DesktopIcon("In", icon: "InBasket")
        DesktopIcon("Sales Files", icon: "FileDrawer")
        DesktopIcon("Directory", icon: "Directory")
      }
      .padding(.trailing, 24)
      IconColumn {
        DesktopIcon("Projects", icon: "Folder").disabled()
        DesktopIcon("Q3 Report", icon: "Document").selected()
        DesktopIcon("Customers", icon: "Record")
        DesktopIcon("Calculator", icon: "Calculator")
      }
      .padding(.trailing, 24)
      IconColumn {
        DesktopIcon("Blank Document", icon: "Document")
        DesktopIcon("Blank Folder", icon: "Folder")
        DesktopIcon("Memo to Staff", icon: "Document")
        DesktopIcon("Printer 2", icon: "Printer")
      }
    }
    .padding(.top, 14)
    .padding(.trailing, 20)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
  }
}
```

Drawn with the [Xerox Star pack](../retro/xerox-star.md): the desktop, with documents, folders, the
baskets, a file drawer and a printer as icons, and the Projects folder open in a window; while it is
open, its icon stays on the desktop, greyed. The names are invented.

### ViewPoint and GlobalView

The Star's designers wrote in 1989 that its software soon proved hard to keep fast and to extend, and
that Xerox rebuilt it; "to underscore the fact that the new system was a substantial improvement over
the old, the name was changed from Star to ViewPoint". ViewPoint 1.0 was released in 1985, on a new
workstation, the 6085, and in it windows could overlap, which on the Star they could not by
default.[^star-retro]

In 1990 Xerox brought the same desktop to other computers as **GlobalView**: Network World reported in
September 1990 that its client ran on Xerox's Unix workstation, the 6520, and on DOS or OS/2 PCs fitted
with a Xerox coprocessor board.[^gv-nw] By version 2.1, published in January 1996, GlobalView for
Microsoft Windows ran in Windows 3.x, Windows for Workgroups and Windows 95;[^gv-new] Toastytech writes
that earlier versions needed the board and that 2.1 emulates the processor in software.[^gv-tt] On a
PC display it was in **colour**: icons, and the headers of the windows opened from them, in the colours
their property sheets give them, on a violet workspace by default.[^gv-tt][^gv-ws] The message area
stayed across the top of the screen, the commands in the headers of windows, and documents opened
read-only until Edit.[^gv-tt]

```mockitdown pack="globalview" device="screen" chrome="none" appearance="both" title="Xerox GlobalView 2.1: the workspace"
Workspace() {
  MessageArea {
    Text("")
    Spacer()
    FreeDiskPages("60065")
    HelpFolder()
  }
  IconColumn {
    DesktopIcon("Inbasket", icon: "inbasket", color: .yellow)
    DesktopIcon("Outbasket", icon: "outbasket", color: .purple)
    DesktopIcon("Directory", icon: "directory", color: .mint)
    DesktopIcon("Projects", icon: "folder", color: .violet).disabled()
    DesktopIcon("Laser 3", icon: "printer")
    DesktopIcon("Wastebasket", icon: "wastebasket")
  }
  .position(x: 984, y: 537)
  Window("Projects", color: .violet, headerAction: {
    WindowCommand("Close")
  }) {
    HStack(spacing: 0) {
      FolderList {
        FolderEntry("Budget 1996", icon: "spreadsheet", detail: "12 Pages")
        FolderEntry("Price List", icon: "recordfile", detail: "48 Records")
        FolderEntry("Quarterly Report", icon: "document", detail: "9 Pages").selected()
        FolderEntry("Travel", icon: "folder", detail: "4 Objects")
      }
      ScrollBar(value: 0)
    }
  }
  .frame(width: 600, height: 260)
  .position(x: 420, y: 260)
}
```

Drawn with the [Xerox GlobalView pack](../retro/globalview.md): the workspace with the message area
across the top, icons in colour at the right, and the Projects folder open in a window that takes its
icon's violet; while it is open, its icon stays as a ghost. The names are invented.

## The Apple Lisa

Apple released the Lisa on 19 January 1983, for $9,995.[^lisa] Bill Atkinson, who wrote much of its
interface, photographed each stage of it from 1979 on, and Andy Hertzfeld has published the
pictures:[^folklore]

- the Lisa started with a row of "soft keys" drawn at the bottom of the screen, whose meaning changed
  as a person worked, an idea from Hewlett-Packard;
- then came overlapping windows, which Atkinson thought came before the visit to PARC, though he could
  not be sure, and a first pop-up menu that looked just like Smalltalk's;
- by the summer of 1980 the soft keys were gone and text was edited with the mouse;[^folklore]
- the first pull-down menus hung from a menu bar at the top of each window; by about the end of 1980
  one menu bar sat at the top of the screen, for the window in front.[^folklore]

The Lisa took from PARC the bitmapped screen, the mouse and overlapping windows, and added ideas of
its own:

- a **mouse with one button**, chosen after tests showed that people were not always sure which
  button to press on a mouse with several;[^byte-lisa]
- one **menu bar** with **pull-down menus**, at the top of the screen;[^folklore]
- **stationery pads**: to start a new document, you tore off a sheet from the pad for that kind of
  document, instead of starting a program.[^lisa][^byte-lisa]

Larry Tesler told Byte magazine that the Lisa team went to see the Star when it was announced, and a
few months later replaced their desktop manager, which had used no icons, with one built on icons. He
thought that was probably the only thing they took from the Star: most of their inspiration from Xerox
came from Smalltalk.[^byte-lisa-interview]

The Lisa sold poorly: buyers preferred the far cheaper IBM PC. Its ideas went on in the Macintosh,
which shipped in January 1984 for $2,495, and the last Lisa, renamed Macintosh XL, was stopped in April
1985.[^lisa]

```mockitdown pack="lisa" chrome="none" appearance="both" height="364" title="Apple Lisa: the desktop and its stationery pads"
MenuBar {
  Menu("File/Print")
  Menu("Edit")
  Menu("View", open: true) {
    MenuItem("Pictorial", checked: true)
    MenuItem("Alphabetical", checked: false)
    MenuItem("Chronological", checked: false)
    MenuSeparator()
    MenuItem("Straighten up Icons", checked: false)
  }
  Menu("Disk")
}
Desktop {
  FolderWindow("Profile", subtitle: "5872 blocks free out of 9636.   Backed up: never.") {
    VStack(alignment: .leading, spacing: 4) {
      HStack(alignment: .top, spacing: 8) {
        Folder("Empty Folders")
        DesktopIcon("Clock", kind: .clock)
        DesktopIcon("Calculator", kind: .calculator)
        Folder("Tools")
        StationeryPad("LisaWrite Paper")
      }
      HStack(alignment: .top, spacing: 8) {
        StationeryPad("LisaDraw Paper")
        StationeryPad("LisaGraph Paper")
        StationeryPad("LisaProject Paper")
        StationeryPad("LisaCalc Paper")
        StationeryPad("LisaList Paper")
      }
    }
    .padding(.leading, 12)
  }
  .frame(width: 560, height: 196)
  .offset(x: 40, y: 72)
  DesktopIcon("Office Disk", kind: .floppy).offset(x: 176, y: 288)
  DesktopIcon("Wastebasket", kind: .trash).offset(x: 270, y: 288)
  DesktopIcon("Preferences", kind: .preferences).offset(x: 364, y: 288)
  DesktopIcon("Clipboard", kind: .clipboard).offset(x: 458, y: 288)
  DesktopIcon("Profile", kind: .profile).state(.open).offset(x: 644, y: 288)
}
```

Drawn with the [Lisa pack](../retro/lisa.md): the desktop, with the View menu pulled down from the menu
bar at the top of the screen and the hard disk open in a window. The pads marked "Paper" are stationery
pads, one for each program.

## Visi On

VisiCorp, the publisher of the VisiCalc spreadsheet, built Visi On to bring windows and a mouse to the
IBM PC, a computer with far less memory and a coarser screen than a workstation. In July 1983 Byte
magazine printed an article on its design by George Woodmansee of VisiCorp, which said it was
scheduled for late summer.[^visi-byte] Its user's guide carries a 1983 copyright.[^visi-guide]

Visi On had overlapping windows, a mouse and menus, but few icons. Woodmansee wrote that its designers
had rejected interfaces like Smalltalk's and the Star's because they made heavy use of icons, and that
it was unclear whether the business market would accept icons.[^visi-byte] Instead, a line of commands
along the bottom of the screen, such as HELP, OPEN, CLOSE and FULL, applied to every window, and each
window had a line of its own commands.[^visi-guide]

```mockitdown pack="visi-on" title="Visi On: overlapping windows and the global commands"
VisiOnScreen {
  ClosedWindow("Calc")
  WordWindow {
    WordStatus {
      Text("Overtype")
      Text("Page 1")
      Text("Line 1")
      Text("Text")
      Text("Document: Letter")
    }
    Ruler()
    WordText {
      WordParagraph("Dear Mr. Halvorsen,", caret: true)
      WordParagraph("")
      WordParagraph("Here are the figures you asked for. All three stores did well in *June*, and **Tacoma** has had its best month since we opened.")
    }
  }
  .inactive()
  .frame(width: 500, height: 200)
  .offset(x: 38, y: 8)
  GraphWindow(commands: {
    Command("Annotate")
    Command("Edit")
    Command("Print")
    Command("quit.")
  }) {
    LineChart(series: [[42, 48, 61, 74, 90], [60, 55, 68, 66, 78], [20, 31, 28, 45, 52]],
              seriesNames: ["Tacoma", "Salem", "Astoria"], labels: ["Feb", "Mar", "Apr", "May", "Jun"], fromZero: true)
      .padding(.leading, 60)
  }
  .inactive()
  .frame(width: 446, height: 260)
  .offset(x: 170, y: 92)
  ServicesWindow {
    ServiceItem("Word")
    ServiceItem("Graph")
    ServiceItem("Calc")
    ServiceItem("Archives", variant: .system)
  }
  .frame(width: 298, height: 180)
  .offset(x: 0, y: 190)
  Pointer().offset(x: 81, y: 334)
  GlobalCommands()
}
```

Drawn with the [Visi On pack](../retro/visi-on.md): a letter and a graph in overlapping windows, the
Services window in front, a closed program set aside at the top right, and the commands that apply to
every window along the bottom. The letter and the figures are invented.

## Which came first

Claims that a system was "the first" are common in this story, and most need a qualification:

- **Overlapping windows and pop-up menus**: Smalltalk on the Alto, according to Lampson.[^lampson] Kay
  credits Sketchpad with the first windows that clipped and zoomed a drawing.[^kay]
- **The mouse**: the Computer History Museum says it was invented at least twice: for Engelbart at SRI,
  and separately at Telefunken in Germany.[^chm-mouse]
- **WYSIWYG editing**: the Computer History Museum calls Bravo widely regarded as the first WYSIWYG
  editor;[^chm-alto] Kay names Tesler's miniMOUSE at PARC;[^kay] and Lampson says Bravo at first showed
  formatted text but not the layout of pages.[^lampson] Which came first depends on what counts as
  WYSIWYG.
- **A computer sold with a graphical interface**: the University of York calls the PERQ, launched in
  1979 or 1980, the first commercially produced personal workstation with one.[^perq-york][^perq-chm]
  The Star of 1981 was sold as an office system with a desktop of icons.[^star] The Computer History
  Museum calls the Lisa of 1983 the first from a personal-computer company.[^lisa]
- **A graphical environment for the IBM PC**: the Computer History Museum names Visi On, released late
  in 1983, the first of the graphical "shells" put on top of MS-DOS.[^lisa]

## Where the sources differ

**PERQ.** The University of York says the PERQ was launched in August 1979 at the SIGGRAPH conference,
after a first order in June 1979.[^perq-york] The Computer History Museum dates its PERQ 1 to
1980.[^perq-chm] This page gives both.

**Apple's visit to PARC.** Hertzfeld dates it to mid-December 1979, and says Atkinson thought the
Lisa's windows came before it, though he could not be sure.[^folklore] The Computer History Museum and
IEEE Spectrum say Apple was shown Smalltalk on the Alto; Kay, who was at PARC, that it ran on the
Dorado.[^lisa][^ieee-st][^kay]

**How many Altos.** Its designers counted nearly a thousand in use in 1979;[^alto] the Computer History
Museum says about 1,500 were built in all.[^chm-altosrc] The two counts are of different times and can
both be right.

**Visi On.** Byte wrote in July 1983 that it was scheduled for late summer,[^visi-byte] and the
Computer History Museum says it was released late in 1983.[^lisa] The day it reached shops is not
settled.

## Sources

Each source was opened, and the fact it supports checked, on the date given.

[^sketchpad]: Ivan E. Sutherland, "Sketchpad: A man-machine graphical communication system", University of Cambridge Computer Laboratory Technical Report 574 (2003), the thesis submitted to MIT in January 1963: drawing with a light pen, push buttons for the changes, no written language except legends. <https://www.cl.cam.ac.uk/techreports/UCAM-CL-TR-574.html> (checked 2026-12-16).
[^lisa]: "The Lisa: Apple's Most Influential Failure", Computer History Museum blog: most personal-computer users typed commands into text-based systems; Apple shown Smalltalk on the Alto in 1979; stationery pads; released 19 January 1983 at $9,995, the Star at $16,595, buyers preferring the IBM PC; the first GUI computer from a personal-computer company; the Macintosh shipped in January 1984 at $2,495; Visi On, late 1983, the first GUI shell on MS-DOS; the Macintosh XL stopped in April 1985. <https://computerhistory.org/blog/the-lisa-apples-most-influential-failure/> (checked 2026-12-16).
[^chm-alto]: "Xerox Alto", Revolution exhibition, Computer History Museum: the first Alto cost Xerox $12,000; it combined a mouse, a visual interface, WYSIWYG printing, networking and more for the first time in one small computer, and opened computing to non-specialists, including children; Kay started the Learning Research Group in 1971; Bravo widely regarded as the first WYSIWYG text editor. <https://www.computerhistory.org/revolution/input-output/14/347> (checked 2026-12-16).
[^sketchpad-ieee]: David C. Brock, "The Tremendous VR and CG Systems—of the 1960s", IEEE Spectrum, 16 April 2023: Sketchpad completed in January 1963 on Lincoln Laboratory's TX-2, with completion of shapes, resizing, copying and repeating; Sutherland later the second director of ARPA's Information Processing Techniques Office. <https://spectrum.ieee.org/sketchpad> (checked 2026-12-16).
[^kay]: Alan C. Kay, "The Early History of Smalltalk", ACM History of Programming Languages II (1993): Sketchpad the first with clipping and zooming windows; overlapping windows in 1970 to 1972; miniMOUSE the first real WYSIWYG galley editor at PARC; Apple shown Smalltalk in 1979 on the Dorado, Larry Tesler giving the main part of the demonstration. Copy at worrydream.com. <https://worrydream.com/EarlyHistoryOfSmalltalk/> (checked 2026-12-16).
[^lampson]: Butler W. Lampson, "Personal Distributed Computing: The Alto and Ethernet Software", in "A History of Personal Workstations", Addison-Wesley (1988): views first in Sketchpad; NLS's influence on the Alto, and its linked documents; Smalltalk the first to use overlapping windows and pop-up menus; Bravo by Lampson and Simonyi, WYSIWYG formatting but page layout too hard for the Alto, laid-out pages in later versions, a clumsy interface; Gypsy by Tesler and Mott, modeless; the Star's editor from Bravo and Gypsy; Word from later Bravo. Copy kept by the author. <https://bwlampson.site/38-AltoSoftware/WebPage.html> (checked 2026-12-16).
[^nls]: "Firsts: The Demo", Doug Engelbart Institute: 9 December 1968 at the Fall Joint Computer Conference in San Francisco, 90 minutes, about 2,000 people, a standing ovation, "the Mother of All Demos"; Charles Irby joined the team in 1968 after seeing it. <https://www.dougengelbart.org/content/view/209/448/> (checked 2026-12-16).
[^nls-interactive]: "1968 Demo Interactive", Doug Engelbart Institute: the mouse, the five-key keyset with 31 combinations, verb-noun commands such as "dw", single-stroke view specifications, and collaboration over video with Bill Paxton, ending in a "bug fight". <https://www.dougengelbart.org/content/view/374/464/> (checked 2026-12-16).
[^chm-mouse]: "The Mouse", Revolution exhibition, Computer History Museum: conceived reportedly in 1961, first design in 1963, the wooden prototype built by Bill English, Telefunken's rolling-ball mouse of the mid-1960s; English moved to PARC in 1971. <https://www.computerhistory.org/revolution/input-output/14/350> (checked 2026-12-16).
[^alto]: C. P. Thacker, E. M. McCreight, B. W. Lampson, R. F. Sproull and D. R. Boggs, "Alto: A Personal Computer", Xerox PARC report CSL-79-11 (1979): designed during early 1973; an upright display of 808 lines of 608 dots, the size of a sheet of paper; a three-button mouse and a five-finger keyset; the Ethernet; nearly a thousand in use in the summer of 1979. Copy kept by Butler Lampson. <https://bwlampson.site/25-Alto/25-AltoOCR.htm> (checked 2026-12-16).
[^alto-hw]: Xerox, "Alto: A Personal Computer System. Hardware Manual" (August 1976), §1.0: "a 606 by 808 point display"; §4.1: "The CRT contains 606 points horizontally, and 808 points vertically", while "38 16-bit words are required to represent each scan line". Bitsavers, <https://bitsavers.org/pdf/xerox/alto/Alto_Hardware_Manual_Aug76.pdf> (checked 2026-12-21). The 1979 report counts the 608 bits of a line ("808 lines of 608 dots").
[^chm-altosrc]: "Xerox Alto Source Code", Computer History Museum blog: punched cards and printouts weeks later in 1966; PARC established by Xerox in 1970; about 1,500 Altos built, never sold as a product. <https://computerhistory.org/blog/xerox-alto-source-code/> (checked 2026-12-16).
[^star]: David Canfield Smith, Charles Irby, Ralph Kimball, Bill Verplank and Eric Harslem, "Designing the Star User Interface", Byte, April 1982: Xerox announced the 8010 Star in April 1981, for business professionals; hardware modelled on the Alto; the metaphor of a physical office, with in and out baskets and file drawers; universal commands with their own keys; property sheets; WYSIWYG; a two-button mouse; about thirty work-years on the interface, designed before the hardware was built. Reprinted by GUIdebook. <https://guidebookgallery.org/articles/designingthestaruserinterface/> (checked 2026-12-16).
[^ieee-st]: David C. Brock, "Smalltalk Blew Steve Jobs's Mind", IEEE Spectrum, 1 March 2023: late in 1979 Jobs and colleagues from Apple were shown the Alto and Smalltalk at PARC. <https://spectrum.ieee.org/smalltalk> (checked 2026-12-16).
[^folklore]: Andy Hertzfeld, "Busy Being Born", Folklore.org: Bill Atkinson's photographs of the Lisa interface; soft keys inspired by HP work; the visit to PARC in mid-December 1979, the windows perhaps before it; the first pop-up menu like Smalltalk's; soft keys dropped by the summer of 1980; pull-down menus first on each window, the menu bar at the top of the screen by about the end of 1980. <https://www.folklore.org/Busy_Being_Born.html> (checked 2026-12-16).
[^perq-york]: "ICL PERQ 1", Department of Computer Science, University of York, 50 years exhibition: first order June 1979 from the Rutherford Appleton Laboratory, launched August 1979 at SIGGRAPH; heavily influenced by the Alto; 768 × 1024 display and graphics tablet; ICL bought the design; called the first commercially produced personal workstation with a GUI. <https://www.york.ac.uk/computer-science/about/news/50-years/exhibition/icl-perq/> (checked 2026-12-16).
[^perq-chm]: "PERQ 1 computer system", catalog number 102674688, Computer History Museum: made by Three Rivers Computer Corporation, dated 1980. <https://www.computerhistory.org/collections/catalog/102674688> (checked 2026-12-16).
[^byte-lisa]: Gregg Williams, "The Lisa Computer System", Byte, February 1983: a mouse with one button, because tests showed people unsure which button to push on a mouse with several; sheets of Lisa "paper" torn off. Internet Archive. <https://archive.org/details/byte-magazine-1983-02> (checked 2026-12-16).
[^byte-lisa-interview]: Chris Morgan, Gregg Williams and Phil Lemmons, "An Interview with Wayne Rosing, Bruce Daniels, and Larry Tesler", Byte, February 1983: the team saw the Star when it was announced and moved their desktop manager to icons, probably the only thing taken from the Star; most of their Xerox inspiration was Smalltalk. Internet Archive. <https://archive.org/details/byte-magazine-1983-02> (checked 2026-12-16).
[^visi-byte]: George Woodmansee, VisiCorp, "Visi On's Interface Design", Byte, July 1983: the first release scheduled for late summer; Smalltalk- and Star-like designs rejected because they made heavy use of icons; doubt that the business market would accept icons. Reprinted by GUIdebook. <https://guidebookgallery.org/articles/visionsinterfacedesign/> (checked 2026-12-16).
[^visi-guide]: "Visi On Applications Manager User's Guide", VisiCorp, copyright 1983: the Visi On menu at the bottom of the screen (HELP, CLOSE, OPEN, FULL, FRAME and others), commands that apply to all windows, and a command line in each window. Internet Archive. <https://archive.org/details/visi-on-applications-manager-users-guide> (checked 2026-12-16).
[^star-retro]: Jeff Johnson, Teresa L. Roberts, William Verplank, David C. Smith, Charles H. Irby, Marian Beard and Kevin Mackey, "The Xerox Star: A Retrospective", IEEE Computer, September 1989: "the name was changed from Star to ViewPoint"; "ViewPoint 1.0 was released in 1985"; the 6085 workstation; overlapping windows made optional in ViewPoint, "Star's successor", with overlapping the default. Reprinted by GUIdebook. <https://guidebookgallery.org/articles/thexeroxstararetrospective> (checked 2026-12-20).
[^gv-nw]: "Graphical user interface key feature of Xerox pack", Network World, September 1990, page 2: GlobalView introduced the week before; the client runs on "DOS- or OS/2-based workstations modified with Xerox hardware, or the Xerox 6520 workstation"; PC clients need "a Xerox coprocessor board". Bitsavers copy. <https://bitsavers.org/pdf/xerox/globalView/GlobalView_Ann_Sep90.pdf> (checked 2026-12-20).
[^gv-new]: "GLOBALVIEW for Microsoft Windows: What's new in version 2.1", Xerox Corporation, publication 613P01222: "Published January, 1996"; GVWin runs in "Microsoft Windows 3.x, Windows for Workgroups 3.1.x, or Windows 95". Bitsavers copy. <https://bitsavers.org/pdf/xerox/globalView/613P01222_GlobalView_for_Microsoft_Windows_Whats_New_In_Version_2.1_199601.pdf> (checked 2026-12-20).
[^gv-ws]: "GLOBALVIEW for Microsoft Windows Workspace User Guide", Xerox Corporation, publication 613P01201, January 1996: the message area below the title bar of the workspace window; "Background Color: violet" in the User Profile. Bitsavers copy. <https://bitsavers.org/pdf/xerox/globalView/613P01201_GlobalView_for_Microsoft_Windows_Workspace_User_Guide_199601.pdf> (checked 2026-12-20).
[^gv-tt]: Nathan Lineback, "Xerox GlobalView 2.1", Toastytech GUI gallery: "released in 1996"; "Earlier versions of GlobalView required a hardware MESA CPU add-on board, however this version uses a software emulator"; the purple default desktop; colour support; the message area at the top; documents read-only until Edit. <https://toastytech.com/guis/gv.html> (checked 2026-12-20).
