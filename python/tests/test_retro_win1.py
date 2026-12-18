"""The retro pack win1, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


def _stylesheet():
    """The pack's stylesheet with the partial it shares with win2 (R-PACK-018.C9)."""
    return "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                     for path in ("win1/pack.css", "_partials/win-ega.css"))


class Win1PackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-020 TC-1: Windows 1.0 in its default EGA colours."""

    PACK = "win1"
    SAMPLED = ("Desktop", "TiledArea", "TileColumn", "Window", "MenuBar", "PopupMenu", "IconArea", "CardStack",  # C9
               "IndexCard", "MonthView", "VScrollBar", "AppointmentList")
    EXAMPLE_NEEDLES = ("Desktop", "TiledArea", "Window(", "MenuBar", "MonthView", "VScrollBar", "CardStack",  # C9
                       "IndexCard", "IconArea", ".variant(.inactive)")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("win1")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "win1")
        self.assertEqual(self.pack["name"], "Windows 1.0")
        self.assertIn("EGA 16 colours, default colour scheme", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Windows 1.03")
        self.assertEqual(self.pack["modules"], ["Windows1", "Win1", "Windows101", "MSDOSExecutive1"])

    def test_device_sizes_and_chrome(self):  # C2
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 350])
        self.assertEqual(self.pack["chrome"]["desktop"], "window")

    def test_light_tokens(self):  # C3, C4, C5
        expected = {
            "menu-bg": "#ffff55", "menu-fg": "#000000",
            "caption-bg": "#5555ff", "caption-fg": "#ffffff", "caption-title-bg": "#000000",
            "caption-inactive-bg": "#5555ff", "caption-inactive-fg": "#ffffff",
            "caption-dot-dark": "#000000", "caption-dot-light": "#ffffff",
            "frame-line": "#000000", "bg": "#ffffff", "frame": "#ffffff",
            "scroll-bg": "#ff5555", "box-bg": "#ffffff",
            "hilite-bg": "#000000", "hilite-fg": "#ffffff",
            "workspace": "#5555ff", "menu-popup-bg": "#ffffff",
            "desktop": "#5555ff", "desktop-dither": "#55ffff",
            "icon-area": "#55ffff", "icon-area-dither": "#55ff55",
        }
        got = {k: self.light.get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_tokens_stay_monochrome(self):  # C3
        for key in ("bg", "desktop", "desktop-dither", "icon-area", "icon-area-dither", "workspace",
                    "menu-bg", "menu-popup-bg", "box-bg", "caption-inactive-bg"):
            self.assertEqual(self.dark[key].lower(), "#000000", key)
        for key in ("fg", "caption-bg", "frame-line", "hilite-bg", "caption-title-bg"):
            self.assertEqual(self.dark[key].lower(), "#ffffff", key)
        # an inactive window's title is black in the white box of caption-title-bg, as light's is white in its black
        # box: never white on white (#235)
        self.assertEqual(self.dark["caption-inactive-fg"].lower(), "#000000")
        self.assertNotEqual(self.dark["caption-inactive-fg"].lower(), self.dark["caption-title-bg"].lower())
        self.assertNotEqual(self.light["caption-inactive-fg"].lower(), self.light["caption-title-bg"].lower())
        allowed = {"#000000", "#555555", "#aaaaaa", "#ffffff"}
        colours = {v.lower() for v in self.dark.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, allowed)

    def test_elements_kept(self):  # C8
        for name in ("MonthView", "CardStack", "IndexCard", "MenuBar", "VScrollBar", "IconArea", "Desktop",
                     "Window", "TiledArea", "TileColumn", "PopupMenu", "MenuItem", "IconicWindow"):
            self.assertIn(name, self.pack["elements"], name)
        self.assertEqual(len(self.pack["elements"]), 53)

    def test_stylesheet_parts(self):  # C4, C5, C6, C7
        css = _stylesheet()
        for needle in ("var(--mkd-desktop-dither)", "var(--mkd-icon-area-dither)", "var(--mkd-caption-dot-dark)",
                       "var(--mkd-caption-dot-light)", "var(--mkd-caption-title-bg)", "var(--mkd-menu-popup-bg)",
                       "var(--mkd-workspace)"):
            self.assertIn(needle, css)
        self.assertTrue(PackRegistry().get("win1"))

    #: C9, C11: the pack's own examples, in gallery order: the accepted Calendar and Cardfile, then the
    #: desktop (the MS-DOS Executive) and the desktop with Write and Paint running.
    EXAMPLES = ("win1-calendar-cardfile", "win1-desktop", "win1-running")
    #: What each new example must show (C11).
    NEEDLES = {
        "win1-desktop": ('Window("MS-DOS Executive")', 'MenuBarItem("Special")', "DriveBar", 'DriveIcon("A")',
                         'DriveIcon("C").selected()', 'PathLine("C:\\\\WINDOWS")', "FileList", 'FileName("WRITE.EXE")',
                         "IconArea"),
        "win1-running": ('Window("Write - LETTER.WRI")', 'MenuBarItem("Paragraph")', "PageView", "StatusLine",
                         'Window("Paint - FLYER.MSP")', "ToolPalette", "PaletteTool(", "PatternPalette", "Canvas",
                         'IconicWindow("Notepad"', 'IconicWindow("MS-DOS"', ".variant(.inactive)"),
    }

    def test_system_examples(self):  # C11, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "win1" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries[1:]:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["win1"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows 1.0: "), entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="win1", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_paint_is_black_and_white(self):  # C11: Windows 1.0 Paint drew in black and white only
        src = (SHARED / "patterns" / "win1-running.mockitdown").read_text(encoding="utf-8")
        colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
        self.assertLessEqual(colours, {"#000000", "#ffffff", "#555555", "#aaaaaa"})
        named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle)\(\.([a-z]+)", src))
        self.assertLessEqual(named, {"black", "white", "gray"})

    def test_no_shared_example_is_left_out(self):  # C12: every shared example is drawn faithfully in win1
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("win1", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("win1"), (None, f"{entry['id']}-compact.mockitdown"))

    def test_shared_example_rules(self):  # C12
        css = _stylesheet()
        for needle in ('.mkd-navitem[data-selected="true"] > .mkd-navitem__row', ".mkd-schedule__event > *",
                       ".mkd-chart__area", ".mkd-stat__value"):
            self.assertIn(needle, css)

    def test_example_site_page_shows_both_desktops(self):  # C11, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "win1.md").read_text(encoding="utf-8")
        for pid in ("win1-desktop", "win1-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
