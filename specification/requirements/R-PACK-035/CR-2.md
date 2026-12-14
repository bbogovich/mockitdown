---
id: R-PACK-035.CR-2
target: R-PACK-035
kind: revision
version: 0.23.15
date: 2026-12-14
issue: 143
summary: "as built (#143): what atlassian-page and atlassian-issue show, the shared examples without variants, and the comments and ruled page table they need (C13)"
from: 511f46fd944b
to: f14c8cbd8a8a
---

## Clauses

@ C10 edit
~ The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern of `shared/patterns/` with `"packs": ["atlassian"]`, device `desktop` and chrome `browser`: `atlassian-board` (a Jira-like Scrum board: the top navigation, the project's side navigation, the board's header with sprint, filters and avatars, and columns To do, In progress, In review and Done holding issue cards), `atlassian-page` (a Confluence-like page: the top navigation, the space's side navigation with its page [-tree,-]{+tree+} [-breadcrumbs,-]{+and the page selected in it, breadcrumbs and the page's actions, then in a centred column+} the page title, byline, headings, {+an information panel, +}a{+ ruled+} table, a [-panel-]{+comment with its reply+} and [-comments)-]{+the field for a new one)+} and `atlassian-issue` (a Jira-like issue view: the issue's [-key,-]{+key at the end of its breadcrumbs, its+} summary, [-description-]{+description, child work items+} and activity {+with comments, +}beside its{+ status button over the+} details panel of [-status, -]assignee, reporter, [-labels-]{+labels, priority, parent, due date, sprint+} and [-priority);-]{+story points);+} application content is invented (ADR-16.C2), and the example site's Atlassian page MUST show `atlassian-board` and `atlassian-page`. Every shared example MUST render in `atlassian` without a diagnostic, its controls in ADS's [-style.-]{+style, with no variant or omission.+}
@ C13 insert after C12
+ The pack MUST draw a `Comment` as ADS's comment — the 32-point avatar, the author and the time on one line, the text without a bubble, then its actions (a `ButtonGroup` of `subtle-link` buttons) with dots between them, a `Comment` inside another indented as its reply — and a `DynamicTable` with `variant: "bordered"` as the table of a Confluence page, its cells ruled and its header row filled.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The atlassian pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -24 +24,7 @@
    both variants match it (C3, C4, C7, C8, C12).
+6. The same file (the second test "TC-1: atlassian …"), light and dark: the three own examples come first in the
+   Examples tab; `atlassian-page` shows Confluence's logo, the page selected in the page tree, and the title, headings,
+   panel, ruled table and comments below one another in a column beside the side navigation; `atlassian-issue` shows its
+   key with the story's mark, its summary, child work items and activity left of the status button and the details panel,
+   whose values line up; neither overflows its screen; every comment, those of `product-page` too, has no bubble, and the
+   examples' comments have C13's avatar, line of author and time, and dotted actions (C10, C13).
--- a/prose.md
+++ b/prose.md
@@ -18,2 +18,3 @@
 Built in two issues: #142 the pack and `atlassian-board` (C1–C9, C11, C12 and C10's first example), #143
-`atlassian-page`, `atlassian-issue` and the shared examples checked (the rest of C10).
+`atlassian-page`, `atlassian-issue`, the comments and the table they need (C13), and the twelve shared examples looked
+at again in light and dark (the rest of C10).
```
