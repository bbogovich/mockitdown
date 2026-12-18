"""The retro pack win2, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


def _stylesheet():
    """The pack's stylesheet with the partial it shares with win1 (R-PACK-018.C9)."""
    return "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                     for path in ("win2/pack.css", "_partials/win-ega.css"))


class Win2PackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C20, C21) for Windows 2.x, which has no requirement of its own; the colours are the
    default scheme of the Windows 2.03 screenshots on toastytech's GUI Gallery (SRC-18#refs)."""

    PACK = "win2"
    SAMPLED = ("Window", "MenuBar", "IconicWindow", "DriveBar", "ClockFace", "SizeBox", "Worksheet")
    EXAMPLE_NEEDLES = ('Window("MS-DOS Executive")', 'MenuBarItem("File")', 'MenuBarItem("View")',
                       'MenuBarItem("Special")', "DriveBar", 'DriveIcon("A")', 'DriveIcon("B")',
                       'DriveIcon("C").selected()', 'PathLine("C:\\\\WINDOWS")', "FileList", 'FileName("WRITE.EXE")',
                       'Window("Clock")', "ClockFace()", ".variant(.inactive)", "IconicWindow(")
    #: C21: the sixteen EGA colours, in both appearances.
    PALETTE = {"#000000", "#0000aa", "#00aa00", "#00aaaa", "#aa0000", "#aa00aa", "#aa5500", "#aaaaaa",
               "#555555", "#5555ff", "#55ff55", "#55ffff", "#ff5555", "#ff55ff", "#ffff55", "#ffffff"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("win2")

    def test_screen_size(self):  # C20: the VGA screen of the Windows 2.03 screenshots
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 480])

    def test_period(self):  # C21, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(len(period["palette"]), 16)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("exclamationmark.triangle", "exclamation"), ("questionmark.circle", "question"),
                          ("info.circle", "asterisk"), ("xmark.circle", "hand"), ("calendar", "calendar"),
                          ("clock", "clock"), ("number", "calculator"), ("palette", "paint"), ("pencil", "pencil"),
                          ("square", "rectangle"), ("circle", "oval"), ("doc", "file"), ("doc.text", "notepad"),
                          ("checkmark", "check"), ("archivebox", "drive"), ("app", "application")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_glyphs_replace_the_icon_aliases(self):  # C21, R-PACK-031.C8: the pack draws its own icons
        self.assertNotIn("icons", self.pack)
        for name in ("hand", "exclamation", "question", "asterisk", "application", "drive", "file", "executive",
                     "paint", "notepad", "cardfile", "write", "calendar", "pointer", "line", "perpline", "roundrect",
                     "crop"):
            self.assertIn(name, self.pack["glyphs"], name)
        res = render('DialogIcon("exclamation")', RenderOptions(pack="win2", device="fit"))
        self.assertIn('data-icon="win2:exclamation"', res.html)

    def test_light_tokens(self):  # C20: the Windows 2.03 default colours
        expected = {
            "desktop": "#55ffff", "menu-bg": "#55ffff", "menu-fg": "#000000",
            "menu-hilite-bg": "#ff5555", "menu-hilite-fg": "#ffffff",
            "caption-bg": "#5555ff", "caption-inactive-bg": "#ffffff",
            "caption-title-bg": "#000000", "caption-fg": "#ffffff", "caption-inactive-fg": "#ffffff",
            "frame": "#ffffff", "frame-line": "#000000", "scroll-bg": "#ffffff", "scroll-dither": "#000000",
            "dialog-frame": "#5555ff", "workspace": "#5555ff", "bg": "#ffffff", "hilite-bg": "#000000",
            "hilite-fg": "#ffffff",
        }
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_tokens_are_ega_colours(self):  # C21, R-PACK-031.C4
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for v in tokens.values() if isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
        # the dark screen defines its own desktop and map colours, never base's
        dark = self.pack["tokens"]["dark"]
        for key in ("desktop", "map-land", "map-water", "map-park", "map-road", "menu-bg", "dialog-frame"):
            self.assertIn(key, dark, key)
        self.assertEqual(dark["desktop"].lower(), "#000000")
        css = _stylesheet()
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_no_logo_and_no_trademarks(self):  # C20, R-PACK-008.C11: Windows 2 showed no logo on its desktop
        self.assertNotIn("trademarks", self.pack)
        self.assertFalse([g for g in self.pack.get("glyphs", {}) if "logo" in g.lower()])

    def test_stylesheet_parts(self):  # C20: the dithered frames and scroll shafts, title boxes, arrow boxes
        css = _stylesheet()
        for needle in ("repeating-conic-gradient(var(--mkd-frame-line)", "var(--mkd-scroll-dither)",
                       "var(--mkd-dialog-frame)", "var(--mkd-menu-hilite-bg)", "var(--mkd-caption-title-bg)",
                       'mask: url("data:image/svg+xml', "background-clip: text"):
            self.assertIn(needle, css)

    def test_new_elements(self):  # C20: the parts the examples need
        elements = self.pack["elements"]
        self.assertEqual(elements["ClockFace"]["role"], "color")
        self.assertEqual(elements["SizeBox"]["role"], "color")
        self.assertEqual(elements["Worksheet"]["role"], "spreadsheet")
        for name in ("ClockFace", "SizeBox", "Worksheet"):
            self.assertIn("sample", elements[name], name)

    #: C20, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("win2-desktop", "win2-running", "win2-pagemaker")
    #: What each example must show (C20).
    NEEDLES = {
        "win2-desktop": EXAMPLE_NEEDLES,
        "win2-running": ('Window("Write - REPORT.WRI")', 'MenuBarItem("Character")', 'MenuBarItem("Paragraph")',
                         "PageView", 'StatusLine', 'Text("Page 1")', "VScrollBar", "SizeBox()",
                         'Window("Microsoft Excel - SALES.XLS")', 'MenuBarItem("Formula")', 'MenuBarItem("Macro")',
                         "Worksheet(", "formula:", 'IconicWindow("MS-DOS Executive", icon: "executive")',
                         'IconicWindow("Paint - FLYER.MSP", icon: "paint")', ".variant(.inactive)"),
        "win2-pagemaker": ('Window("PageMaker - NEWSLETR.PUB")', 'MenuBarItem("Options")', 'MenuBarItem("Page")',
                           'MenuBarItem("Type")', 'MenuBarItem("Lines")', 'MenuBarItem("Shades")', "Ruler(",
                           'Window("Toolbox")', "ToolPalette", 'PaletteTool(icon: "pointer")',
                           'PaletteTool(icon: "line")', 'PaletteTool(icon: "perpline")', 'PaletteTool("A")',
                           'PaletteTool(icon: "rectangle")', 'PaletteTool(icon: "roundrect")',
                           'PaletteTool(icon: "oval")', 'PaletteTool(icon: "crop")', "VScrollBar", "SizeBox()"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"win2-running": ("Microsoft Excel", "Write"), "win2-pagemaker": ("PageMaker",)}

    def test_system_examples(self):  # C20, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "win2" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["win2"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows 2: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="win2", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_ega_colours(self):  # C20, C21
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
                self.assertLessEqual(colours, self.PALETTE)
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "primary", "background"})

    def test_one_active_window_per_desktop(self):  # C20: only the front window is active
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^  Window\(", src, re.M)
                inactive = re.findall(r"^  \.variant\(\.inactive\)", src, re.M)
                self.assertEqual(len(tops) - len(inactive), 1)

    def test_no_shared_example_is_left_out(self):  # C21: every shared example is drawn in Windows 2's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("win2", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("win2"), (None, f"{entry['id']}-compact.mockitdown"))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "win2.md").read_text(encoding="utf-8")
        for pid in ("win2-desktop", "win2-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
