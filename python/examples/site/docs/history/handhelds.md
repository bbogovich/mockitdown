# Handhelds

While the desktop of the [previous pages](mainstream-desktop.md) settled into windows and a mouse,
computer makers tried to put a computer in a pocket. Between 1993 and 2009 they built organisers you
wrote on with a pen, phones with a touch screen, and pagers with a keyboard for the
thumbs.[^chm-pen][^chm-smartphones][^chm-input] None of them could simply shrink the desktop. A
pocket computer had a screen a few centimetres across, ran on small batteries, held its programs and
data in little memory, and had no room for a mouse or a full-sized keyboard.[^chm-input] Each design
on this page is an answer to those limits.

Most of these machines were not meant to replace a personal computer. They kept a copy of the
owner's addresses, diary and notes, and brought them back to the desk to be matched with the
computer's copy.[^chm-palm][^ms-hpc] Later ones received e-mail over a radio network as it
arrived.[^rim-blackberry] This page follows the systems in the order they appeared, and shows each
one that has a pack in a mockup drawn with it. The phones and tablets driven by a finger, which came
after, belong to the next page, [Touch](touch.md).

## Words used on this page

- **Handheld**: a computer small enough to hold in one hand. A **PDA** (personal digital assistant)
  is a handheld that keeps addresses, appointments and notes.
- **Pen** or **stylus**: a plastic stick used to tap and write on the screen.
- **Handwriting recognition**: turning what a person writes on the screen into typed letters. What
  is kept as written, without being recognised, is called **ink**.
- **Graffiti**: Palm's simplified alphabet, one stroke for most letters, written in a box below the
  screen instead of on it.
- **Synchronisation** (**sync**): bringing the handheld's data and the desktop computer's copy back
  into agreement, usually by setting the handheld in a **cradle** wired to the computer. Palm's name
  for it was **HotSync**.
- **Push e-mail**: e-mail sent to the handheld as soon as it arrives, instead of collected when the
  owner asks for it.
- **Trackwheel**, **trackball** and **trackpad**: ways to move through lists and menus with a thumb,
  on machines without a pen: a wheel on the side, a small ball, then a small touch-sensitive square.
- **Backlight**: a light behind the screen, so that it can be read in the dark.
- **Flash memory**: memory that keeps its contents without power.
- **Licence**: permission, for a fee, to put another company's system on your own machines. Palm,
  Microsoft and Psion all licensed their systems to other makers.

## Psion and the Series 3

The oldest system drawn on this page came from England. Psion was started as a software company by the
physicist David Potter and Charles Davies, and its Organiser of 1984 made it, the Computer History Museum says, the first successful handheld computer
company.[^chm-handhelds] Its Series 3, a small computer with a keyboard and a graphical interface, sold about 1.5 million.[^chm-handhelds]

The Series 3a followed in 1993: its User Guide, dated July 1993, tells Series 3 owners that the new screen has
480 by 160 pixels, four times as many, and a grey plane, so that it shows black, grey and white.[^psion-3a]
Psion built the machine on its own hardware, SIBO, and its own system, EPOC, later called EPOC16 to tell it
from the EPOC32 of 1997.[^psion-3a][^epoc32] A row of eight touch-sensitive buttons between the screen and the
keyboard opened the System screen and the seven built-in programs: Data, Word, Agenda, Time, World, Calc and
Sheet.[^psion-3a] The System screen listed the programs side by side with their files below them. There was no
pen: everything was done with keys, menus dropped from a bar of titles with the Menu key, and a command
could be given directly by holding the Psion key and pressing a letter.[^psion-3a] The Series 3a came out in
the same year as the first Newton and three years before the first Palm handheld, both written on with a
pen.[^chm-pen][^chm-palm]

```mockitdown pack="psion" device="phone" chrome="none" appearance="both" title="Psion Series 3a: the System screen"
import Psion

PsionScreen {
  SystemScreen {
    AppColumn {
      AppIcon("Data", icon: "data")
      FileName("Data")
    }
    AppColumn {
      AppIcon("Word", icon: "word").running()
      FileName("Letter").running()
      FileName("Report").selected()
    }
    AppColumn {
      AppIcon("Agenda", icon: "agenda")
      FileName("Diary")
    }
    AppColumn {
      AppIcon("Time", icon: "time")
    }
    AppColumn {
      AppIcon("World", icon: "world")
    }
    AppColumn {
      AppIcon("Calc", icon: "calc")
    }
    MoreArrow(icon: "arrow-right")
  }
  StatusWindow {
    Text("System")
    Drives()
    StatusClock("Mon 6 Sep")
  }
}
```

The mockup is drawn with the [Psion Series 3a](../packs/psion.md) pack.

## The Apple Newton

By 1990 many companies thought that a pad and pen would be the next kind of computer: most managers
did not type, and everyone could write.[^chm-pen] The first pen computers, such as the GRiDPad and
the EO Personal Communicator, were large and expensive, and the Computer History Museum says that
about a billion dollars of investment was lost on them.[^chm-pen]

Apple's Newton was the project of its chief executive, John Sculley, and Sharp's Wizard organiser
had inspired it.[^chm-pen][^chm-handhelds] A booklet Apple published in 1992 promised a pad that
would turn handwriting into text and rough sketches into neat diagrams.[^newton-tech] The first
Newton arrived in 1993 as the MessagePad, after six years and about $100 million of development by the
Computer History Museum's count. Its handwriting recognition was poor and its price high, and a
newspaper comic strip made fun of it.[^chm-pen]

### Newton 2.0 and 2.1

The second version of the Newton system shipped in December 1995 on the MessagePad 120, and Apple
named better handwriting recognition first among its improvements.[^newton20] Pen Computing
magazine explained the change in December 1995:[^pencomputing]

- the Newton now had two recognisers: one for joined-up writing, still matching words against a
  dictionary, and a new one for printed letters, which used no dictionary and needed no training, so
  names and technical terms could be read;
- before writing, a person chose what the pen would make: **Text**, **Ink Text**, **Shapes** or
  **Sketches**;
