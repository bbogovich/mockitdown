**Requirement.** Xerox Alto pack (F-3.C13, SRC-29).

**Rationale.** The Alto is where the bitmapped, mouse-driven interface began, but it had no desktop: every program
took the whole screen. The pack therefore treats Neptune, the Alto's own file manager, as its desktop and Bravo,
the first WYSIWYG editor, as its running application, as the operating-system pack rules ask (R-PACK-008.C10),
and mimics the Executive and Smalltalk-76, whose overlapping windows with name tabs are the Alto look most
people know (SRC-29#versions). Fonts are named after the Alto's own (TimesRoman, Helvetica, Gacha) with
fallbacks, since the originals are bitmaps the pack cannot ship. No logo is drawn: the Alto's software showed
none (ADR-16).

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the GUI Gallery's SALTO pages and Ken Shirriff's Smalltalk-76 article (SRC-29#refs)).

Built in two issues: #144 the pack and `xerox-alto-desktop` (every clause but C10), #145 `xerox-alto-running`
and the application mimics (C10). The examples' content (file names, documents, figures) is invented in the
period's manner.

As built (#144, #145): the rules for the core elements of a black-and-white screen are the partial `one-bit`, written
for the later 1-bit packs to include. #144 drew Smalltalk-76 as C7 then asked, with a black name tab and five panes; #145
corrected C7 to the pictures of Ken Shirriff's article (SRC-29#refs). This applies the developer's standing rule that
all examples are faithful to the original (SRC-23), as the session running the queue read it; it is not a new
statement by the developer. The article shows the chosen items in two ways: inverted in the pictures where the
browser is the active window (its scroll bar or its pop-up menu showing), shaded grey in those where another window
stands in front of it. C7 asks for both.
