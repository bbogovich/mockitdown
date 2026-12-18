"""The retro pack win95, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class Win95PackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C26, C27) and TC-3 (C11) for Windows 95, which has no requirement of its own: the
    Windows Standard colour scheme on an 800 x 600 Super VGA screen in 256 colours, compared with toastytech's
    Windows 95 screenshots (SRC-18#refs)."""

    PACK = "win95"
    SAMPLED = ("MineField", "MineCell", "MineCounter", "FaceButton", "PaintToolBox", "PaintTool", "ColorBox", "Ruler",
               "WindowsLogo", "RichEdit", "Workspace")
    EXAMPLE_NEEDLES = ("Desktop {", 'DesktopIcon("My Computer", systemImage: "my.computer")',
                       'DesktopIcon("Network Neighborhood", systemImage: "network")',
                       'DesktopIcon("Inbox", systemImage: "inbox")',
                       'DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                       'DesktopIcon("My Briefcase", systemImage: "briefcase")',
                       'Window("My Computer", systemImage: "my.computer")', "IconView {",
                       'FileIcon("3½ Floppy (A:)", systemImage: "floppy")', 'FileIcon("(C:)", systemImage: "drive")',
                       'FileIcon("(D:)", systemImage: "cdrom")', 'FileIcon("Control Panel", systemImage: "control.panel")',
                       'FileIcon("Printers", systemImage: "printers")', "StartMenu {",
                       'StartMenuItem("Programs", systemImage: "programs", submenu: true).selected()',
                       'StartMenuItem("Documents", systemImage: "documents", submenu: true)',
                       'StartMenuItem("Settings", systemImage: "settings", submenu: true)',
                       'StartMenuItem("Find", systemImage: "find", submenu: true)',
                       'StartMenuItem("Help", systemImage: "help")', 'StartMenuItem("Run...", systemImage: "run")',
                       'StartMenuItem("Shut Down...", systemImage: "shut.down")', "CascadeMenu {",
                       'MenuItem("Windows Explorer", systemImage: "explorer")', "Taskbar {", "StartButton().selected()",
                       'TaskbarButton("My Computer", systemImage: "my.computer")', "Tray {", 'Clock("')
    #: C27: the twenty static colours Windows reserves in a 256-colour palette (the sixteen VGA colours and four
    #: more), in both appearances.
    PALETTE = {"#000000", "#800000", "#008000", "#808000", "#000080", "#800080", "#008080", "#c0c0c0",
               "#c0dcc0", "#a6caf0", "#fffbf0", "#a0a0a4", "#808080", "#ff0000", "#00ff00", "#ffff00",
               "#0000ff", "#ff00ff", "#00ffff", "#ffffff"}
    NOTICE = "Microsoft, Windows and the Windows logo are trademarks of the Microsoft group of companies."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("win95")
        cls.css = (SHARED / "packs" / "win95" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C26: the 800 x 600 Super VGA screen in 256 colours
        self.assertEqual(self.pack["sizes"]["desktop"], [800, 600])

    def test_period(self):  # C27, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(len(period["palette"]), 20)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("doc", "document"), ("doc.text", "textDocument"), ("folder", "folder"),
                          ("printer", "printer"), ("trash", "recycleBin"), ("gear", "settings"), ("number", "calculator"),
                          ("pencil", "pencil"), ("paintbrush", "brush"), ("terminal", "msdos"), ("app", "application"),
                          ("checkmark", "check"), ("envelope", "mail"), ("tray", "inbox"), ("photo", "bitmap"),
                          ("questionmark.circle", "help"), ("globe", "network"), ("briefcase", "briefcase"),
                          ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"), ("chevron.up", "arrowUp"),
                          ("chevron.down", "arrowDown")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_glyphs(self):  # C27, R-PACK-031.C8: the shell's icons, the applications' and Paint's tools
        for name in ("computer", "network", "inbox", "recycleBin", "briefcase", "folder", "folderOpen", "document",
                     "textDocument", "bitmap", "application", "programs", "documents", "settings", "find", "help",
                     "run", "shutDown", "explorer", "wordpad", "paint", "minesweeper", "notepad", "calculator", "msdos",
                     "controlPanel", "printer", "floppy", "drive", "cdrom", "mail", "speaker", "check", "arrowLeft",
                     "arrowRight", "arrowUp", "arrowDown", "mine", "flag", "smiley", "windowsLogo",
                     "freeSelect", "select", "eraser", "fill", "pick", "magnifier", "pencil", "brush", "airbrush",
                     "text", "line", "curve", "rectangle", "polygon", "ellipse", "roundRect"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("start", "windowsLogo"), ("my.computer", "computer"), ("network", "network"),
                             ("network.neighborhood", "network"), ("inbox", "inbox"), ("recycle.bin", "recycleBin"),
                             ("briefcase", "briefcase"), ("programs", "programs"), ("documents", "documents"),
                             ("settings", "settings"), ("find", "find"), ("help", "help"), ("run", "run"),
                             ("shut.down", "shutDown"), ("notepad", "notepad"), ("wordpad", "wordpad"), ("paint", "paint"),
                             ("calculator", "calculator"), ("msdos", "msdos"), ("control.panel", "controlPanel"),
                             ("printers", "printer"), ("floppy", "floppy"), ("drive", "drive"), ("cdrom", "cdrom"),
                             ("mail", "mail"), ("explorer", "explorer"), ("minesweeper", "minesweeper"),
                             ("volume", "speaker")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias left names one of the pack's own icons (none falls through to the shared set)
        for alias, target in self.pack["icons"].items():
            self.assertIn(target, self.pack["glyphs"], alias)
        res = render('DesktopIcon("My Computer", systemImage: "my.computer")', RenderOptions(pack="win95", device="fit"))
        self.assertIn('data-icon="win95:computer"', res.html)
        # the glyphs are drawn only in the palette's colours, or in the current colour
        for name, body in self.pack["glyphs"].items():
            colours = {c.lower() for c in re.findall(r'fill="(#[0-9a-fA-F]{6})"', body)}
            self.assertLessEqual(colours, self.PALETTE, name)

    def test_light_tokens(self):  # C26: the Windows Standard colour scheme, as a 256-colour screen shows it
        expected = {
            "desktop": "#008080", "face": "#c0c0c0", "hi": "#ffffff", "lt": "#c0c0c0", "sh": "#808080", "dk": "#000000",
            "title-bg": "#000080", "title-fg": "#ffffff", "title-bg-inactive": "#808080", "title-fg-inactive": "#c0c0c0",
            "hilite": "#000080", "on-hilite": "#ffffff", "window-bg": "#ffffff", "window-fg": "#000000",
            "menu-bg": "#c0c0c0", "menu-fg": "#000000", "tooltip-bg": "#fffbf0", "banner-bg": "#808080",
            "banner-fg": "#c0c0c0", "banner-fg-2": "#ffffff", "gray-text": "#808080", "paint-workspace": "#808080",
            "led-bg": "#000000", "led-fg": "#ff0000",
        }
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_tokens_are_palette_colours(self):  # C27, R-PACK-031.C4
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {c.lower() for v in tokens.values() if isinstance(v, str) for c in re.findall(r"#[0-9a-fA-F]{6}\b", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
            self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", " ".join(str(v) for v in tokens.values())), [], mode)
        # the dark screen defines its own desktop, map, menu and callout colours, never base's
        dark = self.pack["tokens"]["dark"]
        for key in ("desktop", "map-land", "map-water", "map-park", "map-road", "menu-sel", "on-menu-sel", "menu-bg",
                    "callout", "color-orange", "paint-workspace", "led-bg", "led-fg"):
            self.assertIn(key, dark, key)
        self.assertEqual(dark["desktop"].lower(), "#000000")
        # the stylesheet paints only palette colours, through tokens
        css_colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", self.css)}
        self.assertLessEqual(css_colours, self.PALETTE)
        self.assertIn("filter: var(--mkd-imagery)", self.css)
        self.assertNotIn("data-appearance", self.css)

    def test_glyph_black_shows_in_dark(self):  # C27, #235: High Contrast Black would swallow the glyphs' black pixels
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual(light["glyph-ink"].lower(), "#000000")
        self.assertEqual(dark["glyph-ink"].lower(), "#808080")
        for key in ("desktop", "window-bg", "menu-bg", "face"):
            self.assertNotEqual(dark["glyph-ink"].lower(), dark[key].lower(), key)
        self.assertIn('.mkd-pack-win95 .mkd-frame svg path[fill="#000000"] { fill: var(--mkd-glyph-ink); }', self.css)
        # the renderer keeps a glyph's black as the attribute the rule selects
        src = (SHARED / "patterns" / "win95-desktop.mockitdown").read_text(encoding="utf-8")
        html = render(src, RenderOptions(pack="win95", device="desktop", chrome="none", appearance="dark")).html
        self.assertIn('<path fill="#000000"', html)

    def test_logo_and_trademarks(self):  # C26, R-PACK-008.C11, ADR-16.D1: the Windows flag on the Start button
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("windowsLogo", self.pack["glyphs"])
        start = self.pack["elements"]["StartButton"]
        self.assertEqual(start["defaults"]["systemImage"], "start")
        self.assertNotIn("neutral", start["doc"])
        menu = self.pack["elements"]["StartMenu"]
        self.assertEqual((menu["defaults"]["title"], menu["defaults"]["subtitle"]), ("Windows", "95"))
        res = render("StartButton()", RenderOptions(pack="win95", device="fit"))
        self.assertIn('data-icon="win95:windowsLogo"', res.html)
        self.assertIn('--mkd-windows-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-windows-logo)", self.css)
        res = render("WindowsLogo()", RenderOptions(pack="win95", device="fit"))
        self.assertIn('data-icon="win95:windowsLogo"', res.html)

    def test_new_elements(self):  # C26: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("MineField", "grid"), ("MineCell", "label"), ("MineCounter", "text"),
                           ("FaceButton", "button"), ("PaintToolBox", "grid"), ("PaintTool", "button"),
                           ("ColorBox", "swatches"), ("Ruler", "divider"), ("WindowsLogo", "icon"),
                           ("RichEdit", "textfield"), ("Workspace", "zstack")):
            self.assertEqual(elements[name]["role"], role, name)
        for name in self.SAMPLED:
            self.assertIn("sample", elements[name], name)

    #: C26, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("win95-desktop", "win95-running", "win95-paint")
    #: What each example must show (C26).
    NEEDLES = {
        "win95-desktop": EXAMPLE_NEEDLES,
        "win95-running": ('Window("Exploring - (C:)", systemImage: "explorer")', 'MenuBarItem("Tools")', "ToolBar {",
                          'PaneHeader("All Folders")', "TreeView {", "ListView(", "StatusBar {",
                          'Window("Letter - WordPad", systemImage: "wordpad")', 'MenuBarItem("Insert")',
                          'MenuBarItem("Format")', "Ruler()", 'ComboBox(items: ["Times New Roman"]', "RichEdit(text: ",
                          'Window("Minesweeper", systemImage: "minesweeper")', 'MenuBarItem("Game")', "MineCounter(",
                          "FaceButton()", "MineField {", "MineCell(kind: .hidden)", "MineCell(kind: .flag)",
                          'MineCell("1", kind: .n1)', 'MineCell("2", kind: .n2)', 'MineCell("3", kind: .n3)',
                          "MineCell(kind: .open)", "Taskbar {", "StartButton()",
                          'TaskbarButton("Exploring - (C:)", systemImage: "explorer")',
                          'TaskbarButton("Letter - WordPad", systemImage: "wordpad")',
                          'TaskbarButton("Minesweeper", systemImage: "minesweeper").selected()', ".variant(.inactive)"),
        "win95-paint": ('Window("harbour - Paint", systemImage: "paint")', 'MenuBarItem("File")', 'MenuBarItem("Edit")',
                        'MenuBarItem("View")', 'MenuBarItem("Image")', 'MenuBarItem("Options")', 'MenuBarItem("Help")',
                        "PaintToolBox {", 'PaintTool(systemImage: "freeSelect")', 'PaintTool(systemImage: "roundRect")',
                        'PaintTool(systemImage: "brush").selected()', "Workspace {", "Canvas {", "ColorBox(",
                        'StatusBarPanel("For Help, click Help Topics on the Help Menu.")', "Taskbar {",
                        'TaskbarButton("harbour - Paint", systemImage: "paint").selected()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"win95-running": ("Explorer", "WordPad", "Minesweeper"), "win95-paint": ("Paint",)}

    def test_system_examples(self):  # C26, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "win95" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["win95"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows 95: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="win95", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_palette_colours(self):  # C26, C27
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
                self.assertLessEqual(colours, self.PALETTE)
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "primary", "background"})

    #: C26: the active windows of each example (none while the Start menu is open, which takes the focus).
    ACTIVE = {"win95-desktop": 0, "win95-running": 1, "win95-paint": 1}

    def test_active_windows(self):  # C26: only the front window is active
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^    Window\(", src, re.M)
                inactive = re.findall(r"^    \.variant\(\.inactive\)", src, re.M)
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - len(inactive), self.ACTIVE[pid])
                # a taskbar button per window, the active window's pressed
                res = render(src, RenderOptions(pack="win95", device="desktop", chrome="none"))
                self.assertEqual(res.html.count('data-el="TaskbarButton"'), len(tops))
                self.assertEqual(res.html.count('data-el="TaskbarButton" data-selected="true"'), self.ACTIVE[pid])

    def test_minesweeper_board(self):  # C26: the Beginner board, nine by nine
        res = render((SHARED / "patterns" / "win95-running.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="win95", device="desktop", chrome="none"))
        self.assertEqual(res.html.count('data-el="MineCell"'), 81)
        self.assertEqual(res.html.count('data-el="MineCounter"'), 2)

    def test_no_shared_example_is_left_out(self):  # C27: every shared example is drawn in Windows 95's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("win95", entry.get("omit", []))
                    self.assertNotIn("win95", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "win95.md").read_text(encoding="utf-8")
        for pid in ("win95-desktop", "win95-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral glyph", page)


if __name__ == "__main__":
    unittest.main()
