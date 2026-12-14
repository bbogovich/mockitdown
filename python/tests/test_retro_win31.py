"""The retro pack win31, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class Win31PackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C24, C25) and TC-3 (C11) for Windows 3.1, which has no requirement of its own: the
    Windows Default colour scheme on a 16-colour Super VGA screen, compared with toastytech's Windows 3.1 screenshots
    (SRC-18#refs)."""

    PACK = "win31"
    SAMPLED = ("PaintToolbox", "PaintTool", "LineSizeBox", "PaintPalette", "PlayingCard", "WindowsLogo")
    EXAMPLE_NEEDLES = ("ProgramManager {", 'Menu("File")', 'Menu("Options")', 'Menu("Window")', 'Menu("Help")',
                       "MDIClient {", 'ProgramGroup("Main")',
                       'ProgramItem("File Manager", icon: "FileManager").selected()',
                       'ProgramItem("Control Panel", icon: "ControlPanel")',
                       'ProgramItem("Print Manager", icon: "PrintManager")',
                       'ProgramItem("Clipboard Viewer", icon: "Clipboard")', 'ProgramItem("MS-DOS Prompt", icon: "MSDOS")',
                       'ProgramItem("Windows Setup", icon: "Setup")', 'ProgramItem("PIF Editor", icon: "PIFEditor")',
                       'ProgramItem("Read Me", icon: "ReadMe")', 'ProgramGroupIcon("Accessories")',
                       'ProgramGroupIcon("Games")', 'ProgramGroupIcon("StartUp")', 'ProgramGroupIcon("Applications")')
    #: C25: the sixteen colours of the VGA palette Windows 3.1 reserved, in both appearances.
    PALETTE = {"#000000", "#800000", "#008000", "#808000", "#000080", "#800080", "#008080", "#c0c0c0",
               "#808080", "#ff0000", "#00ff00", "#ffff00", "#0000ff", "#ff00ff", "#00ffff", "#ffffff"}
    NOTICE = "Microsoft, Windows and the Windows logo are trademarks of the Microsoft group of companies."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("win31")
        cls.css = (SHARED / "packs" / "win31" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C24: the 800 x 600 Super VGA screen Windows 3.1 Setup offered in 16 colours
        self.assertEqual(self.pack["sizes"]["desktop"], [800, 600])

    def test_period(self):  # C25, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(len(period["palette"]), 16)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("doc", "document"), ("doc.text", "notepad"), ("folder", "folder"), ("printer", "printman"),
                          ("calendar", "calendar"), ("clock", "clock"), ("number", "calc"), ("pencil", "write"),
                          ("paintbrush", "pbrush"), ("gear", "control"), ("terminal", "msdos"), ("app", "application"),
                          ("checkmark", "check"), ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"),
                          ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_glyphs(self):  # C25, R-PACK-031.C8: Program Manager's icons and Paintbrush's tools, drawn for the pack
        for name in ("progman", "winfile", "control", "printman", "clipbrd", "msdos", "setup", "pifedit", "readme",
                     "write", "pbrush", "terminal", "notepad", "recorder", "cardfile", "calendar", "calc", "clock",
                     "packager", "charmap", "mplayer", "soundrec", "sol", "winmine", "folder", "document", "application",
                     "check", "windowsLogo",
                     "scissors", "pick", "airbrush", "text", "colorEraser", "eraser", "roller", "brush", "curve",
                     "line", "box", "filledBox", "roundBox", "filledRoundBox", "ellipse", "filledEllipse", "polygon",
                     "filledPolygon"):
            self.assertIn(name, self.pack["glyphs"], name)
        for app, glyph in (("ProgramManager", "progman"), ("FileManager", "winfile"), ("ControlPanel", "control"),
                           ("PrintManager", "printman"), ("Clipboard", "clipbrd"), ("MSDOS", "msdos"),
                           ("Setup", "setup"), ("PIFEditor", "pifedit"), ("ReadMe", "readme"), ("Write", "write"),
                           ("Paintbrush", "pbrush"), ("Terminal", "terminal"), ("Notepad", "notepad"),
                           ("Recorder", "recorder"), ("Cardfile", "cardfile"), ("Calendar", "calendar"),
                           ("Calculator", "calc"), ("Clock", "clock"), ("ObjectPackager", "packager"),
                           ("CharacterMap", "charmap"), ("MediaPlayer", "mplayer"), ("SoundRecorder", "soundrec"),
                           ("Solitaire", "sol"), ("Minesweeper", "winmine")):
            self.assertEqual(self.pack["icons"][app], glyph, app)
        res = render('ProgramItem("Write", icon: "Write")', RenderOptions(pack="win31", device="fit"))
        self.assertIn('data-icon="win31:write"', res.html)
        # the glyphs are drawn only in the palette's colours, or in the current colour
        for name, body in self.pack["glyphs"].items():
            colours = {c.lower() for c in re.findall(r'fill="(#[0-9a-fA-F]{6})"', body)}
            self.assertLessEqual(colours, self.PALETTE, name)

    def test_light_tokens(self):  # C24: the Windows Default colour scheme
        expected = {
            "desktop": "#c0c0c0", "workspace": "#ffffff", "window-bg": "#ffffff", "window-fg": "#000000",
            "title-bg": "#000080", "title-fg": "#ffffff", "title-inactive-bg": "#ffffff", "title-inactive-fg": "#000000",
            "frame": "#c0c0c0", "frame-inactive": "#c0c0c0", "frame-line": "#000000", "menu-bg": "#ffffff",
            "menu-fg": "#000000", "hilite": "#000080", "on-hilite": "#ffffff", "btn-face": "#c0c0c0",
            "btn-shadow": "#808080", "btn-hi": "#ffffff", "gray-text": "#808080", "felt": "#008000",
        }
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_tokens_are_vga_colours(self):  # C25, R-PACK-031.C4
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {c.lower() for v in tokens.values() if isinstance(v, str) for c in re.findall(r"#[0-9a-fA-F]{6}\b", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
            self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", " ".join(str(v) for v in tokens.values())), [], mode)
        # the dark screen defines its own desktop, map, menu and callout colours, never base's
        dark = self.pack["tokens"]["dark"]
        for key in ("desktop", "map-land", "map-water", "map-park", "map-road", "menu-sel", "on-menu-sel", "menu-bg",
                    "callout", "felt"):
            self.assertIn(key, dark, key)
        self.assertEqual(dark["desktop"].lower(), "#000000")
        self.assertIn("filter: var(--mkd-imagery)", self.css)
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C24, R-PACK-008.C11, ADR-16.D1: the Windows flag in the About boxes
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("windowsLogo", self.pack["glyphs"])
        self.assertIn('--mkd-windows-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-windows-logo)", self.css)
        res = render("WindowsLogo()", RenderOptions(pack="win31", device="fit"))
        self.assertIn('data-icon="win31:windowsLogo"', res.html)

    def test_new_elements(self):  # C24: the parts the mimics need
        elements = self.pack["elements"]
        self.assertEqual(elements["PaintToolbox"]["role"], "grid")
        self.assertEqual(elements["PaintTool"]["role"], "button")
        self.assertEqual(elements["PaintPalette"]["role"], "swatches")
        self.assertEqual(elements["PlayingCard"]["role"], "label")
        self.assertEqual(elements["WindowsLogo"]["role"], "icon")
        for name in self.SAMPLED:
            self.assertIn("sample", elements[name], name)

    #: C24, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("win31-desktop", "win31-running", "win31-write")
    #: What each example must show (C24).
    NEEDLES = {
        "win31-desktop": EXAMPLE_NEEDLES,
        "win31-running": ("FileManager {", 'Menu("Disk")', 'Menu("Tree")', 'DirectoryWindow("C:\\\\WINDOWS\\\\\\\\*.*")',
                          "DriveBar {", "DirectoryTree {", "FileList {", "StatusBar {",
                          'Window("Paintbrush - HARBOUR.BMP")', 'Menu("Text")', 'Menu("Pick")', "PaintToolbox {",
                          'PaintTool(icon: "scissors")', 'PaintTool(icon: "filledPolygon")', "LineSizeBox(",
                          "PaintPalette(", 'Window("Solitaire")', 'Menu("Game")', "PlayingCard(kind: .back)",
                          "PlayingCard(kind: .empty)", 'PlayingCard("K", kind: .clubs)', 'PlayingCard("10", kind: .hearts)',
                          'DesktopIcon("Program Manager", icon: "ProgramManager")', ".variant(.inactive)"),
        "win31-write": ('Window("Write - LETTER.WRI")', 'Menu("Find")', 'Menu("Character")', 'Menu("Paragraph")',
                        'Menu("Document")', 'Text("Page 1")', 'DialogBox("About Write")', "WindowsLogo()",
                        '"Microsoft Windows Write"', '"Version 3.1"', '"Copyright © 1985-1992 Microsoft Corp."',
                        '"This product is licensed to:"', '"386 Enhanced Mode"', '"Memory:', '"System Resources:',
                        'Button("OK")', 'DesktopIcon("Program Manager", icon: "ProgramManager")', ".variant(.inactive)"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"win31-running": ("File Manager", "Paintbrush", "Solitaire"), "win31-write": ("Write",)}

    def test_system_examples(self):  # C24, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "win31" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["win31"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows 3.1: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="win31", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_vga_colours(self):  # C24, C25
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
                self.assertLessEqual(colours, self.PALETTE)
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "primary", "background"})

    def test_one_active_window_per_desktop(self):  # C24: only the front window is active
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^  (?:Window|ProgramManager|FileManager|DialogBox)\b", src, re.M)
                inactive = re.findall(r"^  \.variant\(\.inactive\)", src, re.M)
                self.assertEqual(len(tops) - len(inactive), 1)

    def test_no_shared_example_is_left_out(self):  # C25: every shared example is drawn in Windows 3.1's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("win31", entry.get("omit", []))
                    self.assertNotIn("win31", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "win31.md").read_text(encoding="utf-8")
        for pid in ("win31-desktop", "win31-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
