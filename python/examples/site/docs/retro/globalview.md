# Xerox GlobalView 2.1

The **globalview** pack imitates **Xerox GlobalView 2.1** for Microsoft Windows, the desktop of the
Star and its successor ViewPoint brought to the PC, in colour. Xerox's own guide to the release, "What's
new in version 2.1", is dated "Published January, 1996", as are its Release Notes and its Installation
Guide;[^gv-new][^gv-notes][^gv-install] it runs in Windows 3.x, Windows for Workgroups 3.1.x and,
new in this version, Windows 95.[^gv-new] Toastytech, whose screenshots the pack's colours are
measured in, also dates it to 1996.[^gv-tt] Where GlobalView came from, the Star and ViewPoint, is
told on the History page [Research and first products](../history/research.md#viewpoint-and-globalview).

[Select it](../tour.md#choosing-a-pack) with `import GlobalView` (also `ViewPoint`) or
`pack="globalview"`. The default device, `desktop`, is a window of **800 × 600** points, as in the
other desktop packs; `wide` and `tablet` are 1024 × 768 in a window. The `screen` device is the whole
workspace at **1024 × 768** with chrome `none`: the size the Installation Guide's GVWIN.INI gives the
workspace window (`WorkspaceWidth=1024`, `WorkspaceHeight=768`, or 800 and 600 on a smaller
display);[^gv-install] the Release Notes give 1024 × 768 and 1280 × 1024 as its resolutions and
recommend 800 × 600 or 1024 × 768 over 640 × 480.[^gv-notes] `phone` is the same screen. A `Workspace`
holds the icons and the windows, placed with `.position(x:y:)`, and the `MessageArea` across its top.

Elements:

- the workspace: `Workspace` (also `Desktop`), violet unless `color:` picks another colour; the
  `MessageArea`, which the Workspace User Guide places "just below the title bar" of the workspace
  window, with the system's prompts and questions, the free space in disk pages at its right
  (`FreeDiskPages`, "60065 Free Disk Pages" in the guide's pictures) and the Help folder after it
  (`HelpFolder`);[^gv-ws] `DesktopIcon`, a pictogram and its name in a tile, white or in a colour
  (`color:`), reversed when `.selected()` and a ghost when `.disabled()`, as an icon stays while its
  window is open; `IconColumn` stacks them;
- windows: `Window`, with a header holding "the window title, commands, and menu icons", scroll bars
  and a control point in each corner;[^gv-ws] its commands are `WindowCommand`s in `headerAction:`
  (Close, Close All, Edit, Redisplay, Reset, Save, Save & Edit, Show Next and Show Previous are the
  guide's common ones),[^gv-ws] and the Clipboard, Window and Floating Items menus are the three small
  icons at the right; `color:` paints the header in the colour of the icon it was opened from.
  A document opens **read-only** until **Edit** is pressed;[^gv-tt] `PopUpMenu` with `MenuCommand`s is
  a menu popped up from a header's icon, such as the Window menu's Move, Resize, Top, Bottom, Just
  Below Top and Full Screen;[^gv-ws] `FolderList` with `FolderEntry` rows is the contents of a
  folder; `ScrollBar`, with "−" and "+" boxes for the previous and next page and a mark for the part of
  the file shown;[^gv-ws] `DocumentPage` with `Heading` and `Paragraph` is a page of a document;
- sheets: `PropertySheet` and `OptionSheet`, drawn as windows with Done, Apply, Cancel and Defaults in
  the header; `PropertyField` is a row of one, its name and its value: a `TextBox`, `ChoiceButtons`
  (`ChoiceButton`s, the chosen one in reverse video) or `ColorChoice`s. Toastytech found "no radio
  buttons or check boxes", ordinary buttons serving instead.[^gv-tt]

The look follows Toastytech's screenshots of GlobalView 2.1:[^gv-tt] the message area a white line
between two black ones; icons in tiles with a black border; windows with a black border and a small
box at each corner, the header a fine black-and-white stipple or the icon's colour, the title in a
white box with rounded corners, commands as white buttons with rounded corners and a shadow; lists
white with the selected row in reverse video. Toastytech lists the differences from today's desktops:
a resize box in each corner rather than borders to drag, the commands in the title bar, one message
area at the top instead of message boxes, no radio buttons or check boxes, documents read-only until
Edit.[^gv-tt] The letters are a **stand-in**: GlobalView drew its own fonts, which the pack does not
copy; it names Helvetica, Arial and Liberation Sans for the screen and Times New Roman, Times and
Liberation Serif for the pages of documents, and falls back to the installed fonts. No font is
downloaded. Every icon is the pack's own sixteen-point drawing, not a copy of Xerox's; icons it has no
drawing for are shown as their words. Shared examples are drawn in GlobalView's forms: dialogs as
windows, tabs as choice boxes, segmented controls as a row of choice boxes to mark, check boxes
and switches as single choice boxes, toasts as a framed message in the middle of the screen. The
people, files, figures and dates of the examples are invented. Xerox is a trademark of XRX Brandco
LLC. GlobalView was a trademark of Xerox Corporation; Xerox's current trademark list does not include
it.[^gv-tm][^gv-new]

## Where the colours come from

The colours were measured in Toastytech's screenshots of GlobalView 2.1:[^gv-tt] the default workspace,
the workspace with icons and windows open, property sheets, the document editor and mail. Where the
pack gives a colour a role the screenshots do not show, the table says so. GlobalView had **no dark
mode**: `appearance: dark` turns black, white and the greys round and keeps the workspace, the colours
of icons and headers, and the colours of charts; the colours marked "the pack's own" were chosen for
it. The parts drawn from small pictures (the corner boxes, the menu icons, the arrows of scroll bars,
the Help folder) are drawn in black on white and turned round with the rest.

| Token | Light | Dark | Source |
|---|---|---|---|
| `desktop`, `gv-violet` | `#d000d0` | the same | the violet of the default workspace;[^gv-tt] the User Profile's default "Background Color: violet"[^gv-ws] |
| `bg`, `surface`, `surface-2`, `surface-3`, `panel`, `frame`, `title`, `paper`, `field-bg`, `list-bg`, `scroll-track`, `chrome-bg`, `menubar-bg`, `menu-bg`, `code-bg`, `term-bg`, `map-land`, `on-accent`, `on-selection`, `on-menu-sel` | `#ffffff` | `#000000` | the white of windows, sheets, lists, menus, the message area and the icons' tiles[^gv-tt] |
| `fg`, `fg-2`, `ink`, `border`, `divider`, `field-border`, `frame-outer`, `title-fg`, `accent`, `selection`, `marquee`, `chrome-fg`, `menubar-fg`, `menubar-sel`, `menu-fg`, `menu-fg-2`, `menu-sep`, `menu-sel`, `code-fg`, `code-fn`, `term-fg`, `term-prompt` | `#000000` | `#ffffff` | the black of borders, letters and selections in reverse video[^gv-tt] |
| `fg-3`, `color-gray`, `grid-line`, `menu-fg-3`, `code-comment` | `#808080` | `#7f7f7f` | a medium gray, one of the workspace's colours;[^gv-ws] the value is the pack's own |
| `accent-soft`, `map-road` | `#c0c0c0` | `#3f3f3f` | a light gray, one of the workspace's colours;[^gv-ws] the value is the pack's own |
| `danger`, `callout`, `color-red`, `chart-2` | `#ff0000` | the same | the red of icons[^gv-tt] |
| `warning`, `color-orange`, `chart-6` | `#ffa800` | the same | the orange of icons and their windows' headers[^gv-tt] |
| `success`, `color-green`, `chart-3`, `code-num` | `#00a800` | the same | the green of icons and their windows' headers[^gv-tt] |
| `info`, `link`, `code-kw`, `chart-1` | `#0000a0` | `#7f7fd0` | the dark blue of icons;[^gv-tt] in the dark appearance the light blue, the pack's choice |
| `color-blue` | `#0000a0` | the same | the dark blue of icons[^gv-tt] |
| `color-indigo` | `#7f7fd0` | the same | the light blue of icons[^gv-tt] |
| `color-yellow`, `chart-4` | `#ffff00` | the same | the yellow of icons and their windows' headers[^gv-tt] |
| `color-mint` | `#7fd07f` | the same | the light green of icons[^gv-tt] |
| `color-purple`, `chart-5`, `code-str` | `#a000a0` | the same | the purple of icons[^gv-tt] |
| `color-pink` | `#ff7f7f` | the same | the pink of icons[^gv-tt] |
| `color-brown` | `#605f00` | the same | the olive brown of icons[^gv-tt] |
| `color-teal`, `color-cyan` | `#00a8a8`, `#00ffff` | the same | the pack's own: GlobalView's list of colours has no teal or cyan[^gv-ws] |
| `on-callout` | `#ffffff` | the same | white letters on red, the pack's choice |
| `note` | `#ffff00` | `#605f00` | the yellow of icons;[^gv-tt] the dark one the pack's own |
| `code-type` | `#605f00` | `#ffa800` | the olive brown of icons;[^gv-tt] the dark one the pack's own |
| `map-water`, `map-park` | `#7f7fd0`, `#7fd07f` | `#0000a0`, `#00a800` | the light blue and light green of icons,[^gv-tt] given these roles by the pack; the dark ones the pack's own |

The Workspace User Guide names the workspace's nineteen colours: white, black, pink, red, light green,
green, light blue, blue, yellow, gold, light orange, orange, violet, purple, tan, brown, light gray,
medium gray and dark gray.[^gv-ws] `color:` takes the pack's colour names; the guide gives no values.

Sizes, also measured in the screenshots:[^gv-tt] the message area 20 points high; icons' tiles 65 by
55 with a border of 2; window borders 2; the header 24 high; the rows of lists 22. Command buttons
measure 19 to 21 points; the pack draws them 18 high, to fit the header. Scroll bars measure 10 to 11
points; the pack draws them 12 wide, and 14 standing up, to hold their arrows and their "−" and "+"
boxes.

**Where the sources differ.** The User Profile gives violet as the default background colour, and
Toastytech's first screenshot, the workspace as it first appears, is violet ("A purple
background?");[^gv-ws][^gv-tt] the guide's picture of the Workspace option sheet shows medium gray
chosen.[^gv-ws] The pack takes violet.

**The Outbasket.** Icons on a colour keep their black name, as most coloured icons in Toastytech's
screenshots have it; the purple Outbasket is the exception. In the screenshot of a document being
edited its name is white in a yellow outline, and in the screenshot of its property sheet the
Outbasket's Name Color is white and its Outline Color yellow (GlobalView set both for each
icon).[^gv-tt] The pack keeps the source's purple and draws a purple icon that way, which also reads
better than black on purple.

**What the sources do not settle.** The guide describes the Floating Items menu as a "box with three
bars" and the Window menu as a "box with bar on top", and does not describe the Clipboard menu's
icon;[^gv-ws] the pack draws all three in its own way. A vertical scroll bar's mark for the part of
the file shown is drawn at a fixed place, because the pack does not move it with the scroll bar's
value.

## The workspace

The whole workspace at 1024 × 768: the message area across the top, with the free disk pages and the
Help folder at its right, as the Workspace User Guide places them;[^gv-ws] the icons in two columns at
the right, white or in colour; the Projects folder open in a window whose header takes its icon's
violet, its icon left behind as a ghost.[^gv-tt]

```mockitdown pack="globalview" device="screen" chrome="none" title="The GlobalView workspace" source="true" appearance="both"
// Xerox GlobalView 2.1 (January 1996) for Microsoft Windows, its workspace filling a 1024 x 768 screen: the
// violet background the Workspace Options default to, the message area across the top (the free disk pages and
// the Help folder at its right), the icons in two columns at the right, white or in the colour given on their
// property sheets, and the Projects folder open in a window that takes its icon's violet in its header (the
// title in a white box, Close and the three menu icons at the right, a control point in each corner). The
// Projects icon stays behind as a ghost while it is open. Names and files are invented.
import GlobalView

Workspace() {
  MessageArea {
    Text("")
    Spacer()
    FreeDiskPages("60065")
    HelpFolder()
  }
  IconColumn {
    DesktopIcon("Directory", icon: "directory", color: .mint)
    DesktopIcon("Projects", icon: "folder", color: .violet).disabled()
    DesktopIcon("User Profile", icon: "user", color: .indigo)
    DesktopIcon("Price List", icon: "spreadsheet", color: .orange)
    DesktopIcon("Calculator", icon: "calculator")
  }
  .position(x: 912, y: 568)
  IconColumn {
    DesktopIcon("Inbasket", icon: "inbasket", color: .yellow)
    DesktopIcon("Outbasket", icon: "outbasket", color: .purple)
    DesktopIcon("Laser 3", icon: "printer")
    DesktopIcon("Floppy Drive", icon: "floppy")
    DesktopIcon("PC Drive C:", icon: "pcdrive")
    DesktopIcon("Wastebasket", icon: "wastebasket")
  }
  .position(x: 984, y: 537)
  Window("Projects", color: .violet, headerAction: {
    WindowCommand("Close")
  }) {
    HStack(spacing: 0) {
      FolderList {
        FolderEntry("Budget 1996", icon: "spreadsheet", detail: "12 Pages")
        FolderEntry("Customer Survey", icon: "recordfile", detail: "48 Records")
        FolderEntry("Floor Plan", icon: "canvas", detail: "1 Page")
        FolderEntry("Quarterly Report", icon: "document", detail: "9 Pages").selected()
        FolderEntry("Shopping List", icon: "document", detail: "1 Page")
        FolderEntry("Staff Meeting Notes", icon: "document", detail: "3 Pages")
        FolderEntry("Travel", icon: "folder", detail: "4 Objects")
      }
      ScrollBar(value: 0)
    }
  }
  .frame(width: 600, height: 320)
  .position(x: 380, y: 300)
}
```

## Programs running

The Quarterly Report being edited in a green window, its header offering Save, Save & Edit and Close
once Edit has been pressed;[^gv-ws][^gv-tt] the Price List open read-only in an orange window, with
Edit and Close; and the report's property sheet in front, its header style as choices in boxes and its
colour among GlobalView's colours, with Done, Apply and Cancel in its header.

```mockitdown pack="globalview" device="screen" chrome="none" title="A report being edited behind its property sheet" source="true" appearance="both"
// Xerox GlobalView 2.1 (January 1996) with two documents open: the Quarterly Report in a green window, being
// edited (its header offers Save, Save & Edit and Close, as it does once Edit has been pressed), and the Price
// List in an orange window, still read-only with Edit and Close. In front, the property sheet of the Quarterly
// Report's icon: its name in a text box, the header style as choices in boxes (the chosen one in reverse
// video), its colour among GlobalView's colours, Done, Apply and Cancel in the header. The message area asks
// for the next step. Names, figures and files are invented.
import GlobalView

Workspace() {
  MessageArea {
    Text("Make changes on the property sheet, then select Done.")
    Spacer()
    FreeDiskPages("59812")
    HelpFolder()
  }
  IconColumn {
    DesktopIcon("Inbasket", icon: "inbasket", color: .yellow)
    DesktopIcon("Outbasket", icon: "outbasket", color: .purple)
    DesktopIcon("Laser 3", icon: "printer")
    DesktopIcon("Floppy Drive", icon: "floppy")
    DesktopIcon("Wastebasket", icon: "wastebasket")
  }
  .position(x: 984, y: 568)
  Window("Price List", color: .orange, headerAction: {
    WindowCommand("Edit")
    WindowCommand("Close")
  }) {
    HStack(spacing: 0) {
      Table(columns: ["Item", "Unit", "Price"], rows: [
        ["Toner cartridge", "each", "89.00"],
        ["Paper, A4", "box of 5 reams", "24.50"],
        ["Diskettes, 3.5 in.", "pack of 10", "11.90"],
        ["Ribbon", "each", "7.25"]
      ])
      Spacer()
      ScrollBar(value: 0)
    }
  }
  .frame(width: 420, height: 200)
  .position(x: 750, y: 150)
  Window("Quarterly Report", color: .green, headerAction: {
    WindowCommand("Save")
    WindowCommand("Save & Edit")
    WindowCommand("Close")
  }) {
    HStack(spacing: 0) {
      DocumentPage {
        Heading("Third Quarter Report")
        Paragraph("Orders rose in every region this quarter. The northern office opened two new accounts, and the service contracts renewed in July are now billed monthly.")
        Paragraph("The table on the next page compares each region with the second quarter.")
      }
      ScrollBar(value: 0.2)
    }
  }
  .frame(width: 500, height: 420)
  .position(x: 280, y: 300)
  PropertySheet("Quarterly Report Properties", headerAction: {
    WindowCommand("Done")
    WindowCommand("Apply")
    WindowCommand("Cancel")
  }) {
    PropertyField("Name") { TextBox("Quarterly Report") }
    PropertyField("Header") { ChoiceButtons(items: ["Single Line", "Double Line"], selection: "Single Line") }
    PropertyField("Color") {
      ColorChoice("White")
      ColorChoice("Yellow", color: .yellow)
      ColorChoice("Green", color: .green).selected()
      ColorChoice("Orange", color: .orange)
      ColorChoice("Violet", color: .violet)
    }
  }
  .frame(width: 400)
  .position(x: 640, y: 560)
}
```

## Mail

The Inbasket open in a yellow window, one line per message; a Mail Note being written in front, with
its To, Copies and Subject fields; and the Window menu popped up from its icon in the note's header,
with the commands the guide lists: Move, Resize, Top, Bottom, Just Below Top and Full Screen.[^gv-ws]

```mockitdown pack="globalview" device="screen" chrome="none" title="The Inbasket and a Mail Note" source="true" appearance="both"
// Xerox GlobalView 2.1 (January 1996) reading and writing mail: the Inbasket open in a yellow window, its
// messages listed with sender and date (the one being read in reverse video), and a new Mail Note being
// written in front, its To, Copies and Subject fields above the text. The Window menu has popped up from its
// icon in the Mail Note's header, Move under the pointer. Names, addresses and messages are invented.
import GlobalView

Workspace() {
  MessageArea {
    Text("1 new message in the Inbasket.")
    Spacer()
    FreeDiskPages("59790")
    HelpFolder()
  }
  IconColumn {
    DesktopIcon("Inbasket", icon: "inbasket", color: .yellow).disabled()
    DesktopIcon("Outbasket", icon: "outbasket", color: .purple)
    DesktopIcon("Directory", icon: "directory", color: .mint)
    DesktopIcon("Laser 3", icon: "printer")
    DesktopIcon("Wastebasket", icon: "wastebasket")
  }
  .position(x: 984, y: 568)
  Window("Inbasket", color: .yellow, headerAction: {
    WindowCommand("Show Next")
    WindowCommand("Close")
  }) {
    HStack(spacing: 0) {
      FolderList {
        FolderEntry("Budget meeting moved", icon: "mail", detail: "Ada Pemberton  12-Jan-96")
        FolderEntry("Survey results", icon: "mail", detail: "Rafael Ortiz  11-Jan-96").selected()
        FolderEntry("New price list", icon: "mail", detail: "Mei Lindqvist  10-Jan-96")
        FolderEntry("Printer Laser 3 back in service", icon: "mail", detail: "Facilities  9-Jan-96")
      }
      ScrollBar(value: 0)
    }
  }
  .frame(width: 560, height: 210)
  .position(x: 310, y: 150)
  Window("Mail Note", headerAction: {
    WindowCommand("Send")
    WindowCommand("Close")
  }) {
    VStack(alignment: .leading, spacing: 6) {
      PropertyField("To") { TextBox("Rafael Ortiz:Research:Example") }
      PropertyField("Copies") { TextBox("Ada Pemberton:Sales:Example") }
      PropertyField("Subject") { TextBox("Re: Survey results") }
      Divider()
      DocumentPage {
        Paragraph("Thank you for the figures. Could you put the survey in the Projects folder before Friday's meeting?")
      }
    }
  }
  .frame(width: 520, height: 300)
  .position(x: 400, y: 450)
  PopUpMenu("Window", open: true) {
    MenuCommand("Move").highlighted()
    MenuCommand("Resize")
    MenuCommand("Top")
    MenuCommand("Bottom")
    MenuCommand("Just Below Top")
    MenuCommand("Full Screen")
  }
  .position(x: 640, y: 380)
}
```

[^gv-new]: "GLOBALVIEW for Microsoft Windows: What's new in version 2.1", Xerox Corporation, publication 613P01222: "Published January, 1996"; GVWin runs in "Microsoft Windows 3.x, Windows for Workgroups 3.1.x, or Windows 95", Windows 95 marked new; "Xerox®, GLOBALVIEW®, and all Xerox product names mentioned in this publication are trademarks of Xerox Corporation". Bitsavers copy. <https://bitsavers.org/pdf/xerox/globalView/613P01222_GlobalView_for_Microsoft_Windows_Whats_New_In_Version_2.1_199601.pdf> (checked 2026-12-20).
[^gv-notes]: "GLOBALVIEW 2.1 for Microsoft Windows Release Notes", Xerox Corporation, publication 613P01232, January 1996: "GLOBALVIEW uses ESVGA resolutions of 1024 x 768 with up to 256 colors or 1280 x 1024 with up to 256 colors"; "either 800 x 600 or 1024 x 768 is strongly recommended" over 640 × 480. Bitsavers copy. <https://bitsavers.org/pdf/xerox/globalView/613P01232_GlobalView_2.1_for_Microsoft_Windows_Release_Notes_199601.pdf> (checked 2026-12-20).
[^gv-install]: "GLOBALVIEW Version 2.1 for Microsoft Windows Installation Guide", Xerox Corporation, publication 613P01192, January 1996: SVGA and ESVGA displays; the workspace window's size in GVWIN.INI, `WorkspaceWidth=1024` and `WorkspaceHeight=768`, or 800 and 600. Bitsavers copy. <https://bitsavers.org/pdf/xerox/globalView/613P01192_GlobalView_Ver_2.1_For_Microsoft_Windows_Installation_Guide_199601.pdf> (checked 2026-12-20).
[^gv-ws]: "GLOBALVIEW for Microsoft Windows Workspace User Guide", Xerox Corporation, publication 613P01201, January 1996: the message area and Help folder "just below the title bar", the disk space in disk pages at its right, "60065 Free Disk Pages" (pages 3-3 to 3-5); the Workspace option sheet with "medium gray" chosen (3-12); scroll bars with "−" and "+" and a mark for the portion shown (7-6); a header with "the window title, commands, and menu icons", and control points (7-7); the common header commands Close, Close All, Edit, Redisplay, Reset, Save, Save & Edit, Show Next and Show Previous (7-9); the Floating Items menu, a "box with three bars", the Window menu, a "box with bar on top", with Move, Resize, Top, Bottom, Just Below Top and Full Screen, and the Clipboard menu (7-10); "Background Color: violet" in the User Profile, among nineteen colours (12-13). Bitsavers copy. <https://bitsavers.org/pdf/xerox/globalView/613P01201_GlobalView_for_Microsoft_Windows_Workspace_User_Guide_199601.pdf> (checked 2026-12-20).
[^gv-tt]: Nathan Lineback, "Xerox GlobalView 2.1", Toastytech GUI gallery: "GlobalView 2.1, released in 1996, is the descendant of the Xerox Star ViewPoint desktop software"; runs under Windows 3.1, 95 and 98; the default desktop, "A purple background?"; a "resize" box in each corner, commands on the title bar, a single message area at the top, "no radio buttons or check boxes", documents read-only until Edit; screenshots of the workspace, windows, property sheets, documents and mail. Colours and sizes measured by the pack's author in these screenshots. <https://toastytech.com/guis/gv.html> (checked 2026-12-20).
[^gv-tm]: "Website Terms of Use", Xerox: "Xerox® is a trademark of XRX Brandco LLC"; Xerox's list of its U.S. trademarks does not include GlobalView. <https://www.xerox.com/en-us/about/website-terms-of-use> (revised May 2026) and <https://www.xerox.com/downloads/usa/en/x/XeroxCorporationUSTrademarks.pdf> (August 31, 2026) (checked 2026-12-21).
