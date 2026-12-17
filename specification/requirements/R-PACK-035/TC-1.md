---
id: TC-1
title: The atlassian pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
---

1. `python/tests/test_web_packs.py` (`AtlassianPackTests`): `atlassian`'s `pack.json` has the `framework`,
   `version` and modules of C1, the device and chrome of C2, the tokens C3 names in light and dark with the
   Atlassian Sans font stack first, every element C5 names with its role, a sample for each element of C6 that
   needs one, and the `trademarks` notice of C8 (C1, C2, C3, C5, C6, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the
   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name
   puts it (R-PACK-008.TC-1, R-PACK-012.TC-3) and the example site has its page (C6, C9, C11).
3. `AtlassianArtworkTests`: `shared/packs/atlassian/` holds only `pack.json` and `pack.css` (no copied icon or
   logo file), the glyphs and logo masks are SVG written in those files, and each icon C7 names is drawn by the
   pack (C7, C8).
4. The gallery's `atlassian` Examples tab lists `atlassian-board`, `atlassian-page` and `atlassian-issue` before
   the shared examples, each rendering without a diagnostic, and every shared example renders in `atlassian`
   without one; `AtlassianPackTests` checks each example's index entry and the parts it must show (C10).
5. `typescript/tests/browser/web-packs.spec.mjs` (test "TC-1: atlassian …"), light and dark: `atlassian-board`
   shows the top navigation with the Jira logo drawn from the pack's stylesheet and no network request, the
   side navigation with its selected item, four board columns holding issue cards with type icons, keys and
   avatars, on the default surface in the theme's colours; the conformance case `atlassian-board` exists and
   both variants match it (C3, C4, C7, C8, C12).
6. The same file (the second test "TC-1: atlassian …"), light and dark: the three own examples come first in the
   Examples tab; `atlassian-page` shows Confluence's logo, the page selected in the page tree, and the title, headings,
   panel, ruled table and comments below one another in a column beside the side navigation; `atlassian-issue` shows its
   key with the story's mark, its summary, child work items and activity left of the status button and the details panel,
   whose values line up; neither is wider than its screen, and the
   screen's lower edge cuts off no more than the empty padding below the content, as where a wider font wraps the summary;
   every comment, those of `product-page` too, has no bubble, and the
   examples' comments have C13's avatar, line of author and time, and dotted actions. The test runs a second time in a Linux reader's wider
   letters (R-WEB-005.C7), with the same result (C10, C13).
7. `AtlassianPackTests` (with `own_colours.py`): the pack's colours and shadows are those its rule (`tools/pack_colours.py`)
   gives from its base hues, and its stylesheet and glyphs hold no other colour but white and the logos'; text on each
   surface, the outline of each field and box and each status icon reach C3's contrast in light and dark; no file of the
   pack, its examples, its tests or its reference
   names an ADS token (`color.text.`, `color.background.`, `color.border.`, `color.icon.`, `elevation.surface.`) (C3).
8. `web-packs.spec.mjs` (the third test "TC-1: atlassian …"), light and dark: every text of every element and of the fifteen
   examples, as rendered, has 4.5:1 with the ground behind it, large text 3:1, disabled parts excepted (C3, C10).
