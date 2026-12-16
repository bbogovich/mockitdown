---
id: R-PACK-047
title: Platforms of a pack
status: active
version: 0.26.0
rev: 0
page: PACK.5
slot: reqs
order: 21
hash: 679544d1f1a5
source: [SRC-32]
realizes: [F-3, F-18]
constrained_by: [A-PACK-2]
requires: [R-PACK-002, R-PACK-008, R-PACK-012, R-WEB-004, R-DEV-001]
pins: [specification@0.26.7]
---

C1: A `pack.json` MAY name the pack's platforms in `platforms`, an ordered object from a platform's id to its `name`, its `group` (the title of the group it is listed in) and its `devices` (device forms of the pack, the platform's default first); the first platform is the pack's default. A pack without `platforms` MUST be presented as before, and a child pack MUST NOT inherit its parent's.
C2: An element, and a variant of an element, MAY name the platforms it is available on; one that names none is available on all of them. A platform MAY name inherited elements it leaves out.
C3: Availability MUST only decide what a platform's entry presents: an element used on a platform it is not available on MUST render as before, without a diagnostic.
C4: The figure attribute `platform` (in a fence, and on `mockitdown-mockup`) MUST give the mockup the platform's default device when `device` is absent, and MUST draw a `fit` figure as the platform's default form is drawn, without its frame, size or chrome; another `device` written beside it keeps its own form. An id the pack does not name MUST warn, naming the known ones, and be ignored. A mockup without the attribute MUST render exactly as before.
C5: `shared/reference/<pack>.json` MUST carry the pack's platforms and each element's and variant's availability, and `shared/reference/index.json` MUST list, beside each group's `packs`, its entries in display order, each naming its pack and, for a pack with platforms, its platform and name. `mockitdown packs` MUST go on listing the pack once, its platforms named in the text and the JSON output.
C6: The Reference section MUST have one page and one menu entry per platform, in the platform's group, the page listing the elements available on that platform, those available on no other platform first, with its devices, and every mockup drawn with that `platform`; the default platform's page keeps the address `reference/<pack>.md`, another's is `reference/<pack>-<platform>.md`. Each page MUST link to the pack's other platforms and say that all share one import.
C7: The gallery's side panel MUST list one entry per platform in the platform's group, and selecting one MUST show that platform's name and devices, the elements available on it in the order of C6, drawn with that `platform`, and the pack's own examples whose device is one of the platform's, then the shared examples on its default device. A platform MAY say that the shared examples are not offered for it.
C8: The selected platform MUST be reflected in the fragment as `platform=<id>` beside `pack=<id>`; a fragment without it, or with one the pack does not name, MUST select the pack's default platform. `window.packGallery.select` MUST accept a platform beside the pack, and `renderAll()` MUST render the selected platform's entry.
C9: Where the designer lets its user choose the pack, it MUST offer one choice per platform in the groups of C5, choosing one setting the pack and the platform's default device; its gallery of elements (R-TOOL-004) MUST list the elements available on the platform of the mockup's device, drawn with that `platform`.
C10: Both renderers MUST give the same result for C1 to C4, in the conformance corpus.
V1: One mockup of a button, a toggle and a picker at `fit` shows iOS controls without `platform` and macOS controls with `platform="macos"`.
<!-- file: TC-1.md -->
---
id: TC-1
title: The mechanism and the reference, automated
verifies: [C1, C2, C3, C4, C5, C6, C10]
---

1. Pack loading in Python and TypeScript: platforms in order, the default one, availability of elements and variants, a child
   pack without its parent's platforms, a pack without platforms unchanged.
2. A `fit` figure with `platform="macos"` has the structure and computed style of the `desktop` form's controls and no frame;
   without the attribute its markup is what it was; an unknown platform warns with the known ones; an element outside its
   platforms renders without a diagnostic.
3. A `platform` without a `device` takes the platform's default device; with a `device` it keeps that device's form.
4. `gen_reference.py --check` passes; `index.json` and the Reference menu list one entry per platform in its group; each page
   lists exactly the elements available there, in the order of C6, and links to the others.
5. `mockitdown packs` lists the pack once with its platforms. The conformance corpus holds cases for C4 and both variants match.
<!-- file: TC-2.md -->
---
id: TC-2
title: The gallery and the designer, automated
verifies: [C7, C8, C9]
---

1. Browser test: the side panel lists each platform's entry in its group; selecting one shows only its elements, drawn in its
   form, and only its examples; every entry of every pack renders without a diagnostic (R-WEB-004.TC-1).
2. The fragment selects pack and platform and survives a reload; `#pack=<id>` alone selects the default platform.
3. Designer: choosing a platform sets the pack and the default device, and the gallery of elements lists that platform's.
<!-- file: prose.md -->
**Requirement.** Platforms of a pack (F-3.C22, F-18.C16, SRC-32).

**Rationale.** A pack was listed once, in one group, and its element samples were drawn at `fit`, which for SwiftUI means as
on an iPhone. A framework that spans a Mac, a phone and a watch needs to be found under each and to show each one's controls.

**One pack, not several.** The author's code has one import on every platform, and the device form already decides the look.
Platforms therefore change only how a pack is presented (C3), and the renderer needs only a way to draw a `fit` sample as
another form (C4), which idioms already do for a whole screen (R-PACK-002.C12).
