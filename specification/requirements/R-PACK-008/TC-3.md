---
id: TC-3
title: Trademark notices
verifies: [C11, C13, C16, C18, C20, C22, C24, C26, C28, C30, C32, C34, C36, C38, C39, C40, C41, C42]
---

1. `python/tests/test_pack_registry.py` (`TrademarkTests`): the shipped packs whose `pack.json` names an
   element, icon or glyph saying `logo` (not `logout`), `AppleMenu`, `StartButton` or `StartOrb`, or whose
   `pack.css` draws the Amiga key, are exactly `amiga`, `android`, `aqua`, `beos`, `blackberry`, `cde`, `fluent`, `gem`, `geos`, `gsos`, `gtk`,
   `irix`, `kde-plasma`, `lisa`, `mac-classic`, `macos9`, `newton`, `nextstep`, `palm`, `riscos`, `swiftui`, `vista`, `win31`, `win95`, `wince` and `winxp`; each of
   them and each pack of C13 declares a `trademarks` string saying "trademark(s) of" an owner, with the `amiga`, `android`, `aqua`,
   `beos`, `blackberry`, `cde`, `fluent`, `gem`, `geos`, `gsos`, `gtk`, `irix`, `kde-plasma`, `lisa`, `mac-classic`, `macos9`, `newton`, `nextstep`, `palm`, `riscos`, `swiftui`, `vista`, `win31`, `win95`, `wince`
   and `winxp` notices written by hand; `base`,
   `mui`, `bootstrap`, `nls`, `win1`, `win2` and `lcars` have none (C11, C13, C20, C22, C24, C26, C28, C30, C32, C34, C36, C38, C39, C40, C41, C42). A pack declaring none takes its
   parent's (R-PACK-002.C1).
2. `python/tests/test_shared.py` (`ReferenceJsonTests`): `shared/reference/mac-classic.json` and
   `winxp.json` carry their notices in `trademarks`, `base.json` and `lcars.json` null; the gallery shows
   them (R-WEB-004.TC-12) (C11).
3. `python/tests/test_examples.py`: the Reference pages of `mac-classic` and `winxp` end with
   `## Trademarks` and the notice, those of `base`, `mui` and `nls` have no such section; in the Zensical
   build the `mac-classic` page shows the notice after every rendered element, and `base` has no
   `trademarks` heading (C11).