- with Ink Text, each word was kept as ink but set in a line like type, so that it could be
  recognised later, or never.

In October 1996 Apple announced two new machines: the MessagePad 2000, with a much faster processor
and a screen of 16 shades of grey, and the eMate 300, a Newton for schools in a case with a keyboard.
Both ran Newton 2.1, and were to ship early in 1997.[^tidbits-96][^emate] Apple's guidelines for
Newton OS 2.1 added keys for moving between fields, choosing from lists and giving commands, for
people who used a keyboard with the Newton.[^newton21]

```mockitdown pack="newton" device="phone" chrome="none" appearance="both" height="480" title="The Newton Notepad: text and ink"
import Newton

MessagePad {
  Notepad {
    FolderTab("Unfiled Notes")
    Note {
      NoteRule("3/14")
      Text("Lunch with Sam at the harbour, 12:30")
      Ink("ask about the modem card")
    }
    Note {
      NoteRule("3/15")
      Ink("Shopping: AA batteries, film, stamps")
    }
    Note {
      NoteRule("3/17")
      Text("Call the dock repair shop")
      Ink("before Friday")
    }
    StatusBar {
      Icon("clock")
      TextButton("New")
      Picker("Show", selection: "Note") { Text("Note"); Text("Checklist"); Text("Outline") }
      Spacer()
      Icon("action")
      Icon("filing")
      CloseBox()
    }
  }
  ButtonBar {
    ButtonBarItem("Names", icon: "names")
    ButtonBarItem("Dates", icon: "dates")
    ButtonBarItem("Extras", icon: "extras")
    ButtonBarItem("Undo", icon: "undo")
    ButtonBarItem("Find", icon: "find")
    ButtonBarItem("Assist", icon: "assist")
    KeyboardButton()
    ButtonBarClock("9:05")
  }
}
```

Drawn with the [Apple Newton pack](../packs/newton.md): the Notepad on Newton OS 2.1, upright on the
MessagePad's screen. Some lines have been recognised and set as typed text; the others are left as
ink, kept as they were written. The button bar along the bottom opens the names, the diary and the
other programs. The notes are invented.

### The end of the Newton

David Gewirtz, reviewing the MessagePad 2000 for TidBITS in May 1997, found its recognition fast and
its screen grown from 320 by 240 dots to 480 by 320. It ran on four AA batteries, for three to six
weeks according to Apple, which he doubted.[^tidbits-mp2k] That month Apple announced that the
Newton would move to a company of its own.[^newton-inc] In February 1998 Apple stopped developing
the Newton system and the products built on it, the MessagePad 2100 and the eMate 300 among
them.[^newton-end]

## The IBM Simon

The Simon, built by IBM and sold by the telephone company BellSouth, put a mobile phone and an
organiser in one case about 20 centimetres long.[^simon-lexikon][^chm-smartphones] It had no keys
for dialling: numbers and words were typed on a touch screen. It also sent faxes, and had a sketchpad
for drawing.[^chm-smartphones][^simon-lexikon]

The Computer History Museum calls it the first smartphone, and says it flopped: it was brick-like in
weight and looks, cost $899, and gave less than 30 minutes of talking.[^chm-smartphones] The museum
dates it to 1993; an encyclopedia of computing, and the television programme Computer Chronicles,
which showed it at the Consumer Electronics Show, put it in 1994.[^chm-smartphones][^simon-lexikon][^ces94]
It has no pack, so it is not drawn here.

## General Magic and Magic Cap

General Magic began inside Apple. Its founders' mission statement was written in May 1990, "when General Magic
emerged from an in-house project at Apple Computer and became a company", Wired reported in 1994;[^wired-gm]
two of its three founders, Bill Atkinson and Andy Hertzfeld, had built the Macintosh.[^wired-gm][^mactech-gm]
IEEE Spectrum tells how Marc Porat persuaded Apple's chief executive, John Sculley, to spin the project off as
an independent company, with Apple keeping a stake of 10 percent.[^ieee-gm] General Magic was incorporated in
California in 1990 and gathered Sony, Motorola, AT&T, Matsushita and Philips, with Apple, around its
work.[^gm-10k][^mactech-gm]

It built two things. Magic Cap was a system for small communicating devices, with e-mail, fax, telephone and
paging built in; Telescript was a language for programs that could travel from one device to another across a
network and act there for their owner.[^gm-10k] Magic Cap showed its programs as places: the **Desk** where
you start, with the in box, the out box and the file cabinet on the wall and the phone, the name cards and the
datebook on the desk top; the **Hallway**, whose doors open into rooms such as the Library and the Game room;
and **Downtown**, a street of buildings, among them the office of AT&T's PersonaLink service. "Your Magic Link
has a geography modelled on that of the world, with rooms along hallways and buildings along a street",
Sony's User's Guide explains.[^sony-pic1000] A name bar along the top and a control bar of tools along the
bottom stayed on every screen.[^mactech-gm]

The first devices to carry it, General Magic called personal intelligent communicators. Sony shipped the
**Magic Link** in September 1994, and Motorola the **Envoy** in December;[^gm-10k] both had a touch screen of
480 by 320 dots in four levels of grey.[^mactech-gm][^sony-pic1000] AT&T ran PersonaLink, an online service
built on Telescript, from 1994 until August 1996; Sony and Motorola later stopped making the
devices.[^gm-10k]

```mockitdown pack="magic-cap" device="phone" chrome="none" appearance="both" title="Magic Cap 1.0: the hallway, with doors to the rooms"
import MagicCap

MagicCapScreen {
  NameBar {
    SceneName("Hallway")
    Text("Monday, October 3")
    Destination("Desk")
  }
  Hallway {
    Door("Library")
    Door("Controls")
    Door("Storeroom")
    Door("Game room")
    SceneArrow(icon: "arrow-right")
  }
  ControlBar {
    Tool("Desk", icon: "desk")
    Tool("Stamper", icon: "stamper")
    Tool("Magic lamp", icon: "lamp")
    Tool("Tote bag", icon: "tote")
    Tool("Tool holder", icon: "toolbox")
    Tool("Keyboard", icon: "keys")
    Tool("Trash truck", icon: "truck")
  }
}
```

