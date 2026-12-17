---
id: R-PACK-053.CR-1
target: R-PACK-053
kind: correction
version: 0.30.3
date: 2026-12-17
issue: "#241"
summary: "R-PACK-053 as built (#241): label QNX 6.2.1 Photon (2003) from the press release of 18 February 2003; screen 1024 x 768, desktop 800 x 600, phone 640 x 480; shelf and taskbar elements and the Pt widgets named; no desktop icons; examples qnx-photon-desktop, -running and -file-manager; History section QNX and Photon; TC-1 and TC-M1"
from: 8f7720265cb4
to: 01c59d94d448
---

## Clauses

@ C1 edit
~ The pack `qnx-photon` MUST imitate the Photon microGUI of QNX 6.2.1, with `framework` naming it, `version` "QNX 6.2.1", the import modules `Photon`, `QNX` and `PhotonMicroGUI`, and the menu label "QNX 6.2.1 Photon [-(<year>)" with-]{+(2003)",+} the year of [-6.2.1's-]{+QNX Software Systems' press+} release [-confirmed-]{+of+} [-at-]{+18+} [-a-]{+February+} [-primary-]{+2003+} [-source;-]{+announcing QNX Momentics 6.2.1 as "shipping now";+} it MUST stand in the Retro group in its year's [-place-]{+place, after `winxp` and before `vista`+} (R-PACK-008.C9, R-PACK-012.C9).
@ C2 edit
~ Its default device MUST be [-a-]{+the 800 × 600+} desktop window[- of the size-] the pack's other desktop packs use, [-and -]its `screen` device [-a-]{+the 1024 × 768+} screen of [-a-]{+GUIdebook's+} [-size-]{+screenshots+} [-QNX-]{+of+} 6.2.1 [-ran-]{+and+} [-at-]{+its+} [-(such-]{+`phone` device the 640 × 480 screen phgrafx gives+} as [-1024-]{+its+} [-×-]{+default,+} [-768), confirmed at a source and-]{+each+} stated on the pack [-page.-]{+page with its source.+}
@ C3 edit
~ The pack MUST draw Photon's look as QNX 6.2.1 shipped it: the window manager's frames and title bars with their buttons, the shelf [-or-]{+down the right edge (`Shelf`, `ShelfSection`, `ShelfItem`) and the+} taskbar [-and its launch menu at-]{+along+} the [-screen's-]{+bottom+} [-edge,-]{+(`Taskbar`,+} [-the-]{+`LaunchMenu`,+} [-desktop's-]{+`TaskButton`,+} [-icons,-]{+`TaskbarClock`),+} and Photon's widgets (PtButton, PtToggleButton, PtText, PtList, PtComboBox, PtScrollbar, {+PtSlider, PtProgress, PtMenuBar, PtMenuButton, +}PtMenu, PtTree, [-PtDivider-]{+PtDivider, PtPanelGroup, PtToolbar, PtLabel, PtSeparator, PtAlert+} and [-the-]{+PtTerminal);+} [-others-]{+6.2.1 put no icons on+} the [-shared-]{+desktop,+} [-examples-]{+so+} [-need)-]{+the pack draws none+} in their own forms and colours, each colour a token names stated on the pack page with its source; the widget names MUST be accepted as element names.
@ C6 edit
~ The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["qnx-photon"]`, device `screen`, chrome `none` and a title starting "QNX 6.2.1: ": `qnx-photon-desktop`, the Photon desktop with its [-shelf-]{+shelf,+} [-or taskbar, launch menu-]{+taskbar+} and [-icons;-]{+the Welcome window;+} `qnx-photon-running`, [-applications-]{+a+} [-running on it;-]{+terminal+} and[- one mimic of an application that came with QNX 6.2.1 (for example-] the Voyager web [-browser,-]{+browser running on it with+} the [-file-]{+Launch+} [-manager-]{+menu+} [-or-]{+open; and `qnx-photon-file-manager`,+} the Photon [-Application-]{+File+} [-Builder),-]{+Manager (pfm) of QNX 6.2.1,+} every document, person and address invented; the conformance corpus MUST hold a case `qnx-photon-screen` generated from `qnx-photon-desktop` (R-REPO-004.C2).
@ C8 edit
~ The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and [-a-]{+the+} [-passage-]{+section "QNX and Photon"+} on the [-era-]{+mainstream desktop+} page that tells of QNX, its real-time microkernel and Photon's small footprint (the 1999 demo disk on one [-floppy, if a source confirms it),-]{+floppy),+} with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,30 @@
+---
+id: TC-1
+title: The QNX Photon pack, its screen and its place
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
+---
+
+1. Python test (`test_retro_qnx_photon.py`): the pack's `framework`, `version` "QNX 6.2.1", the modules `Photon`,
+   `QNX` and `PhotonMicroGUI` and the menu label "QNX 6.2.1 Photon (2003)"; `import Photon` selects `qnx-photon`; the
+   pack stands in the Retro group after `winxp` and before `vista`.
+2. The default device is the 800 × 600 desktop window and the `screen` device the 1024 × 768 screen with chrome
+   `none`.
+3. The light tokens hold the greys, the blue title bar and the selection measured in QNX 6.2.1's screenshots; the
+   dark tokens turn every grey round and keep the blues; the period is colour, with the pack's own glyphs for the
+   shelf's applications and other icons as words; the letters are a font stand-in.
+4. The desktop, the shelf down the right edge with its sections and items, the taskbar along the bottom with the
+   Launch menu, its task buttons and clock, the window frame with its menu button, centred title, minimise, maximise
+   and close buttons, and the Photon widgets by their Pt names are elements, each sampled one rendering without a
+   diagnostic; no logo is drawn and the trademark notice is declared.
+5. The three examples `qnx-photon-desktop`, `qnx-photon-running` and `qnx-photon-file-manager` are shared patterns for
+   `qnx-photon` only, with device `screen`, chrome `none` and a title starting "QNX 6.2.1: ", rendering without a
+   diagnostic in light and dark; no shared example omits `qnx-photon`; the Reference page, the gallery entry and the
+   conformance case `qnx-photon-screen` are generated.
+6. The pack page states the release date, the screen sizes, every token colour with its source and that Photon had
+   no dark mode; the History's timeline row and its section on the mainstream desktop page link to the pack page and
+   back, and `check_history_links.py` passes.
+7. Browser test (`retro-qnx-photon.spec.mjs`): in the gallery, the examples open on the 1024 × 768 screen in light
+   and dark, with the shelf at the right edge, the taskbar along the bottom, the focused window's title bar in the
+   blue gradient and the Launch menu open in the running example; every shared example renders in the pack without a
+   diagnostic and with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`);
+   `period.spec.mjs` audits the palette and the icons.
--- /dev/null
+++ b/TC-M1.md
@@ -0,0 +1,9 @@
+---
+id: TC-M1
+title: The pack looks like Photon in QNX 6.2.1
+verifies: [C2, C3, C4, C5, C6, C7]
+---
+
+Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
+dark, and with the wide letters of R-WEB-005.C7) beside screenshots of QNX 6.2.1 (GUIdebook's), and record any
+difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
```
