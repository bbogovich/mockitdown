---
id: R-PACK-047
title: Platforms of a pack
status: active
version: 0.26.26
rev: 7
page: PACK.5
slot: reqs
order: 21
hash: e9a57f2b4b7c
source: [SRC-32]
realizes: [F-3, F-18]
constrained_by: [A-PACK-2]
requires: [R-PACK-002, R-PACK-008, R-PACK-012, R-WEB-004, R-DEV-001]
pins: [specification@0.26.7]
refs: [R-TOOL-004]
---

C1: A `pack.json` MAY name the pack's platforms in `platforms`, an ordered object from a platform's id to its `name`, its `group` (the title of the group it is listed in) and its `devices` (device forms of the pack, the platform's default first), MAY say with `version` what the pack imitates on it (absent: the pack's `version`), MAY give with `samples` the samples of elements, own or inherited, that need one of this platform's own, and MAY say with `sharedExamples: false` that the shared examples are not offered for it (C7); the first platform is the pack's default. A pack without `platforms` MUST be presented as before, and a child pack MUST NOT inherit its parent's.
C2: An element, and a variant of an element, MAY name the platforms it is available on; one that names none is available on all of them. A platform MAY name inherited elements it leaves out.
C3: Availability MUST only decide what a platform's entry presents: an element used on a platform it is not available on MUST render as before, without a diagnostic.
C4: The figure attribute `platform` (in a fence, and on `mockitdown-mockup`) MUST give the mockup the platform's default device when `device` is absent, and MUST draw a `fit` figure as the platform's default form is drawn, without its frame, size or chrome; another `device` written beside it keeps its own form. An id the pack does not name MUST warn, naming the known ones, and be ignored. A mockup without the attribute MUST render exactly as before.
C5: `shared/reference/<pack>.json` MUST carry the pack's platforms, with the `version` of one that names its own and `shared_examples: false` where the shared examples are not offered, each element's and variant's availability and, where it differs, each element's sample on a platform, and `shared/reference/index.json` MUST list, beside each group's `packs`, its entries in display order, each naming its pack and, for a pack with platforms, its platform and name. `mockitdown packs` MUST go on listing the pack once, its platforms named in the text and the JSON output.
C6: The Reference section MUST have one page and one menu entry per platform, in the platform's group, the page listing the elements available on that platform, those available on no other platform first, with its devices, the version it imitates (the framework's name and that platform's own version, no other platform's), and every mockup drawn with that `platform`; the default platform's page keeps the address `reference/<pack>.md`, another's is `reference/<pack>-<platform>.md`. Each page MUST link to the pack's other platforms and say that all share one import.
C7: The gallery's side panel MUST list one entry per platform in the platform's group, and selecting one MUST show that platform's name and devices, the elements available on it in the order of C6 with the variants available there, drawn with that `platform`, and the pack's own examples whose device is one of the platform's, then, unless its `sharedExamples` is false, the shared examples; a shared example that names a device the platform does not have is drawn on the platform's widest device form where the named device is wider than the platform's default one, else on that default one, the widths being those of the pack's device forms.
C8: The selected platform MUST be reflected in the fragment as `platform=<id>` beside `pack=<id>` for every pack with platforms, its default platform included; a fragment without it, or with one the pack does not name, MUST select the pack's default platform. `window.packGallery.select` MUST accept a platform beside the pack, and `renderAll()` MUST render the selected platform's entry.
C9: Where the designer lets its user choose the pack, it MUST offer one choice per platform in the groups of C5 (written `<pack>/<platform>`, a pack without platforms by its id), choosing one setting the pack and the platform's default device; its gallery of elements (R-TOOL-004) MUST list the elements available on the platform of the mockup's device, drawn with that `platform`.
C10: Both renderers MUST give the same result for C1 to C4, in the conformance corpus.
C11: A choice of C9 MUST be one undo step that writes `pack` and `device` to the mockup's own options and no `platform`, except where the pack and the device would mean another platform, when it MUST write `platform` too; a mockup's platform MUST be read from its options and code (its `platform` where that has the mockup's device, else the platform that has the device, else its `platform`, else the pack's default one), so that a mockup saved without `platform` is shown on its platform and saved unchanged.
C12: Choosing a pack without platforms, or any pack by its id alone, MUST set `pack` and remove from the mockup's own options a `platform` the pack does not name, a `device` other than `fit` the pack has no form for, and the `device` that is the default of the platform left.
V1: One mockup of a button, a toggle and a picker at `fit` shows iOS controls without `platform` and macOS controls with `platform="macos"`.
