# Xerox Alto

The **xerox-alto** pack imitates the **Xerox Alto** (1973), the computer that first combined a bitmapped display, a
mouse and much else that is now familiar in one small machine, and the standard software its disks preserve: the
**Executive**, the **Neptune** file manager, the **Bravo** editor and **Smalltalk-76**. The display is drawn 606 ×
808 points, the 606 points across and 808 down of the Alto Hardware Manual,[^alto-hw] taller than wide, one bit
deep, black on white. PARC's 1979 report on the Alto counts 608 dots on each of its 808 lines:[^alto-csl] that is the
width of a line of the bitmap in memory, 38 words of 16 bits, of which the manual shows 606; the pack follows the
manual. Each Alto program takes the whole screen, so there is no desktop, no window frame and no icon;
Neptune stands for the desktop. The fonts name the Alto's own (`TimesRoman`, `Helvetica`, `Gacha`) and fall back to
a serif, a sans-serif and a fixed pitch font; nothing is downloaded.

How the Alto, Smalltalk and Bravo shaped what came after, and who saw them at PARC, is told on the History page
[Research and first products](../history/research.md#the-xerox-alto).

[Select it](../tour.md#choosing-a-pack) with `import XeroxAlto` (also `Alto`, `Bravo`, `Neptune`) or
`pack="xerox-alto"` on the fence. The default device is the whole screen; `device="window"` gives its upper half.
Elements: `AltoScreen`; `Executive` with `ExecutiveLine` (`.command`, `.output`, `.listing`, `.prompt`);
`Neptune`, `NeptuneButton`, `NeptuneMessage`, `NeptunePanel`, `PanelHeader`, `PanelCount`, `DirectoryPath`, `FileList`
and `FileEntry` (`scrollCursor: true` shows the double-headed scroll cursor beside it); `Bravo`, `BravoWindow`,
`BravoHeading`, `BravoParagraph`; `SmalltalkScreen`, `SmalltalkWindow`, `SmalltalkBrowser`, `BrowserPane`, `BrowserItem`,
`CodePane`, `PopUpMenu` and `MenuItem`. `.selected()` inverts a file or a browser's item (shades it in a browser behind
another window) and underlines text in Bravo; `.highlighted()` inverts a menu command or a stretch of Bravo's text. A `*` in a string is written `\\*` when a second
one follows, since text reads Markdown.

The Alto had no dark appearance, so `appearance: dark` shows the same screen. Shared examples are drawn as
the Alto could show them: pictures and charts dithered to black and white, icons as their words except the
arrows, a segmented control as framed words with the chosen one inverted, a switch as a framed box, black when on,
and a toast as a framed box in the middle of the screen. The files and documents are invented.

The pack draws no logo. Its notice: Xerox is a trademark of XRX Brandco LLC. The Alto was a computer of Xerox
Corporation; Xerox's current trademark list does not include Alto.[^alto-tm]

## Neptune

The file manager, with two files of the left directory selected to be copied to the right one.

```mockitdown
// The Xerox Alto (1973) running Neptune, its file manager, which stands for the desktop the Alto did not have:
// every Alto program takes the whole 606 x 808 portrait display. At the top the square Start button, the message
// box with what the Red, Yellow and Blue mouse buttons do, and Quit, Clear and Type. Below them two directories:
// the disk's files at the left, two of them selected to be copied, the scroll cursor standing in the scroll
// area beside the list, and a second directory at the right.
import XeroxAlto

AltoScreen {
  Neptune {
    NeptuneButton("Start")
    NeptuneMessage {
      Text("Ready:")
      Text("Select file names with the mouse")
      Text("Red-Copy, Yel-Copy/Rename, Blue-Delete")
      Text("Click 'Start' to execute file name commands")
    }
    NeptuneButton("Quit")
    NeptuneButton("Clear")
    NeptuneButton("Type")
    NeptunePanel("Guest -- BasicDisk.BFS") {
      PanelHeader {
        PanelCount("Pages", 1609)
        PanelCount("Files listed", 38)
        PanelCount("Files selected", 2)
        PanelCount("Delete", 0)
        PanelCount("Copy/Rename", 0)
        PanelCount("Copy", 2)
        NeptuneButton("Log")
      }
      DirectoryPath("DP0:<SysDir.> \\*.\\*")
      FileList {
        FileEntry("Arrows10.al")
        FileEntry("Bravo.error")
        FileEntry("Bravo.messages")
        FileEntry("Bravo.run")
        FileEntry("Bravo.state")
        FileEntry("Budget80.bravo").selected()
        FileEntry("Chat.run")
        FileEntry("Com.cm")
        FileEntry("Draw.run")
        FileEntry("Empress.run")
        FileEntry("Executive.run")
        FileEntry("Fonts.widths")
        FileEntry("Form.letter")
        FileEntry("Form.memo")
        FileEntry("Form.report")
        FileEntry("Ftp.log")
        FileEntry("Ftp.run")
        FileEntry("Gacha10.al")
        FileEntry("Gacha12.al")
        FileEntry("Galley.run")
        FileEntry("Helvetica8.al")
        FileEntry("Helvetica10.al")
        FileEntry("Helvetica12.al")
        FileEntry("Laurel.profile")
        FileEntry("Laurel.run")
        FileEntry("Letters.dm")
        FileEntry("Logo24.al")
        FileEntry("Markup.run")
        FileEntry("Memo.bravo").selected()
        FileEntry("Neptune.run", scrollCursor: true)
        FileEntry("Press.run")
        FileEntry("Rem.cm")
        FileEntry("SampleDoc.bravo")
        FileEntry("Sil.run")
        FileEntry("Sys.boot")
        FileEntry("SysFont.al")
        FileEntry("TimesRoman10.al")
        FileEntry("TimesRoman12.al")
      }
    }
    NeptunePanel("Guest -- BasicDisk.BFS") {
      PanelHeader {
        PanelCount("Pages", 1609)
        PanelCount("Files listed", 5)
        PanelCount("Files selected", 0)
        PanelCount("Delete", 0)
        PanelCount("Copy/Rename", 0)
        PanelCount("Copy", 0)
        NeptuneButton("Log")
      }
      DirectoryPath("DP0:<Letters> \\*.\\*")
      FileList {
        FileEntry("Agenda.bravo")
        FileEntry("Budget79.bravo")
        FileEntry("Reply.bravo")
        FileEntry("Trip.bravo")
        FileEntry("Visit.bravo")
      }
    }
  }
}
```

## Bravo

The editor widely regarded as the first to show text on the screen as it would be printed, with a newsletter and its
agenda open in two windows. The windows share the screen equally; one given a height keeps it and leaves the rest to
the others.

```mockitdown
// Bravo, the Alto's editor, widely regarded as the first to show text on the screen as it would be printed, editing
// a document in two windows. Its command line and status line stand at the top with the three pairs of braces for
// the text last inserted, deleted and searched for; a black bar the screen's width opens each window with the
// document's name. The white margin at the left is the line-selection bar. The underlined words are the selection.
import Bravo

AltoScreen {
  Bravo(status: "4718 bytes read from Newsletter.bravo") {
    BravoWindow("Newsletter.bravo") {
      BravoHeading("The Garden Club in Spring")
      BravoParagraph {
        Text("The club met on the first warm evening of the year, and more of us came than there were chairs. Plans were made for the long bed beside the library, which has been bare since the pipes were laid. ")
        Text("Seedlings are wanted by the end of April.").selected()
      }
      BravoParagraph("Ruth has offered her greenhouse for the tomatoes again. Anyone who can water them on a weekend should put a name on the list by the coffee machine; *two people a day* are enough, and the key hangs behind the door.")
      BravoParagraph("The tool shed is to be painted in May. We have the brushes and most of the paint, but not a ladder that everybody trusts. If you own one, please bring it on the second Saturday, and stay for lunch.")
    }
    .frame(height: 404)
    BravoWindow("Agenda.bravo") {
      BravoHeading("Meeting of 12 April")
      BravoParagraph("1. Seedlings: who grows what, and how many of each.")
      BravoParagraph("2. The long bed. Walter will show his drawing of the paths, and says it can be done without moving the bench.")
      BravoParagraph("3. Any other business, and cake.")
    }
  }
}
```

## Parts of a program

A disk panel on its own, `device="fit"`: the header's counts, the directory and its file list.

```mockitdown device="fit" source="true"
import XeroxAlto

NeptunePanel("Guest -- Archive.BFS") {
  PanelHeader {
    PanelCount("Pages", 2210)
    PanelCount("Files listed", 3)
    PanelCount("Files selected", 1)
    PanelCount("Delete", 1)
    PanelCount("Copy/Rename", 0)
    PanelCount("Copy", 0)
    NeptuneButton("Log")
  }
  DirectoryPath("DP1:<SysDir.> *.bravo")
  FileList {
    FileEntry("Draft.bravo").selected()
    FileEntry("Minutes.bravo", scrollCursor: true)
    FileEntry("Report.bravo")
  }
}
```

Smalltalk-76's system browser: four panes over the method's text. What is chosen is inverted while the browser is the
active window; with another `SmalltalkWindow` after it on a `SmalltalkScreen`, it is shaded grey.

```mockitdown device="fit" source="true"
import XeroxAlto

SmalltalkScreen {
  SmalltalkBrowser {
    BrowserPane {
      BrowserItem("'Kernel Classes'")
      BrowserItem("'Numbers'").selected()
      BrowserItem("'Text Objects'")
    }
    BrowserPane {
      BrowserItem("Date")
      BrowserItem("Integer").selected()
      BrowserItem("Number")
    }
    BrowserPane {
      BrowserItem("ClassDefinition")
      BrowserItem("'Arithmetic'")
      BrowserItem("'Divisibility'").selected()
    }
    BrowserPane {
      BrowserItem("even")
      BrowserItem("gcd:").selected()
      BrowserItem("lcm:")
    }
    CodePane {
      Text("**gcd:** n")
      Text("    [n = 0 ⇒ [⇑self]")
      Text("    ⇑n gcd: self \\ n]")
    }
  }
  .frame(width: 506, height: 200)
  .position(x: 263, y: 110)
  SmalltalkWindow("Workspace") {
    Text("12 gcd: 18")
    Text("**6**")
  }
  .frame(width: 200, height: 90)
  .position(x: 420, y: 215)
}
.frame(width: 540, height: 270)
```

[^alto-tm]: Xerox, "Website Terms of Use" (revised May 2026): Xerox® and the Xerox logo "are trademarks of XRX Brandco LLC in the United States and/or other countries", <https://www.xerox.com/en-us/about/website-terms-of-use>; Xerox Corporation, "US Trademarks List" (August 31, 2026), which names no Alto, <https://www.xerox.com/downloads/usa/en/x/XeroxCorporationUSTrademarks.pdf> (both checked 2026-12-21).
[^alto-hw]: Xerox, "Alto: A Personal Computer System. Hardware Manual" (August 1976), §1.0: "a 606 by 808 point display"; §4.1: "The CRT contains 606 points horizontally, and 808 points vertically", while "38 16-bit words are required to represent each scan line". Bitsavers, <https://bitsavers.org/pdf/xerox/alto/Alto_Hardware_Manual_Aug76.pdf> (checked 2026-12-21).
[^alto-csl]: C. P. Thacker, E. M. McCreight, B. W. Lampson, R. F. Sproull and D. R. Boggs, "Alto: A Personal Computer", Xerox PARC report CSL-79-11 (1979): "There are 808 visible scan lines, and 608 picture elements per line"; the full-screen bitmap "is 608 bits (38 words) wide". Copy kept by Butler Lampson. <https://bwlampson.site/25-Alto/25-AltoOCR.htm> (checked 2026-12-21).
