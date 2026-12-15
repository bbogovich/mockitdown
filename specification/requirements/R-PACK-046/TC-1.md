---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C7, C8]
---

1. `FlutterPackTests` (`python/tests/test_flutter.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it; the colours Flutter's
   Cupertino widgets set short of it are left out by name. A `Switch` beside a `CupertinoSwitch` keeps its own drawing (V1).
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Mobile group directly after `ionic` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test (`flutter.spec.mjs`), light and dark: `flutter-cupertino` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `flutter-cupertino` exists and both variants match it.
4. `RoadmapPageTests`: the roadmap page says there is no candidate and how a site adds a pack of its own, lists no shipped pack and keeps its three hidden links.