The mockup shows the room metaphor: the hallway with its doors, the name bar above and the tools below. It is
drawn with the [Magic Cap 1.0](../packs/magic-cap.md) pack.

The Computer History Museum says Magic Cap never succeeded but pioneered many features of networked
computing, and that its best-known machines were not pen-based, which left them out of step with
their time.[^chm-wireless] General Magic itself listed Apple's Newton, Sharp's Zaurus and Psion's
Series 3 among its competitors.[^gm-10k] It went into bankruptcy in December 2002 and wound down its
affairs.[^gm-8k]

## Palm OS and Graffiti

Jeff Hawkins had designed the GRiDPad, and his handwriting recognition for it led to Graffiti. He
founded Palm Computing, incorporated in January 1992, with Donna Dubinsky as its chief
executive.[^chm-pen][^chm-palm][^palm-s1] Palm first wrote software for the Zoomer, a pen handheld
made with Casio, GeoWorks and Tandy, which was big, slow and expensive, and flopped.[^chm-palm]

Hawkins concluded that a handheld should be an accessory to the personal computer, not its
replacement. He tested the idea with a wooden model in his shirt pocket and a chopstick for a
pen.[^chm-palm] Palm had enough money to develop the PalmPilot but not to launch it, so it let U.S.
Robotics buy it in September 1995, and its first handheld came out in 1996.[^chm-palm][^palm-s1] The
Computer History Museum calls the PalmPilot the first wildly popular handheld computer. It sold for
$299, fitted a shirt pocket, and kept its data matched with the desktop by one press of a button on
its cradle.[^chm-palm]

### Graffiti

Graffiti was a bet that people would learn a new way of writing if it was recognised reliably. Each
letter was a simplified shape, and every letter was written on the same spot, in a box printed below
the screen. Experts reached 40 words a minute.[^chm-palm] Palm counted Graffiti, with its HotSync
synchronisation, among the technologies its business rested on.[^palm-s1]

Xerox sued in April 1997, saying Graffiti used its patent on single-stroke handwriting
("unistrokes").[^palm-s1][^palmsource-10k] The case went back and forth between the courts for
years; from the end of 2002 Palm's software company offered Graffiti 2, built in part on another
company's recogniser, Jot. In May 2004 a court found the patent invalid, and in June Xerox
appealed.[^palmsource-10k] How the appeal ended is not told here, because no source for it was
checked.

```mockitdown pack="palm" device="phone" chrome="none" appearance="both" height="440" title="Palm OS: Memo Pad and its Record menu"
import PalmOS

PalmScreen {
  Form {
    FormTitle("Memo 2 of 9") {
      Spacer()
      CategoryTrigger("Business")
    }
    HStack(spacing: 2) {
      Field(text: "Trip to Chicago\n- confirm the hotel\n- print the slides\n- charge the phone\n- HotSync before leaving\nTaxi at 7:15", kind: "multiline", rows: 10)
      ScrollBar(value: 0)
    }
    Spacer()
    HStack(spacing: 6) {
      Button("Done")
      Button("Details...")
    }
  }
  MenuBar {
    MenuTitle("Record", open: true) {
      MenuItem("New Memo", shortcut: "N")
      MenuItem("Delete Memo...", shortcut: "D")
      MenuItem("Beam Memo", shortcut: "B")
    }
    MenuTitle("Edit")
    MenuTitle("Options")
  }
  SilkscreenArea()
}
```

Drawn with the [Palm OS pack](../packs/palm.md): Memo Pad on Palm OS 3.5, with the Record menu open.
Each command shows at its right the letter that, written after the command stroke in the Graffiti
area, gives the command without opening the menu. Below the screen, printed on the case, are the
Graffiti box and the buttons for the applications, the menu, the calculator and Find. The memo is
invented.

### Colour, spin-offs and phones

By the end of 1999 Palm had sold more than 5.5 million handhelds, and a market research firm gave it
68% of the handheld market in 1998. Other makers built machines on Palm OS under licence, among them
Handspring, founded by two of Palm's own founders.[^palm-s1] In February 2000 the Palm IIIc brought
Palm OS 3.5 and a colour screen. TidBITS noted that colour handhelds running Windows CE were already
on sale but were hampered by poor battery life; the IIIc had a rechargeable battery, and Palm
estimated two weeks between charges.[^palm][^tidbits-palmc]

Palm, sold with U.S. Robotics to 3Com in June 1997, became a company of its own on the stock market
in March 2000.[^palm-s1][^palmone-10k] Palm OS 5 moved to ARM processors, and the first products with
it shipped in October 2002.[^palmsource-10k] In October 2003 Palm split in two: PalmSource kept the
system and licensed it, and the maker of the handhelds, renamed palmOne, bought
Handspring.[^palmsource-10k][^palmone-10k] For the Treo phones Hawkins gave a thumb keyboard like a
BlackBerry's instead of the pen.[^chm-smartphones]

## Windows CE and Pocket PC

Microsoft's answer was Windows CE. The first machines, called handheld PCs, went on sale in November
1996 from Casio, Compaq, Hewlett-Packard and others.[^ms-hpc] They had a small keyboard as well as a
stylus, ran for weeks on two AA batteries, and looked like Windows 95, with a Start button and a
taskbar, so that people who knew Windows could use them at once. A program on the desktop computer
synchronised them automatically.[^ms-hpc]

In January 1998 Microsoft added the Palm PC, a smaller machine on Windows CE 2.0. It took input by
voice, ink, a keyboard drawn on the screen, or handwriting recognition.[^ms-palmpc] In April 2000
Microsoft launched the Pocket PC with Casio, Compaq, Hewlett-Packard and Symbol, at $299 to $599. It
carried pocket versions of Word, Excel and Internet Explorer, and a book reader with ClearType,
Microsoft's smoothing of letters on the screen.[^ms-pocketpc] Windows CE 3.0, with tools for writing
programs for the Pocket PC, followed in June.[^ms-ce3]

