# Visual design

The [era pages](index.md#how-it-is-organised) follow the systems one after another. This page follows one
thread through all of them: how the screen looked. In fifty years the look went from black dots on white,
through grey bevels, coloured themes, glossy gel and frosted glass, to flat colour, back to light and depth,
and to glass once more. Some of these changes were forced by what a computer could hold and draw; others
were choices of taste, borrowed from print, from the makers' own products, or from the fashion of the
day.[^alto][^b8ux]

The page links to the era sections that tell each system's story and adds what they leave out: how much
memory a screen took, how letters were made of dots, why colour came late, and what the makers said about
their own changes of style. Two things everyone knows, a window and a dialog asking whether to save a
document, are drawn side by side in four systems of different eras.

## Words used on this page

- **Pixel**: one dot of the picture on a screen. A **bitmap** is a picture stored as one value for every
  pixel; a **bitmap display** draws the screen from a bitmap kept in memory, the **frame buffer**.
- **Bit depth**: how many bits of memory each pixel takes. One bit gives two values, black and white; two
  bits give four greys; eight bits give 256 colours, chosen from a larger **palette**.
- **Resolution**: how many pixels a screen has, across and down; **pixels per inch** (ppi, or dots per
  inch, dpi) says how closely they are packed.
- **Bitmap font** and **outline font**: a bitmap font stores every letter as a fixed pattern of dots for one
  size; an outline font stores its shape as curves, which the computer turns into dots at any size.
- **Proportional font**: a font whose letters take the width they need, an i narrower than an m, as in
  print; in a **monospaced** font every letter takes the same width, as on a typewriter.
- **Anti-aliasing**: drawing the edge of a letter or line with in-between shades, so that it looks smooth
  instead of stepped.
- **Bevel**: a light edge on two sides of a shape and a dark edge on the other two, which makes it look
  raised like a key or sunk like a well.
- **Theme**: a set of colours, pictures, fonts and shapes that changes the look of the whole system at
  once.
- **Compositing**: drawing every window into memory of its own first and then combining them into the
  picture on the screen, which allows shadows, transparency and animation; most systems now leave it to the
  graphics card.
- **Translucency**: a surface that lets what is behind it show through, blurred or tinted.
- **Skeuomorphism**: making things on the screen look like the physical objects they stand for, with
  their textures, shadows and gloss. **Flat design** leaves those out for plain shapes, colour and type.
- **Dark mode**: a choice of light text on dark backgrounds across the whole system.

## Every dot in memory: one-bit screens

The [Alto](research.md#the-xerox-alto), designed at Xerox PARC in 1973, kept every dot of its upright screen
in memory. Its designers counted the cost: a full screen of 808 lines of 608 dots (606 of them
shown[^alto-hw]) took about half the main memory of the standard machine, and showing it took about 60 percent
of the processor's time. They kept to one bit per dot: a page in 256 levels of grey would have needed at least
eight million bits, more than they could afford in 1973, while one bit at about 70 dots per inch took half a
million, and that was enough for text. Black on white, like ink on paper, was the normal way round.[^alto]

The [Star](research.md#the-xerox-star), which Xerox announced in April 1981, kept the same choices. Its
designers write that most display terminals of the time held only letters, to save display memory, and that
PARC had bet that memory would get cheaper. They give two reasons for 72 dots per inch: there are 72 printer's
points to an inch, so a letter on the screen could match its printed size, and letters down to about eight
points stayed legible without the memory a screen as sharp as a 300-dot printer would need. Xerox hired
graphic designers for the window headers, borders, buttons, menus and icons, and tested four sets of icons;
the mostly white set won, because a selected icon is shown inverted and stands out best when the others are
light.[^star-retro] The desktop itself was a grey pattern of dots, which the designers called "restful",
chosen so that the icons and windows on it stood out.[^star]

The [Macintosh](personal-computers.md#the-macintosh) had to do the same with far less memory. Its design
team told Byte that the first plan was a screen of 384 by 256 dots, so that a machine with 64 kilobytes
would not spend a quarter of its memory on the picture, but that 80 columns of text needed 512 dots across.
Bill Atkinson explained that 22K bytes for the screen could not be afforded in a 64K machine, which is why
the Macintosh shipped with 128K.[^byte-mac-team] The finished screen of 512 by 342 dots took 21,888 bytes of
it.[^byte-mac]

## Letters made of dots

On a bitmap screen every letter is a small picture. Susan Kare, who joined the Macintosh team as what she
calls a "bitmap graphic designer", drew its screen fonts, including a bold system font designed to have
no jagged diagonals. It began as Elefont and became Chicago; Steve Jobs asked that
the fonts be named after world-class cities, and they became New York, Geneva, London, San Francisco,
Toronto and Venice. Kare writes that the Macintosh could show **proportional** typefaces, which left the
monospaced letters of other computers behind.[^worldclass] The Star had done so before it: its designers
write that a bitmap display allowed proportionally spaced fonts and a page on the screen that looked like the
printed one.[^star-retro]

Shapes were made of dots too, and their look was set by what could be drawn quickly. Andy Hertzfeld tells
how Bill Atkinson wrote a fast way to draw ovals, using only addition and subtraction, and how Steve Jobs
pointed out that rectangles with rounded corners were "everywhere" around them. Atkinson added them to his
graphics package, and they worked their way into many parts of the interface.[^roundrects]

Letters that change size cleanly came later. With **outline fonts**, a letter's shape is kept as curves and
turned into dots for each size: Byte described in April 1992 how the TrueType fonts of Windows 3.1 scaled
cleanly on the screen.[^byte-win31] Smoothing their edges is described [below](#smooth-letters).

## Colour, and greys first

Colour needs more bits for every pixel, and more memory for the screen. When the Macintosh II brought [colour
to the Macintosh](personal-computers.md#more-memory-more-programs-then-colour) in 1987, its video card showed
up to 256 colours or greys at once at 640 by 480, chosen from a palette of more than 16 million, at a depth of
1, 2, 4 or 8 bits per pixel; with the card's standard memory it showed 16.[^byte-mac2] The
[Amiga](personal-computers.md#the-amiga-and-its-workbench) chose its colours from a palette of
4,096.[^byte-amiga]

Apple's guidelines of 1987 asked designers to **design in black and white first** and to use colour only as
an addition, since most Macintosh computers, and many Apple II computers, had a one-colour screen. They
asked for menus and window frames in black, white and grey, said colours look best against a neutral grey,
advised four to seven colours at most, and pointed out that about 8 percent of men do not see some colours
well.[^hig87] [NeXTSTEP](personal-computers.md#nextstep) made the most of four greys: Byte wrote in 1988 that
NeXT's screen of 1120 by 832 dots, at 94 dots per inch, was only two bits deep, and that the interface used
those four greys effectively.[^byte-next]

On the PC, [Windows 3.0](personal-computers.md#windows-30-and-31) arrived in May 1990.[^win30] Byte's review
noticed that it used all 16 colours of the standard VGA screen of 640 by 480, where earlier versions of
Windows used eight of them, and described how programs that need more colours share a palette while they
run.[^byte-win30]

## Bevels: buttons that stand up

Grey made something new possible: a light edge and a dark edge give a shape depth. Byte's review of Windows
3.0 in 1990 found that, like IBM's Presentation Manager, Motif and NeXTSTEP, it offered "buttons shaded to
create a three-dimensional effect", which seemed to have become the essential mark of a modern graphical
interface.[^byte-win30] Designers at the Nielsen Norman Group later described a dialog of Windows 95
in just these terms: heavy shadows and highlights for a 3D effect, buttons that look raised and fields that
look sunken.[^nng-flat] [Windows 95](mainstream-desktop.md#windows-95-and-the-start-menu) drew every
button, window frame and the taskbar in that grey with bevels, as the second group of mockups below shows,
and [CDE](mainstream-desktop.md#cde-and-motif) drew the Motif look on Unix workstations. Apple followed in
July 1997, when Mac OS 8 gave the Macintosh "a new, platinum appearance", grey and bevelled.[^macos8]

## Themes

Once colours, pictures and shapes were drawn by the system, people could change them all at once. Microsoft
dates the **theme**, a set of wallpaper, pointers, fonts, sounds and icons, to Microsoft Plus! for Windows
95.[^ms-themes] Apple built switchable appearances into [Mac OS 8.5](mainstream-desktop.md#mac-os-8-and-9),
with a folder for theme files, but shipped no appearance other than its own.[^tn1142] In [Windows
XP](mainstream-desktop.md#windows-xp), in October 2001, a visual style could change not only the colours of
controls and windows but their textures and shapes, and its icons gained 24-bit colour with an 8-bit channel
for transparency, so that their edges blend into any background.[^xp][^xp-styles]

## Smooth letters

**Anti-aliasing** draws the edge of a letter in shades between the letter's colour and the background's,
which needs a screen with more than a few greys. Mac OS 8.5 smoothed the edges of outline fonts when the
screen showed at least 256 colours, there was enough memory, and the text was above a chosen
size.[^tn1142] Microsoft's **ClearType**, which first reached people with Microsoft Reader on the Pocket PC
in April 2000 and came to the desktop with Windows XP, uses the red, green and blue stripes that make up each
pixel of a flat LCD screen, to place a letter's edges more finely than whole pixels.[^cleartype][^cleartype-how]

## Translucency, shadows and gel

[Mac OS X](mainstream-desktop.md#mac-os-x-and-aqua) made the look a part of the product's appeal. Apple
presented Aqua in January 2000 with "luminous and semi-transparent" buttons, scroll bars and windows, fluid
animation and **Quartz**, a graphics layer built on PDF that smoothed and combined everything on the screen;
Apple called that combination "a first for any operating system". The system needed 64 megabytes of
memory.[^aqua-2000] TidBITS saw where the look came from: the grey of Mac OS 8 replaced by white with a fine
line pattern like the iMac's front, a watery, translucent style like Apple's web site, soft shadows to show
which window lay over which, and a default button that slowly pulsed like the power button of the iBook and
the iMac. It wondered whether the translucent dialogs were useful or just eye candy.[^tidbits-aqua] Apple
asked for application icons drawn as illustrations close to photographs, at 128 by 128 pixels.[^aqua-icons]

All this took work from the processor until the graphics card took it over. Apple's Quartz Extreme, in Mac OS
X Jaguar in August 2002, used the Mac's graphics hardware to draw the screen and needed a card with at least
16 megabytes of its own memory.[^jaguar] [Windows Vista](mainstream-desktop.md#windows-vista) did the same in
January 2007: its desktop composition draws every window into video memory first, and its translucent **Aero
Glass** frames, with reflections and smooth animations, appeared only with a capable graphics card and in the
Premium and Business editions, while Home Basic kept a plain look; Microsoft recommended 128 megabytes of
graphics memory for those editions and 32 for Home Basic.[^vista][^dwm][^vista-aero][^vista-req] The section
[Drawing moves to the graphics card](mainstream-desktop.md#drawing-moves-to-the-graphics-card) tells this step
for each system.

The same window in four systems of different eras, from the office workstation Xerox announced in 1981
to Windows 11:[^star]

<div class="history-compare" markdown>

```mockitdown pack="xerox-star" width="320" height="220" title="Letter to Ana"
VStack(alignment: .leading, spacing: 6) {
  Text("Dear Ana,")
  Text("We row on Saturday at nine.")
  Text("Yours, Ben")
}
.padding(10)
.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
```

```mockitdown pack="mac-classic" device="window" width="320" height="220" title="Letter to Ana"
VStack(alignment: .leading, spacing: 6) {
  Text("Dear Ana,")
  Text("We row on Saturday at nine.")
  Text("Yours, Ben")
}
.padding(10)
.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
```

```mockitdown pack="vista" width="320" height="220" title="Letter - Notepad"
VStack(alignment: .leading, spacing: 6) {
  Text("Dear Ana,")
  Text("We row on Saturday at nine.")
  Text("Yours, Ben")
}
.padding(10)
.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
```

```mockitdown pack="fluent" width="320" height="220" title="Letter - Notepad"
VStack(alignment: .leading, spacing: 6) {
  Text("Dear Ana,")
  Text("We row on Saturday at nine.")
  Text("Yours, Ben")
}
.padding(10)
.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
```

</div>

From the left: the [Star](../retro/xerox-star.md) ([Research](research.md#the-xerox-star)), one bit, its
header a band of black and white lines with the name in a box; the [Macintosh](../retro/mac-classic.md)
([Personal computers](personal-computers.md#the-macintosh)), one bit, with the striped title bar and the close
box; [Windows Vista](../retro/vista.md) ([The mainstream desktop](mainstream-desktop.md#windows-vista)), a
frame of tinted glass with highlights and a glossy red Close button; and [Fluent](../packs/fluent.md)
([The modern desktop](modern-desktop.md#windows-10-and-11-fluent-and-winui-3)), the flat frame of Windows 11
with plain caption buttons. The letter is invented; the Macintosh pack follows System 6, a few
years after the first Macintosh, with scroll bars on the right and at the bottom.

## Skeuomorphism and flat design

From the early 2000s, screens imitated things, with realistic textures, shadows and gradients, a style called
**skeuomorphism** that the Nielsen Norman Group says was at its peak in the early 2010s.[^nng-skeu]
Microsoft's own account of the turn away from it is unusually frank. Jensen Harris, director of program
management for its user experience team, wrote in May 2012 that some people had found Windows XP "garish", and
that Aero's rendered glass and light sources reflected the capabilities of the brand-new digital tools used to
create them. Such faux-realistic material, he wrote, now looks dated, though at the time it was "very much en
vogue". Windows 8 moved beyond Aero Glass, flattening surfaces and removing reflections and gradients, and
aligned its apps to a common grid of type.[^b8ux] The [era
page](modern-desktop.md#from-skeuomorphism-to-flat-design) tells how [Windows
8](modern-desktop.md#windows-8-and-metro), [iOS 7](touch.md#ios-7-and-flat-design) in June 2013 and OS X
Yosemite in June 2014 turned to flat colour and type, with translucency kept as a layer.[^ios7][^yosemite]

The Nielsen Norman Group, which studies how people use interfaces, dates the fashion for flat design to
around 2012, as a reaction against 3D and realistic styles.[^nng-flat] In an eye-tracking study, people
needed more effort to find what they could click when buttons and links had lost the signs that show they
can be clicked, and the group recommends "flat 2.0", which keeps a little shadow and contrast to show what can
be pressed.[^nng-flat-ui][^nng-flat]

## Paper, light and depth: Material and Fluent

Flat design soon took depth back, in a measured way. Google introduced
[Material Design](touch.md#material-design) in June 2014.[^material] Its guidelines describe a material
"inspired by the study of paper and ink", with realistic lighting to show seams and divide space, motion to
give meaning, and print design's type, grids, space, scale, colour and pictures guiding it.[^material-guide]
Microsoft's Fluent Design System, in May 2017, named light, depth, motion, materials and scale as its
fundamentals.[^fluent] On Windows 11 the **Mica** material tints a window's background with the desktop's
wallpaper; Microsoft notes that it samples the wallpaper only once, to save work.[^mica] Google's Material
You, in May 2021, took the system's colours from the wallpaper itself, the biggest design change in Android's
history in Google's words.[^material-you]

## Sharper screens and dark mode

For thirty years a pixel was large enough to see. The MacBook Pro with Retina display, in June 2012, put
220 pixels in every inch, so many that in Apple's account the eye could no longer tell them apart at a normal
distance.[^retina] Pictures and letters drawn for one size of pixel now had to be drawn for two, or as shapes
that scale: Microsoft warns that programs not written for such screens appear blurry or at the wrong
size.[^dpi] KDE's Plasma 5, in July 2014, gave its Breeze theme flat light and dark variants and better
support for high-DPI screens.[^plasma5] The details are on the era page, under
[High-resolution screens, dark mode and touch](modern-desktop.md#high-resolution-screens-dark-mode-and-touch).

**Dark mode** turned the Alto's black on white round for a whole system. Apple announced it for the Mac with
macOS Mojave in June 2018, saying it puts the focus on the user's content.[^mojave] Microsoft gives its own
reasons: a dark theme is easier on the eyes in low light, and darker screens can use less power on OLED
displays.[^wintheme] GNOME 42 added a preference for a dark style that most GNOME apps follow.[^gnome42]

## Glass again

Translucency came back once every device could draw it. Apple's macOS Big Sur, in June 2020, refined the curve
of window corners, the colours and the materials, in what Apple called its biggest design update in more than
a decade.[^bigsur] In June 2025 Apple introduced **Liquid Glass**, a translucent material that reflects and
refracts what lies around it, across all its systems at once. Apple says it was inspired by the depth of
[visionOS](touch.md#apple-vision-pro-and-visionos) and made possible by advances in its hardware, chips and
graphics; Alan Dye, its vice president of human interface design, called it "our broadest software design
update ever".[^liquidglass] The [era page](modern-desktop.md#swiftui-and-liquid-glass) tells its place among
Apple's systems, and the [Touch](touch.md#liquid-glass) page its arrival on the iPhone.

The same dialog, asking whether to save a document before closing it, in four systems of different eras,
from greys to glass:

<div class="history-compare" markdown>

```mockitdown pack="nextstep" width="320" height="200" chrome="none" title="NeXTSTEP: an alert panel"
AlertPanel("Close", icon: "Edit",
           message: "Save changes to Letter to Ana?",
           buttons: ["Don't Save", "Cancel", "Save"], primary: "Save")
```

```mockitdown pack="win95" width="320" height="200" chrome="none" title="Windows 95: a message box"
MessageBox("Notepad", message: "The text in the Letter to Ana file has changed.\n\nDo you want to save the changes?",
           severity: .question, buttons: ["Yes", "No", "Cancel"], primary: "Yes")
```

```mockitdown pack="aqua" width="360" height="200" chrome="none" title="Mac OS X: an alert"
Alert("Save changes to “Letter to Ana”?",
      message: "If you don't save, your changes will be lost.",
      icon: "doc",
      buttons: ["Don't Save", "Cancel", "Save"], primary: "Save")
```

```mockitdown pack="swiftui" platform="macos" width="320" height="340" chrome="none" title="macOS with Liquid Glass: an alert"
Alert("Do you want to save the changes to “Letter to Ana”?",
      message: "Your changes will be lost if you don't save them.",
      actions: {
        Button("Don't Save", role: .destructive)
        Button("Cancel", role: .cancel)
        Button("Save")
      })
```

</div>

From the left: [NeXTSTEP](../retro/nextstep.md) ([Personal computers](personal-computers.md#nextstep)), four
greys, a black title bar and bevelled buttons; [Windows 95](../retro/win95.md)
([The mainstream desktop](mainstream-desktop.md#windows-95-and-the-start-menu)), grey bevels under a navy
title bar; [Mac OS X](../retro/aqua.md) ([The mainstream desktop](mainstream-desktop.md#mac-os-x-and-aqua)),
fine stripes, a soft shadow and a blue gel default button; and [SwiftUI on macOS](../packs/swiftui-macos.md)
([The modern desktop](modern-desktop.md#swiftui-and-liquid-glass)), a card of Liquid Glass with capsule
buttons. The messages are invented; the NeXTSTEP pack draws version 3, later than the first machine of its
era section.

## What drove the changes

**Memory set the first limits.** A one-bit screen took half the Alto's memory and pushed the Macintosh from
64K to 128K; colour and greys waited for memory cheap enough to give every pixel more bits, and Apple's
guidelines still asked designers to work in black and white first.[^alto][^byte-mac-team][^hig87]

**Screens and graphics cards made new looks affordable.** Four greys were enough for bevels, 256 colours for
smooth letters; graphics cards with their own memory made translucency and shadows cheap enough for every
window, and screens of 220 pixels per inch made the single pixel
invisible.[^byte-next][^tn1142][^jaguar][^dwm][^retina]

**Print and brand design gave the models.** The Star matched its screen to the printer's point and hired
graphic designers; the Macintosh's fonts were drawn by a graphic designer; Aqua borrowed from the iMac and
Apple's web site; Material's guidelines start from paper and
ink.[^star-retro][^worldclass][^tidbits-aqua][^material-guide]

**Fashion, by the makers' own account.** Microsoft's designers describe Aero's glass as the style of its
time that later looked dated, and Apple and Google each call a new look their biggest change in
years. The swing from gel and glass to flat colour and back to glass followed what designers and buyers
wanted to see as much as what the hardware could do.[^b8ux][^bigsur][^material-you][^liquidglass]

## Which came first

- **Proportional letters on a screen**: Susan Kare writes that the Macintosh's proportional fonts left
  monospaced letters behind, but the Star's designers describe proportionally spaced fonts on the Star,
  which Xerox announced in 1981, three years before the Macintosh.[^worldclass][^star-retro][^star][^byte-mac]
- **A desktop drawn smoothed and combined**: Apple called Quartz, with its anti-aliasing and compositing,
  "a first for any operating system" when it presented Mac OS X in January 2000; that is Apple's own
  claim.[^aqua-2000]
- **ClearType**: Microsoft names Microsoft Reader on the Pocket PC, in April 2000, the first product to
  include it, a year and a half before Windows XP.[^cleartype][^xp]

## Where the sources differ

- **How sharp the Macintosh's screen was.** Byte's description of the Macintosh in February 1984 gives 80
  pixels per inch; Byte's article on the NeXT computer in 1988 compares NeXT's 94 dots per inch with "the
  Macintosh's 72-dpi screen".[^byte-mac][^byte-next] Neither explains its figure, and the page gives
  neither as settled.
- **When Aero arrived.** Jensen Harris writes that Windows Vista introduced Aero in 2006; Microsoft's launch
  announcement puts Vista in shops on 30 January 2007.[^b8ux][^vista] Harris does not say which release he
  counts from.

## Sources

[^alto]: C. P. Thacker, E. M. McCreight, B. W. Lampson, R. F. Sproull and D. R. Boggs, "Alto: A Personal Computer", Xerox PARC report CSL-79-11 (1979): designed during early 1973; a full-screen bitmap of 808 lines of 608 dots takes about half the main storage of the standard machine, and displaying it about 60 percent of the processor's cycles; 256 grey levels would need at least eight million bits a page, more than could be afforded in 1973; one bit at about 70 dots per inch adequate, about half a million bits; black on white the normal polarity. Copy kept by Butler Lampson. <https://bwlampson.site/25-Alto/25-AltoOCR.htm> (checked 2026-12-17).
[^alto-hw]: Xerox, "Alto: A Personal Computer System. Hardware Manual" (August 1976), §1.0: "a 606 by 808 point display"; §4.1: "The CRT contains 606 points horizontally, and 808 points vertically", while "38 16-bit words are required to represent each scan line". Bitsavers, <https://bitsavers.org/pdf/xerox/alto/Alto_Hardware_Manual_Aug76.pdf> (checked 2026-12-21).
[^star]: David Canfield Smith, Charles Irby, Ralph Kimball, Bill Verplank and Eric Harslem, "Designing the Star User Interface", Byte, April 1982: Xerox announced the 8010 Star in April 1981; the Desktop's distinctive grey pattern, "restful", making the icons and windows stand out. Reprinted by GUIdebook. <https://guidebookgallery.org/articles/designingthestaruserinterface/> (checked 2026-12-17).
[^star-retro]: Jeff Johnson, Teresa L. Roberts, William Verplank, David C. Smith, Charles H. Irby, Marian Beard and Kevin Mackey, "The Xerox Star: A Retrospective", IEEE Computer, September 1989: most display terminals character-mapped to save display memory; PARC's bet that memory would get cheaper; 72 dots per inch because there are 72 printer's points to the inch and legibility down to about eight points without the memory of a 300-dot screen; a bitmap display allowing proportionally spaced fonts and what-you-see-is-what-you-get; graphic designers hired for window headers, borders, the Desktop background, buttons, menus, property sheets and icons; four icon sets tested, the mostly white one chosen because the inverted selected icon stands out. Reprinted by GUIdebook. <https://guidebookgallery.org/articles/thexeroxstararetrospective> (checked 2026-12-17).
[^byte-mac-team]: Phil Lemmons, "An Interview: The Macintosh Design Team", Byte, February 1984: the first design's screen of 384 by 256 pixels, to fit in 64K without spending a quarter of the memory on the screen; 512 dots across for 80 columns; Bill Atkinson: 22K bytes for the screen could not be afforded in a 64K machine, hence 128K. Internet Archive. <https://archive.org/details/byte-magazine-1984-02> (checked 2026-12-17).
[^byte-mac]: Gregg Williams, "The Apple Macintosh Computer", Byte, February 1984: a 9-inch screen of 512 by 342 pixels at 80 pixels per inch; the screen display uses 21,888 bytes; 128K bytes of RAM. Internet Archive. <https://archive.org/details/byte-magazine-1984-02> (checked 2026-12-17).
[^worldclass]: Susan Kare, "World Class Cities", Folklore.org, August 1983: Kare joined the Macintosh team as a "bitmap graphic designer" and drew its screen fonts; the Macintosh could show proportional typefaces, leaving monospaced ones behind; the bold system font without jagged diagonals, first called Elefont, became Chicago; Steve Jobs wanted the fonts named after world-class cities: New York, Geneva, London, San Francisco, Toronto and Venice. <https://www.folklore.org/World_Class_Cities.html> (checked 2026-12-17).
[^roundrects]: Andy Hertzfeld, "Round Rects Are Everywhere!", Folklore.org, May 1981: Bill Atkinson's fast ovals using only addition and subtraction; Steve Jobs pointing out rectangles with rounded corners everywhere; Atkinson adding RoundRects, which worked their way into various parts of the user interface. <https://www.folklore.org/Round_Rects_Are_Everywhere.html> (checked 2026-12-17).
[^byte-win31]: Jon Udell, "Windows 3.1 Is Ready to Roll", Byte, April 1992: TrueType scalable fonts that scale cleanly on the screen. Internet Archive. <https://archive.org/details/byte-magazine-1992-04> (checked 2026-12-17).
[^byte-mac2]: Byte, April 1987: Gregg Williams and Tom Thompson's preview of the Macintosh II: the Macintosh II Video Card with up to 256 colours or greys at 640 by 480, a depth of 1, 2, 4 or 8 bits per pixel, a palette of 16.8 million; 16 colours with the standard video memory. Internet Archive. <https://archive.org/details/byte-magazine-1987-04> (checked 2026-12-17).
[^byte-amiga]: Gregg Williams, Jon Edwards and Phillip Robinson, "The Amiga Personal Computer", Byte, August 1985: colours from a palette of 4,096. Internet Archive. <https://archive.org/details/byte-magazine-1985-08> (checked 2026-12-17).
[^hig87]: Apple Computer, "Apple Human Interface Guidelines: The Apple Desktop Interface", Addison-Wesley, 1987: design first in black and white, colour supplementary; most Macintosh computers and many Apple II computers with a monochrome screen; menus and window frames in black and white or grey; colours look best on a neutral grey; four to seven colours at most; about 8 percent of men colour-blind to some degree. Internet Archive. <https://archive.org/details/apple-human-interface-guidelines-the-apple-desktop-interface> (checked 2026-12-17).
[^byte-next]: Tom Thompson and Nick Baran, "The NeXT Computer", Byte, November 1988: a 1120 by 832 monochrome screen at 94 dpi, against the Macintosh's 72 dpi; only 2 bits (four grey levels) deep, used effectively by the interface. Internet Archive. <https://archive.org/details/byte-1988-11-next> (checked 2026-12-17).
[^win30]: "The History of Microsoft - 1990", Microsoft Learn: Windows 3.0 announced on 22 May 1990. <https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1990> (checked 2026-12-17).
[^byte-win30]: Jon Udell, "Three's the One", Byte, June 1990 (the cover story on Windows 3.0): like Presentation Manager, Motif and NextStep, Windows offers buttons shaded to create a three-dimensional effect, "the sine qua non of the modern GUI"; earlier versions of Windows used eight of the 16 colours of VGA's 640 by 480 mode, Windows 3.0 all of them; programs list the colours they need, in order of importance, and share the system palette. Internet Archive. <https://archive.org/details/BYTE_Vol_15-06_1990-06_Windows_3.0> (checked 2026-12-17).
[^macos8]: "Apple Introduces Mac OS 8", press release, Apple, 22 July 1997: a new, platinum appearance. Internet Archive copy. <https://web.archive.org/web/19990117000706/http://product.info.apple.com/pr/press.releases/1997/q4/970722.pr.rel.macos8.html> (checked 2026-12-17).
[^ms-themes]: "Visual Styles Overview", Microsoft Learn: themes introduced in Microsoft Plus! for Windows 95, a collection of settings including wallpaper, cursors, fonts, sounds and icons. <https://learn.microsoft.com/en-us/windows/win32/controls/visual-styles-overview> (checked 2026-12-17).
[^tn1142]: "Mac OS 8.5", Technical Note TN1142, Apple Developer Connection: switchable visual appearances, no appearance files included with Mac OS 8.5, a folder for theme files; anti-aliased text when the screen depth is at least 8 bits, memory is sufficient, the size is above a set minimum and the font is an outline font. Internet Archive copy. <https://web.archive.org/web/20010803114756/http://developer.apple.com/technotes/tn/tn1142.html> (checked 2026-12-17).
[^xp]: "Windows XP Is Here!", Microsoft, 25 October 2001: Home Edition and Professional available. <https://news.microsoft.com/source/2001/10/25/windows-xp-is-here/> (checked 2026-12-17).
[^xp-styles]: "Using Windows XP Visual Styles", MSDN Library, Microsoft: visual styles defining controls and windows from simple colours to textures and shapes; 32-bit icons with 24-bit colour and an 8-bit alpha channel. Internet Archive copy. <https://web.archive.org/web/20020402143409/http://msdn.microsoft.com/library/en-us/dnwxp/html/xptheming.asp> (checked 2026-12-17).
[^cleartype]: "Microsoft ClearType", Microsoft Typography, news of 18 April 2000: the Pocket PC's Microsoft Reader the first product to include ClearType; Windows XP launching with ClearType support. Internet Archive copy. <https://web.archive.org/web/20030211035601/http://www.microsoft.com/typography/cleartype/> (checked 2026-12-17).
[^cleartype-how]: "Microsoft ClearType", Microsoft Learn: ClearType uses the vertical red, green and blue stripes of each pixel of an LCD screen. <https://learn.microsoft.com/en-us/typography/cleartype/> (checked 2026-12-17).
[^aqua-2000]: "Apple Unveils Mac OS X", Apple Newsroom, 5 January 2000: Aqua's luminous and semi-transparent buttons, scroll bars and windows, fluid animation; Quartz based on PDF with anti-aliasing and compositing, "a first for any operating system"; 64 MB of memory required. <https://www.apple.com/newsroom/2000/01/05Apple-Unveils-Mac-OS-X/> (checked 2026-12-17).
[^tidbits-aqua]: Jeff Carlson, "A Quick Dip into Aqua, the Mac OS X Interface", TidBITS, 17 January 2000: Platinum's grey replaced by white with a fine line pattern like the iMac's faceplate; watery and translucent like Apple's web site; soft drop shadows to show layering; the default button pulsing like the power button of the iBook and iMac; translucent dialogs perhaps useful, perhaps just eye candy. Internet Archive copy. <https://web.archive.org/web/20210505041645/https://tidbits.com/2000/01/17/a-quick-dip-into-aqua-the-mac-os-x-interface/> (checked 2026-12-17).
[^aqua-icons]: "Icons", Aqua, User Experience, Apple Developer Connection: the best Mac OS X icons photoillustrative and rendered at 128 by 128. Internet Archive copy of 13 December 2002. <https://web.archive.org/web/20021213134945/http://developer.apple.com:80/ue/aqua/icons.html> (checked 2026-12-17).
[^jaguar]: "Apple Introduces Jaguar, the Next Major Release of Mac OS X", Apple Newsroom, 17 July 2002: Jaguar available on 24 August; Quartz Extreme using the power of the Mac's built-in graphics engine; it requires an NVIDIA GeForce2 MX, GeForce3 or GeForce4 card or an ATI AGP Radeon, with at least 16 MB of video memory. <https://www.apple.com/newsroom/2002/07/17Apple-Introduces-Jaguar-the-Next-Major-Release-of-Mac-OS-X/> (checked 2026-12-17).
[^vista]: "Microsoft Launches Windows Vista and Microsoft Office 2007 to Consumers Worldwide", Microsoft, 29 January 2007: available from 30 January 2007. <https://news.microsoft.com/source/2007/01/29/microsoft-launches-windows-vista-and-microsoft-office-2007-to-consumers-worldwide/> (checked 2026-12-17).
[^dwm]: "Desktop Window Manager", Microsoft Learn: desktop composition, introduced in Windows Vista; windows drawn to off-screen surfaces in video memory and rendered into a desktop image. <https://learn.microsoft.com/en-us/windows/win32/dwm/dwm-overview> (checked 2026-12-17).
[^vista-aero]: "Windows Aero", Microsoft: Aero needs a compatible graphics adapter and a Premium or Business edition, Home Basic uses the basic interface; the translucent effect of Aero Glass with reflections and smooth animations. Internet Archive copy. <https://web.archive.org/web/20070213033950/http://www.microsoft.com/windows/products/windowsvista/features/experiences/aero.mspx> (checked 2026-12-17).
[^vista-req]: "Windows Vista: recommended system requirements", Microsoft: Home Premium, Business and Ultimate 1 GB of memory and 128 MB of graphics memory; Home Basic 512 MB and 32 MB. Internet Archive copy. <https://web.archive.org/web/20070202125712/http://www.microsoft.com/windows/products/windowsvista/editions/systemrequirements.mspx> (checked 2026-12-17).
[^nng-skeu]: Megan Chan, "Skeuomorphism", Nielsen Norman Group, 15 March 2024: interface elements that imitate their real-world counterparts, with realistic textures, shadows and gradients, common from the early 2000s and at its peak in the early 2010s. <https://www.nngroup.com/articles/skeuomorphism/> (checked 2026-12-17).
[^b8ux]: Jensen Harris, "Creating the Windows 8 user experience", Building Windows 8, Microsoft, 18 May 2012: Harris the director of program management for the user experience team; Windows XP found "garish" by some; Aero introduced with Vista in 2006, its rendered glass and light sources reflecting the brand-new digital tools used to create them; faux-realistic materials that now look dated but were "very much en vogue"; Windows 8 moving beyond Aero Glass, flattening surfaces and removing reflections and gradients; a common typographic grid. Internet Archive copy. <https://web.archive.org/web/20121102081138/http://blogs.msdn.com/b/b8/archive/2012/05/18/creating-the-windows-8-user-experience.aspx> (checked 2026-12-17).
[^ios7]: "Apple Unveils iOS 7", Apple Newsroom, 10 June 2013: completely redesigned, refined typography, distinct functional layers, translucency and motion. <https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/> (checked 2026-12-17).
[^yosemite]: "Apple Announces OS X Yosemite", Apple Newsroom, 2 June 2014: a fresh, modern look; translucent elements that take on the look of the desktop. <https://www.apple.com/newsroom/2014/06/02Apple-Announces-OS-X-Yosemite/> (checked 2026-12-17).
[^nng-flat]: Kate Moran, "Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users", Nielsen Norman Group, 27 September 2015: popular from around 2012, a reaction against 3D, skeuomorphic and realistic styles; a Windows 95 dialog with heavy shadows and highlights for 3D effects, raised buttons and sunken fields; flat 2.0 keeping subtle shadows and highlights as signifiers. <https://www.nngroup.com/articles/flat-design/> (checked 2026-12-17).
[^nng-flat-ui]: Kate Moran, "Flat UI Elements Attract Less Attention and Cause Uncertainty", Nielsen Norman Group, 3 September 2017: in an eye-tracking study, users needed more effort to find clickable elements without signifiers. <https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/> (checked 2026-12-17).
[^material]: "Google I/O 2014: The keynote", Google, 25 June 2014: a new, consistent design approach called material design. <https://blog.google/products-and-platforms/platforms/android/google-io-2014-keynote/> (checked 2026-12-17).
[^material-guide]: "Introduction", Material Design guidelines, Google: a material "inspired by the study of paper and ink"; realistic lighting that shows seams and divides space; the foundational elements of print-based design (typography, grids, space, scale, colour and imagery) guiding the visual treatment; motion that provides meaning. <https://m1.material.io/material-design/introduction.html> (checked 2026-12-17).
[^fluent]: Kevin Gallo, "Windows is home for developers with Windows 10 Fall Creators Update", Windows Developer Blog, Microsoft, 11 May 2017: the Fluent Design System and its five fundamentals, light, depth, motion, materials and scale. <https://blogs.windows.com/windowsdeveloper/2017/05/11/windows-home-developers-windows-10-fall-creators-update/> (checked 2026-12-17).
[^mica]: "Mica material", Microsoft Learn: an opaque, dynamic material that incorporates the theme and desktop wallpaper, sampling the wallpaper only once for performance. <https://learn.microsoft.com/en-us/windows/apps/design/style/mica> (checked 2026-12-17).
[^material-you]: "Android 12 beta", Google, 18 May 2021: the biggest design change in Android's history; colours taken from the wallpaper; Material You. <https://blog.google/products-and-platforms/platforms/android/android-12-beta/> (checked 2026-12-17).
[^retina]: "Apple Introduces All New MacBook Pro with Retina Display", Apple Newsroom, 11 June 2012: over 5 million pixels at 220 pixels per inch, individual pixels indistinguishable at a normal viewing distance. <https://www.apple.com/newsroom/2012/06/11Apple-Introduces-All-New-MacBook-Pro-with-Retina-Display/> (checked 2026-12-17).
[^dpi]: "High DPI Desktop Application Development on Windows", Microsoft Learn: desktop applications that do not handle DPI scaling appear blurry or incorrectly sized. <https://learn.microsoft.com/en-us/windows/win32/hidpi/high-dpi-desktop-application-development-on-windows> (checked 2026-12-17).
[^plasma5]: "New Plasma brings a cleaner interface on top of a new graphics stack", KDE, 15 July 2014: Breeze, a high-contrast, flat theme in light and dark variants; better support for high-DPI displays. <https://kde.org/announcements/plasma/5/5.0/> (checked 2026-12-17).
[^mojave]: "Apple introduces macOS Mojave", Apple Newsroom, 4 June 2018: Dark Mode, which puts the focus on the user's content. <https://www.apple.com/newsroom/2018/06/apple-introduces-macos-mojave/> (checked 2026-12-17).
[^wintheme]: "Support Dark and Light themes in Win32 apps", Microsoft Learn: Light and Dark themes; Dark easier on the eyes in low light, and darker UI able to reduce battery use on OLED screens. <https://learn.microsoft.com/en-us/windows/apps/desktop/modernize/ui/apply-windows-themes> (checked 2026-12-17).
[^gnome42]: "Introducing GNOME 42", GNOME Release Notes, The GNOME Project: a global dark style preference, followed by most GNOME apps. <https://release.gnome.org/42/> (checked 2026-12-17).
[^bigsur]: "Apple introduces macOS Big Sur with a beautiful new design", Apple Newsroom, 22 June 2020: the biggest update to design in more than a decade; window corner curvature, colour palette and materials refined. <https://www.apple.com/newsroom/2020/06/apple-introduces-macos-big-sur-with-a-beautiful-new-design/> (checked 2026-12-17).
[^liquidglass]: "Apple introduces a delightful and elegant new software design", Apple Newsroom, 9 June 2025: Liquid Glass, a translucent material that reflects and refracts its surroundings, across Apple's systems; inspired by the depth and dimensionality of visionOS; made possible by advances in Apple's hardware, silicon and graphics; Alan Dye, vice president of Human Interface Design: "This is our broadest software design update ever." <https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/> (checked 2026-12-17).
