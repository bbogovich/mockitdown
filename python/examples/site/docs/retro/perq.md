# PERQ

The **perq** pack imitates the **Three Rivers (ICL) PERQ** (1980), one of the first graphical workstations to be sold, running
the **PERQ Operating System**, POS F.1. The display is drawn as it was: 768 × 1024 points, taller than wide, one
bit deep, black on white. POS runs one program at a time and each owns the whole screen, so there is no desktop and
no window manager: the pack's desktop is the shell's command screen with its one pop-up menu. The fonts name POS's
own 9 × 13 face (`Fix13`) and fall back to a fixed-width one; nothing is downloaded.

How the PERQ came to be sold, and when, is told on the History page [Research and first
products](../history/research.md#the-perq).

[Select it](../tour.md#choosing-a-pack) with `import PERQ` (also `POS`) or `pack="perq"` on the fence. The
default device is the whole screen; `device="window"` gives its upper half. Elements:

- the command screen: `PerqScreen`, `TitleLine` (the path, the system, the time), `ShellLog` with `ShellLine`
  (`.output`, `.command`, `.listing`, `.prompt`; `caret: true` puts the underline caret after it), and `PopUpMenu` with
  `MenuItem` (`scrollCursor: true` hangs the scroll-shaped cursor on its scroll bar);
- program windows and boxes: `PosWindow`, `OptionBox` and `ConfirmBox`, each a black title band over a white box;
- DP, the Drawing Package: `DrawingPackage`, `PerqWindow` (`variant: .magnified` draws at twice the size), `ButtonLegend`,
  `StatusLine`, and a circuit's parts, `CircuitChip` with `PinRow`, `LogicGate`, `CircuitSymbol`, `SignalName` and `Wire`,
  one point thick and drawn by inverting, so a crossing is white;
- Pepper, the editor: `Pepper`, `PepperStatus` with `PepperField`, `PepperFile` with `PepperLine`;
- the Font Editor: `FontEditor`, `FontGrid` with `FontPixels`, `FontWidthLine`, `ArrowPad`, `FontLabels`, `FontTable`
  with `FontChar`.

`.highlighted()` inverts the command under the pointer and `.selected()` what is chosen. Things are placed on the
three screens with `.offset(x:y:)` from the top-left corner. Text reads Markdown, so a second `*` in a string is
written `\\*`.

POS had no dark appearance, so `appearance: dark` shows the same screen. Shared examples are drawn as the PERQ could
show them: pictures and charts dithered to black and white, icons as their words except the arrows, a segmented
control as framed words with the chosen one inverted, a switch as a framed box, black when on, and a toast as a
framed box in the middle of the screen. The files and the session are invented.

## The command screen

The shell after logging in: the disk mounted, a directory listed, and the `Pick a command:` menu open over the log.

```mockitdown
// The PERQ (1980) running the PERQ Operating System, POS F.1, which has no desktop: the shell owns the whole
// 768 x 1024 portrait display. Under the black title line with the current path, the system, the boot and the
// time is the shell's log: the disk mounted, the login, then a directory listed. Over it the shell's one menu is
// open, cut off where its window ends; the cursor stands on the menu's scroll bar and has become a scroll.
import PERQ

PerqScreen {
  TitleLine("sys:User>Guest>", system: "POS F.1  a-boot", time: "14 Sep 84 08:58:11")
  ShellLog {
    ShellLine("Mounting disk #       0...")
    ShellLine("Device # 0  Device name: sys")
    ShellLine("                 boot: Start =        210 End =      10289 Free =     4716")
    ShellLine("                 user: Start =      10290 End =      30209 Free =     6120")
    ShellLine("                extra: Start =      30210 End =      48449 Free =    11874")
    ShellLine("...done.")
    ShellLine("FileName prefix set to: sys:boot>")
    ShellLine(" ")
    ShellLine("Enter time as HH:MM or full date: [13 Sep 84 17:42] 14 sep 84 8:57")
    ShellLine("Please enter your name:")
    ShellLine("Initializing for user: Guest")
    ShellLine("Reading profile file >Default.Profile")
    ShellLine(" ")
    ShellLine("DIRECTORY", variant: .command)
    ShellLine(" ")
    ShellLine(" ")
    ShellLine("Direct V4.5   14 Sep 84 08:58:06   Files matching * :")
    ShellLine(" ")
    ShellLine("   --- In sys:User>Guest> ---")
    ShellLine(" ")
    ShellLine("budget.pas\tbudget.seg\tbudget.run\tlatch.dp", variant: .listing)
    ShellLine("memo.mss\tplot.pas\tplot.run\tplot.seg", variant: .listing)
    ShellLine(" ")
    ShellLine("8 files found.")
    ShellLine(" ")
    ShellLine(" ")
    ShellLine(variant: .prompt)
  }
  PopUpMenu("Pick a command:", scrollCursor: true) {
    MenuItem("?")
    MenuItem("COMPILE")
    MenuItem("FORTRAN")
    MenuItem("COPY")
    MenuItem("DELETE")
    MenuItem("DETAILS")
    MenuItem("DIRECTORY")
    MenuItem("HELP")
    MenuItem("DISMOUNT")
    MenuItem("EDIT")
    MenuItem("FLOPPY")
    MenuItem("LINK")
    MenuItem("LOGIN")
    MenuItem("MOUNT")
    MenuItem("PATH")
  }
  .frame(width: 141, height: 300)
  .offset(x: 172, y: 203)
}
```

## DP, the Drawing Package

Two windows on one drawing, the one behind at twice the size. The circuit is a `struct` that takes its scale, so both
windows show the same parts and wires. This is the gallery's `perq-running` example; `perq-pepper` and
`perq-font-editor` beside it show Pepper, the text editor, and the Font Editor.

```mockitdown
// DP, the Drawing Package of the PERQ (1980), under POS F.1: two windows on one drawing, the tone generator of an
// I/O board. The window behind shows part of it at twice the size, its letters unchanged; in the one in front the
// wire to the speaker is selected, its name and its handle inverted. The pointer stands on that window's border.
// Every wire is drawn by inverting, so a crossing is white. The circuit is invented.
import PERQ

/// The drawing, k points to a unit of the grid: placed from its upper left corner.
struct ToneGenerator: View {
  var k = 1
  var body: some View {
    ZStack(alignment: .topLeading) {
      // the chips: the tone latch, two counters, the flip-flop, the decoder, the volume latch and its converter
      CircuitChip("LS374", part: "U7") {
        ForEach(1...8) { n in PinRow("D\(n)", "Q\(n)") }
      }.frame(width: 72 * k + 1, height: 114 * k + 1).offset(x: 160 * k, y: 20 * k)
      CircuitChip("LS193", part: "U15") {
        PinRow("A", "QA"); PinRow("B", "QB"); PinRow("C", "QC"); PinRow("D", "QD"); PinRow("UP", "CO"); PinRow("DN", "BO"); PinRow("LOAD", "")
      }.frame(width: 72 * k + 1, height: 102 * k + 1).offset(x: 364 * k, y: 20 * k)
      CircuitChip("LS193", part: "U16") {
        PinRow("A", "QA"); PinRow("B", "QB"); PinRow("C", "QC"); PinRow("D", "QD"); PinRow("UP", "CO"); PinRow("DN", "BO"); PinRow("LOAD", "")
      }.frame(width: 72 * k + 1, height: 102 * k + 1).offset(x: 364 * k, y: 160 * k)
      CircuitChip("S74", part: "U22") {
        PinRow("D", "-"); PinRow(">", ""); PinRow("", "+")
      }.frame(width: 48 * k + 1, height: 48 * k + 1).offset(x: 512 * k, y: 208 * k)
      CircuitChip("LS138", part: "U3") {
        PinRow("A", "Y0"); PinRow("B", "Y1"); PinRow("C", "Y2"); PinRow("G1", "Y3"); PinRow("G2A", "Y4"); PinRow("G2B", "Y5"); PinRow("", "Y6"); PinRow("", "Y7")
      }.frame(width: 72 * k + 1, height: 108 * k + 1).offset(x: 150 * k, y: 440 * k)
      CircuitChip("LS174", part: "U9") {
        PinRow("D1", "Q1"); PinRow("D2", "Q2"); PinRow("D3", "Q3"); PinRow("D4", "Q4"); PinRow("D5", "Q5"); PinRow("D6", "Q6"); PinRow(">", "")
      }.frame(width: 72 * k + 1, height: 102 * k + 1).offset(x: 400 * k, y: 520 * k)
      CircuitChip("1408", part: "U33") {
        PinRow("A1", "IO"); PinRow("A2", ""); PinRow("A3", ""); PinRow("A4", ""); PinRow("A5", ""); PinRow("A6", "REF")
      }.frame(width: 72 * k + 1, height: 84 * k + 1).offset(x: 560 * k, y: 520 * k)
      LogicGate("S00", part: "U31", variant: .nand).frame(width: 36 * k + 1, height: 36 * k + 1).offset(x: 564 * k, y: 318 * k)

      // the data bus, held by the latch, presets the counters
      ForEach(0..<8) { i in
        SignalName("DB<\(i)>").offset(x: 0, y: (32 + 12 * i) * k - 8)
        Wire().frame(width: 124 * k + 1, height: 1).offset(x: 36 * k, y: (32 + 12 * i) * k)
      }
      ForEach(0..<4) { i in
        Wire().frame(width: 132 * k + 1, height: 1).offset(x: 232 * k, y: (32 + 12 * i) * k)
        Wire().frame(width: (60 - 12 * i) * k + 1, height: 1).offset(x: 232 * k, y: (80 + 12 * i) * k)
        Wire().frame(width: 1, height: 92 * k + 1).offset(x: (292 - 12 * i) * k, y: (80 + 12 * i) * k)
        Wire().frame(width: (72 + 12 * i) * k + 1, height: 1).offset(x: (292 - 12 * i) * k, y: (172 + 12 * i) * k)
      }
      SignalName("^").offset(x: 184 * k - 3, y: 134 * k - 7)
      SignalName("OE").offset(x: 208 * k - 6, y: 134 * k - 11)
      CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 205 * k, y: 135 * k)
      Wire().frame(width: 1, height: 18 * k + 1).offset(x: 208 * k, y: 142 * k)
      CircuitSymbol(variant: .ground).frame(width: 13 * k, height: 7 * k).offset(x: 202 * k, y: 160 * k)
      SignalName("CLEAR").offset(x: 400 * k - 15, y: 122 * k - 11)
      Wire().frame(width: 1, height: 10 * k + 1).offset(x: 400 * k, y: 122 * k)
      CircuitSymbol(variant: .ground).frame(width: 13 * k, height: 7 * k).offset(x: 394 * k, y: 132 * k)
      SignalName("CLEAR").offset(x: 400 * k - 15, y: 262 * k - 11)
      Wire().frame(width: 1, height: 10 * k + 1).offset(x: 400 * k, y: 262 * k)
      CircuitSymbol(variant: .ground).frame(width: 13 * k, height: 7 * k).offset(x: 394 * k, y: 272 * k)

      // the clock counts both down; the last borrow loads them again
      SignalName("+3").offset(x: 0, y: 396 * k - 8)
      Wire().frame(width: 314 * k + 1, height: 1).offset(x: 14 * k, y: 396 * k)
      Wire().frame(width: 1, height: 316 * k + 1).offset(x: 328 * k, y: 80 * k)
      Wire().frame(width: 36 * k + 1, height: 1).offset(x: 328 * k, y: 80 * k)
      Wire().frame(width: 36 * k + 1, height: 1).offset(x: 328 * k, y: 220 * k)
      SignalName("2.5MHZ CLK").offset(x: 0, y: 420 * k - 8)
      Wire().frame(width: 254 * k + 1, height: 1).offset(x: 62 * k, y: 420 * k)
      Wire().frame(width: 1, height: 328 * k + 1).offset(x: 316 * k, y: 92 * k)
      Wire().frame(width: 48 * k + 1, height: 1).offset(x: 316 * k, y: 92 * k)
      Wire().frame(width: 24 * k + 1, height: 1).offset(x: 436 * k, y: 92 * k)
      Wire().frame(width: 1, height: 54 * k + 1).offset(x: 460 * k, y: 92 * k)
      Wire().frame(width: 120 * k + 1, height: 1).offset(x: 340 * k, y: 146 * k)
      Wire().frame(width: 1, height: 86 * k + 1).offset(x: 340 * k, y: 146 * k)
      Wire().frame(width: 24 * k + 1, height: 1).offset(x: 340 * k, y: 232 * k)
      Wire().frame(width: 76 * k + 1, height: 1).offset(x: 436 * k, y: 232 * k)
      Wire().frame(width: 1, height: 58 * k + 1).offset(x: 460 * k, y: 232 * k)
      Wire().frame(width: 108 * k + 1, height: 1).offset(x: 352 * k, y: 290 * k)
      Wire().frame(width: 1, height: 186 * k + 1).offset(x: 352 * k, y: 104 * k)
      Wire().frame(width: 5 * k + 1, height: 1).offset(x: 352 * k, y: 104 * k)
      CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 357 * k, y: 101 * k)
      Wire().frame(width: 5 * k + 1, height: 1).offset(x: 352 * k, y: 244 * k)
      CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 357 * k, y: 241 * k)

      // the flip-flop halves it to a square wave, which the gate lets through to the speaker
      Wire().frame(width: 16 * k + 1, height: 1).offset(x: 560 * k, y: 220 * k)
      Wire().frame(width: 1, height: 30 * k + 1).offset(x: 576 * k, y: 190 * k)
      Wire().frame(width: 80 * k + 1, height: 1).offset(x: 496 * k, y: 190 * k)
      Wire().frame(width: 1, height: 30 * k + 1).offset(x: 496 * k, y: 190 * k)
      Wire().frame(width: 16 * k + 1, height: 1).offset(x: 496 * k, y: 220 * k)
      SignalName("S").offset(x: 536 * k - 3, y: 208 * k + 2)
      CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 533 * k, y: 201 * k)
      Wire().frame(width: 1, height: 31 * k + 1).offset(x: 536 * k, y: 170 * k)
      Wire().frame(width: 52 * k + 1, height: 1).offset(x: 536 * k, y: 170 * k)
      SignalName("+3").offset(x: 588 * k, y: 170 * k - 8)
      SignalName("R").offset(x: 536 * k - 3, y: 256 * k - 11)
      CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 533 * k, y: 257 * k)
      Wire().frame(width: 1, height: 108 * k + 1).offset(x: 536 * k, y: 264 * k)
      SignalName("TONE ENB H").offset(x: 0, y: 372 * k - 8)
      Wire().frame(width: 474 * k + 1, height: 1).offset(x: 62 * k, y: 372 * k)
      Wire().frame(width: 28 * k + 1, height: 1).offset(x: 536 * k, y: 348 * k)
      Wire().frame(width: 20 * k + 1, height: 1).offset(x: 560 * k, y: 244 * k)
      Wire().frame(width: 1, height: 46 * k + 1).offset(x: 580 * k, y: 244 * k)
      Wire().frame(width: 32 * k + 1, height: 1).offset(x: 548 * k, y: 290 * k)
      Wire().frame(width: 1, height: 34 * k + 1).offset(x: 548 * k, y: 290 * k)
      Wire().frame(width: 16 * k + 1, height: 1).offset(x: 548 * k, y: 324 * k)
      CircuitSymbol(variant: .handle).frame(width: 7 * k, height: 7 * k).offset(x: 618 * k, y: 333 * k)
      Wire().frame(width: 82 * k + 1, height: 1).offset(x: 608 * k, y: 336 * k)
      SignalName("SPKR L").selected().offset(x: 640 * k, y: 336 * k - 10)
      CircuitSymbol(variant: .connector).frame(width: 37 * k, height: 13 * k).offset(x: 690 * k, y: 330 * k)
      SignalName("J7").selected().offset(x: 702 * k, y: 336 * k - 5)

      // the decoder: which register the processor writes
      ForEach(0..<3) { i in
        SignalName("ADR<\(i)>").offset(x: 0, y: (452 + 12 * i) * k - 8)
        Wire().frame(width: 108 * k + 1, height: 1).offset(x: 42 * k, y: (452 + 12 * i) * k)
      }
      SignalName("IOWR H").offset(x: 0, y: 488 * k - 8)
      Wire().frame(width: 108 * k + 1, height: 1).offset(x: 42 * k, y: 488 * k)
      SignalName("IOSEL L").offset(x: 0, y: 500 * k - 8)
      Wire().frame(width: 95 * k + 1, height: 1).offset(x: 48 * k, y: 500 * k)
      CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 143 * k, y: 497 * k)
      SignalName("MCLK L").offset(x: 0, y: 512 * k - 8)
      Wire().frame(width: 101 * k + 1, height: 1).offset(x: 42 * k, y: 512 * k)
      CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 143 * k, y: 509 * k)
      ForEach(0..<8) { i in
        CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 223 * k, y: (449 + 12 * i) * k)
      }
      Wire().frame(width: 10 * k + 1, height: 1).offset(x: 230 * k, y: 452 * k)
      Wire().frame(width: 1, height: 302 * k + 1).offset(x: 240 * k, y: 150 * k)
      Wire().frame(width: 56 * k + 1, height: 1).offset(x: 184 * k, y: 150 * k)
      Wire().frame(width: 1, height: 16 * k + 1).offset(x: 184 * k, y: 134 * k)
      SignalName("LD TONE L").offset(x: 240 * k + 3, y: 452 * k - 11)
      Wire().frame(width: 22 * k + 1, height: 1).offset(x: 230 * k, y: 464 * k)
      Wire().frame(width: 1, height: 140 * k + 1).offset(x: 252 * k, y: 464 * k)
      Wire().frame(width: 148 * k + 1, height: 1).offset(x: 252 * k, y: 604 * k)
      SignalName("LD VOL L").offset(x: 252 * k + 3, y: 464 * k - 11)
      Wire().frame(width: 40 * k + 1, height: 1).offset(x: 230 * k, y: 476 * k)
      SignalName("LD KBD L").offset(x: 270 * k, y: 476 * k - 8)
      Wire().frame(width: 40 * k + 1, height: 1).offset(x: 230 * k, y: 488 * k)
      SignalName("LD PTR L").offset(x: 270 * k, y: 488 * k - 8)
      Wire().frame(width: 40 * k + 1, height: 1).offset(x: 230 * k, y: 500 * k)
      SignalName("LD GPIB L").offset(x: 270 * k, y: 500 * k - 8)

      // the volume: six bits of the bus, latched and converted
      ForEach(0..<6) { i in
        SignalName("DB<\(i)>").offset(x: 300 * k, y: (532 + 12 * i) * k - 8)
        Wire().frame(width: 70 * k + 1, height: 1).offset(x: 330 * k, y: (532 + 12 * i) * k)
        Wire().frame(width: 88 * k + 1, height: 1).offset(x: 472 * k, y: (532 + 12 * i) * k)
        SignalName("VOL<\(i)>").offset(x: 492 * k, y: (532 + 12 * i) * k - 10)
      }
      SignalName("CLR").offset(x: 436 * k - 9, y: 622 * k - 11)
      CircuitSymbol(variant: .ring).frame(width: 7 * k, height: 7 * k).offset(x: 433 * k, y: 623 * k)
      Wire().frame(width: 1, height: 6 * k + 1).offset(x: 436 * k, y: 630 * k)
      SignalName("INIT L").offset(x: 0, y: 636 * k - 8)
      Wire().frame(width: 398 * k + 1, height: 1).offset(x: 38 * k, y: 636 * k)
      Wire().frame(width: 28 * k + 1, height: 1).offset(x: 632 * k, y: 532 * k)
      SignalName("VOL CTL").offset(x: 660 * k, y: 532 * k - 8)
      Wire().frame(width: 28 * k + 1, height: 1).offset(x: 632 * k, y: 592 * k)
      SignalName("+10 REF").offset(x: 660 * k, y: 592 * k - 8)
    }
  }
}

DrawingPackage {
  PerqWindow("tone.dp", grid: 3, variant: .magnified) {
    ToneGenerator(k: 2).offset(x: -200, y: -88)
  }
  .frame(width: 720, height: 395)
  .offset(x: 3, y: 3)

  PerqWindow("tone.dp", grid: 3) {
    ToneGenerator()
  }
  .frame(width: 748, height: 668)
  .offset(x: 17, y: 314)

  ButtonLegend {
    Text("One item"); Text("Selected")
    Text("In Rectangle"); Text("One item")
  }
  StatusLine("c: COPY")
  StatusLine("input DP file: tone")
  Image(systemName: "cursorarrow").offset(x: 735, y: 316)
}
```
