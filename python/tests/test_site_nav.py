"""R-PACK-012 TC-1: the example site's header tabs — eight top-level sections, Designer second (after
the first tab, User guide), Gallery third and History fourth (R-PACK-049.C1), sticky tabs; R-PACK-008 TC-1 step 6: the order of the Retro and Mobile groups. The built pages of both sites are checked again by the Pages workflow (R-WEB-004 TC-9)."""

import re
import unittest

from tests.helpers import ROOT
from pack_groups import MOBILE, RETRO, RETRO_MOBILE

MKDOCS = ROOT / "examples" / "site" / "mkdocs.yml"
GALLERY = "https://bbogovich.github.io/mockitdown/gallery/"
DESIGNER = "https://bbogovich.github.io/mockitdown/designer/"
TABS = ["User guide", "Designer", "Gallery", "History", "Definition", "Specification", "Implementation", "Reference"]


def top_level_nav(text: str) -> list[tuple[str, str]]:
    """The top-level entries of `nav:` as (title, value); value is '' for a section."""
    lines = text.split("\n")
    start = lines.index("nav:")
    entries = []
    for line in lines[start + 1:]:
        if line and not line.startswith((" ", "#")):
            break  # the next top-level key
        m = re.match(r"^  - ([^:]+):\s*(.*)$", line)
        if m:
            entries.append((m.group(1).strip().strip('"'), m.group(2).strip()))
    return entries


class TestSiteNav(unittest.TestCase):
    def setUp(self):
        self.text = MKDOCS.read_text(encoding="utf-8")

    def test_eight_header_tabs_in_order(self):
        self.assertEqual([t for t, _ in top_level_nav(self.text)], TABS)

    def test_gallery_tab_links_the_published_gallery(self):
        nav = dict(top_level_nav(self.text))
        self.assertEqual(nav["Gallery"], GALLERY)

    def test_designer_tab_links_the_published_designer(self):
        """R-PACK-012.C6, F-22.C1: Designer, second, is the published designer demo (R-WEB-008.C9)."""
        entries = top_level_nav(self.text)
        self.assertEqual(entries[1], ("Designer", DESIGNER))

    def test_group_order(self):
        """R-PACK-008 TC-1 step 6 (C9), R-PACK-012.C10: the Retro, Retro Mobile and Mobile groups in order, packs not
        yet built left out."""
        import json
        from mockitdown.packs import PackRegistry
        built = set(PackRegistry().ids())
        index = json.loads((ROOT.parent / "shared" / "reference" / "index.json").read_text(encoding="utf-8"))
        groups = {g["title"]: g["packs"] for g in index["groups"]}
        ref = self.text.split("  - Reference:\n", 1)[1]
        for title, order in (("Retro", RETRO), ("Retro Mobile", RETRO_MOBILE), ("Mobile", MOBILE)):
            with self.subTest(group=title):
                expected = [p for p in order if p in built]
                self.assertEqual(groups[title], expected)
                section = ref.split(f"      - {title}:\n", 1)[1]
                section = section[:re.search(r"^      - |^  #|\Z", section, re.M).start()]
                pages = re.findall(r"reference/([\w-]+)\.md", section)
                self.assertEqual(pages, expected)

    def test_guide_groups(self):
        """The User guide's entries, written by hand, stand in the Reference's groups and order, a platform's page in
        the platform's group (R-PACK-012.C5, R-PACK-048 TC-2)."""
        import json
        index = json.loads((ROOT.parent / "shared" / "reference" / "index.json").read_text(encoding="utf-8"))
        guide = self.text.split("  - User guide:\n", 1)[1].split("\n  - ", 1)[0]
        groups = [g for g in index["groups"] if g["title"] != "Core"]
        self.assertEqual(re.findall(r"^    - ([^:]+):$", guide, re.M), [g["title"] for g in groups])
        for group in groups:
            with self.subTest(group["title"]):
                section = re.split(r"^    - ", guide.split(f"    - {group['title']}:\n", 1)[1], maxsplit=1, flags=re.M)[0]
                pages = [e["pack"] if e.get("platform", "ios") == "ios" else f"{e['pack']}-{e['platform']}"
                         for e in group["entries"]]
                self.assertEqual(re.findall(r"(?:packs|retro)/([\w-]+)\.md", section), pages)
                for e in group["entries"]:
                    if "name" in e:  # a platform's entry carries its name
                        self.assertIn(f"        - {e['name']}: packs/", section)

    def test_tabs_are_enabled_and_sticky(self):
        features = re.findall(r"^    - (\S+)$", self.text.split("palette:")[0], re.M)
        self.assertIn("navigation.tabs", features)
        self.assertIn("navigation.tabs.sticky", features)


if __name__ == "__main__":
    unittest.main()
