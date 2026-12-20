---
id: R-PACK-056.CR-1
target: R-PACK-056
kind: correction
version: 0.31.3
date: 2026-12-20
issue: "#256"
summary: "R-PACK-056 as built (#256): label Magic Cap 1.0 (1994) from General Magic's 1996 annual report (Magic Link PIC-1000, September 1994), after psion and before newton; every device the 480 x 320 four-grey screen at 960 x 640 from Sony's PIC-1000 guide, grey values the pack's own; elements named; control bar tools in MacTech's order, the out box on the desk's wall; hallway rooms from Sony's guide; examples magic-cap-desktop, magic-cap-running (a postcard with the stamper's drawer) and magic-cap-hallway; notice from General Magic's 10-K and 8-K and Icras's manual; no partial; TC-1 and TC-M1"
from: e2c4c6dfc586
to: c253ea9dc8ed
---

## Clauses

@ C1 edit
~ The pack `magic-cap` MUST imitate General Magic's Magic Cap as it shipped on the first communicators, with `framework` naming it, `version` [-the-]{+"Magic+} [-release-]{+Cap+} [-it imitates,-]{+1.0",+} the import modules `MagicCap` and `GeneralMagic`, and the menu label "Magic Cap [-<version>-]{+1.0+} [-(<year>)" with the version and-]{+(1994)",+} the year [-of-]{+General+} [-its-]{+Magic's annual report for 1996 gives for Sony's Magic Link PIC-1000, the+} first [-device's-]{+communicator,+} [-release-]{+shipped+} [-confirmed-]{+in+} [-at-]{+September+} [-a-]{+1994+} [-primary-]{+with+} [-source;-]{+Magic Cap 1.0;+} it MUST stand in the Retro Mobile group in its year's place, after `psion` and before `newton` (R-PACK-008.C9, R-PACK-012.C10).
@ C2 replace
- Its default device MUST show the communicator's whole screen at a whole-number scale, with chrome `none`; the screen's size and its colours or greys MUST be confirmed at a source and stated on the pack page.
+ Its default device MUST be `phone`, and every device MUST show the communicator's whole 480 × 320 screen at twice its size, 960 × 640, with chrome `none`; the pack page MUST state the screen's size and its four levels of grey with Sony's PIC-1000 guide as their source, and that the four grey values are the pack's own, evenly spaced, since no source gives them.
@ C3 edit
~ The pack MUST draw Magic Cap's look: its places as pictured rooms and streets [-(`Desk`, `Hallway`, `Downtown`,-]{+(`Desk`+} with [-the-]{+`DeskObject`s+} [-objects-]{+on+} [-that-]{+its+} [-open-]{+wall and desk top, `Hallway` with a `Door` for+} each [-application);-]{+room the Sony guide names, `Downtown` with `Building`s, and a `SceneArrow` to walk on); the name bar along+} the top [-line-]{+(`NameBar`)+} with the scene's [-name,-]{+name after the circled question mark (`SceneName`),+} the date or [-status-]{+status,+} and [-the circled question mark;-]{+at+} the [-row-]{+right+} [-of-]{+the+} [-tools-]{+pointing hand that steps back to the scene before (`Destination`); the control bar+} along the bottom [-(the-]{+(`ControlBar`, `Tool`) with the tools in MacTech's order: the desk, the+} stamper, the magic lamp, the tote bag, the [-keyboard,-]{+tool holder,+} the [-tools-]{+keyboard+} and the {+trash truck, the +}out [-box,-]{+box+} [-as-]{+hanging on the desk's wall;+} a [-source-]{+tool's+} [-confirms-]{+drawer+} [-them);-]{+(`Drawer`,+} [-cards, stamps,-]{+`Stamp`),+} the lesson boxes with their [-buttons,-]{+stop sign+} and [-Magic-]{+buttons+} [-Cap's-]{+(`LessonBox`,+} [-own-]{+`StopButton`,+} [-buttons,-]{+`MagicButton`,+} [-switches,-]{+`ButtonColumn`),+} [-lists-]{+windows, name cards with their letter tabs, message rows, postcards+} and [-fields-]{+switches (`Window`, `NameCard`, `CardField`, `LetterTabs`, `MessageRow`, `PostCard`, `MagicSwitch`)+} in their forms; each colour a token names MUST be stated on the pack page with its source, and [-the-]{+these+} names MUST be accepted as element names.
@ C6 edit
~ The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["magic-cap"]`, chrome `none` and a title starting "Magic Cap: ": `magic-cap-desktop`, the desk with its objects and the tools along the bottom; `magic-cap-running`, [-an-]{+a+} [-application-]{+postcard+} [-open-]{+being+} [-(the in box-]{+written+} with [-a message or -]the [-datebook)-]{+stamper+} [-with-]{+selected+} [-a-]{+and+} [-tool's-]{+its+} drawer{+ of stamps+} open; and [-one-]{+`magic-cap-hallway`,+} [-more-]{+the+} [-mimic-]{+hallway+} [-of-]{+with its doors and+} a [-well-known-]{+lesson's+} [-place or application (the hallway or downtown, the name card file or the telephone),-]{+box,+} every person, message and address invented; the conformance corpus MUST hold a case `magic-cap-screen` generated from `magic-cap-desktop` (R-REPO-004.C2).
@ C7 edit
~ The pack MUST declare the trademark notice [-for-]{+that+} Magic Cap and General Magic [-with-]{+were+} [-their-]{+trademarks of General Magic, Inc., which went into bankruptcy from December 2002, as its 10-K and 8-K filings state, that Icras, Inc. named Magic Cap among its trademarks in 2000, as its manual states, and that no+} current owner [-as-]{+is+} [-a source states it-]{+known+} (R-PACK-008.C11), and MUST draw no General Magic or device maker's logo [-it cannot draw as its own glyph -](ADR-16).

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,30 @@
+---
+id: TC-1
+title: The Magic Cap 1.0 pack, its screen and its place
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
+---
+
+1. Python test (`test_retro_magic_cap.py`): the pack's `framework`, `version` "Magic Cap 1.0", the modules
+   `MagicCap` and `GeneralMagic` and the menu label "Magic Cap 1.0 (1994)"; `import MagicCap` selects
+   `magic-cap`; the pack stands in the Retro Mobile group after `psion` and before `newton`.
+2. Every device is the 480 × 320 screen at 960 × 640 with chrome `none`, `phone` the default.
+3. The light tokens hold only the four greys; the dark tokens turn every grey round; the period is the four-grey
+   palette, with the pack's own glyphs for the desk's objects, the tools, the doors and the buildings and other
+   icons as words; the letters are a font stand-in.
+4. The name bar with the circled question mark, the scene's name and the way back; the control bar with the desk,
+   the stamper, the magic lamp, the tote bag, the tool holder, the keyboard and the trash truck in that order; the
+   desk, the hallway and downtown with their objects; a window's close box and a tool's drawer above the bar; the
+   lesson box, the name card, the letter tabs, message rows, the postcard and the switch are elements, each sampled
+   one rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
+5. The three examples `magic-cap-desktop`, `magic-cap-running` and `magic-cap-hallway` are shared patterns for
+   `magic-cap` only, with chrome `none` and a title starting "Magic Cap: ", each with the name bar and the control
+   bar, rendering without a diagnostic in light and dark; no shared example omits `magic-cap`; the pack has no
+   partial; the Reference page, the gallery entry and the conformance case `magic-cap-screen` are generated.
+6. The pack page states the release date and where the sources differ, the screen's size and four greys with their
+   source, every token colour and that the values are the pack's own, and that Magic Cap had no dark mode; the
+   History's timeline row and its section "General Magic and Magic Cap" on the handhelds page link to the pack page
+   and back, and `check_history_links.py` passes.
+7. Browser test (`retro-magic-cap.spec.mjs`): in the gallery, the examples open on the 960 × 640 screen in light and
+   dark, with the name bar, a scene and the control bar of tools; every shared example renders in the pack without
+   a diagnostic and with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`);
+   `period.spec.mjs` audits the icons and the pack's own controls.
--- /dev/null
+++ b/TC-M1.md
@@ -0,0 +1,10 @@
+---
+id: TC-M1
+title: The pack looks like Magic Cap 1.0
+verifies: [C2, C3, C4, C5, C6, C7]
+---
+
+Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
+dark, and with the wide letters of R-WEB-005.C7) beside the pictures of Sony's Magic Link User's Guide and GUIdebook's
+Magic Cap tutorial, and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
+citing the clause).
--- a/prose.md
+++ b/prose.md
@@ -8 +8,11 @@
 (visual comparison with screenshots of Magic Cap).
+
+**As built.** Magic Cap 1.0 on Sony's Magic Link PIC-1000, which General Magic's annual report for 1996 dates to
+September 1994 (MacTech, in May 1995, says "last October"; the pack page shows both), and on Motorola's Envoy from
+December 1994. Sony's guide gives the screen: 480 × 320 dots, four levels of grey on a reflective FSTN panel without
+backlight; the pack draws it at two points a pixel, 960 × 640, on every device. No source gives the greys'
+values, so the pack's four are its own and evenly spaced. MacTech gives the control bar's tools from left to
+right; the out box is not one of them but hangs on the desk's wall, as Sony's guide and IEEE Spectrum picture it.
+The hallway's doors are the rooms the Sony guide names: the library, the controls, the storeroom and the game room.
+The desk, the doors, the buildings, the tools and every glyph are the pack's own drawings, and the letters a font
+stand-in. No built pack shares Magic Cap's look, so it has no partial.
```
