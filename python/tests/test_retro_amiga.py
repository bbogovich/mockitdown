"""The retro pack amiga, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class AmigaPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-019 TC-1: the Commodore Amiga Workbench 1.3 in its four-colour screen."""

    PACK = "amiga"
    ELEMENTS = ("WorkbenchScreen", "ScreenTitleBar", "Window", "DiskIcon", "DrawerIcon", "ToolIcon", "ProjectIcon",
                "TrashcanIcon", "RamDiskIcon", "Shell", "Requester", "GuruMeditation", "MenuStrip", "MenuItem",
                "BoolGadget", "StringGadget", "PropGadget", "CheckMarkItem", "Preferences", "Clock")  # C8
    SAMPLED = ("WorkbenchScreen", "ScreenTitleBar", "Window", "Shell", "Requester", "GuruMeditation", "MenuStrip",
               "Menu", "Preferences", "Clock", "PropGadget", "StringGadget")  # C9
    EXAMPLE_NEEDLES = ("WorkbenchScreen", "ScreenTitleBar", "Window(", "DiskIcon", "DrawerIcon", "ToolIcon",
                       "TrashcanIcon", "RamDiskIcon", ".variant(.drawer)", ".inactive()")  # C9
    #: C3: the Workbench 1.3 palette.
    PALETTE = {"#0055aa", "#ffffff", "#000000", "#ff8800"}
    #: The window parts and the colour each takes, from C3 to C6.
    PARTS = {
        "wb-blue": "#0055aa", "wb-white": "#ffffff", "wb-black": "#000000", "wb-orange": "#ff8800",
        "desktop": "#0055aa", "bg": "#0055aa", "surface": "#0055aa", "fg": "#ffffff", "ink": "#000000",
        "paper": "#ffffff", "frame": "#ffffff", "border": "#ffffff", "divider": "#ffffff",
        "screen-title-bg": "#ffffff", "screen-title-fg": "#0055aa",
        "title-bg": "#ffffff", "title-fg": "#0055aa", "title-inactive-bg": "#0055aa", "title-inactive-fg": "#ffffff",
        # C6 (#115): blue items on white, the highlighted one complemented (orange on black), as Intuition drew it
        "menu-bg": "#ffffff", "menu-fg": "#0055aa", "hilite-bg": "#000000", "hilite-fg": "#ff8800",
        "well": "#0055aa", "knob": "#ffffff", "gadget-bg": "#0055aa", "gadget-fg": "#ffffff",
        "field-bg": "#0055aa", "field-border": "#ffffff", "cursor": "#ff8800",
        "accent": "#ff8800", "on-accent": "#000000", "chrome-bg": "#ffffff", "chrome-fg": "#000000",
    }

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("amiga")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "amiga")
        self.assertEqual(self.pack["name"], "Amiga Workbench")
        self.assertIn("Workbench 1.3", self.pack["framework"])
        self.assertIn("Kickstart 1.3", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Workbench 1.3")
        self.assertEqual(self.pack["modules"], ["Amiga", "Workbench", "Intuition", "AmigaOS"])
        self.assertTrue(PackRegistry().get("amiga"))

    def test_device_sizes_and_chrome(self):  # C2: 640 x 256 PAL, each pixel 1 x 2 points
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 512])
        self.assertEqual(self.pack["chrome"]["desktop"], "none")
        self.assertEqual(self.pack["chrome"]["window"], "window")
        self.assertIn("window", self.pack["sizes"])

    def test_window_parts_in_the_palette(self):  # C3, C4, C5, C6
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.PARTS}, self.PARTS)
        self.assertLessEqual(set(self.PARTS.values()), self.PALETTE)

    def test_dark_repeats_the_palette(self):  # C3: the Workbench had no dark mode
        self.assertEqual({k: self.dark.get(k, "").lower() for k in self.PARTS}, self.PARTS)

    def test_topaz_font(self):  # C3
        font = self.light["font"]
        self.assertTrue(font.startswith("Topaz"), font)
        self.assertTrue(font.endswith("monospace"), font)
        self.assertEqual(self.light["font-mono"], font)
        self.assertEqual(self.pack["fonts"].get("topaz"), "body")

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        for name in self.ELEMENTS:
            self.assertIn(name, elements, name)
        self.assertEqual(elements["Window"]["variants"], ["workbench", "drawer", "tool"])
        self.assertEqual(elements["Window"]["defaults"]["variant"], "workbench")
        roles = {"WorkbenchScreen": "canvas", "ScreenTitleBar": "toolbar", "MenuStrip": "toolbar", "MenuItem": "menuitem",
                 "CheckMarkItem": "menuitem", "BoolGadget": "button", "StringGadget": "textfield",
                 "PropGadget": "slider", "Requester": "dialog", "GuruMeditation": "dialog"}
        self.assertEqual({k: elements[k]["role"] for k in roles}, roles)

    def test_screen_title_bar(self):  # C4
        res = render("ScreenTitleBar()", RenderOptions(pack="amiga", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn(">Workbench release.<", res.html)

    def test_requester_and_guru(self):  # C7
        res = render('Requester("Please insert volume Extras in any drive")', RenderOptions(pack="amiga", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        for needle in ('data-el="Requester"', ">Retry<", ">Cancel<"):
            self.assertIn(needle, res.html)
        res = render("GuruMeditation()", RenderOptions(pack="amiga", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn("Software Failure.  Press left mouse button to continue.", res.html)
        self.assertIn("Guru Meditation #", res.html)

    def test_menu_shortcut_and_check_mark(self):  # C6
        res = render('Menu("Workbench", open: true) { MenuItem("Open", shortcut: "O"); CheckMarkItem("Backdrop") }',
                     RenderOptions(pack="amiga", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('<span class="mkd-menuitem__shortcut">O</span>', res.html)
        self.assertIn('data-el="CheckMarkItem"', res.html)
        self.assertIn("mkd-menuitem__check", res.html)

    def test_stylesheet_parts(self):  # C4, C5, C6, C7
        css = (SHARED / "packs" / "amiga" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-screen-title-bg)", "var(--mkd-title-bg)", "var(--mkd-title-inactive-bg)",
                       "var(--mkd-hilite-bg)", "var(--mkd-well)", "var(--mkd-knob)", "var(--mkd-guru-red)",
                       '[data-el="GuruMeditation"]', '[data-el="Requester"]', '[data-el="ScreenTitleBar"]',
                       ".mkd-menuitem__shortcut::before", '[data-variant="drawer"]', '[data-variant="tool"]'):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after win2 (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("win2") + 1], "amiga")

    #: C9, C11, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("amiga-desktop", "amiga-running", "amiga-paint", "amiga-basic")
    #: What each example must show.
    NEEDLES = {
        "amiga-desktop": ('ScreenTitleBar() { Text("427552 free memory") }', 'DiskIcon("Workbench1.3")',
                          'DiskIcon("Extras1.3")', "RamDiskIcon()", 'Window("Workbench1.3")', 'DrawerIcon("Utilities")',
                          "TrashcanIcon()", 'Window("Utilities")', 'ToolIcon("Clock", icon: "clock")', 'ToolIcon("Notepad", icon: "notepad")',
                          'ToolIcon("Calculator", icon: "calculator")', ".variant(.drawer)", ".inactive()"),
        "amiga-running": ("ScreenTitleBar()", 'DiskIcon("Workbench1.3")', "RamDiskIcon()", 'Window("Workbench1.3")',
                          "TrashcanIcon()", 'Window("Notepad', 'Window("Calculator")', 'BoolGadget("=")', "Shell()",
                          "Clock()", ".variant(.tool)", ".inactive()"),
        "amiga-paint": ('ScreenTitleBar(title: "Harbour")', "Canvas {", "Pointer(.crosshair)", 'BoolGadget("CLR")',
                        ".selected()", ".fill(.wbBlue)", ".fill(.wbWhite)", ".fill(.wbBlack)", ".fill(.wbOrange)"),
        "amiga-basic": ('Window("BASIC")', 'Window("List")', "Canvas {", 'Text("FOR i = 1 TO 3")', 'Text("NEXT i")',
                        ".stroke(.wbOrange", ".variant(.workbench)"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"amiga-running": "Notepad", "amiga-paint": "Deluxe Paint", "amiga-basic": "AmigaBASIC"}

    def test_system_examples(self):  # C9, C11, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "amiga" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["amiga"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Amiga Workbench 1.3: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="amiga", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_paint_only_the_four_pens(self):  # C3, C11: blue, white, black and orange, by token
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"wbBlue", "wbWhite", "wbBlack", "wbOrange"})

    def test_disks_line_up_down_the_right_edge(self):  # C4: disks left unpositioned on the screens with icons
        for pid in ("amiga-desktop", "amiga-running"):
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            for line in src.splitlines():
                if line.startswith("  DiskIcon(") or line.startswith("  RamDiskIcon("):
                    self.assertNotIn(".position(", line, pid)
            res = render(src, RenderOptions(pack="amiga", device="desktop", chrome="none"))
            self.assertEqual(res.html.count('data-el="DiskIcon"'), 2, pid)
            self.assertEqual(res.html.count('data-el="RamDiskIcon"'), 1, pid)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "amiga.md").read_text(encoding="utf-8")
        for pid in ("amiga-desktop", "amiga-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)

    # ---------- faithful system examples (#115): R-PACK-019 C6, C12, C13; R-PACK-008.C10, C11; R-PACK-031 ----------

    #: C12, R-PACK-031.C1: the four Workbench pens and the red of the Kickstart alert's own screen (C7).
    PERIOD_PALETTE = {"#0055aa", "#ffffff", "#000000", "#ff8800", "#ff0000"}
    NOTICE = "Amiga and the Amiga logo are trademarks of Amiga Corporation."
    #: C12: core icon → the pack's own icon.
    PERIOD_ICONS = {"archivebox": "disk", "externaldrive": "disk", "cube": "ramdisk", "memorychip": "ramdisk",
                    "folder": "drawer", "app": "tool", "doc": "project", "trash": "trashcan", "clock": "clock",
                    "doc.text": "notepad", "number": "calculator", "terminal": "shell", "gear": "prefs",
                    "printer": "printer", "checkmark": "check", "command": "amigaKey"}
    #: C13: the pack's own icons.
    OWN_GLYPHS = ("amigaKey", "disk", "ramdisk", "drawer", "tool", "project", "trashcan", "clock", "notepad",
                  "calculator", "shell", "prefs", "printer", "check")
    #: C13: the icon each Workbench icon element draws by default.
    ICON_DEFAULTS = {"DiskIcon": "disk", "RamDiskIcon": "ramdisk", "DrawerIcon": "drawer", "ToolIcon": "tool",
                     "ProjectIcon": "project", "TrashcanIcon": "trashcan"}
    #: C13: the Workbench tools on the desktop and the running screen, each with its own icon.
    TOOL_ICONS = {"Clock": "clock", "Notepad": "notepad", "Calculator": "calculator", "Shell": "shell",
                  "PrintFiles": "printer"}

    def test_period(self):  # C12, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PERIOD_PALETTE)
        self.assertEqual(len(period["palette"]), 5)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        self.assertEqual(period["icons"], self.PERIOD_ICONS)
        # a search field's magnifier is not mapped, so a search field shows none (R-PACK-031.C5)
        self.assertNotIn("magnifyingglass", period["icons"])
        self.assertEqual(tuple(self.pack["glyphs"]), self.OWN_GLYPHS)
        # the glyphs replace the former icon aliases
        self.assertNotIn("icons", self.pack)

    def test_glyphs_are_drawn_in_the_pens(self):  # C13: 16 x 16 drawings filled only with the four pens
        for name, body in self.pack["glyphs"].items():
            with self.subTest(glyph=name):
                self.assertTrue(body.startswith("<path"), name)
                fills = set(re.findall(r'fill="(#[0-9a-f]{6})"', body))
                self.assertLessEqual(fills, {"#0055aa", "#ffffff", "#000000", "#ff8800"}, name)
                self.assertNotRegex(body, r"<image|href=|url\(")

    def test_tokens_are_period_colours(self):  # C12, R-PACK-031.C4
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for v in tokens.values() if isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PERIOD_PALETTE, mode)
            for key, v in tokens.items():
                self.assertNotRegex(str(v), r"#[0-9a-fA-F]{3}\b|rgb\(", f"{mode} {key}")
        # every colour token base sets is set by the pack, so none of base's shows through (dark included)
        base = _pack_json("base")["tokens"]
        for mode in ("light", "dark"):
            for key, value in base[mode].items():
                if re.search(r"#[0-9a-fA-F]{3,8}\b|rgba?\(", str(value)) and key not in ("scrim", "shadow-1"):
                    with self.subTest(mode=mode, token=key):
                        self.assertIn(key, self.pack["tokens"][mode])
        css = (SHARED / "packs" / "amiga" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)
        self.assertNotIn("data-appearance", css)

    def test_amiga_key_and_trademarks(self):  # C6, R-PACK-008.C11, ADR-16.D1: the real Amiga key glyph
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        res = render('Image(systemName: "command")', RenderOptions(pack="amiga", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="amiga:amigaKey"', res.html)
        css = (SHARED / "packs" / "amiga" / "pack.css").read_text(encoding="utf-8")
        self.assertNotIn("neutral", css)
        self.assertNotIn('content: "A"', css)
        self.assertRegex(css, r'--mkd-amiga-key: url\("data:image/svg\+xml')
        self.assertRegex(css, r'\.mkd-menuitem__shortcut::before \{[^}]*background: currentColor[^}]*mask: var\(--mkd-amiga-key\)')
        self.assertNotIn("neutral", self.pack["elements"]["MenuItem"]["doc"])

    def test_icons_draw_the_own_glyphs(self):  # C13, R-PACK-031.C2
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["defaults"]["icon"] for k in self.ICON_DEFAULTS}, self.ICON_DEFAULTS)
        for name, glyph in self.ICON_DEFAULTS.items():
            with self.subTest(element=name):
                res = render(f'{name}("X")', RenderOptions(pack="amiga", device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertIn(f'data-icon="amiga:{glyph}"', res.html)
        for pid in ("amiga-desktop", "amiga-running"):
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            for tool, glyph in self.TOOL_ICONS.items():
                if f'ToolIcon("{tool}"' in src:
                    self.assertIn(f'ToolIcon("{tool}", icon: "{glyph}")', src, pid)
            res = render(src, RenderOptions(pack="amiga", device="desktop", chrome="none"))
            self.assertNotIn("mkd-icon--text", res.html, pid)
            self.assertNotRegex(res.html, r'data-icon="(?!amiga:)', pid)
        # the CSS drawings of #66 are gone: the icons are the glyphs
        css = (SHARED / "packs" / "amiga" / "pack.css").read_text(encoding="utf-8")
        self.assertNotRegex(css, r'\[data-kind="(disk|ramdisk|drawer|tool|project|trashcan)"\] \.mkd-label__icon::(before|after)')

    def test_calculator_keys(self):  # C11: the Calculator's keys, CE, the backspace and the divide key too
        src = (SHARED / "patterns" / "amiga-running.mockitdown").read_text(encoding="utf-8")
        for key in ("CA", "CE", "←", "÷", "*", "-", "+", "=", "."):
            self.assertIn(f'BoolGadget("{key}")', src, key)

    def test_one_active_window(self):  # C5, C11: one window is active on the desktop and the running screen
        for pid in ("amiga-desktop", "amiga-running", "amiga-basic"):
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            res = render(src, RenderOptions(pack="amiga", device="desktop", chrome="none"))
            cards = re.findall(r'<div class="mkd-card"[^>]*data-el="(?:Window|Shell|Clock)"[^>]*>', res.html)
            active = [c for c in cards if 'data-state="inactive"' not in c]
            self.assertEqual(len(active), 1, pid)

    def test_no_shared_example_is_left_out(self):  # C12: every shared example is drawn in the Workbench's forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("amiga", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("amiga"), (None, f"{entry['id']}-compact.mockitdown"))


if __name__ == "__main__":
    unittest.main()
