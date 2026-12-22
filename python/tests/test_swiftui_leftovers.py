"""Leftovers of the swiftui and catalyst packs (#252; R-PACK-014, R-PACK-048, R-DEV-011).

The markup half is checked here: a `Text`'s badge in a `List` row is the row's count, and on a watch only the first
toolbar item of the automatic placement is drawn, pinned under the time and title. The look (a list row's count grey
and trailing, the watch's pinned item clear of the time, the even spacing of a Mac toolbar capsule holding a badged
item) is measured in the browser (typescript/tests/browser/swiftui-leftovers.spec.mjs); the rules that carry it are
checked to be present here.
"""

import re
import unittest

from tests.helpers import html
from tests.swiftui_css import swiftui_css

LIST = 'List { Text("Inbox").badge(4); Label("Drafts", systemImage: "doc").badge(10); Text("Sent") }'
TOOLBAR = 'NavigationStack {{\n  Text("Body")\n  .navigationTitle("Mail")\n  .toolbar {{\n{items}  }}\n}}'


def toolbar(*items: str) -> str:
    return TOOLBAR.format(items="".join(f"    {i}\n" for i in items))


def pinned(markup: str) -> str:
    """The markup of the watch's pinned toolbar item, up to the navigation stack's content."""
    if 'class="mkd-navbar__pinned"' not in markup:
        return ""
    return markup.split('class="mkd-navbar__pinned"', 1)[1].split("mkd-navstack__content", 1)[0]


class ListRowBadge(unittest.TestCase):
    """`Text(…).badge(n)` in a List row shows its count at the row's end, as SwiftUI's badge(_:) does (R-PACK-014)."""

    def test_text_badge_is_the_rows_count(self):
        for pack, device in (("swiftui", "phone"), ("swiftui", "desktop"), ("catalyst", "desktop"), ("base", "phone")):
            out = html(LIST, pack=pack, device=device)
            row = re.search(r'<div class="mkd-listitem mkd-listitem--wrap" data-child="text">(.*?)</div>', out, re.S)
            self.assertTrue(row, f"{pack} {device}")
            self.assertRegex(row.group(1), r'<span class="mkd-badge mkd-listitem__badge"[^>]*>4</span>', f"{pack} {device}")

    def test_a_text_without_badge_has_no_count(self):
        out = html(LIST, pack="swiftui", device="phone")
        self.assertEqual(out.count("mkd-listitem__badge"), 1)

    def test_label_keeps_its_badge_in_the_label(self):
        out = html(LIST, pack="swiftui", device="phone")
        self.assertRegex(out, r'mkd-label__badge"[^>]*>10<')

    def test_text_badge_outside_a_list_is_not_a_row_count(self):
        out = html('VStack { Text("Inbox").badge(4) }', pack="swiftui", device="phone")
        self.assertNotIn("mkd-listitem__badge", out)


class WatchToolbar(unittest.TestCase):
    """On watchOS only the first item of the automatic placement is drawn, pinned beneath the navigation bar, and a
    primary action stands there too (ToolbarItemPlacement.automatic, .primaryAction; R-DEV-011)."""

    TWO = toolbar('ToolbarItem { Button("Inbox", systemImage: "tray") {}.badge(3) }',
                  'ToolbarItem { Button(action: {}) { Image(systemName: "bell") }.badge(12) }')

    def test_two_automatic_items_one_pinned(self):
        out = html(self.TWO, pack="swiftui", device="watch")
        self.assertEqual(len(re.findall(r'class="mkd-button[ "]', pinned(out))), 1)
        self.assertIn("Inbox", pinned(out))
        self.assertEqual(out.count("mkd-button__badge"), 1)
        self.assertNotRegex(out, r'<div class="mkd-navbar__trailing">\s*<(?!/div)')

    def test_bare_views_and_primary_action_are_pinned(self):
        out = html(toolbar('Button("Add", systemImage: "plus") {}', 'Button("Edit") {}'), pack="swiftui", device="watch")
        self.assertEqual(len(re.findall(r'class="mkd-button[ "]', pinned(out))), 1)
        self.assertNotIn("Edit", out)
        out = html(toolbar('ToolbarItem(placement: .primaryAction) { Button("New") {} }'), pack="swiftui", device="watch")
        self.assertIn("New", pinned(out))

    def test_corner_placements_stay_in_the_corners(self):
        out = html(toolbar('ToolbarItem(placement: .topBarLeading) { Button("Info", systemImage: "info") {} }',
                           'ToolbarItem(placement: .topBarTrailing) { Button("Add", systemImage: "plus") {} }'),
                   pack="swiftui", device="watch")
        self.assertEqual(pinned(out), "")
        self.assertIn("Info", out.split('class="mkd-navbar__leading"', 1)[1].split("mkd-navbar__title", 1)[0])
        self.assertIn("Add", out.split('class="mkd-navbar__trailing"', 1)[1])

    def test_other_devices_keep_both_items_in_the_bar(self):
        for device in ("phone", "tablet", "desktop"):
            out = html(self.TWO, pack="swiftui", device=device)
            self.assertEqual(pinned(out), "", device)
            self.assertEqual(out.count("mkd-button__badge"), 2, device)


class PackRules(unittest.TestCase):
    """The rules behind the look, present in the packs."""

    css = swiftui_css()

    def test_label_badge_in_a_list_row_is_a_grey_count(self):
        rule = re.search(r'[^}]*\.mkd-listitem--wrap > \.mkd-label > \.mkd-label__badge[^{]*\{[^}]*\}', self.css)
        self.assertTrue(rule, "the list row label badge rule")
        self.assertIn("background: none", rule.group(0))
        self.assertIn("color: var(--mkd-fg-2)", rule.group(0))

    def test_capsule_keeps_no_room_after_a_badged_item(self):
        rule = re.search(r'[^}\n]*:not\(:has\(> :not\(\.mkd-button\)\)\) > \.mkd-button[^{]*:has\(> \.mkd-button__badge\) '
                         r'\{ width: auto; margin-inline-end: 0; \}', self.css)
        self.assertTrue(rule, "the capsule's badged item keeps no room after it")

    def test_watch_pins_the_item_beneath_the_title(self):
        self.assertIn('[data-device="watch"]:not(#mkd-watch) .mkd-navbar__pinned', self.css)


if __name__ == "__main__":
    unittest.main()
