# OS/2 Warp 4

The **os2** pack imitates IBM's **OS/2 Warp 4** and its **Workplace Shell**. IBM announced its
availability at an event in San Francisco on **25 September 1996**: "OS/2 Warp 4 is immediately
available in U.S. English in many countries", at a suggested price of $249, or $149 as an upgrade
from an earlier OS/2.[^warp4] Byte, reviewing the first public beta under its code name, Merlin, had
given a "likely price" of $299.[^byte96] IBM named the new look in the same announcement: "3-D shadowed
icons, 256 color exploitation, an attractive new system font and the new WarpCenter", a bar that
"combines the best of the Lotus SmartCenter and the OS/2 Warp LaunchPad".[^warp4] How OS/2 stood
beside the other desktops of its years is told on the History page
[The mainstream desktop](../history/mainstream-desktop.md#os2-and-the-workplace-shell).

[Select it](../tour.md#choosing-a-pack) with `import OS2` (also `WorkplaceShell` and
`PresentationManager`) or `pack="os2"`. The default device, `desktop`, is a window of **800 × 600**
points, as in the other desktop packs; `wide` and `tablet` are 1024 × 768 in a window. The `screen`
device is the whole **640 × 480** screen with chrome `none`, the size of GUIdebook's screenshots of
the Warp 4 desktop,[^gbg] and `phone` the same screen. A `Desktop` holds the objects and the windows,
placed with `.position(x:y:)`, and the `WarpCenter` along the top.

Elements:

- the desktop: `Desktop`, its blue backdrop; `DesktopObject`, an object with its name in white on
  dark blue; the `WarpCenter` along the top of the screen with the `WarpButton` (named "OS/2" in
  words; `open: true` drops its menu), the `WindowList` (`open: true` drops the list of windows),
  `WarpCenterButton`s for lock, find and shut down, the `DriveMonitor` with the free space in its blue
  field, and the `WarpCenterClock`. IBM lists what the WarpCenter holds: the "Warp button", "a task
  list that indicates which programs are currently running, status indicators for disk space and
  battery power, a calendar, a clock and a timer";[^gui]
- windows: `Window`, a Presentation Manager frame window with the system-menu icon at the left of
  its title bar and three buttons at the right; `.focused()` draws the title dark blue in a sunken
  box, the others grey; `.variant(.dialog)` keeps one button; `Folder`, a folder of the Workplace
  Shell open in a window, white inside, in one of its views: `IconView` with `FolderObject`s,
  `TreeView` with plus and minus boxes, `DetailsView` with a column per attribute; `MenuBar` with
  `Pulldown`s; `MessageBox`; `OS2Window`, the command prompt with its blue first line;
- the settings notebook: `Notebook` with its major tabs, each in its own colour, which IBM calls
  "customizable colored tabs in a newly-designed settings folder",[^gui] and `NotebookPage` with its
  title, its page count ("Page 1 of 2") and the turned corner that pages through a section;
- Presentation Manager's controls under their own names: `PushButton` (`.variant(.default)`),
  `CheckBox`, `RadioButton`, `EntryField`, `ListBox`, `ComboBox`, `SpinButton`, `Slider`,
  `ScrollBar`, `ValueSet`, `StaticText` and `GroupBox`.

The look follows GUIdebook's screenshots of Warp 4:[^gbg] window frames of a grey line, a white line
and grey; the title in white on dark blue, sunken, with the system-menu icon at its left on grey;
push buttons raised with a black outline, the default one with a thicker one; entry fields sunken and
white; labels of notebook pages in dark blue; the selected item of a list white on grey; the tabs of
the settings notebook along the top of the page, each in a colour of its own and slanted at its
right, the chosen one bold, with a blue arrow at the end of the row. The backdrop of the
screenshots is a dithered picture in the blues of the 256-colour palette, lightest at the top left
and darkest at the bottom right, with a logo in its middle; the pack draws it as a smooth shading of
the same blues and leaves the logo out. The letters are a **stand-in**: Warp 4 drew its own fonts,
which the pack does not copy; it names Helvetica, Arial and Liberation Sans, and Courier New for the
command prompt, and falls back to the installed sans-serif. No font is downloaded. Every icon is the
pack's own sixteen-point drawing, not a copy of IBM's; icons it has no drawing for are shown as their
words. Shared examples are drawn in Warp 4's forms: tabs as notebook tabs in their colours, switches
as check boxes, selections grey in lists and dark blue in menus. The people, files, figures and dates
of the examples are invented. OS/2, OS/2 Warp and Workplace Shell are trademarks of International
Business Machines Corporation.[^os2-tm]

## Where the colours come from

The colours were measured in GUIdebook's screenshots of Warp 4, at 640 × 480 in 256 colours:[^gbg]
the empty desktop, the desktop at first start and with windows open, the System Setup folder, the
Mouse and Display settings notebooks, the window list, the Open dialog, the shut-down message and the
OS/2 command prompt. Every colour of the light appearance appears in those screenshots; where the
pack gives a colour a role the screenshots do not show, the table says so. Warp 4 had **no dark
mode**: `appearance: dark` turns the greys round (a grey of level *n* becomes 255 − *n*) and keeps the
blue title bars, the desktop, the selections and the command prompt; the colours marked "the pack's
own" were chosen for it.

| Token | Light | Dark | Source |
|---|---|---|---|
| `desktop-light`, `desktop`, `desktop-dark` | `#0000ff`, `#0000aa`, `#000055` | the same | the three blues of the desktop's dithered backdrop, from its top left to its bottom right[^gbg] |
| `title`, `icon-label`, `color-indigo` | `#2800aa` | the same (`color-indigo`: `#8292ff`) | the title bar of the window with the focus, and the dark blue behind the names of desktop objects[^gbg] |
| `title-fg`, `icon-label-fg`, `on-selection`, `on-list-selection`, `on-menu-sel`, `on-accent`, `on-callout`, `term-head-fg` | `#ffffff` | the same (`on-accent`: `#000000`) | the white letters of title bars and selections[^gbg] |
| `title-off`, `title-off-fg` | `#828282`, `#cfcfcf` | `#7d7d7d`, `#cfcfcf` | the title bar of a window without the focus and its letters[^gbg] |
| `bg`, `surface`, `panel`, `frame`, `chrome-bg`, `menubar-bg`, `menu-bg` | `#cfcfcf` | `#303030` | the grey of window frames, dialogs, notebooks and the WarpCenter[^gbg] |
| `border`, `divider`, `frame-dark`, `bevel-dark`, `menu-sep`, `grid-line`, `fg-3`, `color-gray`, `code-comment` | `#828282` | `#7d7d7d` | the dark grey of frames, bevels and separators[^gbg] |
| `list-selection` | `#828282` | `#7d7d7d` | the selected item of the window list and of list boxes[^gbg] |
| `bevel-light`, `surface-2`, `field-bg`, `list-bg`, `scroll-track`, `paper`, `code-bg`, `map-road` | `#ffffff` | `#000000` (`map-road`: `#505050`) | the white of bevels, entry fields, lists and the inside of folders[^gbg] |
| `surface-3`, `pressed` | `#c3c3c3` | `#3c3c3c` | the lighter grey of the screenshots, for pressed buttons and column heads[^gbg] |
| `frame-outer`, `field-border`, `fg`, `fg-2`, `ink`, `chrome-fg`, `menu-fg`, `menu-fg-2`, `menubar-fg`, `marquee`, `code-fg`, `code-fn` | `#000000` | `#ffffff` | the black outlines of buttons and fields, and the black letters[^gbg] |
| `menu-fg-3` | `#a2a2a2` | `#5d5d5d` | the grey letters of an object that cannot be chosen (TCP/IP Configuration in System Setup)[^gbg] |
| `accent`, `selection`, `static-text`, `link`, `menu-sel`, `menubar-sel`, `term-head`, `code-kw` | `#0000aa` | the same (`accent`, `static-text`, `link`, `code-kw`: `#55dbff`) | the dark blue of the labels of notebook pages and of the command prompt's first line;[^gbg] the screenshots show no open menu, so the highlight of menus takes the same blue; the light blue of the dark appearance is the pack's own |
| `term-bg`, `term-fg`, `term-prompt` | `#000000`, `#cfcfcf` | the same | the command prompt's grey letters on black[^gbg] |
| `tab-1` … `tab-7` | `#55dbff`, `#82dbaa`, `#8292ff`, `#d7b6aa`, `#ffffaa`, `#aa92aa`, `#ff9255` | `#006daa`, `#2a6a48`, `#2800aa`, `#6a4a40`, `#5a5a28`, `#5a3a5a`, `#8a4a20` | the colours of the notebook's major tabs, in their order in the Mouse settings;[^gbg][^gui] the dark ones the pack's own |
| `tab-arrow`, `info`, `color-blue`, `chart-1` | `#0000ff` | the same (`tab-arrow`: `#55dbff`) | the blue arrow at the end of a notebook's row of tabs[^gbg] |
| `accent-soft`, `color-cyan`, `color-mint`, `color-teal`, `chart-5`, `color-orange`, `color-pink`, `map-water`, `map-park` | `#8292ff`, `#00ffff`, `#82dbaa`, `#0092aa`, `#0092aa`, `#ff9255`, `#ff92aa`, `#55dbff`, `#82dbaa` | the same (`accent-soft`: `#2800aa`; `map-water`, `map-park`: `#203850`, `#284828`) | colours of the 256-colour palette seen in the screenshots,[^gbg] given these roles by the pack |
| `danger`, `callout`, `color-red`, `chart-2` | `#ff0000` | the same | the red of the shut-down button and of icons[^gbg] |
| `warning`, `color-yellow`, `chart-4` | `#ffff00` | the same | the yellow of the folders[^gbg] |
| `success`, `color-green`, `chart-3`, `code-num` | `#009200` | `#00ff00` | the green of icons;[^gbg] the dark one, for green letters on the dark greys, the pack's own |
| `color-purple`, `chart-6`, `code-type` | `#820082` | `#ff92aa` | a purple of the palette seen in the screenshots;[^gbg] the dark one the pack's own |
| `color-brown` | `#828200` | `#d7b6aa` | an olive of the palette seen in the screenshots;[^gbg] the dark one the pack's own |
| `code-str` | `#820000` | `#ff9255` | a dark red of the palette seen in the screenshots;[^gbg] the dark one the pack's own |
| `note`, `map-land` | `#ffffaa` | `#404020`, `#3a3628` | the pale yellow of a notebook tab;[^gbg] the dark ones the pack's own |

Sizes, also measured in the screenshots:[^gbg] the title bar 18 points high, its buttons 14; push
buttons 26 points high; the notebook's tabs 22; the WarpCenter 22, with a white line along its top and
a black one along its bottom; objects 32 points with their names under them.

**What the sources do not settle.** The screenshots show three buttons at the right of each title
bar: a box crossed by a diagonal, a box with marks in its corners, and a plain box. IBM's pages name
no button, so the pack takes the first for close, the second for hide and the third for maximise.
They show the major tabs of a notebook but no minor tab: the pack shows a section's pages as the page
count and the turned corner, as the Mouse settings do. The screenshots show no open pull-down menu, so
the highlight of menus is the pack's choice.

## The desktop

The whole 640 × 480 screen, as GUIdebook's screenshot of the desktop shows it:[^gbg] the WarpCenter
along the top with the OS/2 button, the window list, the lock, find and shut-down buttons, the drive
monitor and the clock, which IBM lists among its parts;[^gui] the desktop's objects down the left and
the Shredder at the bottom right; the OS/2 System folder open in icon view with the focus.

```mockitdown pack="os2" device="screen" chrome="none" title="The Workplace Shell desktop" source="true" appearance="both"
// OS/2 Warp 4 (1996) and its Workplace Shell on a 640 x 480 screen: the WarpCenter along the top
// (the OS/2 button, the window list, the lock, find and shut-down buttons, the drive monitor and the clock), the
// desktop's objects down the left and the Shredder at the bottom right, and the OS/2 System folder open in icon
// view with the focus (its title bar dark blue in a sunken box, the system-menu icon at its left, the three
// etched buttons at its right). Objects stand for programs, folders, printers and drives alike: drag one onto
// another, or open its pop-up menu with the second mouse button.
import OS2

Desktop() {
  VStack(alignment: .center, spacing: 14) {
    DesktopObject("OS/2 System", icon: "os2system")
    DesktopObject("Assistance Center", icon: "assistance")
    DesktopObject("Connections", icon: "connections")
    DesktopObject("Programs", icon: "programs")
    DesktopObject("WebExplorer", icon: "webexplorer")
  }
  .position(x: 44, y: 180)
  DesktopObject("Shredder", icon: "shredder")
  .position(x: 596, y: 440)
  Folder("OS/2 System - Icon View") {
    MenuBar {
      Pulldown("Folder")
      Pulldown("Edit")
      Pulldown("View")
      Pulldown("Selected")
      Pulldown("Help")
    }
    IconView {
      FolderObject("System Setup", icon: "systemsetup")
      FolderObject("Templates", icon: "templates")
      FolderObject("Startup", icon: "startup")
      FolderObject("Command Prompts", icon: "cmdprompts")
      FolderObject("Drives", icon: "drive").selected()
      FolderObject("Printers", icon: "printer")
      FolderObject("Fonts", icon: "font")
      FolderObject("Games", icon: "programs")
    }
  }
  .focused()
  .frame(width: 400, height: 250)
  .position(x: 340, y: 200)
  WarpCenter {
    WarpButton()
    WindowList()
    WarpCenterButton(icon: "lock")
    WarpCenterButton(icon: "find")
    WarpCenterButton(icon: "shutdown")
    DriveMonitor("C:(HPFS)", value: "302 MB")
    Text("Free")
    Spacer()
    WarpCenterButton(icon: "help")
    WarpCenterClock()
  }
}
```

## Programs running

An OS/2 window with the command line behind the Mouse settings notebook, which has the focus: its
coloured tabs along the top, "customizable colored tabs in a newly-designed settings folder" in IBM's
words,[^gui] the page with its title, its page number and the turned corner, and Undo, Default and
Help at the bottom. The window list is open from the WarpCenter, one line per window.

```mockitdown pack="os2" device="screen" chrome="none" title="The Mouse settings and the window list" source="true" appearance="both"
// OS/2 Warp 4 (1996) with two programs running: an OS/2 window (the command line, grey on black under its blue
// first line) and the Mouse settings notebook in front with the focus (its tabs along the top, each in its own
// colour and slanted at the right; the page with its title, its page number and the turned corner that pages
// through the section; Undo, Default and Help centred at the bottom). The window list is open from the
// WarpCenter, one line per window, the active one highlighted.
import OS2

Desktop() {
  VStack(alignment: .center, spacing: 14) {
    DesktopObject("OS/2 System", icon: "os2system")
    DesktopObject("Assistance Center", icon: "assistance")
    DesktopObject("Connections", icon: "connections")
  }
  .position(x: 44, y: 130)
  Window("OS/2 Window") {
    OS2Window("[C:\\]cd \\os2\n\n[C:\\OS2]dir *.exe /w\n\n Volume in drive C is OS2\n Directory of C:\\OS2\n\nPMSHELL.EXE    CMD.EXE      E.EXE\nSYSLEVEL.EXE   XCOPY.EXE    CHKDSK.EXE\n        6 file(s)    602112 bytes used\n\n[C:\\OS2]")
  }
  .frame(width: 400, height: 240)
  .position(x: 300, y: 160)
  Window("Mouse - Properties") {
    Notebook {
      Tab("Setup") {
        NotebookPage("Setup", subtitle: "Page 1 of 2") {
          StaticText("Mouse button configuration")
          RadioButton("Right-handed", isOn: true)
          RadioButton("Left-handed")
          GroupBox("Double-click speed") {
            Slider("Speed", value: 0.6)
          }
        }
      }
      Tab("Pointers") { Text("") }
      Tab("Mappings") { Text("") }
      Tab("Timing") { Text("") }
      Tab("Comet Cursor") { Text("") }
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity)
    HStack(spacing: 10) {
      Spacer()
      PushButton("Undo")
      PushButton("Default")
      PushButton("Help")
      Spacer()
    }
  }
  .focused()
  .frame(width: 390, height: 300)
  .position(x: 405, y: 300)
  WarpCenter {
    WarpButton()
    WindowList(open: true) {
      MenuItem("Desktop - Icon View", systemImage: "os2system")
      MenuItem("OS/2 Window", systemImage: "terminal")
      MenuItem("Mouse - Properties", systemImage: "mouse").highlighted()
    }
    WarpCenterButton(icon: "lock")
    WarpCenterButton(icon: "find")
    WarpCenterButton(icon: "shutdown")
    DriveMonitor("C:(HPFS)", value: "302 MB")
    Text("Free")
    Spacer()
    WarpCenterButton(icon: "help")
    WarpCenterClock()
  }
}
```

## The Drives folder

Drive C open in tree view, a folder like any other, with a plus box to open a branch and a status
line giving the free and total space; a folder open in details view beside it; and a message box in
front asking for a diskette in drive A.[^gbg]

```mockitdown pack="os2" device="screen" chrome="none" title="Drive C, a folder in details view and a message box" source="true" appearance="both"
// OS/2 Warp 4 (1996): drive C open in tree view, a folder of the Workplace Shell like any other (a plus box opens
// a branch, a minus box closes it; the status line gives the free and total space), the MMOS2 folder open in
// details view beside it (its columns of title, size and date), and a message box in front asking for a diskette
// in drive A, Retry its default button.
import OS2

Desktop() {
  VStack(alignment: .center, spacing: 14) {
    DesktopObject("OS/2 System", icon: "os2system")
    DesktopObject("Drives", icon: "drive").selected()
    DesktopObject("Programs", icon: "programs")
  }
  .position(x: 44, y: 130)
  Folder("Drive C - Tree View") {
    MenuBar {
      Pulldown("Folder")
      Pulldown("Edit")
      Pulldown("View")
      Pulldown("Selected")
      Pulldown("Help")
    }
    StaticText("C: 310,154 KB free, 511,024 KB total")
    TreeView {
      TreeItem("Drive C", icon: "drive", expanded: true) {
        TreeItem("Desktop", icon: "folder", expanded: false) { TreeItem("x") }
        TreeItem("OS2", icon: "folder", expanded: false) { TreeItem("x") }
        TreeItem("BonusPak", icon: "folder", expanded: false) { TreeItem("x") }
        TreeItem("IBMCOM", icon: "folder", expanded: false) { TreeItem("x") }
        TreeItem("MMOS2", icon: "folder").selected()
        TreeItem("PSFONTS", icon: "folder")
      }
    }
  }
  .frame(width: 250, height: 300)
  .position(x: 260, y: 200)
  Folder("MMOS2 - Details View") {
    DetailsView(columns: ["Title", "Size", "Date"]) {
      TableRow { Label("MMPM2.INI", icon: "document"); Text("4,215"); Text("11-08-96") }
      TableRow { Label("MIDIMAP", icon: "folder"); Text("0"); Text("09-25-96") }.selected()
      TableRow { Label("SOUNDS", icon: "folder"); Text("0"); Text("09-25-96") }
      TableRow { Label("README.TXT", icon: "texteditor"); Text("12,880"); Text("09-25-96") }
    }
  }
  .focused()
  .frame(width: 270, height: 180)
  .position(x: 500, y: 150)
  MessageBox("Drive C", message: "Drive A is not ready.\nInsert a diskette and select Retry.") {
    PushButton("Retry").variant(.default)
    PushButton("Cancel")
  }
  WarpCenter {
    WarpButton()
    WindowList()
    WarpCenterButton(icon: "lock")
    WarpCenterButton(icon: "find")
    WarpCenterButton(icon: "shutdown")
    DriveMonitor("C:(HPFS)", value: "302 MB")
    Text("Free")
    Spacer()
    WarpCenterButton(icon: "help")
    WarpCenterClock()
  }
}
```

[^warp4]: "IBM announces availability of OS/2 Warp 4", press release, IBM, San Francisco, 25 September 1996: "IBM today announced the availability of OS/2 Warp 4"; "immediately available in U.S. English in many countries"; a suggested price of $249, $149 to upgrade; "3-D shadowed icons, 256 color exploitation, an attractive new system font and the new WarpCenter". Internet Archive copy. <https://web.archive.org/web/19961225074444/http://www.software.ibm.com:80/os/warp/html2/announce.htm> (checked 2026-12-19).
[^byte96]: Barry Nance, "You Talk, Warp Listens", Byte, September 1996, on the first public beta of Merlin: "$299 (likely price)". IBM's reprint, Internet Archive copy. <https://web.archive.org/web/19961225144831/http://www.software.ibm.com:80/os/warp/byte/warp.htm> (checked 2026-12-19).
[^gui]: "OS/2 Warp 4 / Interface", IBM: "customizable colored tabs in a newly-designed settings folder"; the WarpCenter with the Warp button, "a task list that indicates which programs are currently running, status indicators for disk space and battery power, a calendar, a clock and a timer". Internet Archive copy. <https://web.archive.org/web/19961225144616/http://www.software.ibm.com:80/os/warp/html2/gui.htm> (checked 2026-12-19).
[^gbg]: "OS/2 Warp 4", GUIdebook screenshot gallery: the desktop empty, at first start and full, the WarpCenter, folders in icon, tree and details view, the settings notebooks, the command line and the message boxes, the full screens at 640 × 480. Colours and sizes measured by the pack's author in these screenshots. <https://guidebookgallery.org/screenshots/os2warp4/> (checked 2026-12-19).
[^os2-tm]: "IBM copyright and trademark information", IBM, 2008: OS/2, OS/2 WARP and Workplace Shell among IBM's registered trademarks. IBM's current list no longer names them; the notice names IBM as the owner the latest list gives. Internet Archive copy. <https://web.archive.org/web/20080528150623/http://www.ibm.com/legal/copytrade.shtml> (checked 2026-12-19).
