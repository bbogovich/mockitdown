---
id: TC-3
title: Order of the groups and the Retro Mobile group
verifies: [C5, C9, C10, C11]
---

1. Python test: in `python/examples/site/mkdocs.yml` the User guide's pack groups and the generated Reference block
   both read Core, Wireframe, Desktop, Web, Mobile, "Watch, TV and headset", Retro, Retro Mobile.
2. The Web entries in both menus are in alphabetical order of their labels, compared without regard to case.
3. The Desktop entries read `fluent`, `swiftui` for macOS, `appkit-classic`, `catalyst`, `gtk`, `kde-plasma`, `qt`,
   `avalonia`.
4. Retro Mobile lists `newton`, `palm`, `wince`, `blackberry` in that order, each label ending in its year in
   parentheses (1997, 2000, 2001, 2009); Mobile lists none of them; the pages keep their paths
   (`packs/newton.md` and so on).
5. `shared/reference/index.json` has the same groups and entries in the same order.
6. Browser test: the gallery's side panel and the designer's pack choice show the same groups in the same order.
