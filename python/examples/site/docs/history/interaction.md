# Interaction

The [era pages](index.md#how-it-is-organised) follow the systems one after another. This page follows one
thread through all of them: how a person tells a computer what to do. In sixty years the answer went from a
pen of light held against a screen, through the mouse, the keyboard shortcut and the stylus, to a finger on
glass, a crown on a watch and a glance inside a headset. Each change came when new hardware made it possible
and when people had trouble with what came before.[^sketchpad][^buxton]

The page links to the era sections that tell each system's story and adds what they leave out: menus that
appear where the pointer is, dragging, keyboard shortcuts, cut, copy, paste and undo, switching between
programs, and searching. Two tasks everyone knows, choosing a command from a menu and opening a document,
are drawn side by side in four systems of different eras.

## Words used on this page

- **Pointing device**: anything that moves a pointer on the screen or picks a spot on it: a light pen, a
  mouse, a trackball, a trackpad, a stylus or a finger.
- **Mouse button** and **click**: pressing a button on the mouse is a click; two quick clicks are a
  **double-click**, which on most desktops opens what is under the pointer.
- **Menu**: a list of commands to choose from. A **pull-down menu** drops from a title in a menu bar; a
  **pop-up menu** appears where the pointer is; a **context menu** is a pop-up menu that holds the
  commands for the thing under the pointer, usually opened with the right mouse button.
- **Direct manipulation**: acting on the things shown on the screen themselves, for example dragging a
  document's icon into a folder, instead of typing a command that names them.
- **Drag and drop**: pressing a button on an object, moving it while holding the button, and letting go
  over its new place.
- **Keyboard shortcut**: a key, or a combination such as Command and C, that gives a menu's command
  without the menu.
- **Clipboard**: the place where a cut or copied piece of a document waits until it is pasted.
- **Undo**: a command that takes back the last change.
- **Stylus**: a pen with no ink, for a screen that senses where it is pressed.
- **Gesture**: a movement of one or more fingers that means a command, such as a pinch to zoom.
- **Focus**: the one item on a screen that will respond to the next press, shown by a highlight; where
  there is no pointer, as on a television, a remote moves the focus from item to item.

## Pointing at the screen

In the earliest graphical systems, pointing was done on the screen itself. With Ivan Sutherland's
[Sketchpad](research.md#sketchpad), finished as a thesis in January 1963, a person drew with a **light
pen** held against the display and pressed buttons to say what the strokes meant.[^sketchpad]

Douglas Engelbart's group put the pointer on the desk instead. At the
[demonstration of December 1968](research.md#nls-and-the-1968-demo) one hand moved the **mouse**, a block
with buttons, while the other played commands and letters on a **keyset** of five keys, whose 31
combinations entered text and commands while the other hand stayed on the mouse.[^nls-interactive] The
[Alto](research.md#the-xerox-alto), designed at Xerox PARC in 1973, kept both: a mouse with three buttons and
a five-finger keyset.[^alto]

How many buttons a mouse should have was argued for years. The Alto's three left people unsure which
button did what, so the designers of the [Xerox Star](research.md#the-xerox-star), announced in April 1981,
tested six ways of using the buttons, then a seventh built from the best two-button ones, and chose two
buttons: studies of people editing had shown that a single button removed that confusion only at the cost
of far more mistakes in selecting.[^star][^star-retro] Apple went further after
what Andy Hertzfeld, one of the Macintosh's programmers, called a long internal debate: the Lisa and the
[Macintosh](personal-computers.md#the-macintosh) had one button, and the difference was made up by the
double-click and by holding the Shift key while clicking to extend a selection.[^folklore][^byte-mac][^hig87]
Most other makers used three.[^star-retro]

Even so, a mouse was hard for newcomers. When Microsoft tested people on Windows 3.1 while designing
Windows 95, released in August 1995, beginners and some intermediate users had a lot of trouble with the
mouse, especially with double-clicking, and often failed to find what was inside a folder when a
double-click was the only way to open it.[^sullivan][^win95] Bill Buxton, a researcher of input devices,
counts thirty years from the mouse's invention to Windows 95, when it was everywhere.[^buxton]

## Menus: pop-up, pull-down, context

Typed commands have to be remembered; a menu only has to be recognised. Apple's guidelines called the
style "see-and-point (instead of remember-and-type)": the user picks from what the screen shows.[^hig87]

The menus came in three shapes, each solving a problem of the one before:

- **Pop-up menus.** [Smalltalk](research.md#smalltalk-overlapping-windows-and-pop-up-menus) on the Alto
  was, in Butler Lampson's account, the first system to use pop-up menus, together with overlapping windows: a mouse button opened a
  short list of commands where the pointer stood.[^lampson] The Lisa team started from the same idea.[^folklore]
- **Pull-down menus.** A pop-up menu is invisible until it is called; a menu bar shows at all times what a
  program offers. The Lisa's designers moved the commands into menus that drop from titles, first at the top of
  each window and then in one menu bar along the top of the screen, which the Macintosh
  kept.[^folklore][^byte-mac] The Star put its menus on the windows they belonged
  to.[^star-retro]
- **Context menus.** A menu bar lists every command of a program, though only a few apply to what is
  selected. A **context menu** lists only those, next to the thing itself. Windows 95 opened one with the
  right mouse button on any object, and Mac OS 8 added "contextual menus" in July 1997, opened by holding
  the Control key while clicking with the Mac's single button.[^intro95][^macos8] In Microsoft's own
  tests, though, beginners and many intermediate users found commands only where they could see them, in
  menu bars and toolbars, and did not use context menus even after training.[^sullivan]

The same command, Copy, chosen from a menu in four systems, from a research computer of the 1970s to a
pocket organiser of the late 1990s:

<div class="history-compare" markdown>

```mockitdown pack="xerox-alto" width="320" height="250" chrome="none" title="Smalltalk on the Alto: a pop-up menu"
SmalltalkScreen {
  SmalltalkWindow("Workspace") {
    Text("Dear Ana,")
    Text("We row on **Saturday** at nine.")
    Text("Yours, Ben")
  }
  .frame(width: 280, height: 130)
  .position(x: 160, y: 90)
  PopUpMenu {
    MenuItem("again")
    MenuItem("copy").highlighted()
    MenuItem("cut")
    MenuItem("paste")
    MenuItem("doit")
    MenuItem("compile")
    MenuItem("undo")
    MenuItem("cancel")
  }
  .position(x: 220, y: 165)
  Image(systemName: "cursorarrow")
    .position(x: 250, y: 165)
}
```

```mockitdown pack="mac-classic" width="320" height="250" chrome="none" title="Macintosh: the Edit menu"
MenuBar {
  Menu("File")
  Menu("Edit", open: true) {
    MenuItem("Undo", shortcut: "⌘Z")
    MenuSeparator()
    MenuItem("Cut", shortcut: "⌘X")
    MenuItem("Copy", shortcut: "⌘C").selected()
    MenuItem("Paste", shortcut: "⌘V")
    MenuItem("Clear")
  }
  Menu("Search")
  Menu("Format")
}
Desktop {
  DocumentWindow("Letter to Ana", position: .top) {
    VStack(alignment: .leading, spacing: 6) {
      Text("Dear Ana,").font(.callout)
      Text("We row on Saturday at nine.").font(.callout)
      Text("Yours, Ben").font(.callout)
    }
    .padding(8)
  }
  .frame(width: 296, height: 170)
  .offset(x: 12, y: 26)
}
```

```mockitdown pack="win95" width="320" height="250" chrome="none" title="Windows 95: a context menu"
VStack(spacing: 0) {
Desktop {
  Window("Letter to Ana - Notepad", systemImage: "notepad") {
    VStack(alignment: .leading, spacing: 4) {
      Text("Dear Ana,")
      Text("We row on Saturday at nine.")
      Text("Yours, Ben")
    }
    .padding(8)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
  }
  .frame(width: 296, height: 180)
  .position(x: 160, y: 100)
  ContextMenu {
    MenuItem("Undo")
    MenuSeparator()
    MenuItem("Cut")
    MenuItem("Copy").selected()
    MenuItem("Paste")
    MenuItem("Delete")
    MenuSeparator()
    MenuItem("Select All")
  }
  .position(x: 230, y: 170)
}
.frame(maxWidth: .infinity, maxHeight: .infinity)
}
```

```mockitdown pack="palm" device="phone" chrome="none" height="440" title="Palm OS: the Edit menu"
import PalmOS

PalmScreen {
  Form {
    FormTitle("Memo 2 of 9") {
      Spacer()
      CategoryTrigger("Personal")
    }
    Field(text: "Dear Ana,\nWe row on Saturday at nine.\nYours, Ben", kind: "multiline", rows: 8)
    Spacer()
    HStack(spacing: 6) {
      Button("Done")
      Button("Details...")
    }
  }
  MenuBar {
    MenuTitle("Record")
    MenuTitle("Edit", open: true) {
      MenuItem("Undo", shortcut: "U")
      MenuItem("Cut", shortcut: "X")
      MenuItem("Copy", shortcut: "C").selected()
      MenuItem("Paste", shortcut: "P")
      MenuItem("Select All", shortcut: "S")
      MenuItem("Keyboard", shortcut: "K")
      MenuItem("Graffiti Help", shortcut: "G")
    }
    MenuTitle("Options")
  }
  SilkscreenArea()
}
```

</div>


From left: Smalltalk's pop-up menu over a workspace, drawn with the [Xerox Alto pack](../retro/xerox-alto.md)
(see [Smalltalk](research.md#smalltalk-overlapping-windows-and-pop-up-menus)); the Edit menu pulled down from
the menu bar, drawn with the [Macintosh pack](../retro/mac-classic.md) (see
[the Macintosh](personal-computers.md#the-macintosh)); a context menu opened with the right button in
Notepad, drawn with the [Windows 95 pack](../retro/win95.md) (see
[Windows 95](mainstream-desktop.md#windows-95-and-the-start-menu)); and the Edit menu of a Palm organiser,
opened by tapping the title of the memo, drawn with the [Palm OS pack](../packs/palm.md) (see
[Graffiti](handhelds.md#graffiti)). The menu moves from where the pointer is, to a bar at the top of the
screen, back to the pointer, and onto a pocket screen; the letters beside the Macintosh's and the Palm's
commands are the shortcuts of [Keys for commands](#keys-for-commands-shortcuts-cut-copy-paste-and-undo). The
Macintosh and Palm OS packs draw later versions of those systems; the letter is invented.

## Direct manipulation, icons and drag and drop

A menu still separates the command from the thing it acts on. The Star's designers wanted people to
handle documents as they handle paper: a document was a picture on the screen, selected by pointing at it
and moved, copied or deleted by pressing a key, and it was mailed by moving it onto a picture of an out
basket.[^star] On the Star the command came from a key; the Macintosh let people carry
the thing itself with the mouse. Apple's guidelines made this the centre of the Macintosh: people drag a document's icon into a folder, or
to the trash to throw it away, so that they feel in charge of what the computer does.[^hig87] The
computer scientist Ben Shneiderman described the style in an article of August 1983 called "Direct
Manipulation: A Step Beyond Programming Languages".[^shneiderman]

Dragging spread from icons to everything that could be moved. The common desktop of the Unix makers, CDE,
listed drag and drop among its features in June 1993 ([CDE and Motif](mainstream-desktop.md#cde-and-motif)),
and in Windows 95 dragging a file with the right mouse button brought up a menu of what to do with it
at the drop, such as making a shortcut.[^cose][^intro95] Microsoft's designers checked whether people found such things on
their own: one of their test questions was whether users, after ten minutes, discovered that they could copy a
file by dragging it.[^sullivan] Mac OS 8 in July 1997 added **spring-loaded folders**, which open by
themselves when a dragged icon is held over them, so a file can be dropped deep inside folders without
opening each first ([Mac OS 8 and 9](mainstream-desktop.md#mac-os-8-and-9)).[^macos8]

## Keys for commands: shortcuts, cut, copy, paste and undo

The mouse made commands easy to find, but slow for someone who uses them all day. The Star gave its most
common commands keys of their own, the same in every kind of document: MOVE, COPY, DELETE, SHOW
PROPERTIES, COPY PROPERTIES, AGAIN, UNDO and HELP.[^star] Its designers also told a story, "probably
apocryphal" in their words, of a Bravo user who typed the word "edit" without first entering insert mode:
Bravo read E as select everything, D as delete it, I as insert, and the whole document became the letter
t. Commands that depend on a mode like that were what the Star, following
[Gypsy](research.md#bravo-and-gypsy-text-as-it-will-print), left out.[^star][^lampson]

The Macintosh had a **command key** (Byte called it the cloverleaf command key) that, held with a
letter, gave a menu's command without the mouse.[^byte-mac] Apple's guidelines reserved the same letters in
every program, Z for Undo, X for Cut, C for Copy and V for Paste beside N for New, O for Open, S for Save and
Q for Quit, and warned that such keys must be "an alternative to the see-and-point approach—not a substitute
for it".[^hig87] The **clipboard** carried what was cut or copied from one document to another, even between
programs, at a time when the first Macintosh could run only one program at once.[^byte-mac] Undo had the same
standing: Apple's rule for the Edit menu was that anything the user can do, the user can also undo.[^hig87]

Windows kept Control with X, C and V for cut, copy and paste, which still work today alongside Control
and Z for undo.[^intro95][^mskeys] Windows 95 extended undo from the text in a document to the files
themselves: moving, copying, renaming or deleting a file could be taken back from the Edit menu, several
steps deep.[^intro95]

Small devices brought the shortcuts along. On a Palm organiser most menu commands had a **command stroke**:
a special stroke drawn in the writing area followed by a letter, which Palm's handbook likened to keyboard
shortcuts, and the letters appeared beside the commands in each menu ([Graffiti](handhelds.md#graffiti)).[^palm3x]
The iPhone at first had no way to copy and paste at all: it came in iPhone OS 3.0, a free update of June
2009, two years after the first iPhone went on sale.[^iphone3gs][^iphone-ship]

## More than one program: switching

On the first Macintosh, with 128K bytes of memory, only one program ran at a time; to move a picture from
one document to another, a person copied it to the clipboard and then loaded the other document, which
replaced the first.[^byte-mac] Memory changed that. Andy
Hertzfeld's Switcher of April 1985 used the 512K Macintosh, with four times as much memory, to keep several
programs in memory at once and switch between them, and MultiFinder replaced it in 1987
([More memory, more programs, then colour](personal-computers.md#more-memory-more-programs-then-colour)).[^switcher]

Running several programs was one thing, and finding them again another. In Microsoft's tests, beginners
thought a window was gone once another window covered it, and some started a second copy of a program
instead of going back to the first until the computer ran out of memory; market research found that 40% of
intermediate users of Windows did not run more than one program at a time because of such trouble.[^sullivan]
Windows 95's answer was the **taskbar**, with a button for every open window always in view, which
Microsoft likened to changing channels on a television, and a new version of the older Alt and Tab keys that
showed the open programs as icons
([Windows 95](mainstream-desktop.md#windows-95-and-the-start-menu)).[^intro95][^win95-news]

Later systems showed the windows themselves, once each window was drawn off the screen first and the
graphics card put the picture together ([Drawing moves to the graphics card](mainstream-desktop.md#drawing-moves-to-the-graphics-card)).
Exposé in Mac OS X Panther, of October 2003, showed every open window at once
([Mac OS X and Aqua](mainstream-desktop.md#mac-os-x-and-aqua)); Windows Vista had Flip and Flip3D
([Windows Vista](mainstream-desktop.md#windows-vista)); Windows 7, in October 2009, gave the taskbar previews
of the windows.[^panther][^dwm][^win7] Mac OS X Lion, in July 2011, brought Mission Control, a view of
everything running, with new gestures on the trackpad, and GNOME 3 in the same year put every window in an overview reached by one key or by pushing the pointer
into a corner ([GNOME 3, GTK 4 and libadwaita](modern-desktop.md#gnome-3-gtk-4-and-libadwaita)).[^lion][^gnome3]

## Finding instead of filing: search

Desktops asked people to file documents in folders inside folders and remember where. Microsoft found that
beginners were bewildered by such a hierarchy, and intermediate users usually saved everything in the
program's default folder; the same was seen with Macintosh users.[^sullivan] Two remedies followed:
showing the documents last used, and searching.

Windows 95's Start menu had a **Documents** menu listing the last 15 documents opened, and a **Find**
command, a descendant of a Find button that an early design had put, with System and Help buttons, where
the Start button later stood.[^intro95][^chen-start] Apple's Mac OS 8.5, in October 1998, brought Sherlock, to search the
computer and the internet and rank what it found.[^macos85] Spotlight, announced in April 2005 for Mac OS X
Tiger, searched the contents inside documents and the information about them, so a person could find a
letter by a word in it rather than by where it was filed.[^spotlight]
GNOME 3 in 2011 put search in its overview, to start a program, switch windows or open a recent document,
and the iPhone gained Spotlight Search in June 2009.[^gnome3][^iphone3gs]

The same task, opening a document, in four systems:

<div class="history-compare" markdown>

```mockitdown pack="xerox-star" width="320" height="250" chrome="none" title="Xerox Star: a document selected, then OPEN"
VStack(alignment: .stretch, spacing: 0) {
  MessageLine {
    Text("")
  }
  Desktop {
    HStack(alignment: .top, spacing: 0) {
      IconColumn {
        DesktopIcon("Letter to Ana", icon: "Document").selected()
        DesktopIcon("Rowing", icon: "Folder")
      }
      .padding(.leading, 16)
      IconColumn {
        DesktopIcon("In", icon: "InBasket")
        DesktopIcon("Out", icon: "OutBasket")
      }
      .padding(.leading, 24)
      Spacer()
    }
    .padding(.top, 12)
  }
  .frame(maxHeight: .infinity)
  CommandKeys()
}
```

```mockitdown pack="mac-classic" width="320" height="250" chrome="none" title="Macintosh: Open in the Finder's File menu"
VStack(alignment: .stretch, spacing: 0) {
  MenuBar {
    Menu("File", open: true) {
      MenuItem("New Folder")
      MenuItem("Open", shortcut: "⌘O").selected()
      MenuItem("Print")
      MenuItem("Close")
      MenuSeparator()
      MenuItem("Get Info")
      MenuItem("Duplicate")
    }
    Menu("Edit")
    Menu("View")
    Menu("Special")
  }
  Desktop {
    FinderWindow("Letters", subtitle: "2 items") {
      HStack(spacing: 16) {
        FinderIcon("Letter to Ana", kind: .document).selected()
        FinderIcon("Regatta", kind: .document)
      }
      .padding(12)
    }
    .frame(width: 250, height: 120)
    .offset(x: 70, y: 60)
  }
  .frame(maxHeight: .infinity)
}
```

```mockitdown pack="win95" width="320" height="320" chrome="none" title="Windows 95: the Start menu's Documents"
VStack(spacing: 0) {
  Desktop {
    StartMenu {
      StartMenuItem("Programs", systemImage: "programs", submenu: true)
      StartMenuItem("Documents", systemImage: "documents", submenu: true).selected()
      StartMenuItem("Settings", systemImage: "settings", submenu: true)
      StartMenuItem("Find", systemImage: "find", submenu: true)
      StartMenuItem("Help", systemImage: "help")
      StartMenuItem("Run...", systemImage: "run")
      Divider()
      StartMenuItem("Shut Down...", systemImage: "shut.down")
    }
    .position(x: 90, y: 154)
    CascadeMenu {
      MenuItem("Letter to Ana", systemImage: "doc").selected()
      MenuItem("Regatta", systemImage: "doc")
      MenuItem("Crews", systemImage: "doc")
    }
    .position(x: 250, y: 116)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton().selected()
    Spacer()
    Tray {
      Clock("9:41 AM")
    }
  }
}
```

```mockitdown pack="palm" device="phone" chrome="none" height="440" title="Palm OS: the Memo List"
import PalmOS

PalmScreen {
  Form {
    FormTitle("Memo Pad") {
      Spacer()
      CategoryTrigger("All")
    }
    List {
      ListItem("1. Letter to Ana").selected()
      ListItem("2. Trip to Chicago")
      ListItem("3. Regatta crews")
    }
    Spacer()
    HStack(spacing: 6) {
      Button("New")
    }
  }
  SilkscreenArea()
}
```

</div>

From left: the Star's desktop with a document selected and the row of command keys, drawn with the
[Xerox Star pack](../retro/xerox-star.md) (see [the Xerox Star](research.md#the-xerox-star)): the user
presses OPEN, one of the commands that work on every kind of object, and does not start a program
first;[^star-retro] the Finder of the Macintosh with Open in the File menu, drawn with the
[Macintosh pack](../retro/mac-classic.md) (see [the Macintosh](personal-computers.md#the-macintosh)),
where double-clicking the icon does the same;[^byte-mac][^hig87] the Start menu's Documents in Windows 95,
drawn with the [Windows 95 pack](../retro/win95.md) (see
[Windows 95](mainstream-desktop.md#windows-95-and-the-start-menu)), which skips the folders;[^intro95] and
the Memo List of a Palm organiser, where one tap on a memo opens it, drawn with the
[Palm OS pack](../packs/palm.md) (see [Palm OS and Graffiti](handhelds.md#palm-os-and-graffiti)).[^palm3x]
A key, a menu, a list of recent work and a tap: the document stays the thing a person points at. The
Macintosh and Palm OS packs draw later versions; the documents are invented.

## The pen, the thumb and the finger

A computer carried in the hand has no desk for a mouse and little room for keys. Engineers had to rethink
the interface for small screens and tiny keyboards; in the mid-1990s handwriting recognition and keyboards
for two thumbs offered the way out.[^chm-input] Apple's [Newton](handhelds.md#the-apple-newton) read
handwriting from a **stylus**, and Newton 2.0, reviewed in December 1995, could also keep what was written as ink to be
recognised later ([Newton 2.0 and 2.1](handhelds.md#newton-20-and-21)).[^pencomputing] The PalmPilot asked
the person to learn **Graffiti**, letters simplified so that each could be drawn in one stroke in one box,
which a practised hand could write at 40 words a minute.[^chm-palm] With the stylus, a Palm user selected
text by dragging across it, exactly as with a mouse.[^palm3x]

Research In Motion went another way. Its pager of August 1998 had a full keyboard, typed with two
thumbs, and a **wheel** turned by the thumb to move through menus
([BlackBerry](handhelds.md#blackberry)).[^rim-950][^chm-input] The
wheel became a trackball with a menu key and an escape key beside it in September 2006, and a touch-sensitive
trackpad in October 2009 ([From pager to smartphone](handhelds.md#from-pager-to-smartphone)).[^rim-pearl][^rim-bold]

The iPhone, shown in January 2007, dropped the stylus: Steve Jobs called the fingers the ultimate pointing
device, and the phone was used with a tap, a flick or a pinch of the fingers
([The iPhone and multi-touch](touch.md#the-iphone-and-multi-touch)).[^iphone07][^iphone-ship] Screens that
sensed several fingers at once were not new: Bill Buxton traces multi-touch for computers at least to a
system at the University of Toronto in 1982, and notes that the smaller the screen, the more a finger hides
what it points at.[^buxton]

The desktop followed. Windows 7 supported touch in October 2009, Mac OS X Lion added gestures on the trackpad
in July 2011, and Microsoft designed Windows 8 to work alike with mouse, keyboard or fingers
([Windows 8 and Metro](modern-desktop.md#windows-8-and-metro)).[^win7][^lion][^b8ux] On the
[iPad](touch.md#the-ipad), the older tools came back in new forms: the Apple Pencil of September 2015 sensed
pressure and tilt, and in March 2020 the iPad gained a pointer for a trackpad, which changes shape to
highlight what it is over.[^ipad-pro][^ipad-trackpad]

## The crown, the remote, the eyes and the hands

Smaller and larger screens each needed their own input. On a watch a finger covers much of the face, so
the Apple Watch, announced in September 2014, added the **Digital Crown**, turned to scroll and zoom
without covering the display ([Apple Watch and watchOS](touch.md#apple-watch-and-watchos)).[^watch] A
television has no pointer: on Apple TV the remote moves the **focus** from
item to item, and the focused item rises with a slight 3-D effect
([Apple TV and tvOS](touch.md#apple-tv-and-tvos)).[^hig-focus]

Apple Vision Pro, on sale in February 2024, uses the eyes as the pointer: a person looks at a button and taps
two fingers together to press it, and flicks the wrist to scroll
([Apple Vision Pro and visionOS](touch.md#apple-vision-pro-and-visionos)).[^vision-sale] The system
highlights what the person looks at, but for privacy it tells the program nothing about where they look
until they tap.[^hig-eyes]

## What drove the changes

**Hardware made each step possible.** Pop-up menus and overlapping windows came on the Alto, whose
screen was a bitmap, every dot of it stored in memory and set by the program; switching between programs waited for the
memory of the 512K Macintosh; Exposé and Flip3D for windows drawn off the screen in the graphics card's
memory; the iPhone for a screen that senses several fingers; Vision Pro for a headset that knows where its
wearer looks.[^alto][^lampson][^switcher][^panther][^dwm][^buxton][^hig-eyes]

**People's trouble showed what to change.** Microsoft's tests found beginners using only the commands they
could see, losing windows behind other windows and losing files in folders; the Start menu, the taskbar and
the list of recent documents answered those findings one by one.[^sullivan][^intro95]

**Consistency let habits carry over.** Apple asked every program to use the same letters for the same
commands, so what someone learned in one program worked in the next, and the same four letters for undo,
cut, copy and paste are used on Windows today.[^hig87][^mskeys] No device replaced the others for long; in
Buxton's words, "Everything is best for something and worst for something else."[^buxton]

## Which came first

- **The pop-up menu**: Butler Lampson, who worked on the Alto, names Smalltalk as the first system to use
  pop-up menus and overlapping windows.[^lampson]
- **The mouse sold with a computer**: Bill Buxton finds one shipped with a German computer by Telefunken as
  early as 1968, long before the Star made the mouse familiar in offices.[^buxton]
- **Multi-touch**: the earliest multi-touch system for computer input Buxton knows of is Nimish Mehta's at
  the University of Toronto in 1982; in his account it was the iPhone, in 2007, that made the public aware of
  screens sensing several touches at once.[^buxton]
- **The context menu**: the Windows 95 designers write that they took context menus over from an earlier
  Microsoft project, Cairo, so Windows 95 was not where they began; Mac OS 8 added its own in July 1997.
  Menus at the pointer go back to Smalltalk.[^sullivan][^macos8][^lampson]

## Where the sources differ

- **When the Star, and its mouse, appeared.** Xerox's designers write that Xerox announced the Star in April
  1981.[^star][^star-retro] Buxton dates the mouse on the Star, and on the PERQ, to 1982.[^buxton] Neither
  says whether it counts from the announcement or from the first machines delivered.
- **How many people used more than one program.** Microsoft's guide to Windows 95 says fewer than 50
  percent of active Windows users often used more than one program at a time, and only 20 percent often used
  Alt and Tab.[^intro95] Microsoft's usability paper says 40% of intermediate users did not run more than one
  program at a time because they had trouble doing so.[^sullivan] Both rest on Microsoft's
  research, of differently described groups of users, and neither gives the survey's date or size.
- **The name of the Macintosh's command key.** Byte in 1984 called it the cloverleaf command key; Apple's
  guidelines of 1987 call it the Apple, or Command, key.[^byte-mac][^hig87]

## Sources

[^sketchpad]: Ivan E. Sutherland, "Sketchpad: A man-machine graphical communication system", University of Cambridge Computer Laboratory Technical Report 574 (2003), the thesis submitted to MIT in January 1963: drawing with a light pen held to the display, push buttons for the changes. <https://www.cl.cam.ac.uk/techreports/UCAM-CL-TR-574.html> (checked 2026-12-17).
[^nls-interactive]: "1968 Demo Interactive", Doug Engelbart Institute: the demonstration of 9 December 1968 at the Fall Joint Computer Conference in San Francisco; the mouse, a pointing device with buttons; the keyset of five keys and 31 combinations for the hand not on the mouse. <https://www.dougengelbart.org/content/view/374/464/> (checked 2026-12-17).
[^alto]: C. P. Thacker, E. M. McCreight, B. W. Lampson, R. F. Sproull and D. R. Boggs, "Alto: A Personal Computer", Xerox PARC report CSL-79-11 (1979): designed during early 1973; a bitmap display, each picture element stored in memory; a three-button mouse and a five-finger keyset. Copy kept by Butler Lampson. <https://bwlampson.site/25-Alto/25-AltoOCR.htm> (checked 2026-12-17).
[^lampson]: Butler W. Lampson, "Personal Distributed Computing: The Alto and Ethernet Software", in "A History of Personal Workstations", Addison-Wesley (1988): Smalltalk the first to use overlapping windows and pop-up menus; Gypsy by Tesler and Mott, modeless; the Star's editor from Bravo and Gypsy. Copy kept by the author. <https://bwlampson.site/38-AltoSoftware/WebPage.html> (checked 2026-12-17).
[^star]: David Canfield Smith, Charles Irby, Ralph Kimball, Bill Verplank and Eric Harslem, "Designing the Star User Interface", Byte, April 1982: Xerox announced the 8010 Star in April 1981; documents as pictures, selected with the mouse and moved, copied or deleted with a key; mail sent by moving a document to the out-basket; the universal commands MOVE, COPY, DELETE, SHOW PROPERTIES, COPY PROPERTIES, AGAIN, UNDO and HELP; a two-button mouse, chosen after six designs for the buttons had been tested and a seventh built from the best two-button ones; the "probably apocryphal" story of "edit" typed in Bravo. Reprinted by GUIdebook. <https://guidebookgallery.org/articles/designingthestaruserinterface/> (checked 2026-12-17).
[^star-retro]: Jeff Johnson, Teresa L. Roberts, William Verplank, David C. Smith, Charles H. Irby, Marian Beard and Kevin Mackey, "The Xerox Star: A Retrospective", IEEE Computer, September 1989: two mouse buttons instead of the PARC machines' three, to reduce confusion over which button did what, and not one, as Apple chose, because one button cost too many selection errors; most vendors' three; users "open a document" rather than start a program; the generic commands Move, Copy, Open, Delete and Show Properties on dedicated keys; menus attached to application windows. Reprinted by GUIdebook. <https://guidebookgallery.org/articles/thexeroxstararetrospective> (checked 2026-12-17).
[^folklore]: Andy Hertzfeld, "Busy Being Born", Folklore.org: the Lisa's first pop-up menu, like Smalltalk's; the first pull-down menus, with a menu bar at the top of the window, then the menu bar at the top of the screen; double-clicking first used to open and close windows; the one-button mouse decided after a long, protracted internal debate. <https://www.folklore.org/Busy_Being_Born.html> (checked 2026-12-17).
[^byte-mac]: Gregg Williams, "The Apple Macintosh Computer", Byte, February 1984: 128K bytes of RAM; the one-button mouse, the same as the Lisa's; opening a program by double-clicking its icon; the cloverleaf command key, used with a letter as the keyboard substitute for a menu item; pull-down menus; the clipboard, through which material is cut and pasted between documents although only one program runs at a time. Internet Archive. <https://archive.org/details/byte-magazine-1984-02> (checked 2026-12-17).
[^hig87]: Apple Computer, "Apple Human Interface Guidelines: The Apple Desktop Interface", Addison-Wesley, 1987: direct manipulation, users wanting to feel in charge; "see-and-point (instead of remember-and-type)"; dragging icons into folders and to the trash; the standard pointing device the one-button mouse; Shift-click to extend a selection; double-clicking a document's icon to open it; the Apple, or Command, key; keyboard equivalents an alternative to see-and-point, not a substitute; Command-Z, X, C, V, N, O, S and Q reserved for Undo, Cut, Copy, Paste, New, Open, Save and Quit; the Edit menu's principle that anything the user can do can be undone. Internet Archive. <https://archive.org/details/apple-human-interface-guidelines-the-apple-desktop-interface> (checked 2026-12-17).
[^shneiderman]: Ben Shneiderman, "Direct Manipulation: A Step Beyond Programming Languages", IEEE Computer, vol. 16, no. 8, August 1983 (title, author and date only). <https://doi.org/10.1109/MC.1983.1654471> (checked 2026-12-17).
[^sullivan]: Kent Sullivan, "The Windows 95 User Interface: A Case Study in Usability Engineering", CHI 96, Microsoft: context menus among what the team inherited from the "Cairo" team; tests on Windows 3.1, where beginners had trouble with the mouse, especially double-clicking, and failed to find things that opened only with a double-click; users relied on menu bars and toolbars and did not use context menus even after training; minimised windows thought gone; multiple copies of a program started until memory ran out; 40% of intermediate users not running more than one program for trouble with the process; beginners bewildered by the hierarchical file system, intermediates saving in the default directory, the same seen with Macintosh users; a test question on discovering drag and drop to copy a file. Internet Archive copy. <https://web.archive.org/web/20051127213950/http://www.sigchi.org/chi96/proceedings/desbrief/Sullivan/kds_txt.htm> (checked 2026-12-17).
[^intro95]: "Introducing Microsoft Windows 95", Microsoft Press, 1995: right-clicking an object for its actions, not something novices discover; dragging with the right mouse button brings up a menu, with Create Shortcut(s) Here; ALT+TAB, CTRL+X, CTRL+C and CTRL+V kept from Windows 3.1; the taskbar with a button for every open window, switching like changing television channels; the updated ALT+TAB "cool switch" with an iconic map of the running tasks; fewer than 50 percent of active Windows users often using more than one program at a time and 20 percent ALT+TAB; the Start menu's Documents menu of the last 15 documents opened; a multilevel undo of file operations. Internet Archive. <https://archive.org/details/bitsavers_microsoftwMicrosoftWindows951995_19871817> (checked 2026-12-17).
[^mskeys]: "Keyboard shortcuts in Windows", Microsoft Support: Ctrl+X, Ctrl+C, Ctrl+V and Ctrl+Z for cut, copy, paste and undo, Alt+Tab to switch between open apps. <https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec> (checked 2026-12-17).
[^win95]: "Looking back: the 25th anniversary of Windows 95", Windows Insider Blog, Microsoft, 24 August 2020: Windows 95 released on 24 August 1995. A retrospective. <https://blogs.windows.com/windows-insider/2020/08/24/looking-back-the-25th-anniversary-of-windows-95/> (checked 2026-12-17).
[^win95-news]: "Launch of Windows 95", Microsoft Stories, Microsoft: the Start button and the task bar. A retrospective. <https://news.microsoft.com/announcement/launch-of-windows-95/> (checked 2026-12-17).
[^chen-start]: Raymond Chen, "Why do you have to click the Start button to shut down?", The Old New Thing, Microsoft, 22 July 2003: in an early design, three buttons, System, Find and Help, in the lower left corner instead of the Start button. <https://devblogs.microsoft.com/oldnewthing/20030722-00/?p=43083> (checked 2026-12-17).
[^cose]: "COSE Update FYI", press release of Hewlett-Packard, IBM, SunSoft and UNIX System Laboratories, 30 June 1993: the common desktop environment, with drag and drop. Kept by BUBL, Internet Archive copy. <https://web.archive.org/web/20110517235056/http://bubl.ac.uk/ARCHIVE/subject/computing/misc/coseup6.htm> (checked 2026-12-17).
[^macos8]: "Apple Introduces Mac OS 8", press release, Apple, 22 July 1997: spring-loaded folders that open when an icon is dragged on top of them; contextual menus listing the actions for a selected icon, window or text, clicked with the Control key held down. Internet Archive copy. <https://web.archive.org/web/19990117000706/http://product.info.apple.com/pr/press.releases/1997/q4/970722.pr.rel.macos8.html> (checked 2026-12-17).
[^macos85]: "Apple Introduces Mac OS 8.5", press release, Apple, 14 October 1998: Sherlock, to search the computer and the internet, with results ranked by relevance. Internet Archive copy. <https://web.archive.org/web/19991117104132/http://www.apple.com:80/pr/library/1998/oct/14macos8.5.html> (checked 2026-12-17).
[^switcher]: Andy Hertzfeld, "Switcher", Folklore.org: the 512K Macintosh with four times the memory of the first; running several programs at once; Switcher officially released in April 1985; MultiFinder, its successor, written in 1987. <https://www.folklore.org/Switcher.html> (checked 2026-12-17).
[^panther]: "Apple Announces Mac OS X Panther", Apple Newsroom, 8 October 2003: Exposé shows all open windows at once, powered by Quartz. <https://www.apple.com/newsroom/2003/10/08Apple-Announces-Mac-OS-X-Panther/> (checked 2026-12-17).
[^dwm]: "Desktop Window Manager", Microsoft Learn: introduced in Windows Vista; windows draw to off-screen surfaces in video memory, composed into the desktop; Windows Flip and Flip3D. <https://learn.microsoft.com/en-us/windows/win32/dwm/dwm-overview> (checked 2026-12-17).
[^win7]: "Microsoft Simplifies the PC With Windows 7", Microsoft, 22 October 2009: the taskbar with previews; Windows Touch. <https://news.microsoft.com/source/2009/10/22/microsoft-simplifies-the-pc-with-windows-7/> (checked 2026-12-17).
[^lion]: "Mac OS X Lion Available Today From the Mac App Store", Apple Newsroom, 20 July 2011: new Multi-Touch gestures; Mission Control, a view of everything running on the Mac. <https://www.apple.com/newsroom/2011/07/20Mac-OS-X-Lion-Available-Today-From-the-Mac-App-Store/> (checked 2026-12-17).
[^gnome3]: "GNOME 3.0 Release Notes", The GNOME Project: the Activities Overview, through the Activities button, the top-left hot corner or the Windows key; an integrated search to launch applications, switch windows and open recent documents and settings; GNOME 3.2 planned for September or October 2011. Internet Archive copy of April 2011. <https://web.archive.org/web/20110426024642/http://library.gnome.org/misc/release-notes/3.0/> (checked 2026-12-17).
[^spotlight]: "Apple to Ship Mac OS X Tiger on April 29", Apple Newsroom, 12 April 2005: Spotlight, which searches the contents inside documents and information about them, to find anything stored on the Mac. <https://www.apple.com/newsroom/2005/04/12Apple-to-Ship-Mac-OS-X-Tiger-on-April-29/> (checked 2026-12-17).
[^iphone3gs]: "Apple Announces the New iPhone 3GS—The Fastest, Most Powerful iPhone Yet", Apple Newsroom, 8 June 2009: iPhone OS 3.0 with Cut, Copy and Paste and Spotlight Search, a free update on 17 June. <https://www.apple.com/newsroom/2009/06/08Apple-Announces-the-New-iPhone-3GS-The-Fastest-Most-Powerful-iPhone-Yet/> (checked 2026-12-17).
[^palm3x]: "Handbook for the Palm III Organizer", 3Com, 1998: menu commands with Graffiti Command strokes, likened to keyboard shortcuts, their letters beside the command names; the Edit menu's Undo, Cut, Copy, Paste, Select All, Keyboard and Graffiti Help; selecting text by dragging the stylus; opening a memo by tapping it in the Memo List. Internet Archive. <https://archive.org/details/central-manuals-cell-phone_palm_palm3x.pdf> (checked 2026-12-17).
[^chm-input]: "Interfaces to Go", Revolution exhibition, Computer History Museum: handhelds' small screens and tiny keyboards demanded new interfaces; in the mid-1990s handwriting recognition and the two-thumb keyboards popularised by RIM. <https://www.computerhistory.org/revolution/mobile-computing/18/344> (checked 2026-12-17).
[^pencomputing]: "First Look: Newton OS 2.0", Pen Computing no. 7, December 1995: Ink Text, new in Newton OS 2.0, for deferred recognition. Internet Archive copy. <https://web.archive.org/web/20220330084907/http://www.pencomputing.com/developer/newton_20.html> (checked 2026-12-17).
[^chm-palm]: "The PalmPilot", Revolution exhibition, Computer History Museum: Graffiti's simplified letters written in one box, at 40 words a minute. <https://www.computerhistory.org/revolution/mobile-computing/18/321> (checked 2026-12-17).
[^rim-950]: "Research In Motion Unveils Next-Generation Inter@ctive Pager With Full Keyboard", press release, Research In Motion, 26 August 1998: a full keyboard, a thumb-operated roller wheel and a menu-driven interface. Internet Archive copy. <https://web.archive.org/web/20001118094900/http://www.rim.net:80/news/press/1998/pr-26_08_1998.shtml> (checked 2026-12-17).
[^rim-pearl]: "RIM Introduces the BlackBerry Pearl", press release, Research In Motion, 7 September 2006: a trackball with menu and escape keys beside it. Internet Archive copy. <https://web.archive.org/web/20061019080000/http://www.rim.com/news/press/2006/pr-07_09_2006-03.shtml> (checked 2026-12-17).
[^rim-bold]: "RIM Introduces the New BlackBerry Bold 9700 Smartphone", press release, Research In Motion, 21 October 2009: a touch-sensitive trackpad. Internet Archive copy. <https://web.archive.org/web/20120428065332/http://press.rim.com/release.jsp?id=2567> (checked 2026-12-17).
[^iphone07]: "Apple Reinvents the Phone with iPhone", Apple Newsroom, 9 January 2007: the fingers the ultimate pointing device, in Steve Jobs's words; a flick of the finger to scroll. <https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/> (checked 2026-12-17).
[^iphone-ship]: "iPhone Premieres This Friday Night at Apple Retail Stores", Apple Newsroom, 28 June 2007: on sale on 29 June 2007; controlled with a tap, flick or pinch of the fingers. <https://www.apple.com/newsroom/2007/06/28iPhone-Premieres-This-Friday-Night-at-Apple-Retail-Stores/> (checked 2026-12-17).
[^buxton]: Bill Buxton, "Multi-Touch Systems that I Have Known and Loved", version of 10 December 2025: thirty years from the mouse's invention to its ubiquity with Windows 95; a mouse shipped with a Telefunken computer as early as 1968, and more visibly on the Xerox Star and PERQ in 1982; Nimish Mehta's system at the University of Toronto in 1982, the first multi-touch system for computer input he knows of; the iPhone's launch in 2007 making the public aware of devices sensing several touches at once; the smaller the touch screen, the more the finger obscures what it points at; "Everything is best for something and worst for something else." <https://www.billbuxton.com/multitouchOverview.html> (checked 2026-12-17).
[^b8ux]: Jensen Harris, "Creating the Windows 8 user experience", Building Windows 8, Microsoft, 18 May 2012: Windows 8 for mouse, keyboard or touch. Internet Archive copy. <https://web.archive.org/web/20121102081138/http://blogs.msdn.com/b/b8/archive/2012/05/18/creating-the-windows-8-user-experience.aspx> (checked 2026-12-17).
[^ipad-pro]: "Apple Introduces iPad Pro Featuring Epic 12.9-inch Retina Display", Apple Newsroom, 9 September 2015: the Apple Pencil, sensing pressure and tilt. <https://www.apple.com/newsroom/2015/09/09Apple-Introduces-iPad-Pro-Featuring-Epic-12-9-inch-Retina-Display/> (checked 2026-12-17).
[^ipad-trackpad]: "Apple unveils new iPad Pro with LiDAR Scanner and trackpad support in iPadOS", Apple Newsroom, 18 March 2020: trackpad support, the pointer transforming to highlight interface elements. <https://www.apple.com/newsroom/2020/03/apple-unveils-new-ipad-pro-with-lidar-scanner-and-trackpad-support-in-ipados/> (checked 2026-12-17).
[^watch]: "Apple Unveils Apple Watch—Apple's Most Personal Device Ever", Apple Newsroom, 9 September 2014: the Digital Crown to scroll, zoom and navigate without obstructing the display. <https://www.apple.com/newsroom/2014/09/09Apple-Unveils-Apple-Watch-Apples-Most-Personal-Device-Ever/> (checked 2026-12-17).
[^hig-focus]: "Focus and selection", Human Interface Guidelines, Apple: on tvOS people move focus from item to item with the remote; the parallax effect gives the focused item depth. <https://developer.apple.com/design/human-interface-guidelines/focus-and-selection> (checked 2026-12-17).
[^vision-sale]: "Apple Vision Pro available in the U.S. on February 2", Apple Newsroom, 8 January 2024: on sale on 2 February; look at an app, tap the fingers to select, flick the wrist to scroll. <https://www.apple.com/newsroom/2024/01/apple-vision-pro-available-in-the-us-on-february-2/> (checked 2026-12-17).
[^hig-eyes]: "Eyes", Human Interface Guidelines, Apple: visionOS highlights the element a person looks at; for privacy it gives no information on where people look before they tap. <https://developer.apple.com/design/human-interface-guidelines/eyes> (checked 2026-12-17).