Pocket PC 2002, announced in September 2001 and in shops from 4 October, let people change the look
of the Today screen with "skins", was ready for several kinds of wireless network, and made exchanging
data with Palm handhelds easier.[^ms-ppc2002][^pocketpc] The Computer History Museum calls Windows CE
Microsoft's first serious mobile operating system, and Compaq's iPAQ one of the best known of its
handhelds.[^chm-handhelds]

```mockitdown pack="wince" device="phone" chrome="none" appearance="both" height="640" title="Pocket PC 2002: the Today screen and the Start menu"
import PocketPC

PocketPC {
  NavigationBar("Start") {
    Icon("connectivity")
    Icon("speaker")
    Text("8:47")
  }
  TodayScreen {
    TodayItem("Monday, March 18, 2002", icon: "windows-logo", kind: "date")
    TodayItem("Sam Rivera", subtitle: "Harbour Supplies, 555-0142", icon: "contacts")
    TodayItem("Sales review", subtitle: "9:30 AM - 10:30 AM (Room 2)", icon: "calendar")
    TodayItem("4 Unread", subtitle: "Inbox", icon: "inbox")
    TodayItem("2 Active tasks", icon: "tasks")
  }
  StartMenu {
    RecentPrograms {
      MenuItem(icon: "word")
      MenuItem(icon: "excel")
      MenuItem(icon: "ie")
      MenuItem(icon: "media")
      MenuItem(icon: "calculator")
      MenuItem(icon: "solitaire")
    }
    MenuItem("Today", icon: "windows-logo")
    MenuItem("ActiveSync", icon: "activesync")
    MenuItem("Calendar", icon: "calendar")
    MenuItem("Contacts", icon: "contacts")
    MenuItem("Inbox", icon: "inbox")
    MenuItem("Internet Explorer", icon: "ie")
    MenuItem("Notes", icon: "notes")
    MenuItem("Tasks", icon: "tasks")
    Divider()
    MenuItem("Programs", icon: "programs")
    MenuItem("Settings", icon: "settings")
    MenuItem("Find", icon: "find")
    MenuItem("Help", icon: "help")
  }
  CommandBar {
    NewMenu()
    Spacer()
    InputPanelButton()
  }
}
```

Drawn with the [Windows CE pack](../packs/wince.md): Pocket PC 2002,[^ms-ppc2002] with the Start menu dropped from
the Windows flag over the Today screen, which gathers the day's appointment, the unread mail and the
tasks. The Start menu and the bars come from desktop Windows, moved to the top and the bottom of a
small upright screen. ActiveSync is the program that synchronised with the desktop. The
appointments and names are invented.

## Psion, EPOC and Symbian

Psion was started as a software company by the English physicist David Potter and Charles Davies.
Its Organiser of 1984 made it, the Computer History Museum says, the first successful handheld
computer company. Its Series 3, a small computer with a keyboard and a graphical interface, sold
about 1.5 million; most Europeans had no personal computer, so a Psion was often its owner's only
one.[^chm-handhelds]

