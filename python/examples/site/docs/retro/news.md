# Sun NeWS

The **news** pack imitates **Sun's NeWS**, the Network extensible Window System (1986), in which programs draw by
sending PostScript to the window server. It is release 1.1 (1988) with its **Lite toolkit** on a Sun-3's 1152 × 900
colour screen: a plain blue-green desktop and white windows with an italic title, a circular close control at the top
left and a stretch control at the bottom right. Colours are the 225 of that screen. The fonts name Times and Courier
and fall back to the installed equivalents; nothing is downloaded.

How NeWS drew windows with PostScript, beside the X Window System, is told on the History page [Personal
computers](../history/personal-computers.md#news).

[Select it](../tour.md#choosing-a-pack) with `import NeWS` (also `SunNeWS`, `LiteToolkit`) or `pack="news"` on the
fence. The default device is the whole screen; `device="window"` is one window. Elements:

- the screen: `NewsDesktop`, `LiteIcon` (a closed window), and `RoundClock`, a round canvas with no window
  (`RoundClock(hour: 10, minute: 9)`, `variant: .plain` for the plain one);
- windows: `LiteWindow`, `ScrollWindow` with its two scroll bars, `Terminal`, `Console` and `LoadAverage`;
- menus: `LiteMenu` with `MenuItem`, and `RootMenu`, which shows its seven items when it is given none. A `LiteMenu` with a
  title is an item of the menu that holds it, and `open: true` shows it pulled right;
- the toolkit's items: `ItemPanel` with `LiteButton`, `CycleItem`, `ArrayItem`, `SliderItem`, `TextItem` and `MessageItem`;
- two demos: `Backgammon`, with `BackgammonPanel`, `BackgammonBoard` and `BackgammonPoint`, and `ColorCube`.

`.highlighted()` marks the chosen menu item, `.submenu()` one that opens a menu, and `.closed()` draws a window as its
icon. Things are placed on the desktop with `.offset(x:y:)` from its top-left corner; icons that are not placed line up
along the bottom edge.

NeWS had one look, so `appearance: dark` shows the same screen. Shared examples are drawn with the toolkit's items:
icons as their words except the arrows, a text field as its text on a rule, a segmented control as a framed row with
the chosen choice white on black, a switch as a check box, pictures dithered to the 225 colours, and a toast as a small
window in the middle of the screen. The hosts, the player and the files are invented.

## The desktop

The console, the load average, the clock and a closed terminal, with the root menu open through Applications and
Clocks.

```mockitdown
// Sun's NeWS 1.1 (1988) on a Sun-3's 1152 x 900 colour screen: the plain blue-green desktop, the Console with its
// two scroll bars, the load average, the fancy clock, which is a round canvas and has no window, and a closed
// terminal, its icon named for the host. NeWS had no file manager; its launcher is the menu the right mouse button
// brings up on the desktop. It is open here through Applications and Clocks, each menu pulled right over the one
// before it, and the fancy clock is being chosen.
import NeWS

NewsDesktop {
  LiteIcon("paper").offset(x: 2, y: 2)
  LoadAverage("paper's load average").offset(x: 995, y: 4)
  RoundClock(hour: 10, minute: 9).offset(x: 1011, y: 118)
  Console {
    Text("$")
  }
  .frame(width: 591, height: 116)
  .offset(x: 2, y: 779)
  RootMenu {
    LiteMenu("Applications", open: true) {
      MenuItem("Terminals").submenu()
      LiteMenu("Clocks", open: true) {
        MenuItem("Plain")
        MenuItem("Plain (seconds)")
        MenuItem("Fancy").highlighted()
        MenuItem("Fancy (seconds)")
      }
      MenuItem("Load Average")
      MenuItem("Calculator")
      MenuItem("Journal")
    }
    MenuItem("Demos").submenu()
    MenuItem("All Windows").submenu()
    MenuItem("SunView1").submenu()
    MenuItem("User Interface").submenu()
    MenuItem("Repair").submenu()
    MenuItem("Exit NeWS").submenu()
  }
  .offset(x: 440, y: 360)
}
```

## Applications running

A terminal, the window in use, in front of Backgammon, with the Color Cube, the Console, the load average and the clock.

```mockitdown
// Sun's NeWS 1.1 (1988) with its applications running, each where a Sun-3's 1152 x 900 screen had room for it:
// Backgammon early in a game against the computer, the Color Cube, the Console, the load average and the fancy clock,
// a closed terminal, named for its host, and in front, drawn last, the terminal in use. Its session sends a note to
// the screen of another workstation, as a NeWS program can run on one machine and draw on another. The hosts, the
// player and the files are invented.
import NeWS

NewsDesktop {
  LiteIcon("heron").offset(x: 2, y: 2)
  LoadAverage("heron's load average").offset(x: 995, y: 4)
  RoundClock(hour: 10, minute: 26).offset(x: 1011, y: 118)
  ColorCube().offset(x: 4, y: 586)
  Console {
    Text("$")
  }
  .frame(width: 591, height: 116)
  .offset(x: 2, y: 779)
  Backgammon {
    BackgammonPanel {
      LiteButton("Double")
      LiteButton("Accept Double")
      LiteButton("Refuse Double")
      LiteButton("Show Last Move")
      LiteButton("Redo Move")
      LiteButton("Redo Entire Move")
      LiteButton("Forfeit")
      LiteButton("Quit")
      LiteButton("New Game")
      Text("Color: Gold")
      Divider()
      Text("Your turn: roll the dice by clicking the left or middle buttons.")
    }
    // after 3-1 for Gold, who made its five point, and 4-2 for the computer
    BackgammonBoard("wren 1", "computer 0") {
      BackgammonPoint(5, .gold); BackgammonPoint(); BackgammonPoint(); BackgammonPoint(); BackgammonPoint(2, .brown); BackgammonPoint()
      BackgammonPoint(4, .brown); BackgammonPoint(); BackgammonPoint(2, .brown); BackgammonPoint(); BackgammonPoint(); BackgammonPoint(2, .gold)
      BackgammonPoint(5, .brown); BackgammonPoint(); BackgammonPoint(); BackgammonPoint(); BackgammonPoint(2, .gold); BackgammonPoint()
      BackgammonPoint(4, .gold); BackgammonPoint(2, .gold); BackgammonPoint(); BackgammonPoint(); BackgammonPoint(); BackgammonPoint(2, .brown)
    }
  }
  .offset(x: 75, y: 9)
  Terminal("""
    heron% date
    Mon Mar 14 10:24:07 EST 1988
    heron% df
    Filesystem            kbytes    used   avail capacity  Mounted on
    /dev/sd0a               7735    5304    1657    76%    /
    /dev/sd0g             137279  103920   19631    84%    /usr
    curlew:/home          245807  187250   33976    85%    /home
    heron% ls ps
    flag.ps      letter.ps    rosette.psh  tiles.psh
    heron% setenv NEWSSERVER `setnewshost curlew`
    heron% say -bNote -c -w "The drawings are in /home/wren/ps" &
    [1] 1207
    heron%
    """)
  .frame(width: 592, height: 547)
  .offset(x: 459, y: 221)
}
```
