"""R-PACK-048.TC-2 (C7): one page per platform of `swiftui` in the User guide. The strict build of the site, and the
anchors in the built pages, are `test_examples.ZensicalBuildTests`; the places in the menu `test_site_nav`."""

from __future__ import annotations

import re
import unittest

from mockitdown.packs import registry
from tests.helpers import ROOT

SITE = ROOT / "examples" / "site"
PAGES = SITE / "docs" / "packs"
PATTERNS = ROOT.parent / "shared" / "patterns"
GALLERY = "https://bbogovich.github.io/mockitdown/gallery/#pack=swiftui"
PLATFORMS = registry().get("swiftui").platforms
PAGE = {p.id: "swiftui.md" if p is PLATFORMS[0] else f"swiftui-{p.id}.md" for p in PLATFORMS}

#: The anchors packs/swiftui.md had before it was split: the sections that stay, and the page each other one went to.
STAY = ("the-iphone-home-screen", "an-app-running-on-the-iphone", "the-ipad-home-screen", "sign-in", "settings",
        "list-detail", "tab-app", "health-dashboard", "sheet", "empty-state-and-action-sheet")
MOVED = {"the-macos-desktop": "macos", "applications-running-on-the-mac": "macos", "mac-mail": "macos",
         "mac-menu-bar": "macos", "apple-watch": "watchos", "apple-vision-pro": "visionos", "apple-tv": "tvos"}

#: The gallery's examples each page shows, in order.
EXAMPLES = {
    "ios": ("swiftui-iphone-desktop", "swiftui-iphone-running", "swiftui-ipad-desktop"),
    "macos": ("swiftui-mac-desktop", "swiftui-mac-running", "swiftui-mac-settings", "swiftui-mac-documents"),
    "watchos": ("swiftui-watch-workout", "swiftui-watch-list", "swiftui-watch-notification", "swiftui-watch-now-playing"),
    "visionos": ("swiftui-vision-browser", "swiftui-vision-home"),
    "tvos": ("swiftui-tv-player-library", "swiftui-tv-home"),
}
#: The first figure of a page: the platform itself.
FIRST = {"ios": "iPhone Home Screen", "macos": "macOS desktop"}


def text_of(platform: str) -> str:
    return (PAGES / PAGE[platform]).read_text(encoding="utf-8")


def prose(text: str) -> str:
    """The page without its fences, on one line."""
    return " ".join(re.sub(r"^```.*?^```$", "", text, flags=re.M | re.S).split())


def fences(text: str) -> list[str]:
    return re.findall(r"^```mockitdown(.*)$", text, re.M)


def anchors(text: str) -> set[str]:
    """The ids of the headings, as the `toc` extension makes them, and those `attr_list` gives."""
    outside = re.sub(r"^```.*?^```$", "", text, flags=re.M | re.S)
    found = set(re.findall(r"\{[^}\n]*#([\w-]+)[^}\n]*\}", outside))
    for title in re.findall(r"^#{1,6} (.+)$", outside, re.M):
        plain = re.sub(r"[^\w\s-]", "", title.encode("ascii", "ignore").decode()).strip().lower()
        found.add(re.sub(r"[-\s]+", "-", plain))
    return found


class SwiftuiGuide(unittest.TestCase):
    def test_a_page_per_platform(self):
        for p in PLATFORMS:
            with self.subTest(p.id):
                text = text_of(p.id)
                self.assertTrue(text.startswith(f"# {p.name}\n"))
                drawn = {d for f in fences(text) for d in re.findall(r'device="([\w-]+)"', f)} - {"fit"}
                self.assertLessEqual(drawn, set(p.devices))  # figures of this platform only
                named = {x for f in fences(text) for x in re.findall(r'platform="(\w+)"', f)}
                self.assertLessEqual(named, {p.id})
                if p.id != "ios":  # `phone` is the default device
                    for f in fences(text):
                        self.assertRegex(f, rf'device="({"|".join(p.devices)})"|platform="{p.id}"')

    def test_each_says_that_the_import_is_shared_and_how_to_choose(self):
        for p in PLATFORMS:
            with self.subTest(p.id):
                text = prose(text_of(p.id))
                self.assertIn("share one import, `import SwiftUI`", text)
                self.assertIn(f'`platform="{p.id}"`', text)
                self.assertIn(f'`device="{p.devices[0]}"`', text)

    def test_each_links_to_the_others_its_reference_page_and_its_gallery_entry(self):
        for p in PLATFORMS:
            with self.subTest(p.id):
                text = text_of(p.id)
                linked = set(re.findall(r"\]\((swiftui[\w-]*\.md)[)#]", text))
                self.assertEqual(linked, set(PAGE.values()) - {PAGE[p.id]})
                self.assertIn(f"](../reference/{PAGE[p.id]})", text)
                self.assertIn(f"]({GALLERY}&platform={p.id})", text)

    def test_each_opens_with_the_platform_and_shows_its_examples(self):
        for pid, examples in EXAMPLES.items():
            with self.subTest(pid):
                text = text_of(pid)
                at = [text.find((PATTERNS / f"{e}.mockitdown").read_text(encoding="utf-8").strip()) for e in examples]
                self.assertNotIn(-1, at)
                self.assertEqual(at, sorted(at))
                if pid in FIRST:
                    self.assertIn(f'title="{FIRST[pid]}"', fences(text)[0])

    def test_the_old_anchors_stay_and_link_on(self):
        text = text_of("ios")
        here = anchors(text)
        self.assertLessEqual({*STAY, *MOVED}, here)
        for anchor, platform in MOVED.items():
            with self.subTest(anchor):
                pointer = re.search(rf"\]\(([\w.-]+)(?:#([\w-]+))?\)\{{ ?#{anchor} ?\}}", text)
                self.assertIsNotNone(pointer)
                self.assertEqual(pointer[1], PAGE[platform])
                if pointer[2]:
                    self.assertIn(pointer[2], anchors(text_of(platform)))

    def test_links_between_the_pages_reach_an_anchor(self):
        """No page of the site links to a section of the SwiftUI pages that is not there, nor to one that moved."""
        for page in sorted((SITE / "docs").rglob("*.md")):
            for target, anchor in re.findall(r"\]\([^)\s]*?(swiftui[\w-]*\.md)#([\w-]+)\)", page.read_text(encoding="utf-8")):
                if "reference" in page.parts:
                    continue
                with self.subTest(page=page.name, link=f"{target}#{anchor}"):
                    self.assertIn(anchor, anchors((PAGES / target).read_text(encoding="utf-8")))
                    self.assertFalse(target == "swiftui.md" and anchor in MOVED)

    def test_no_page_says_the_controls_are_as_before(self):  # #195 gave the Mac's controls their own look
        for p in PLATFORMS:
            self.assertNotIn("look as they always have", prose(text_of(p.id)))


if __name__ == "__main__":
    unittest.main()