In June 1997 Psion launched the Series 5 with a new system, EPOC32, which took both pen and keyboard
input and was designed, its makers wrote, for "demanding battery management".[^epoc32] A year later,
in June 1998, Psion, Ericsson and Nokia formed Symbian to license EPOC to makers of phones that could
also compute; Psion's software company had traded under its own name until then.[^symbian][^epoc32]
The Computer History Museum says the Psion platform, as Symbian, came to run half the world's
smartphones, and brought popular smartphones to Europe.[^chm-handhelds][^chm-smartphones] The
Series 3a, which came before them, is drawn in [Psion and the Series 3](#psion-and-the-series-3); EPOC32 and
Symbian have no pack, so they are not drawn here.

## BlackBerry

Research In Motion (RIM), of Waterloo in Canada, built two-way pagers for e-mail on the Mobitex
radio network before BlackBerry.[^chm-wireless][^rim-950] Its Inter@ctive Pager 950 of August 1998
had a full keyboard, a wheel turned by the thumb to move through its menus, and a backlit screen of
six or eight lines, and ran for three weeks on a single AA battery.[^rim-950] The Computer History
Museum credits RIM with popularising the keyboard typed with two thumbs, which, with better
handwriting recognition, relieved the tiny keys of earlier handhelds in the mid-1990s.[^chm-input]

In January 1999 RIM introduced BlackBerry, which it called the first complete, secure, integrated
wireless e-mail solution. The handheld, with a thumb keyboard and trackwheel, received a company's
e-mail as it arrived, without dialling in: "email finds the user", RIM wrote. It sat in a cradle to
synchronise with the desktop computer, and was to ship in February.[^rim-blackberry]

### From pager to smartphone

The BlackBerry 5810 of March 2002 added a telephone, for GSM networks, to the keyboard and
trackwheel, and was built on Java.[^rim-5810] The Computer History Museum calls it the first RIM
e-mail machine that was also a full-function smartphone.[^chm-smartphones] The BlackBerry Pearl of
September 2006 replaced the wheel with a small trackball that scrolled up, down and sideways, with
menu and escape keys beside it, and brought a camera "for the first time", RIM said.[^rim-pearl] The
Bold 9700 of October 2009 replaced the trackball with a touch-sensitive trackpad, and ran BlackBerry
OS 5.0 on a screen of 480 by 360 dots above a full keyboard.[^rim-bold]

```mockitdown pack="blackberry" device="phone" chrome="none" appearance="both" height="360" title="BlackBerry OS 5: Messages and the menu"
import BlackBerry

MainScreen {
  Banner {
    Text("8:15a")
    Spacer()
    Indicator("3", icon: "msg-unread")
    Indicator("3G", icon: "signal", kind: "signal")
    Indicator(icon: "battery")
  }
  TitleBar("Messages", logo: "messages") {
    Text("3 new")
  }
  ListField {
    ListRow("Wed, Nov 25, 2009", kind: "date")
    ListRow("Sam Rivera", subtitle: "Contract signed, see attached", detail: "8:12a", icon: "msg-unread").selected()
    ListRow("Harbour Supplies", subtitle: "Your order has shipped", detail: "7:40a", icon: "msg-unread")
    ListRow("Lee Park", subtitle: "Running ten minutes late", detail: "7:05a", icon: "text-messages")
    ListRow("Tue, Nov 24, 2009", kind: "date")
    ListRow("Lee Park", subtitle: "Re: Budget for next year", detail: "6:30p", icon: "msg-read")
    ListRow("Sam Rivera", subtitle: "Re: Slides for the visit", detail: "4:02p", icon: "msg-sent")
  }
  MenuPopup {
    MenuItem("Help", icon: "help")
    MenuItem("Open", icon: "open")
    MenuItem("Mark Unopened", icon: "msg-unread")
    MenuItem("Reply", icon: "reply").selected()
    MenuItem("Forward", icon: "forward")
    MenuItem("Reply to All", icon: "reply-all")
    MenuItem("Delete", icon: "delete")
    Divider()
    MenuItem("Compose Email", icon: "compose")
    MenuItem("Search", icon: "search")
    MenuItem("Options", icon: "options")
  }
}
```

Drawn with the [BlackBerry pack](../packs/blackberry.md): Messages on BlackBerry OS 5, on the Bold's
wide screen. The mail pushed to the handheld is listed newest first, and the menu opened with the
BlackBerry key lists what can be done with the message in the highlight, moved by the thumb on the
trackpad. The messages are invented.

## Small screens, batteries and memory

The Computer History Museum puts the problem plainly: for handhelds, engineers had to rethink the user
interface from scratch, because small screens and tiny or missing keyboards demanded new
approaches.[^chm-input] The systems on this page show three answers:

- **Write on the screen.** The Newton read ordinary handwriting, and kept what it could not read as
  ink.[^pencomputing] Palm asked people to learn Graffiti instead, in return for recognition that
  worked.[^chm-palm] Windows CE offered handwriting and a keyboard drawn on the screen.[^ms-palmpc]
- **Type with the thumbs.** RIM built a keyboard small enough for two thumbs and a wheel for the
  rest, and left out the pen.[^rim-950][^rim-blackberry]
- **Copy, do not replace.** Palm, Microsoft and RIM all made synchronisation with the desktop part of
  the product, so that the handheld only had to show and change what its owner
  carried.[^chm-palm][^ms-hpc][^rim-blackberry]

Batteries shaped every design. The handheld PCs of 1996 ran for weeks on two AA cells, the MessagePad
2000 on four, RIM's pager for three weeks on one; the first colour screens brought that down to about
two weeks between charges.[^ms-hpc][^tidbits-mp2k][^rim-950][^tidbits-palmc] Memory was counted in
megabytes: RIM's first BlackBerry had 2 MB of flash memory, the Palm IIIc 8 MB, the Bold 9700 of 2009
256 MB.[^rim-blackberry][^tidbits-palmc][^rim-bold] Psion wrote in 1997 that an EPOC32 word processor
needed only about 100 kilobytes of program, run straight from read-only memory.[^epoc32] The Computer
History Museum sums up the change: early on, the hard part was making cheap screens; later, it was
battery life.[^chm-input]

## Which came first

Claims that a handheld was "the first" are common, and most need a qualification:

- **A successful handheld company**: the Computer History Museum names Psion, with its Organiser of
  1984.[^chm-handhelds]
- **The smartphone**: the Computer History Museum calls the IBM Simon, which was not a success, the
  first smartphone, and the Nokia 9000 probably the first with a web browser.[^chm-smartphones]
- **A popular handheld**: the Computer History Museum calls the PalmPilot the first wildly popular
  handheld computer, and the GRiDPad, not the earlier Linus Write-Top, the first tablet computer to
  succeed.[^chm-palm][^chm-pen]
- **Wireless e-mail**: RIM called BlackBerry the first complete, secure, integrated wireless e-mail
  solution, a claim made in its own announcement of 1999.[^rim-blackberry]

## Where the sources differ

**The Simon's year and price.** The Computer History Museum dates the Simon to 1993 and gives its
price as $899.[^chm-smartphones] An encyclopedia of computing says BellSouth introduced it in 1994 at
$900, and Computer Chronicles filmed it at the Consumer Electronics Show of 1994.[^simon-lexikon][^ces94]
This page gives both years.

**When the Magic Link shipped.** General Magic's annual report says Sony began shipping it in September
1994;[^gm-10k] an article written with General Magic's staff for MacTech in May 1995 says "last October", and
the Envoy two months later.[^mactech-gm] This page gives September, from the company's report.

**How long the Newton took.** Apple's booklet of 1992 speaks of four years of work so
far;[^newton-tech] the Computer History Museum says the Newton had been six years in development
when it arrived in 1993.[^chm-pen] The two may count from different starts.

**Newton 2.0 or 2.1.** Apple's announcement of the eMate 300 in October 1996 spoke of programs written
for the Newton 2.0 operating system;[^emate] TidBITS reported the same day that the MessagePad 2000
and the eMate would run Newton 2.1, and Apple's own guidelines of that month use the name Newton OS
2.1.[^tidbits-96][^newton21] This page, like the timeline, says 2.1.

**The first handheld PCs.** Microsoft's announcement is datelined 18 November 1996 in its text and
dated 19 November above it.[^ms-hpc] This page gives the month.

## Sources

Each source was opened, and the fact it supports checked, on the date given.

[^chm-pen]: "The Pen is Mightier than the Keyboard?", Revolution exhibition, Computer History Museum: pen computers seen as the next wave, in an era when most managers did not type; the EO and the Newton big, expensive and slow; about a billion dollars of investment lost; the GRiDPad, after the Linus Write-Top, the first tablet to succeed, its recognition by Jeff Hawkins leading to Graffiti; the Newton Sculley's project, arriving in 1993 after six years and about $100 million, with poor recognition and a high price; a comic strip lampooning it. <https://www.computerhistory.org/revolution/mobile-computing/18/319> (checked 2026-12-16).
[^chm-handhelds]: "Handhelds Branch Out", Revolution exhibition, Computer History Museum: Sharp's Wizard inspired the Newton; Compaq's iPAQ one of the best-known Windows CE handhelds, Windows CE Microsoft's first serious mobile operating system; Psion launched by David Potter and Charles Davies, its Organiser of 1984 making it the first successful handheld computer company, often its owner's only computer in Europe; the platform became Symbian and ran half the world's smartphones; the Series 3 sold about 1.5 million. <https://www.computerhistory.org/revolution/mobile-computing/18/320> (checked 2026-12-16).
[^psion-3a]: "Psion Series 3a User Guide", Psion PLC, version 1.0, July 1993, "© Copyright Psion PLC 1991-1993": Appendix B, Specification, a 480x160 graphics screen and 8 touch-sensitive buttons for application selection; Appendix C, For Series 3 users, 480x160 pixels, four times as many as on the Series 3, and a grey plane displaying black, grey and white; the System screen and the built-in applications; the Menu key and the Psion key's shortcuts. Internet Archive. <https://archive.org/details/series-3a-user-guide-1993> (checked 2026-12-17).
[^chm-palm]: "The PalmPilot", Revolution exhibition, Computer History Museum: the first wildly popular handheld computer; an accessory to the PC with one-button synchronisation, at $299; the wooden model and chopstick; the Zoomer of Casio, Palm, GeoWorks and Tandy; Palm acquired by U.S. Robotics to launch it; Graffiti's simplified letters in one box, 40 words a minute; Hawkins founded Palm, with Donna Dubinsky as chief executive. <https://www.computerhistory.org/revolution/mobile-computing/18/321> (checked 2026-12-16).
[^chm-wireless]: "Networked Handhelds", Revolution exhibition, Computer History Museum: Magic Cap never succeeded commercially but pioneered many features of networked computing; the Magic Link and the Envoy not pen-based; RIM's pre-BlackBerry products on Mobitex pager networks, with a clean interface and a thumb keyboard. <https://www.computerhistory.org/revolution/mobile-computing/18/323> (checked 2026-12-16).
[^chm-smartphones]: "Phones Get Smart", Revolution exhibition, Computer History Museum: the Simon of 1993, the first smartphone, a touch screen instead of buttons, brick-like, under 30 minutes of talk time, $899, a sketchpad, a flop; the Nokia 9000 probably the first smartphone with a web browser; Hawkins gave the Treo a BlackBerry-like thumb keyboard; Symbian brought popular smartphones to Europe; the BlackBerry 5810 the first RIM e-mail machine that was a full-function smartphone. <https://www.computerhistory.org/revolution/mobile-computing/18/341> (checked 2026-12-16).
[^chm-input]: "Interfaces to Go", Revolution exhibition, Computer History Museum: engineers had to rethink user interfaces from scratch for handhelds, whose small screens and tiny keyboards demanded new approaches; in the mid-1990s handwriting recognition and the two-thumb keyboards popularised by RIM offered relief; early on the problem was cheap screens, now battery life. <https://www.computerhistory.org/revolution/mobile-computing/18/344> (checked 2026-12-16).
[^newton-tech]: "Apple Newton Technology", Apple, June 1992: four years of work; handwriting turned into text and sketches into diagrams. Internet Archive. <https://archive.org/details/apple-newton-technology-june-1992-l-0275-ll-a> (checked 2026-12-16).
[^newton20]: "Newton 2.0 Wins 'Mobility Award' at Mobile Insights '96", press release, Apple, 4 March 1996: Newton 2.0 first on the MessagePad 120, shipping since December 1995, with improved handwriting recognition. Internet Archive copy. <https://web.archive.org/web/19990116223337/http://product.info.apple.com:80/pr/press.releases/1996/q2/960304.pr.rel.newton.html> (checked 2026-12-16).
[^pencomputing]: "First Look: Newton OS 2.0", Pen Computing no. 7, December 1995: two recognisers, the one for printed text using no dictionary and no training; the choice of Text, Ink Text, Shapes or Sketches; Ink Text for deferred recognition. Internet Archive copy. <https://web.archive.org/web/20220330084907/http://www.pencomputing.com/developer/newton_20.html> (checked 2026-12-16).
[^tidbits-96]: Geoff Duncan, "Two New Newtons", TidBITS, 28 October 1996: the MessagePad 2000 with a 161.9 MHz StrongARM processor and a screen of 16 levels of grey; the eMate 300 with a keyboard; both running the Newton 2.1 operating system, in the first quarter of 1997. Internet Archive copy. <https://web.archive.org/web/20220815074038/https://tidbits.com/1996/10/28/two-new-newtons/> (checked 2026-12-16).
[^emate]: "New Apple eMate 300 Mobile Computer Puts Learning At Students' Fingertips Anytime, Anyplace", press release, Apple, 28 October 1996: a mobile computer for education with a keyboard; applications developed for the Newton 2.0 operating system. Internet Archive copy. <https://web.archive.org/web/19981205071552/http://product.info.apple.com:80/pr/press.releases/1997/q1/961028.pr.rel.emate.html> (checked 2026-12-16).
[^newton21]: "User Interface Guidelines for Newton OS 2.1 Keyboard Enhancements", Apple, draft 2 of 2 October 1996: the keyboard features of Newton OS 2.1, moving between fields, operating lists and keyboard commands. Internet Archive. <https://archive.org/details/user-interface-guidelines-for-newton-os-2.1-keyboard-enhancements> (checked 2026-12-16).
[^tidbits-mp2k]: David Gewirtz, "MessagePad 2000: New Newton Exceeds Expectations", TidBITS, 12 May 1997: fast recognition; the screen grown from 320 by 240 to 480 by 320; four AA batteries, three to six weeks claimed. Internet Archive copy. <https://web.archive.org/web/20211211060543/https://tidbits.com/1997/05/12/messagepad-2000-new-newton-exceeds-expectations/> (checked 2026-12-16).
[^newton-inc]: "Apple Announces Newton Subsidiary", press release, Apple, 22 May 1997. Internet Archive copy. <https://web.archive.org/web/19990117012938/http://product.info.apple.com:80/pr/press.releases/1997/q3/970522.pr.rel.newton.html> (checked 2026-12-16).
[^newton-end]: "Apple Discontinues Development of Newton OS", press release, Apple, 27 February 1998: no further development of the Newton operating system and the products built on it, including the MessagePad 2100 and the eMate 300. Internet Archive copy. <https://web.archive.org/web/19990117010349/http://www.apple.com:80/pr/library/1998/feb/27newton.html> (checked 2026-12-16).
[^simon-lexikon]: "Simon Cellular Phone/PDA (1994)", History of Computing, Lexikon Services, an encyclopedia: introduced in 1994 by BellSouth Cellular, designed and built by IBM; $900; a fax modem; a touch-sensitive screen; 8 by 2.5 by 1.5 inches. Copy kept in Bill Buxton's collection. Internet Archive copy. <https://web.archive.org/web/20131204232828/http://research.microsoft.com/en-us/um/people/bibuxton/buxtoncollection/a/pdf/description%20SimonCellular-PDA.pdf> (checked 2026-12-16).
[^ces94]: "CES 1994", Computer Chronicles, 1994: the Simon Personal Communicator and General Magic among the products shown at the Consumer Electronics Show in Las Vegas. Internet Archive. <https://archive.org/details/CC-CES1994-Episode1123> (checked 2026-12-16).
[^gm-10k]: General Magic, Inc., annual report on Form 10-K for 1996, filed 31 March 1997: incorporated in California in May 1990; Magic Cap with e-mail, fax, telephone and paging, and Telescript agents moving across a network; Sony's Magic Link from September 1994, Motorola's Envoy from December 1994, both since stopped; AT&T's PersonaLink from 1994, ended August 1996; competitors including the Newton, the Zaurus and the Psion Series 3. <https://www.sec.gov/Archives/edgar/data/933524/0000891618-97-001534.txt> (checked 2026-12-16).
[^wired-gm]: Steven Levy, "Bill and Andy's Excellent Adventure II", Wired, 1 April 1994: the mission statement written in May 1990, "when General Magic emerged from an in-house project at Apple Computer and became a company"; Andy Hertzfeld and Bill Atkinson two of its three co-founders. <https://www.wired.com/1994/04/general-magic/> (checked 2026-12-20).
[^ieee-gm]: Allison Marsh, "In 1989, General Magic Saw the Future of Smartphones", IEEE Spectrum, 29 December 2021: the Paradigm project at Apple in 1989; Porat persuaded Sculley to spin it off as an independent company, Apple keeping a 10 percent stake; the Envoy's desk, hallway and rooms. <https://spectrum.ieee.org/general-magic-motorola-envoy> (checked 2026-12-20).
[^mactech-gm]: Richard Clark, Scott Knaster and the staff of General Magic, "Making Magic", MacTech, volume 11, number 5 (May 1995): Apple's board gave its blessing and General Magic was born, with members of the original Macintosh team; the alliance of Apple, Sony, Motorola, AT&T, Matsushita and Philips; Sony shipped the Magic Link "last October", Motorola the Envoy two months later; a 480 x 320 screen with 4 levels of gray; the name bar and the control bar. <https://web.archive.org/web/20260713101001/http://preserve.mactech.com/articles/mactech/Vol.11/11.05/MakingMagic/index.html> (checked 2026-12-20).
[^sony-pic1000]: "Magic Link User's Guide PIC-1000", Sony, 1994: the desk, the hallway and its rooms, Downtown and the AT&T PersonaLink center; "a geography modelled on that of the world, with rooms along hallways and buildings along a street"; a 480 x 320 dot screen in 4 levels of grey. Internet Archive. <https://archive.org/download/magic_cap_os_archive/Documents.zip/Documents%2FSony%20PIC-1000%20PDA%20User%20Guide.pdf> (checked 2026-12-20).
[^gm-8k]: General Magic, Inc., current report on Form 8-K, filed 26 September 2003: a voluntary chapter 11 case from 11 December 2002, then an orderly liquidation and wind-down. <https://www.sec.gov/Archives/edgar/data/933524/0000891618-03-004950.txt> (checked 2026-12-20).
[^palm-s1]: Palm, Inc., registration statement on Form S-1/A, filed 1 March 2000: incorporated January 1992; acquired by U.S. Robotics in September 1995 and with it by 3Com in June 1997; first handheld in 1996; over 5.5 million sold by the end of 1999; 68% of the market in 1998 by IDC; HotSync and Graffiti; licensees including Handspring, formed by two of its founders; Xerox's suit of 28 April 1997. <https://www.sec.gov/Archives/edgar/data/1100389/000092838500000517/0000928385-00-000517.txt> (checked 2026-12-16).
[^palmsource-10k]: PalmSource, Inc., annual report on Form 10-K, filed 20 August 2004: the Xerox suit over the "Unistrokes" patent and its course to final judgment for the defendants in May 2004, Xerox appealing in June 2004; Graffiti 2, with a part of CIC's Jot, offered from the end of 2002; Palm OS 5 on ARM, first products October 2002; PalmSource spun off on 28 October 2003. <https://www.sec.gov/Archives/edgar/data/1178056/000119312504144437/0001193125-04-144437.txt> (checked 2026-12-16).
[^palmone-10k]: palmOne, Inc., annual report on Form 10-K, filed 5 August 2004: Palm's initial public offering in March 2000; PalmSource distributed on 28 October 2003; Handspring acquired on 29 October 2003 and the company renamed palmOne. <https://www.sec.gov/Archives/edgar/data/1100389/000119312504131553/0001193125-04-131553.txt> (checked 2026-12-16).
[^palm]: "Palm, Inc. Introduces the Palm IIIc", press release, Palm, 22 February 2000: the Palm IIIc, with Palm OS 3.5. Internet Archive copy. <https://web.archive.org/web/20110725232735/http://investor.palm.com/releasedetail.cfm?ReleaseID=339196> (checked 2026-12-16).
[^tidbits-palmc]: TidBITS Staff, "Palm Adds Color, Boosts Memory to Handhelds", TidBITS, 22 February 2000: the Palm IIIc's colour screen, 8 MB and rechargeable battery, about two weeks between charges by Palm's estimate; colour Windows CE handhelds hampered by poor battery performance. Internet Archive copy. <https://web.archive.org/web/20220813125023/https://tidbits.com/2000/02/22/palm-adds-color-boosts-memory-to-handhelds/> (checked 2026-12-16).
[^ms-hpc]: "Microsoft Announces Broad Availability of Handheld PCs With Windows CE", Microsoft, datelined 18 November 1996 and dated 19 November: the first handheld PCs in shops, from Casio, Compaq, Hewlett-Packard and others; an interface like Windows 95 with the Start button and taskbar; keyboard or stylus; weeks on two AA batteries; automatic desktop synchronisation. <https://news.microsoft.com/source/1996/11/19/microsoft-announces-broad-availability-of-handheld-pcs-with-windows-ce/> (checked 2026-12-16).
[^ms-palmpc]: "Microsoft Introduces Palm PC, PC Companion Powered by Windows CE 2.0", Microsoft, 8 January 1998: input by voice, ink, a soft keyboard or handwriting recognition. <https://news.microsoft.com/source/1998/01/08/microsoft-introduces-palm-pc-pc-companion-powered-by-windows-ce-2-0/> (checked 2026-12-16).
[^ms-pocketpc]: "Microsoft Releases Next-Generation PDA, the Pocket PC", Microsoft, 19 April 2000: Pocket PCs from Casio, Compaq, Hewlett-Packard and Symbol at $299 to $599; Pocket Word, Excel and Internet Explorer; Microsoft Reader with ClearType. <https://news.microsoft.com/source/2000/04/19/microsoft-releases-next-generation-pda-the-pocket-pc/> (checked 2026-12-16).
[^ms-ce3]: "Microsoft Announces Windows CE 3.0 and New Development Tools At WinHEC 2000", Microsoft, 25 April 2000: Windows CE 3.0 available in June; tools for applications for the Pocket PC. <https://news.microsoft.com/source/2000/04/25/microsoft-announces-windows-ce-3-0-and-new-development-tools-at-winhec-2000/> (checked 2026-12-16).
[^ms-ppc2002]: "Microsoft Means Business: Announcing Pocket PC 2002", Microsoft, 6 September 2001: Today screen skins, wireless connections, easier exchange with Palm devices, in shops on 4 October 2001. <https://news.microsoft.com/source/2001/09/06/microsoft-means-business-announcing-pocket-pc-2002/> (checked 2026-12-16).
[^pocketpc]: "Signed, Sealed and Delivered: Pocket PC 2002 Devices Land in Stores Everywhere", Microsoft, 4 October 2001. <https://news.microsoft.com/source/2001/10/04/signed-sealed-and-delivered-pocket-pc-2002-devices-land-in-stores-everywhere/> (checked 2026-12-16).
[^epoc32]: "Psion Software launches EPOC32", press release, Psion Software, 16 June 1997: EPOC32 on the Series 5, pen and keyboard input, designed for demanding battery management, a word processor in about 100 KB of code run from ROM; Symbian traded as Psion Software before 24 June 1998. Internet Archive copy. <https://web.archive.org/web/20000829052047/http://www.symbian.com:80/News/1997/pr970616.html> (checked 2026-12-16).
[^symbian]: "Leading mobile communications products manufacturers partner with Psion", press release, Symbian, 24 June 1998: Ericsson, Nokia and Psion form Symbian to license software for wireless information devices. Internet Archive copy. <https://web.archive.org/web/20000829051933/http://www.symbian.com:80/News/1998/pr980624d.html> (checked 2026-12-16).
[^rim-950]: "Research In Motion Unveils Next-Generation Inter@ctive Pager With Full Keyboard", press release, Research In Motion, Waterloo, 26 August 1998: the Inter@ctive Pager 950 for BellSouth, with a keyboard, a thumb-operated roller wheel, a menu-driven interface, a backlit 6- or 8-line screen, three weeks on one AA battery. Internet Archive copy. <https://web.archive.org/web/20001118094900/http://www.rim.net:80/news/press/1998/pr-26_08_1998.shtml> (checked 2026-12-16).
[^rim-blackberry]: "Research In Motion Introduces Wireless Email Solution for Microsoft Exchange Users", press release, Research In Motion, 19 January 1999: BlackBerry, called the first complete, secure, integrated, wireless email solution; 2 MB of flash memory, a thumb-operated trackwheel, a backlit screen; a "push model" of delivery; a docking cradle with synchronisation software; shipping in early February. Internet Archive copy. <https://web.archive.org/web/20010208161924/http://www.rim.net:80/news/press/1999/pr-19_01_1999-01.shtml> (checked 2026-12-16).
[^rim-5810]: "RIM Introduces Java-Based BlackBerry Handheld With Integrated Phone for GSM/GPRS Networks in North America", press release, Research In Motion, 4 March 2002: the BlackBerry 5810 with e-mail, phone, SMS, browser and organiser. Internet Archive copy. <https://web.archive.org/web/20030220163249/http://rim.net:80/news/press/2002/pr-04_03_2002-01.shtml> (checked 2026-12-16).
[^rim-pearl]: "RIM Introduces the BlackBerry Pearl", press release, Research In Motion, 7 September 2006: a trackball for vertical and lateral scrolling with menu and escape keys beside it; a camera, multimedia and a memory slot for the first time. Internet Archive copy. <https://web.archive.org/web/20061019080000/http://www.rim.com/news/press/2006/pr-07_09_2006-03.shtml> (checked 2026-12-16).
[^rim-bold]: "RIM Introduces the New BlackBerry Bold 9700 Smartphone", press release, Research In Motion, 21 October 2009: a touch-sensitive trackpad, a full QWERTY keyboard, a 480 by 360 screen, BlackBerry OS 5.0, 256 MB of flash memory. Internet Archive copy. <https://web.archive.org/web/20120428065332/http://press.rim.com/release.jsp?id=2567> (checked 2026-12-16).
