"""The retro packs, one test class per pack, as their requirements' TC-1 step 1 names (R-PACK-019 …).

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry

SHARED = ROOT.parent / "shared"


def _pack_json(pid: str) -> dict:
    return json.loads((SHARED / "packs" / pid / "pack.json").read_text(encoding="utf-8"))


def _patterns_for(pid: str) -> list[dict]:
    index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))
    return [p for p in index["patterns"] if p.get("packs") == [pid]]


class RetroPackChecks:
    """The checks every retro pack's TC-1 shares: declared samples, the gallery example and its conformance
    case. A test class mixes it in with ``unittest.TestCase`` and sets the class attributes below."""

    PACK = ""
    #: Elements that must declare a sample starting with a call of themselves.
    SAMPLED: tuple[str, ...] = ()
    #: Texts the gallery example must contain.
    EXAMPLE_NEEDLES: tuple[str, ...] = ()

    def test_samples_declared(self):
        elements = _pack_json(self.PACK)["elements"]
        for name in self.SAMPLED:
            self.assertIn("sample", elements[name], name)
            self.assertTrue(elements[name]["sample"].startswith(name + "("), name)

    def test_samples_render_clean(self):
        for name, el in _pack_json(self.PACK)["elements"].items():
            if "sample" not in el:
                continue
            with self.subTest(element=name):
                res = render(el["sample"], RenderOptions(pack=self.PACK, device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])

    def test_gallery_example(self):
        examples = _patterns_for(self.PACK)
        self.assertTrue(examples, f"no gallery example with packs: [{self.PACK}]")
        example = examples[0]
        src = (SHARED / "patterns" / example["file"]).read_text(encoding="utf-8")
        for needle in self.EXAMPLE_NEEDLES:
            self.assertIn(needle, src)
        for appearance in ("light", "dark"):
            res = render(src, RenderOptions(pack=self.PACK, device=example.get("device"), chrome=example.get("chrome"),
                                            appearance=appearance))
            self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_conformance_case(self):
        name = f"{self.PACK}-screen"
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == name for c in index["cases"]), f"no case {name}")
        example = _patterns_for(self.PACK)[0]
        options = json.loads((SHARED / "conformance" / f"{name}.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": self.PACK, **{k: example[k] for k in ("device", "chrome") if k in example}})
        body = (SHARED / "patterns" / example["file"]).read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / f"{name}.mockitdown").read_text(encoding="utf-8"))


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
                    self.assertNotIn("amiga", entry.get("variants", {}))


class XeroxStarPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C14, C15) for the Xerox Star 8010 (1981), which has no requirement of its own."""

    PACK = "xerox-star"
    EXAMPLE_NEEDLES = ("MessageLine", "Desktop", 'StarWindow("Projects")', 'WindowCommand("Close")', "FolderList",
                       "FolderEntry(", "ScrollBar(", 'icon: "OutBasket"', 'icon: "InBasket"', 'icon: "Printer"',
                       'icon: "Folder"', 'icon: "Document"', ".disabled()", ".selected()")
    #: C15: the 1-bit screen, black and white in both appearances (dark inverts it).
    PALETTE = {"#000000", "#ffffff"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("xerox-star")

    def test_screen_size(self):  # C14: the 8010's 1024 x 808 display
        self.assertEqual(self.pack["sizes"]["desktop"], [1024, 808])

    def test_period(self):  # C15, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "document"), ("folder", "folder"), ("printer", "printer"), ("tray", "inbasket"),
                          ("tray.full", "outbasket"), ("archivebox", "filedrawer"), ("book", "directory"),
                          ("number", "calculator"), ("square.grid.3x3", "recordfile"), ("envelope", "mail"),
                          ("person", "user"), ("checkmark", "check")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_tokens_are_black_and_white(self):  # C15: no grey the 1-bit screen could not show
        # the chart series keep their greys: the stylesheet draws charts through the dither (R-PACK-031.C4)
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for k, v in tokens.items()
                       if not k.startswith("chart-") and isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
        css = (SHARED / "packs" / "xerox-star" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_no_logo_and_no_trademarks(self):  # C14, R-PACK-008.C11: the Star showed no logo on its screen
        self.assertNotIn("trademarks", self.pack)
        self.assertFalse([g for g in self.pack.get("glyphs", {}) if "logo" in g])

    def test_desktop_icons_draw_the_own_pictograms(self):  # C15, R-PACK-031.C2
        for name, glyph in (("Document", "document"), ("Folder", "folder"), ("Printer", "printer"),
                            ("InBasket", "inbasket"), ("OutBasket", "outbasket"), ("FileDrawer", "filedrawer"),
                            ("Record", "recordfile")):
            with self.subTest(icon=name):
                res = render(f'DesktopIcon("Name", icon: "{name}")', RenderOptions(pack="xerox-star", device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertIn(f'data-icon="xerox-star:{glyph}"', res.html)

    def test_retro_group_place(self):  # R-PACK-008.C9: after nls, before lisa
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("nls") + 1], "xerox-star")
        self.assertEqual(retro[retro.index("xerox-star") + 1], "lisa")

    #: C14, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("xerox-star-desktop", "xerox-star-running", "xerox-star-records")
    #: What each example must show (C14).
    NEEDLES = {
        "xerox-star-desktop": EXAMPLE_NEEDLES + ('icon: "FileDrawer"', 'icon: "Record"', 'DesktopIcon("Projects", '
                                                 'icon: "Folder").disabled()'),
        "xerox-star-running": ('StarWindow("Q3 Report")', "DocumentPage", "Heading(", "Paragraph(", 'Frame("',
                               "BarChart(", 'PropertySheet("Paragraph Properties")', "ChoiceButtons(", "FieldBox(",
                               'StarWindow("Customers")', "Table(", 'WindowCommand("Show Properties")',
                               'DesktopIcon("Q3 Report", icon: "Document").disabled()',
                               'DesktopIcon("Customers", icon: "Record").disabled()'),
        "xerox-star-records": ('StarWindow("Customers")', "Table(", 'OptionSheet("', "OnOffBox(", "ChoiceButtons(",
                               "FieldBox(", 'DesktopIcon("Customers", icon: "Record").disabled()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"xerox-star-running": "document editor", "xerox-star-records": "records processing"}

    def test_system_examples(self):  # C14, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "xerox-star" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["xerox-star"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Xerox Star: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="xerox-star", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_black_and_white(self):  # C14, C15
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white"})

    def test_no_waste_basket(self):  # C14: the original Star desktop had none
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            code = "\n".join(line for line in src.lower().splitlines() if not line.lstrip().startswith("//"))
            self.assertNotIn("trash", code, pid)
            self.assertNotIn("waste", code, pid)

    def test_no_shared_example_is_left_out(self):  # C15: every shared example is drawn in the Star's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("xerox-star", entry.get("omit", []))
                    self.assertNotIn("xerox-star", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "xerox-star.md").read_text(encoding="utf-8")
        for pid in ("xerox-star-desktop", "xerox-star-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class LisaPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C16, C17) for the Apple Lisa and its Office System 1.0 (1983), which has no
    requirement of its own."""

    PACK = "lisa"
    EXAMPLE_NEEDLES = ('Menu("File/Print")', 'Menu("Edit")', 'Menu("View", open: true)',
                       'MenuItem("Pictorial", checked: true)', 'Menu("Disk")', "Desktop", 'FolderWindow("Profile"',
                       "blocks free", 'DesktopIcon("Profile", kind: .profile).state(.open)',
                       'DesktopIcon("Wastebasket", kind: .trash)', 'DesktopIcon("Clipboard", kind: .clipboard)',
                       'DesktopIcon("Preferences", kind: .preferences)', "kind: .floppy",
                       'DesktopIcon("Clock", kind: .clock)', 'DesktopIcon("Calculator", kind: .calculator)',
                       'StationeryPad("LisaWrite Paper")', 'StationeryPad("LisaCalc Paper")',
                       'StationeryPad("LisaDraw Paper")')
    #: C17: the 1-bit screen, black and white in both appearances (dark inverts it).
    PALETTE = {"#000000", "#ffffff"}
    NOTICE = ("Apple, the Apple logo, Lisa, LisaWrite, LisaCalc, LisaDraw, LisaGraph, LisaList, LisaProject and "
              "ProFile are trademarks of Apple Inc.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("lisa")

    def test_screen_size(self):  # C16: the Lisa's 720 x 364 screen
        self.assertEqual(self.pack["sizes"]["desktop"], [720, 364])

    def test_period(self):  # C17, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "document"), ("doc.text", "document"), ("folder", "folder"),
                          ("printer", "printer"), ("trash", "wastebasket"), ("doc.on.doc", "clipboard"),
                          ("clock", "clock"), ("gear", "preferences"), ("number", "calculator"),
                          ("checkmark", "check"), ("apple.logo", "appleLogo")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_tokens_are_black_and_white(self):  # C17: no grey the 1-bit screen could not show
        # the chart series keep their greys: the stylesheet draws charts through the dither (R-PACK-031.C4)
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for k, v in tokens.items()
                       if not k.startswith("chart-") and isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
        css = (SHARED / "packs" / "lisa" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_apple_logo_and_trademarks(self):  # C16, R-PACK-008.C11, ADR-16.D1: the Apple key the Lisa drew
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("appleLogo", self.pack["glyphs"])
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="lisa", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="lisa:appleLogo"', res.html)
        # a menu command's shortcut is drawn after the Apple key, from SVG in the pack's own stylesheet
        css = (SHARED / "packs" / "lisa" / "pack.css").read_text(encoding="utf-8")
        self.assertRegex(css, r"\.mkd-menuitem__shortcut::before \{[^}]*mask: url\(\"data:image/svg\+xml")
        self.assertIn('MenuItem("Duplicate", shortcut: "D")', self.pack["elements"]["MenuItem"]["sample"])

    def test_clock_icon_kind(self):  # C16: the Clock stands in the Profile's window
        self.assertIn("clock", self.pack["elements"]["DesktopIcon"]["variants"])

    def test_retro_group_place(self):  # R-PACK-008.C9: after xerox-star, before mac-classic
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("lisa") - 1], "xerox-star")
        self.assertEqual(retro[retro.index("lisa") + 1], "mac-classic")

    #: C16, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("lisa-desktop", "lisa-running", "lisa-draw")
    #: The icons along the bottom of every example's desktop (C16).
    DESK = ('DesktopIcon("Wastebasket", kind: .trash)', 'DesktopIcon("Preferences", kind: .preferences)',
            'DesktopIcon("Clipboard", kind: .clipboard)', 'DesktopIcon("Profile", kind: .profile)', "kind: .floppy")
    #: What each example must show (C16).
    NEEDLES = {
        "lisa-desktop": EXAMPLE_NEEDLES,
        "lisa-running": DESK + ('Menu("File/Print")', 'Menu("Edit")', 'Menu("Search")', 'Menu("Type Style")',
                                'Menu("Format")', 'Menu("Page Layout")', 'DocumentWindow("Sales Memo")',
                                'DocumentWindow("Sales Forecast")', ".state(.inactive)", "Worksheet(",
                                'Image(systemName: "apple.logo")', 'Text("G Cells:', 'Text("M Formula:',
                                'DesktopIcon("Sales Memo", kind: .document).state(.open)',
                                'DesktopIcon("Sales Forecast", kind: .document).state(.open)'),
        "lisa-draw": DESK + ('Menu("Arrangement")', 'Menu("Lines")', 'Menu("Shades")', 'Menu("Edit", open: true)',
                             'MenuItem("Duplicate", shortcut: "D")', 'DocumentWindow("Office Plan")', "DrawPalette",
                             "Tool(.select).selected()", "Tool(.text)", "Tool(.line)", "Tool(.rect)",
                             "Tool(.roundRect)", "Tool(.oval)", "Tool(.arc)", "Tool(.freehand)", "Tool(.polygon)",
                             "DrawCanvas(grid: .dots)", 'DesktopIcon("Office Plan", kind: .document).state(.open)'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"lisa-running": ("LisaWrite", "LisaCalc"), "lisa-draw": ("LisaDraw",)}

    def test_system_examples(self):  # C16, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "lisa" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["lisa"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Lisa Office System: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="lisa", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_black_and_white(self):  # C16, C17
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "primary", "background"})

    def test_no_apple_menu(self):  # C16: the Lisa's menu bar had no Apple menu, unlike the Macintosh's
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            self.assertNotIn("AppleMenu", src, pid)

    def test_apple_logo_in_lisacalc(self):  # C16: LisaCalc's status panel shows the Apple key before G and M
        res = render((SHARED / "patterns" / "lisa-running.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="lisa", device="desktop", chrome="none"))
        self.assertEqual(res.html.count('data-icon="lisa:appleLogo"'), 2)

    def test_no_shared_example_is_left_out(self):  # C17: every shared example is drawn in the Lisa's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("lisa", entry.get("omit", []))
                    self.assertNotIn("lisa", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "lisa.md").read_text(encoding="utf-8")
        for pid in ("lisa-desktop", "lisa-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)



class MacClassicPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C18, C19) for the black-and-white Macintosh, System 1 to System 6, which has no
    requirement of its own."""

    PACK = "mac-classic"
    EXAMPLE_NEEDLES = ("AppleMenu(open: true)", 'MenuItem("About the Finder…")', 'MenuItem("Alarm Clock")',
                       'MenuItem("Calculator")', 'MenuItem("Control Panel")', 'MenuItem("Scrapbook")',
                       'Menu("File")', 'Menu("Edit")', 'Menu("View")', 'Menu("Special")', "Desktop",
                       'FinderWindow("Hard Disk"', "K available", 'FinderIcon("System Folder", kind: .system)',
                       'FinderIcon("MacWrite", kind: .application)', 'FinderIcon("MacPaint", kind: .application)',
                       'FinderIcon("HyperCard", kind: .application)', 'FinderIcon("Home", kind: .stack)',
                       'DesktopIcon("Hard Disk", kind: .disk).state(.open)', "kind: .floppy",
                       'DesktopIcon("Trash", kind: .trash)')
    #: C19: the 1-bit screen, black and white in both appearances (dark inverts it).
    PALETTE = {"#000000", "#ffffff"}
    NOTICE = "Apple, the Apple logo, Macintosh, Finder, MacPaint, MacWrite and HyperCard are trademarks of Apple Inc."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("mac-classic")

    def test_screen_size(self):  # C18: the compact Macintosh's 512 x 342 screen
        self.assertEqual(self.pack["sizes"]["desktop"], [512, 342])

    def test_period(self):  # C19, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "document"), ("doc.text", "document"), ("folder", "folder"),
                          ("printer", "printer"), ("trash", "trash"), ("archivebox", "disk"),
                          ("clock", "clock"), ("number", "calculator"), ("checkmark", "check"),
                          ("apple.logo", "appleLogo")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_tokens_are_black_and_white(self):  # C19: no grey or colour the 1-bit screen could not show
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for k, v in tokens.items()
                       if not k.startswith("chart-") and isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
            # the dark screen keeps the 50 % dither desktop, never base's
            self.assertIn("repeating-conic-gradient", tokens["desktop"], mode)
        css = (SHARED / "packs" / "mac-classic" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_apple_logo_and_trademarks(self):  # C18, R-PACK-008.C11, ADR-16.D1: the Apple menu's real logo
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("appleLogo", self.pack["glyphs"])
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="mac-classic", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="mac-classic:appleLogo"', res.html)
        # the Apple menu's title is the Apple logo, masked from SVG in the pack's own stylesheet
        css = (SHARED / "packs" / "mac-classic" / "pack.css").read_text(encoding="utf-8")
        self.assertRegex(css, r'\.mkd-menu\[data-el="AppleMenu"\] > \.mkd-menu__trigger \.mkd-button__label \{[^}]*'
                              r'mask: url\("data:image/svg\+xml')
        self.assertNotIn("neutral", self.pack["elements"]["AppleMenu"]["doc"])

    def test_retro_group_place(self):  # R-PACK-008.C9: after lisa, before gem
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("mac-classic") - 1], "lisa")
        self.assertEqual(retro[retro.index("mac-classic") + 1], "gem")

    #: C18, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("mac-classic-desktop", "mac-classic-running", "mac-classic-paint", "mac-classic-hypercard")
    #: The disks and the Trash down the right of the Finder's desktop (C18).
    DESK = ('DesktopIcon("Hard Disk", kind: .disk)', 'DesktopIcon("Trash", kind: .trash)')
    #: What each example must show (C18).
    NEEDLES = {
        "mac-classic-desktop": EXAMPLE_NEEDLES,
        "mac-classic-running": DESK + ("AppleMenu()", 'Menu("File")', 'Menu("Edit")', 'Menu("Search")',
                                       'Menu("Format")', 'Menu("Font")', 'Menu("Style")',
                                       'DocumentWindow("Letter to Ana"', "Ruler()", 'NoGrowWindow("Harbour")',
                                       ".state(.inactive)", "PaintCanvas", "MultiFinderIcon"),
        "mac-classic-paint": ("AppleMenu()", 'Menu("File")', 'Menu("Edit")', 'Menu("Goodies")', 'Menu("Font")',
                              'Menu("FontSize")', 'Menu("Style")', 'NoGrowWindow("Harbour")', "ToolPalette",
                              "Tool(.select)", "Tool(.lasso)", "Tool(.hand)", "Tool(.text)", "Tool(.bucket)",
                              "Tool(.spray)", "Tool(.brush)", "Tool(.pencil).selected()", "Tool(.line)",
                              "Tool(.eraser)", "Tool(.rect)", "Tool(.oval)", "Tool(.freehand)", "Tool(.polygon)",
                              "LineWidths()", "PatternPalette(", "PaintCanvas"),
        "mac-classic-hypercard": ("AppleMenu()", 'Menu("File")', 'Menu("Edit")', 'Menu("Go")', "HyperCard",
                                  'Text("Home")', "StackIcon(", "CardArrow(.left)",
                                  "CardArrow(.right)"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"mac-classic-running": ("MacWrite", "MacPaint"), "mac-classic-paint": ("MacPaint",),
                    "mac-classic-hypercard": ("HyperCard",)}

    def test_system_examples(self):  # C18, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "mac-classic" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["mac-classic"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Macintosh System 6: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="mac-classic", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_black_and_white(self):  # C18, C19
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "primary", "background"})

    def test_apple_menu_first(self):  # C18: every Macintosh menu bar starts with the Apple menu
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertRegex(src, r"MenuBar \{\s*AppleMenu\(")

    def test_new_elements(self):  # C18: the parts the mimics need
        elements = self.pack["elements"]
        self.assertEqual(elements["Ruler"]["role"], "divider")
        self.assertEqual(elements["MultiFinderIcon"]["role"], "label")
        self.assertIn("stack", elements["DesktopIcon"]["variants"])
        self.assertEqual(elements["StackIcon"]["defaults"]["kind"], "stack")
        self.assertEqual(elements["CardArrow"]["role"], "button")
        for name in ("Ruler", "MultiFinderIcon", "StackIcon", "CardArrow"):
            self.assertIn("sample", elements[name], name)

    def test_no_shared_example_is_left_out(self):  # C19: every shared example is drawn in the Mac's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("mac-classic", entry.get("omit", []))
                    self.assertNotIn("mac-classic", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "mac-classic.md").read_text(encoding="utf-8")
        for pid in ("mac-classic-desktop", "mac-classic-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)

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
        allowed = {"#000000", "#555555", "#aaaaaa", "#ffffff"}
        colours = {v.lower() for v in self.dark.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, allowed)

    def test_elements_kept(self):  # C8
        for name in ("MonthView", "CardStack", "IndexCard", "MenuBar", "VScrollBar", "IconArea", "Desktop",
                     "Window", "TiledArea", "TileColumn", "PopupMenu", "MenuItem", "IconicWindow"):
            self.assertIn(name, self.pack["elements"], name)
        self.assertEqual(len(self.pack["elements"]), 53)

    def test_stylesheet_parts(self):  # C4, C5, C6, C7
        css = (SHARED / "packs" / "win1" / "pack.css").read_text(encoding="utf-8")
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
                    self.assertNotIn("win1", entry.get("variants", {}))

    def test_shared_example_rules(self):  # C12
        css = (SHARED / "packs" / "win1" / "pack.css").read_text(encoding="utf-8")
        for needle in ('.mkd-navitem[data-selected="true"] > .mkd-navitem__row', ".mkd-schedule__event > *",
                       ".mkd-chart__area", ".mkd-stat__value"):
            self.assertIn(needle, css)

    def test_example_site_page_shows_both_desktops(self):  # C11, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "win1.md").read_text(encoding="utf-8")
        for pid in ("win1-desktop", "win1-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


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
        css = (SHARED / "packs" / "win2" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_no_logo_and_no_trademarks(self):  # C20, R-PACK-008.C11: Windows 2 showed no logo on its desktop
        self.assertNotIn("trademarks", self.pack)
        self.assertFalse([g for g in self.pack.get("glyphs", {}) if "logo" in g.lower()])

    def test_stylesheet_parts(self):  # C20: the dithered frames and scroll shafts, title boxes, arrow boxes
        css = (SHARED / "packs" / "win2" / "pack.css").read_text(encoding="utf-8")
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
                    self.assertNotIn("win2", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "win2.md").read_text(encoding="utf-8")
        for pid in ("win2-desktop", "win2-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class GemPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-022 TC-1: the GEM Desktop of the Atari ST (TOS 1.04) in medium resolution."""

    PACK = "gem"
    #: C8: the elements the pack must define.
    ELEMENTS = ("Desktop", "DriveIcon", "TrashIcon", "FolderIcon", "ProgramIcon", "FileIcon", "MenuBar", "MenuTitle",
                "MenuItem", "MenuSeparator", "Window", "InfoLine", "Alert", "Dialog", "ExitButton", "DefaultButton",
                "ItemSelector", "ControlPanel", "Slider", "DesktopInfo")
    SAMPLED = ("Desktop", "DriveIcon", "TrashIcon", "MenuBar", "MenuTitle", "Window", "Alert", "Dialog",  # C9
               "ItemSelector", "ControlPanel", "Slider", "DesktopInfo")
    EXAMPLE_NEEDLES = ("Desktop", "MenuBar", 'MenuTitle("Desk")', 'MenuTitle("File")', 'MenuTitle("View")',  # C4, C5, C9
                       'MenuTitle("Options")', 'DriveIcon("A")', 'DriveIcon("B")', "TrashIcon", "Window(", "InfoLine(",
                       "FolderIcon", "ProgramIcon", "FileIcon", ".inactive()")
    #: C3: the medium-resolution palette (light) and the monochrome high-resolution one (dark).
    LIGHT = {"#ffffff", "#00e000", "#e00000", "#000000"}
    DARK = {"#ffffff", "#000000"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("gem")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "gem")
        self.assertEqual(self.pack["name"], "Atari ST GEM")
        self.assertIn("GEM Desktop", self.pack["framework"])
        self.assertIn("Atari ST", self.pack["framework"])
        self.assertIn("medium resolution", self.pack["framework"])
        self.assertEqual(self.pack["version"], "TOS 1.04")
        self.assertEqual(self.pack["modules"], ["GEM", "AtariST", "TOS", "GEMDesktop"])
        self.assertTrue(PackRegistry().get("gem"))

    def test_device_sizes_and_chrome(self):  # C2: 640 x 200, each pixel 1 x 2 points
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 400])
        self.assertEqual(self.pack["chrome"]["desktop"], "none")

    def test_light_tokens(self):  # C3, C4, C5, C6
        expected = {"desktop": "#00e000", "bg": "#ffffff", "fg": "#000000", "menu-bg": "#ffffff", "menu-fg": "#000000",
                    "hilite-bg": "#000000", "hilite-fg": "#ffffff", "ink": "#000000", "paper": "#ffffff",
                    "danger": "#e00000", "color-red": "#e00000", "color-green": "#00e000"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.light.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.LIGHT)

    def test_dark_tokens_are_monochrome(self):  # C3: black on white windows over a grey dither desktop
        expected = {"bg": "#ffffff", "fg": "#000000", "desktop": "#000000", "desktop-dither": "#ffffff",
                    "menu-bg": "#ffffff", "ink": "#000000", "paper": "#ffffff"}
        self.assertEqual({k: self.dark.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.dark.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.DARK)

    def test_period(self):  # R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual({k: set(v) for k, v in period["palette"].items()}, {"light": self.LIGHT, "dark": self.DARK})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("trash", "trash"), ("folder", "folder"), ("doc", "document"), ("app", "program"),
                          ("exclamationmark.triangle", "exclamation"), ("questionmark.circle", "question"),
                          ("xmark.circle", "stop"), ("checkmark", "check")):
            self.assertEqual(period["icons"].get(core), own, core)

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("atari-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"], "Atari, the Atari logo and Atari ST are trademarks of Atari "
                                                  "Interactive, Inc.; GEM is a trademark of Digital Research, Inc.")
        res = render("DesktopInfo()", RenderOptions(pack="gem", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="gem:atari-logo"', res.html)
        self.assertIn("GEM, Graphics Environment Manager", res.html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        for name in self.ELEMENTS:
            self.assertIn(name, elements, name)
        roles = {"Desktop": "canvas", "DriveIcon": "label", "TrashIcon": "label", "FolderIcon": "label",
                 "ProgramIcon": "label", "FileIcon": "label", "MenuBar": "toolbar", "MenuTitle": "menu",
                 "MenuItem": "menuitem", "Window": "card", "InfoLine": "text", "Alert": "dialog", "Dialog": "dialog",
                 "ExitButton": "button", "DefaultButton": "button", "ItemSelector": "dialog", "ControlPanel": "card",
                 "Slider": "slider", "MenuSeparator": "divider", "DesktopInfo": "dialog"}
        self.assertEqual({k: elements[k]["role"] for k in roles}, roles)
        self.assertEqual(elements["DefaultButton"]["defaults"]["variant"], "default")

    def test_drive_and_trash_icons(self):  # C4
        res = render('DriveIcon("A")', RenderOptions(pack="gem", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-kind="A"', res.html)
        self.assertIn(">FLOPPY DISK<", res.html)
        self.assertIn('data-icon="gem:drive"', res.html)
        res = render("TrashIcon()", RenderOptions(pack="gem", device="fit"))
        self.assertIn(">TRASH<", res.html)
        self.assertIn('data-icon="gem:trash"', res.html)

    def test_info_line_and_alert(self):  # C6, C7
        res = render("InfoLine()", RenderOptions(pack="gem", device="fit"))
        self.assertIn("123456 bytes used in 12 items.", res.html)
        for icon in ("exclamation", "question", "stop"):
            res = render(f'Alert(message: "Delete?", icon: "{icon}", buttons: ["OK", "Cancel"], primary: "OK")',
                         RenderOptions(pack="gem", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], icon)
            self.assertIn(f'data-icon="gem:{icon}"', res.html)
            self.assertIn('data-variant="primary"', res.html)

    def test_item_selector(self):  # C7
        sample = self.pack["elements"]["ItemSelector"]["sample"]
        res = render(sample, RenderOptions(pack="gem", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        for needle in (">ITEM SELECTOR<", ">Directory:<", ">Selection:<", 'class="mkd-list', ">OK<", ">Cancel<"):
            self.assertIn(needle, res.html)

    def test_stylesheet_parts(self):  # C4, C5, C6, C7
        css = (SHARED / "packs" / "gem" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-desktop)", "var(--mkd-desktop-dither)", '[data-el="Desktop"]', '[data-el="DriveIcon"]',
                       '[data-el="TrashIcon"]', '[data-el="InfoLine"]', '[data-el="ItemSelector"]',
                       '[data-el="ControlPanel"]', '[data-state="inactive"]', ".mkd-menu__popup",
                       'data-variant="primary"', 'data-variant="default"', "attr(data-kind)"):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after mac-classic, before win1 (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("mac-classic") + 1], "gem")
        self.assertEqual(retro[retro.index("gem") + 1], "win1")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("gem-desktop", "gem-running", "gem-basic")
    #: What each example must show.
    NEEDLES = {
        "gem-desktop": ('Window("A:\\\\")', 'InfoLine("', 'FolderIcon("AUTO")', 'ProgramIcon("', 'FileIcon("',
                        'DriveIcon("A").selected()', "TrashIcon()"),
        "gem-running": ('MenuTitle("Block")', 'MenuTitle("Style")', 'Window("A:\\\\LETTER.DOC")', "ControlPanel(",
                        "Slider(", ".inactive()"),
        "gem-basic": ("ExitButton(", 'Text("PROCEDURE ', ".monospaced()"),
    }
    #: The application each mimic is in the style of, named in its title.
    MIMIC_TITLES = {"gem-running": "1st Word Plus", "gem-basic": "GFA BASIC"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "gem" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["gem"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("GEM (Atari ST): "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="gem", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_period_colours(self):  # R-PACK-031.C1: white, green, red and black only
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
            self.assertLessEqual(colours, self.LIGHT, pid)
            named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background)\(\.([a-z]+)", src))
            self.assertLessEqual(named, {"black", "white", "green", "red"}, pid)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "gem.md").read_text(encoding="utf-8")
        for pid in ("gem-desktop", "gem-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class GeosPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-023 TC-1: GEOS 64 2.0, the deskTop of the Commodore 64."""

    PACK = "geos"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"DeskTop": "canvas", "MenuBar": "toolbar", "MenuTitle": "menu", "MenuItem": "menuitem",
             "Notepad": "card", "NotepadPage": "hstack", "FileIcon": "label", "DriveIcon": "label",
             "PrinterIcon": "label", "WasteBasket": "label", "BorderArea": "hstack", "DialogBox": "dialog",
             "IconButton": "button", "TextField": "textfield", "Clock": "text", "GeoPaintToolbox": "vstack",
             "PatternPalette": "hstack", "AppScreen": "canvas", "DocumentTitle": "card", "DeskAccessory": "card",
             "GeosInfo": "dialog", "Ruler": "divider"}
    SAMPLED = ("DeskTop", "MenuBar", "MenuTitle", "Clock", "Notepad", "NotepadPage", "DriveIcon",  # C9
               "PrinterIcon", "WasteBasket", "BorderArea", "DialogBox", "IconButton", "TextField",
               "GeoPaintToolbox", "PatternPalette", "AppScreen", "DocumentTitle", "DeskAccessory", "GeosInfo")
    EXAMPLE_NEEDLES = ("DeskTop", "MenuBar", 'MenuTitle("geos")', 'MenuTitle("file")', 'MenuTitle("view")',  # C4, C5
                       'MenuTitle("disk")', 'MenuTitle("select")', 'MenuTitle("page")', 'MenuTitle("options")',
                       "Clock(", "Notepad(", "NotepadPage(", "FileIcon(", "DriveIcon(", "BorderArea",
                       "PrinterIcon(", "WasteBasket(")
    #: C3: black on white, the C64 light blue border (the same in both appearances).
    COLOURS = {"#000000", "#ffffff", "#7869c4"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("geos")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "geos")
        self.assertEqual(self.pack["name"], "GEOS (Commodore 64)")
        self.assertIn("GEOS 64 2.0", self.pack["framework"])
        self.assertIn("Commodore 64", self.pack["framework"])
        self.assertIn("deskTop", self.pack["framework"])
        self.assertEqual(self.pack["version"], "GEOS 64 2.0")
        self.assertEqual(self.pack["modules"], ["GEOS", "GEOS64", "deskTop"])
        self.assertTrue(PackRegistry().get("geos"))

    def test_device_sizes_and_chrome(self):  # C2: the 320 x 200 screen, each pixel two points square
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 400])
        self.assertEqual(self.pack["chrome"]["desktop"], "none")

    def test_light_tokens(self):  # C3
        expected = {"bg": "#ffffff", "fg": "#000000", "ink": "#000000", "paper": "#ffffff", "desktop": "#000000",
                    "desktop-dither": "#ffffff", "c64-border": "#7869c4", "hilite-bg": "#000000",
                    "hilite-fg": "#ffffff", "menu-bg": "#ffffff"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.light.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.COLOURS)

    def test_dark_tokens_invert_the_screen(self):  # C3: white on black
        expected = {"bg": "#000000", "fg": "#ffffff", "ink": "#ffffff", "paper": "#000000", "desktop": "#ffffff",
                    "desktop-dither": "#000000", "c64-border": "#7869c4", "hilite-bg": "#ffffff",
                    "hilite-fg": "#000000", "menu-bg": "#000000"}
        self.assertEqual({k: self.dark.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.dark.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.COLOURS)

    def test_period(self):  # R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual({k: set(v) for k, v in period["palette"].items()},
                         {"light": self.COLOURS, "dark": self.COLOURS})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("trash", "wastebasket"), ("doc", "document"), ("archivebox", "disk"),
                          ("printer", "printer"), ("chevron.left", "arrow-left"), ("checkmark", "check")):
            self.assertEqual(period["icons"].get(core), own, core)

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("commodore-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"], "Commodore, the Commodore logo and Commodore 64 are trademarks of "
                                                  "Commodore Corporation B.V.; GEOS is a trademark of Berkeley "
                                                  "Softworks.")
        res = render("GeosInfo()", RenderOptions(pack="geos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="geos:commodore-logo"', res.html)
        self.assertIn("GEOS 64 Version 2.0", res.html)
        self.assertIn("Berkeley Softworks", res.html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_desktop_icons(self):  # C4, C5
        res = render('DriveIcon("GEOS V2.0", kind: "A")', RenderOptions(pack="geos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-kind="A"', res.html)
        self.assertIn(">GEOS V2.0<", res.html)
        self.assertIn('data-icon="geos:disk"', res.html)
        for call, title, icon in (("PrinterIcon()", "Commodore", "printer"),
                                  ("WasteBasket()", "waste basket", "wastebasket")):
            res = render(call, RenderOptions(pack="geos", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], call)
            self.assertIn(f">{title}<", res.html)
            self.assertIn(f'data-icon="geos:{icon}"', res.html)

    def test_notepad(self):  # C5: the disk's name, the files and bytes, eight icons on a numbered page
        res = render(self.pack["elements"]["Notepad"]["sample"], RenderOptions(pack="geos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn(">GEOS V2.0<", res.html)
        self.assertIn("K bytes used", res.html)
        self.assertIn('data-el="NotepadPage" data-kind="1"', res.html)
        self.assertEqual(res.html.count('data-el="FileIcon"'), 8)

    def test_dialog_box(self):  # C6
        res = render(self.pack["elements"]["DialogBox"]["sample"], RenderOptions(pack="geos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-el="DialogBox"', res.html)
        for label in (">YES<", ">NO<"):
            self.assertIn(label, res.html)

    def test_stylesheet_parts(self):  # C2-C7
        css = (SHARED / "packs" / "geos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-c64-border)", "var(--mkd-desktop-dither)", '[data-el="DeskTop"]',
                       '[data-el="Notepad"]', '[data-el="NotepadPage"]', '[data-el="BorderArea"]',
                       '[data-el="DriveIcon"]', '[data-el="PrinterIcon"]', '[data-el="WasteBasket"]',
                       '[data-el="Clock"]', '[data-el="DialogBox"]', '[data-el="GeoPaintToolbox"]',
                       '[data-el="PatternPalette"]', ".mkd-menu__popup", "attr(data-kind)", "dotted"):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after win1, before win2 (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("win1") + 1], "geos")
        self.assertEqual(retro[retro.index("geos") + 1], "win2")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("geos-desktop", "geos-running", "geos-paint")
    #: What each example must show.
    NEEDLES = {
        "geos-desktop": ('Notepad("', 'NotepadPage("1")', 'icon: "geowrite"', 'icon: "geopaint"', 'icon: "geos-boot"',
                         ".selected()", "PrinterIcon(", "WasteBasket()", "Clock("),
        "geos-running": ("AppScreen", 'MenuTitle("edit")', 'MenuTitle("font")', 'MenuTitle("style")',
                         "DocumentTitle(", "Ruler()", 'DeskAccessory("Calculator")', "IconButton("),
        "geos-paint": ("AppScreen", "GeoPaintToolbox", 'icon: "tool-pencil"', "PatternPalette",
                       'icon: "pattern-grey"', "DocumentTitle(", "Rectangle()", "Ellipse()"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"geos-running": "geoWrite", "geos-paint": "geoPaint"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "geos" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["geos"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("GEOS (C64): "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="geos", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_desktop_has_up_to_eight_files_a_page(self):  # C5
        src = (SHARED / "patterns" / "geos-desktop.mockitdown").read_text(encoding="utf-8")
        self.assertEqual(src.count("FileIcon("), 8)

    def test_examples_name_only_period_colours(self):  # R-PACK-031.C1: black and white only on the screen
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
            self.assertLessEqual(colours, {"#000000", "#ffffff"}, pid)
            named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background)\(\.([a-z]+)", src))
            self.assertLessEqual(named, {"black", "white", "ink", "paper"}, pid)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "geos.md").read_text(encoding="utf-8")
        for pid in ("geos-desktop", "geos-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class RiscosPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-024 TC-1: the Acorn RISC OS 3.11 desktop in mode 20 (640 x 512, sixteen colours)."""

    PACK = "riscos"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Desktop": "canvas", "IconBar": "hstack", "IconBarIcon": "label", "DiscIcon": "label",
             "TaskManagerIcon": "label", "FilerWindow": "card", "FilerIcon": "label", "Window": "card",
             "Menu": "menu", "MenuItem": "menuitem", "SaveBox": "dialog", "Dialogue": "dialog", "ActionButton": "button",
             "DefaultActionButton": "button", "BumpIcon": "button", "OptionIcon": "radio", "CheckIcon": "checkbox",
             "WritableIcon": "textfield", "Slider": "slider", "TaskManager": "card", "ErrorBox": "dialog",
             "Toolbox": "vstack"}
    SAMPLED = ("Desktop", "IconBar", "IconBarIcon", "DiscIcon", "TaskManagerIcon", "FilerWindow", "FilerIcon",  # C9
               "Window", "Menu", "SaveBox", "Dialogue", "ActionButton", "DefaultActionButton", "BumpIcon",
               "OptionIcon", "CheckIcon", "WritableIcon", "Slider", "TaskManager", "ErrorBox", "Toolbox")
    EXAMPLE_NEEDLES = ("Desktop", "IconBar", 'DiscIcon(":0")', 'DiscIcon("HardDisc4"', "TaskManagerIcon()",  # C4, C5
                       "FilerWindow(", "FilerIcon(", ".selected()")
    #: C3, R-PACK-031: the sixteen Wimp colours of the RISC OS 3 desktop palette.
    WIMP = {"#ffffff", "#dddddd", "#bbbbbb", "#999999", "#777777", "#555555", "#333333", "#000000",
            "#004499", "#eeee00", "#00cc00", "#dd0000", "#eeeebb", "#558800", "#ffbb00", "#00bbff"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("riscos")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "riscos")
        self.assertEqual(self.pack["name"], "RISC OS 3")
        self.assertIn("RISC OS 3.11", self.pack["framework"])
        self.assertIn("Acorn", self.pack["framework"])
        self.assertEqual(self.pack["version"], "RISC OS 3.11")
        self.assertEqual(self.pack["modules"], ["RISCOS", "Acorn", "Archimedes", "Wimp"])
        self.assertTrue(PackRegistry().get("riscos"))

    def test_device_sizes_and_chrome(self):  # C2: mode 20, 640 x 512 pixels, one point each
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [640, 512], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [480, 300])
        self.assertEqual(self.pack["chrome"]["window"], "window")

    def test_light_tokens(self):  # C3: the Wimp colours of the desktop's parts
        expected = {"desktop": "#777777", "workarea": "#dddddd", "title-focus": "#eeeebb", "title-bg": "#bbbbbb",
                    "furniture": "#bbbbbb", "well": "#999999", "slider": "#dddddd", "iconbar": "#dddddd",
                    "ink": "#000000", "paper": "#ffffff", "menu-bg": "#ffffff", "menu-title-bg": "#bbbbbb",
                    "hilite-bg": "#000000", "hilite-fg": "#ffffff", "caret": "#dd0000", "option-on": "#00cc00",
                    "check-on": "#004499", "bump": "#00bbff"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.light.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.WIMP)

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: RISC OS 3 had one look
        self.assertEqual(self.dark, self.light)

    def test_period(self):  # R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.WIMP)
        self.assertEqual(len(period["palette"]), 16)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("doc", "file-text"), ("folder", "directory"), ("app", "application"),
                          ("archivebox", "harddisc"), ("printer", "printer"), ("pencil", "edit"), ("gear", "configure"),
                          ("info.circle", "help"), ("chevron.right", "arrow-right"), ("checkmark", "tick"),
                          ("minus", "arrow-left"), ("plus", "arrow-right")):
            self.assertEqual(period["icons"].get(core), own, core)

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("acorn-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"], "Acorn, the Acorn logo and Archimedes are trademarks of Acorn "
                                                  "Computers Ltd; RISC OS is a trademark of RISC OS Developments Ltd.")
        res = render("TaskManagerIcon()", RenderOptions(pack="riscos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="riscos:acorn-logo"', res.html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_icon_bar_icons(self):  # C4: discs at the left (kind device), applications at the right
        for call, title, icon in (('DiscIcon(":0")', ":0", "floppy"),
                                  ('DiscIcon("HardDisc4", icon: "harddisc")', "HardDisc4", "harddisc")):
            res = render(call, RenderOptions(pack="riscos", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], call)
            self.assertIn('data-kind="device"', res.html)
            self.assertIn(f">{title}<", res.html)
            self.assertIn(f'data-icon="riscos:{icon}"', res.html)
        res = render('IconBarIcon(icon: "edit")', RenderOptions(pack="riscos", device="fit"))
        self.assertNotIn('data-kind="device"', res.html)
        self.assertIn('data-icon="riscos:edit"', res.html)

    def test_save_box(self):  # C7: a file icon to drag, the name to write and OK
        res = render(self.pack["elements"]["SaveBox"]["sample"], RenderOptions(pack="riscos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-el="SaveBox"', res.html)
        self.assertIn(">Save as:<", res.html)
        self.assertIn('data-icon="riscos:file-text"', res.html)
        self.assertIn(">OK<", res.html)

    def test_menu(self):  # C6: a title bar, a separator, the arrow of a submenu and the tick
        res = render(self.pack["elements"]["Menu"]["sample"], RenderOptions(pack="riscos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-open="true"', res.html)
        self.assertIn('class="mkd-divider"', res.html)
        self.assertIn('data-icon="riscos:arrow-right"', res.html)
        self.assertIn('data-icon="riscos:tick"', res.html)
        self.assertIn('data-kind="submenu"', res.html)

    def test_stylesheet_parts(self):  # C2-C7
        css = (SHARED / "packs" / "riscos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-desktop)", "var(--mkd-title-focus)", "var(--mkd-well)", "var(--mkd-caret)",
                       '[data-el="IconBar"]', '[data-kind="device"]', '[data-el="FilerWindow"]',
                       '[data-state="focused"]', '[data-kind="submenu"]', ".mkd-menu__popup", ".mkd-radio__dot",
                       ".mkd-checkbox__box", '[data-variant="save"]', '[data-variant="default"]',
                       '[data-variant="bump"]', '[data-el="TaskManager"]'):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after nextstep, before win31 (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("nextstep") + 1], "riscos")
        self.assertEqual(retro[retro.index("riscos") + 1], "win31")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("riscos-desktop", "riscos-running", "riscos-draw")
    #: What each example must show.
    NEEDLES = {
        "riscos-desktop": ('FilerWindow("ADFS::HardDisc4.$")', 'FilerWindow("Resources:$.Apps")',
                           'FilerIcon("!Draw", icon: "draw")', 'FilerIcon("!Edit", icon: "edit")', ".selected()",
                           'DiscIcon(":0")', 'DiscIcon("HardDisc4", icon: "harddisc")', 'DiscIcon("Apps", icon: "apps")',
                           'IconBarIcon(icon: "palette")', "TaskManagerIcon()"),
        "riscos-running": ('Window("ADFS::HardDisc4.$.Letter', '.variant("document")', ".focused()",
                           'Menu("Edit", open: true)', ".submenu()", ".highlighted()", "TaskManager(",
                           'IconBarIcon(icon: "edit")', "TaskManagerIcon()"),
        "riscos-draw": ('Window("ADFS::HardDisc4.$.Plan', "Toolbox", 'icon: "tool-rect"', "Rectangle()", "Ellipse()",
                        "SaveBox(", 'IconBarIcon(icon: "draw")'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"riscos-running": "Edit", "riscos-draw": "Draw"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "riscos" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["riscos"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("RISC OS 3: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="riscos", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_icon_bar_ends_with_the_task_manager(self):  # C4: the Acorn icon last
        for pid in ("riscos-desktop", "riscos-running", "riscos-draw"):
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            bar = src[src.index("IconBar {"):]
            self.assertLess(bar.index("DiscIcon("), bar.index("IconBarIcon("), pid)
            self.assertGreater(bar.index("TaskManagerIcon()"), max(bar.rfind("IconBarIcon("), bar.rfind("DiscIcon(")),
                               pid)

    def test_examples_name_only_period_colours(self):  # R-PACK-031.C1: the sixteen Wimp colours
        names = {"black", "white", "gray", "red", "green", "blue", "yellow", "orange", "cyan", "ink", "paper"}
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
            self.assertLessEqual(colours, self.WIMP, pid)
            named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background)\(\.([a-z]+)", src))
            self.assertLessEqual(named, names, pid)
        for name in ("red", "green", "blue", "yellow", "orange", "cyan", "gray"):
            self.assertIn(self.light[f"color-{name}"].lower(), self.WIMP, name)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "riscos.md").read_text(encoding="utf-8")
        for pid in ("riscos-desktop", "riscos-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class BeosPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-025 TC-1: BeOS R5 (2000), the Tracker and the Deskbar on the blue desktop, in 32-bit colour."""

    PACK = "beos"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Desktop": "canvas", "Deskbar": "vstack", "DeskbarItem": "label", "BeMenu": "menu", "Window": "card",
             "TrackerWindow": "card", "DesktopIcon": "label", "BButton": "button", "BCheckBox": "checkbox",
             "BRadioButton": "radio", "BTextControl": "textfield", "BMenuField": "select", "BSlider": "slider",
             "BStatusBar": "progress", "BAlert": "dialog", "BTabView": "tabs", "BListView": "list",
             "BOutlineListView": "tree", "BScrollBar": "slider", "BColorControl": "hstack", "BBox": "card",
             "Workspaces": "card", "DeskbarTray": "hstack", "DeskbarClock": "text", "TrackerIcon": "label",
             "MenuBar": "toolbar", "MenuTitle": "button"}
    SAMPLED = ("Desktop", "Deskbar", "DeskbarItem", "BeMenu", "Window", "TrackerWindow", "DesktopIcon",  # C9
               "BButton", "BCheckBox", "BRadioButton", "BTextControl", "BMenuField", "BSlider", "BStatusBar",
               "BAlert", "BTabView", "BListView", "BOutlineListView", "BScrollBar", "BColorControl", "BBox",
               "Workspaces", "DeskbarTray", "TrackerIcon", "MenuBar")
    EXAMPLE_NEEDLES = ("Desktop", "Deskbar", "BeMenu()", "DeskbarClock(", 'DeskbarItem("Tracker"',  # C5
                       'TrackerWindow("home"', 'DesktopIcon("Trash", icon: "trash")', ".focused()")
    #: C3: the BeOS R5 default colours, written by hand.
    LIGHT = {"desktop": "#336698", "tab-focus": "#ffcb00", "tab-bg": "#e8e8e8", "panel": "#d8d8d8",
             "selection": "#b8b8b8", "bevel-light": "#ffffff", "mark": "#1b528c", "navigation": "#0000e5",
             "status-bar": "#3296ff", "menu-bg": "#dbdbdb", "menu-sel": "#989898", "be-blue": "#0000b5",
             "be-red": "#e70000"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("beos")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "beos")
        self.assertEqual(self.pack["name"], "BeOS R5")
        self.assertIn("BeOS R5", self.pack["framework"])
        self.assertIn("Tracker", self.pack["framework"])
        self.assertIn("Deskbar", self.pack["framework"])
        self.assertEqual(self.pack["version"], "BeOS R5")
        self.assertEqual(self.pack["modules"], ["BeOS", "BeAPI", "InterfaceKit", "Tracker"])
        self.assertTrue(PackRegistry().get("beos"))

    def test_device_sizes_and_chrome(self):  # C2: the 1024 x 768 screen, the window device a yellow tab
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [1024, 768], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [480, 300])
        self.assertEqual(self.pack["chrome"]["window"], "window")

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertIn("Swis721 BT", self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: BeOS R5 had one look
        self.assertEqual(self.dark, self.light)

    def test_period(self):  # R-PACK-031.C1, ADR-25: thousands of colours, photographs shown as they are
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in (("doc", "document"), ("folder", "folder"), ("app", "application"), ("archivebox", "volume"),
                          ("internaldrive", "volume"), ("trash", "trash"), ("globe", "netpositive"),
                          ("envelope", "mail"), ("gear", "preferences"), ("info.circle", "alert-info"),
                          ("exclamationmark.triangle", "alert-warning"), ("lightbulb", "alert-idea"),
                          ("xmark.octagon", "alert-stop"), ("person", "people"),
                          ("house", "home"), ("terminal", "terminal"), ("pencil", "styled-edit"),
                          ("chevron.right", "arrow-right"), ("chevron.down", "arrow-down"), ("checkmark", "check"),
                          ("minus", "arrow-left"), ("plus", "arrow-right")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: BeOS had no search field; a magnifier is not drawn
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("beos-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"], "Be, BeOS and the BeOS logo are trademarks of ACCESS Co., Ltd.")
        res = render("BeMenu()", RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="beos:beos-logo"', res.html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_window_tab_and_focus(self):  # C4: the tab holds the title; .focused() yellow
        res = render(self.pack["elements"]["Window"]["sample"], RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-state="focused"', res.html)
        self.assertIn('class="mkd-card__title">StyledEdit', res.html)

    def test_deskbar(self):  # C5: the Be menu on top, the tray with the clock, the running applications
        res = render(self.pack["elements"]["Deskbar"]["sample"], RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        html = res.html
        self.assertLess(html.index('data-el="BeMenu"'), html.index('data-el="DeskbarTray"'))
        self.assertLess(html.index('data-el="DeskbarTray"'), html.index('data-el="DeskbarItem"'))
        self.assertIn('data-el="DeskbarClock"', html)
        self.assertIn('data-icon="beos:tracker"', html)

    def test_be_menu(self):  # C5: the Be menu open: folders leading on, groups separated
        res = render(self.pack["elements"]["BeMenu"]["sample"], RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-open="true"', res.html)
        self.assertIn(">About BeOS<", res.html)
        self.assertIn('class="mkd-divider"', res.html)
        self.assertIn('data-kind="submenu"', res.html)
        self.assertIn('data-icon="beos:folder"', res.html)

    def test_tracker_window_list_view(self):  # C7: the columns Name, Size and Modified; the count
        res = render(self.pack["elements"]["TrackerWindow"]["sample"], RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        for head in ("Name", "Size", "Modified"):
            self.assertIn(f'<th class="mkd-table__head">{head}</th>', res.html)
        self.assertIn('class="mkd-card__subtitle">', res.html)

    def test_alert_icons(self):  # C7: the info, idea, warning and stop icons at the left
        for severity, icon in (("info", "alert-info"), ("idea", "alert-idea"), ("warning", "alert-warning"),
                               ("stop", "alert-stop")):
            src = f'BAlert("Message", icon: "{icon}", severity: "{severity}", inline: true)'
            res = render(src, RenderOptions(pack="beos", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], src)
            self.assertIn(f'data-icon="beos:{icon}"', res.html)
            self.assertIn(f'data-severity="{severity}"', res.html)

    def test_default_button(self):  # C6: the default button outlined
        res = render('BButton("OK").defaultButton()', RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-variant="default"', res.html)

    def test_stylesheet_parts(self):  # C3-C7
        css = (SHARED / "packs" / "beos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-desktop)", "var(--mkd-tab-focus)", "var(--mkd-tab-bg)", "var(--mkd-panel)",
                       "var(--mkd-mark)", "var(--mkd-selection)", '[data-el="Deskbar"]', '[data-el="BeMenu"]',
                       '[data-state="focused"]', '[data-el="TrackerWindow"]', '[data-variant="default"]',
                       '[data-variant="scrollbar"]', ".mkd-checkbox__box", ".mkd-radio__dot", ".mkd-tabs__tab",
                       ".mkd-dialog__icon", '[data-el="BColorControl"]', '[data-el="Workspaces"]',
                       '[data-variant="box"]', '[data-kind="submenu"]'):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after win95, before macos9 (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("win95") + 1], "beos")
        self.assertEqual(retro[retro.index("beos") + 1], "macos9")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("beos-desktop", "beos-running", "beos-mediaplayer")
    #: What each example must show.
    NEEDLES = {
        "beos-desktop": ('DesktopIcon("Personal Edition", icon: "volume")', 'DesktopIcon("home", icon: "home")',
                         'DesktopIcon("Trash", icon: "trash")', 'TrackerWindow("home"', 'TrackerWindow("Applications"',
                         'TableColumn("Name")', 'TableColumn("Size")', 'TableColumn("Modified")', "TrackerIcon(",
                         "BeMenu()", "DeskbarClock(", 'DeskbarItem("Tracker", icon: "tracker")'),
        "beos-running": ('Window("BeNews', 'Window("To do', "BeMenu(open: true)", ".submenu()",
                         'DeskbarItem("NetPositive", icon: "netpositive")',
                         'DeskbarItem("StyledEdit", icon: "styled-edit")', ".focused()"),
        "beos-mediaplayer": ('Window("waves.mpg"', 'Window("Pulse"', "BStatusBar(", "BSlider(",
                             'DeskbarItem("MediaPlayer", icon: "mediaplayer")'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"beos-running": "NetPositive", "beos-mediaplayer": "MediaPlayer"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "beos" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["beos"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("BeOS R5: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="beos", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_deskbar_lists_the_running_applications(self):  # C5: Tracker first, after the Be menu and the tray
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            bar = src[src.index("Deskbar {"):]
            self.assertLess(bar.index("BeMenu("), bar.index("DeskbarTray"), pid)
            self.assertLess(bar.index("DeskbarTray"), bar.index('DeskbarItem("Tracker"'), pid)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "beos.md").read_text(encoding="utf-8")
        for pid in ("beos-desktop", "beos-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class NewtonPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-026 TC-1: Newton OS 2.1 on the MessagePad 2000/2100 (1997), the greyscale 320 x 480 screen."""

    PACK = "newton"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"MessagePad": "canvas", "Notepad": "vstack", "Note": "vstack", "NoteRule": "text", "Ink": "text",
             "ButtonBar": "hstack", "ButtonBarItem": "label", "KeyboardButton": "label", "ButtonBarClock": "text",
             "ExtrasDrawer": "vstack", "AppIcon": "label", "FolderTab": "label", "Slip": "dialog",
             "CloseBox": "button", "Picker": "select", "TextButton": "button", "CheckBox": "checkbox",
             "RadioButton": "radio", "InputLine": "textfield", "Keyboard": "kbd", "StatusBar": "hstack",
             "DateHeader": "text", "NewtonInfo": "dialog"}
    SAMPLED = ("MessagePad", "Notepad", "Note", "NoteRule", "Ink", "ButtonBar", "ButtonBarItem",  # C9
               "ExtrasDrawer", "AppIcon", "FolderTab", "Slip", "CloseBox", "Picker", "TextButton", "CheckBox",
               "RadioButton", "InputLine", "Keyboard", "StatusBar", "DateHeader", "NewtonInfo")
    EXAMPLE_NEEDLES = ("MessagePad", "ExtrasDrawer", 'FolderTab("Unfiled Icons")', "ButtonBar",  # C4, C7
                       'ButtonBarItem("Names", icon: "names")', 'ButtonBarItem("Assist", icon: "assist")',
                       "KeyboardButton()", "ButtonBarClock(", 'AppIcon("Calculator", icon: "calculator")',
                       "StatusBar", "CloseBox()")
    #: C3: the MessagePad's grey-green LCD, and the backlit screen, written by hand.
    LIGHT = {"paper": "#c8ccbe", "ink": "#1a1a1a", "lcd-1": "#a5a89d", "lcd-2": "#82857c", "lcd-3": "#60615c",
             "lcd-4": "#3d3e3b", "case": "#1a1a1a", "bg": "#c8ccbe", "fg": "#1a1a1a"}
    DARK = {"paper": "#1f3a33", "ink": "#d8eee4", "lcd-1": "#445e56", "lcd-2": "#69827a", "lcd-3": "#8ea69d",
            "lcd-4": "#b3cac1", "case": "#1a1a1a", "bg": "#1f3a33", "fg": "#d8eee4"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("newton")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def render(self, src):
        res = render(src, RenderOptions(pack="newton", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "newton")
        self.assertEqual(self.pack["name"], "Apple Newton")
        self.assertIn("Newton OS 2.1", self.pack["framework"])
        self.assertIn("MessagePad 2000", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Newton OS 2.1")
        self.assertEqual(self.pack["modules"], ["Newton", "NewtonOS", "NewtonScript"])
        self.assertTrue(PackRegistry().get("newton"))

    def test_device_sizes_and_chrome(self):  # C2: the 320 x 480 screen, upright; the other forms on their side
        self.assertEqual(self.pack["device"], "phone")
        self.assertEqual(self.pack["sizes"]["phone"], [320, 480])
        for form in ("tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [480, 320], form)
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertIn("Espy Sans", self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_are_the_backlit_screen(self):  # C3
        self.assertEqual({k: self.dark.get(k, "").lower() for k in self.DARK}, self.DARK)

    def test_period(self):  # R-PACK-031.C1, ADR-25: the LCD's greys, its own icons, pictures dithered
        period = self.pack["period"]
        self.assertEqual(period["palette"], {
            "light": ["#1a1a1a", "#3d3e3b", "#60615c", "#82857c", "#a5a89d", "#c8ccbe"],
            "dark": ["#1a1a1a", "#1f3a33", "#445e56", "#69827a", "#8ea69d", "#b3cac1", "#d8eee4"]})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "note"), ("note.text", "note"), ("folder", "filing"), ("person", "names"),
                          ("calendar", "dates"), ("clock", "clock"), ("arrow.uturn.left", "undo"),
                          ("gear", "prefs"), ("envelope", "action"), ("tray", "inbox"), ("paperplane", "outbox"),
                          ("info.circle", "info"), ("questionmark.circle", "help"), ("keyboard", "keyboard"),
                          ("phone", "calls"), ("globe", "time-zones"), ("square.grid.2x2", "extras"),
                          ("number", "calculator"), ("checkmark", "check"), ("chevron.left", "arrow-left"),
                          ("chevron.right", "arrow-right"), ("chevron.up", "arrow-up"),
                          ("chevron.down", "arrow-down")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: a search field is a plain input line; Find is the button bar's
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("newton-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"],
                         "Apple, Newton, the Newton logo and MessagePad are trademarks of Apple Inc.")
        html = self.render("NewtonInfo()")
        self.assertIn('data-icon="newton:newton-logo"', html)
        self.assertIn(">Newton OS 2.1<", html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_button_bar(self):  # C4: six buttons, each an icon above its name, then the keyboard and the clock
        html = self.render(self.pack["elements"]["ButtonBar"]["sample"])
        names = re.findall(r'data-el="ButtonBarItem".*?class="mkd-label__title">([^<]*)<', html)
        self.assertEqual(names, ["Names", "Dates", "Extras", "Undo", "Find", "Assist"])
        for icon in ("names", "dates", "extras", "undo", "find", "assist", "keyboard"):
            self.assertIn(f'data-icon="newton:{icon}"', html)
        self.assertLess(html.rindex('data-el="ButtonBarItem"'), html.index('data-el="KeyboardButton"'))
        self.assertLess(html.index('data-el="KeyboardButton"'), html.index('data-el="ButtonBarClock"'))

    def test_notepad(self):  # C5: the folder tab, notes under a dated rule, typed text and ink
        html = self.render(self.pack["elements"]["Notepad"]["sample"])
        self.assertIn('class="mkd-label__title">Unfiled Notes<', html)
        self.assertIn('data-el="NoteRule">11/23<', html)
        self.assertIn('data-el="Ink"', html)
        self.assertLess(html.index('data-el="FolderTab"'), html.index('data-el="Note"'))
        self.assertLess(html.rindex('data-el="Note"'), html.index('data-el="StatusBar"'))

    def test_slip_and_close_box(self):  # C6
        html = self.render(self.pack["elements"]["Slip"]["sample"])
        self.assertIn('data-el="Slip"', html)
        self.assertIn('class="mkd-dialog__title">', html)
        html = self.render("CloseBox()")
        self.assertIn('data-variant="close"', html)

    def test_picker_opens_a_list(self):  # C6: the chosen item checked
        html = self.render(self.pack["elements"]["Picker"]["sample"])
        self.assertIn('class="mkd-select__popup"', html)
        self.assertIn('aria-selected="true"', html)

    def test_keyboard_keys(self):  # C8: the typewriter keyboard's keys
        html = self.render("Keyboard()")
        keys = re.findall(r'<kbd class="mkd-kbd__key">([^<]*)</kbd>', html)
        for key in ("q", "p", "a", "l", "z", "m", "return", "shift", "space", "del"):
            self.assertIn(key, keys)
        self.assertGreaterEqual(len(keys), 40)

    def test_stylesheet_parts(self):  # C3-C7
        css = (SHARED / "packs" / "newton" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-paper)", "var(--mkd-ink)", "var(--mkd-case)", '[data-el="ButtonBar"]',
                       '[data-el="ButtonBarItem"]', '[data-el="Notepad"]', '[data-el="NoteRule"]', '[data-el="Ink"]',
                       '[data-el="FolderTab"]', '[data-el="ExtrasDrawer"]', '[data-el="AppIcon"]',
                       '[data-variant="close"]', ".mkd-select__popup", ".mkd-checkbox__box", ".mkd-radio__dot",
                       '[data-el="InputLine"]', ".mkd-kbd__key", '[data-el="StatusBar"]', '[data-el="DateHeader"]'):
            self.assertIn(needle, css)

    def test_mobile_group_place(self):  # C1: after android (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Mobile")
        self.assertEqual(mobile[mobile.index("android") + 1], "newton")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("newton-desktop", "newton-running", "newton-dates")
    #: What each example must show.
    NEEDLES = {
        "newton-desktop": ("ExtrasDrawer", 'FolderTab("Unfiled Icons")', 'AppIcon("Names", icon: "names")',
                           'AppIcon("Dates", icon: "dates")', 'AppIcon("Notepad", icon: "note")',
                           'AppIcon("Prefs", icon: "prefs")', 'Icon("clock")', "CloseBox()", "ButtonBar"),
        "newton-running": ("Notepad", 'FolderTab("Unfiled Notes")', 'NoteRule("11/23")', "Ink(", "Keyboard()",
                           'TextButton("New")', 'Picker("Show"', "ButtonBar"),
        "newton-dates": ("DateHeader(", "Slip(", 'InputLine("Title:"', 'CheckBox("Alarm"', "RadioButton(",
                         'Picker("Repeat"', "ButtonBar"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"newton-running": "Notepad", "newton-dates": "Dates"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "newton" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["newton"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("Newton OS 2.1: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="newton", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_button_bar_ends_every_example(self):  # C4: the application above the button bar
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            bar = src[src.index("ButtonBar {"):]
            names = re.findall(r'ButtonBarItem\("([^"]+)"', bar)
            self.assertEqual(names, ["Names", "Dates", "Extras", "Undo", "Find", "Assist"], pid)

    def test_shared_examples_omitted(self):  # R-PACK-031.C6: no faithful form on a 1997 handheld
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        omitted = {p["id"] for p in index if "newton" in p.get("omit", [])}
        self.assertEqual(omitted, {"admin-console", "kanban-board", "product-page", "dashboard", "data-table",
                                   "chat"})

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "newton.md").read_text(encoding="utf-8")
        for pid in ("newton-desktop", "newton-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class PalmPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-027 TC-1: Palm OS 3.5 on the Palm V (1999), the 160 x 160 greyscale screen at two points a pixel."""

    PACK = "palm"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"PalmScreen": "canvas", "Form": "vstack", "FormTitle": "toolbar", "Launcher": "vstack",
             "AppIcon": "label", "CategoryTrigger": "button", "BatteryGauge": "progress", "Button": "button",
             "PushButton": "button", "PushButtonGroup": "hstack", "CheckBox": "checkbox", "PopupTrigger": "button",
             "SelectorTrigger": "button", "Field": "textfield", "List": "list", "Table": "table",
             "ScrollBar": "slider", "Alert": "dialog", "MenuBar": "toolbar", "MenuTitle": "menu",
             "MenuItem": "menuitem", "SilkscreenArea": "hstack", "Keyboard": "kbd", "PalmInfo": "dialog"}
    SAMPLED = ("PalmScreen", "Form", "FormTitle", "Launcher", "AppIcon", "CategoryTrigger", "BatteryGauge",  # C9
               "Button", "PushButton", "PushButtonGroup", "CheckBox", "PopupTrigger", "SelectorTrigger", "Field",
               "List", "Table", "ScrollBar", "Alert", "MenuBar", "MenuTitle", "SilkscreenArea", "Keyboard",
               "PalmInfo")
    EXAMPLE_NEEDLES = ("PalmScreen", "Launcher", 'FormTitle("10:42 am")', "BatteryGauge(",  # C7
                       'CategoryTrigger("All")', 'AppIcon("Date Book", icon: "datebook")', "SilkscreenArea()")
    #: C3: the Palm V's grey-green LCD and its two greys, the backlight's inverted screen, written by hand.
    LIGHT = {"paper": "#b8c4a8", "ink": "#101010", "lcd-1": "#808875", "lcd-2": "#484c43", "bg": "#b8c4a8",
             "fg": "#101010", "case": "#a4a6a4", "silk": "#b8c4a8", "silk-ink": "#484c43"}
    DARK = {"paper": "#101010", "ink": "#b8c4a8", "lcd-1": "#484c43", "lcd-2": "#808875", "bg": "#101010",
            "fg": "#b8c4a8", "case": "#a4a6a4", "silk": "#b8c4a8", "silk-ink": "#484c43"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("palm")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def render(self, src):
        res = render(src, RenderOptions(pack="palm", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "palm")
        self.assertEqual(self.pack["name"], "Palm OS")
        self.assertIn("Palm OS 3.5", self.pack["framework"])
        self.assertIn("Palm V", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Palm OS 3.5")
        self.assertEqual(self.pack["modules"], ["PalmOS", "Palm", "PalmPilot"])
        self.assertTrue(PackRegistry().get("palm"))

    def test_device_sizes_and_chrome(self):  # C2: the 320 x 320 screen above the 120-point silkscreen, every form
        self.assertEqual(self.pack["device"], "phone")
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [320, 440], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_are_the_backlit_screen(self):  # C3: the same four greys, inverted
        self.assertEqual({k: self.dark.get(k, "").lower() for k in self.DARK}, self.DARK)

    def test_period(self):  # R-PACK-031.C1, ADR-25: the four greys and the case, its own icons, pictures dithered
        period = self.pack["period"]
        self.assertEqual(period["palette"], ["#101010", "#484c43", "#808875", "#b8c4a8", "#a4a6a4"])
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "memo"), ("note.text", "memo"), ("person", "address"), ("calendar", "datebook"),
                          ("checklist", "todo"), ("envelope", "mail"), ("gear", "prefs"), ("lock", "security"),
                          ("number", "calc"), ("arrow.triangle.2.circlepath", "hotsync"), ("house", "apps"),
                          ("square.grid.2x2", "apps"), ("info.circle", "alert-info"),
                          ("questionmark.circle", "alert-confirm"), ("exclamationmark.triangle", "alert-warning"),
                          ("xmark.octagon", "alert-error"), ("checkmark", "check"), ("chevron.up", "arrow-up"),
                          ("chevron.down", "arrow-down"), ("chevron.left", "arrow-left"),
                          ("chevron.right", "arrow-right")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: a search field is a plain field; Find is the silkscreen's
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("palm-logo", self.pack["glyphs"])
        self.assertIn("hotsync", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"],
                         "Palm OS, Graffiti and HotSync are trademarks of ACCESS Co., Ltd.; Palm, Palm V and the "
                         "Palm logo are trademarks of TCL Corporation.")
        html = self.render("PalmInfo()")
        self.assertIn('data-icon="palm:palm-logo"', html)
        self.assertIn(">Palm OS 3.5<", html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_form_title(self):  # C4: the title in the tab, the trigger at the right of the rule
        html = self.render(self.pack["elements"]["FormTitle"]["sample"])
        self.assertIn('data-el="FormTitle"', html)
        self.assertIn('class="mkd-toolbar__title">Memo Pad<', html)
        self.assertIn('data-el="CategoryTrigger"', html)
        self.assertIn('data-variant="popup"', html)

    def test_triggers_and_buttons(self):  # C6
        self.assertIn('data-variant="popup"', self.render('PopupTrigger("Unfiled")'))
        self.assertIn('data-variant="selector"', self.render('SelectorTrigger("11/23/99")'))
        self.assertIn('data-variant="push"', self.render('PushButton("Day")'))
        html = self.render(self.pack["elements"]["PushButtonGroup"]["sample"])
        self.assertEqual(html.count('data-el="PushButton"'), 3)
        self.assertEqual(html.count('data-selected="true"'), 1)

    def test_menu_with_shortcut_strokes(self):  # C6: one open menu, shortcut strokes at the right
        html = self.render(self.pack["elements"]["MenuBar"]["sample"])
        self.assertEqual(html.count('data-open="true"'), 1)
        self.assertIn('class="mkd-menuitem__shortcut">N<', html)

    def test_alert(self):  # C8: a modal form: the title bar, the icon, the message and the buttons
        html = self.render(self.pack["elements"]["Alert"]["sample"])
        self.assertIn('data-variant="alert"', html)
        self.assertIn('class="mkd-dialog__title">Delete Memo<', html)
        self.assertIn('data-icon="palm:alert-confirm"', html)

    def test_launcher_and_silkscreen(self):  # C5, C7
        html = self.render(self.pack["elements"]["PalmScreen"]["sample"])
        self.assertLess(html.index('data-el="Launcher"'), html.index('data-el="SilkscreenArea"'))
        self.assertIn('data-el="BatteryGauge"', html)
        for icon in ("address", "datebook", "memo", "todo"):
            self.assertIn(f'data-icon="palm:{icon}"', html)

    def test_keyboard_keys(self):  # C8: the Palm keyboard's letter keys
        html = self.render("Keyboard()")
        keys = re.findall(r'<kbd class="mkd-kbd__key">([^<]*)</kbd>', html)
        for key in ("q", "p", "a", "l", "z", "m", "tab", "cap", "shift", "space"):
            self.assertIn(key, keys)
        self.assertGreaterEqual(len(keys), 40)

    def test_stylesheet_parts(self):  # C3-C7
        css = (SHARED / "packs" / "palm" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-paper)", "var(--mkd-ink)", "var(--mkd-case)", "var(--mkd-silk)",
                       "var(--mkd-silk-ink)", '[data-el="PalmScreen"]', '[data-el="FormTitle"]',
                       '[data-el="Launcher"]', '[data-el="AppIcon"]', '[data-el="SilkscreenArea"]',
                       '[data-el="BatteryGauge"]', '[data-variant="popup"]', '[data-variant="selector"]',
                       '[data-variant="push"]', '[data-el="PushButtonGroup"]', '[data-variant="scrollbar"]',
                       ".mkd-menuitem__shortcut", ".mkd-checkbox__box", ".mkd-field__control", ".mkd-kbd__key",
                       '[data-variant="alert"]'):
            self.assertIn(needle, css)

    def test_mobile_group_place(self):  # C1: after newton (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Mobile")
        self.assertEqual(mobile[mobile.index("newton") + 1], "palm")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("palm-desktop", "palm-running", "palm-datebook")
    #: What each example must show.
    NEEDLES = {
        "palm-desktop": ("Launcher", 'FormTitle("10:42 am")', "BatteryGauge(", 'CategoryTrigger("All")',
                         'AppIcon("Address", icon: "address")', 'AppIcon("Date Book", icon: "datebook")',
                         'AppIcon("Memo Pad", icon: "memo")', 'AppIcon("HotSync", icon: "hotsync")',
                         'AppIcon("To Do List", icon: "todo")', "SilkscreenArea()"),
        "palm-running": ('FormTitle("Memo 3 of 12")', 'CategoryTrigger("Personal")', 'kind: "multiline"',
                         'Button("Done")', 'Button("Details...")', 'MenuTitle("Record", open: true)',
                         'MenuItem("New Memo", shortcut: "N")', "ScrollBar(", "SilkscreenArea()"),
        "palm-datebook": ('FormTitle("Nov 23, 99")', "PushButtonGroup", "Table(", 'Button("New")',
                          'Button("Details...")', 'Button("Go to")', 'PushButton(icon: "day").selected()',
                          "SilkscreenArea()"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"palm-running": "Memo Pad", "palm-datebook": "Date Book"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "palm" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["palm"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("Palm OS 3.5: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="palm", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_silkscreen_ends_every_example(self):  # C2, C5: the screen above the silkscreen
        for pid in self.EXAMPLES:
            html = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                          RenderOptions(pack="palm", device="phone", chrome="none")).html
            root = html[html.index('data-el="PalmScreen"'):]
            self.assertEqual(root.count('data-el="SilkscreenArea"'), 1, pid)
            self.assertGreater(root.index('data-el="SilkscreenArea"'), root.index('data-el="FormTitle"'), pid)

    def test_shared_examples_omitted(self):  # R-PACK-031.C6: no faithful form on a 1999 handheld
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        omitted = {p["id"] for p in index if "palm" in p.get("omit", [])}
        self.assertEqual(omitted, {"admin-console", "kanban-board", "product-page", "dashboard", "data-table",
                                   "chat", "mail-client", "calendar", "list-detail"})

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "palm.md").read_text(encoding="utf-8")
        for pid in ("palm-desktop", "palm-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class WincePackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-028 TC-1: Pocket PC 2002 on Windows CE 3.0 (2001), the 240 x 320 colour screen at two points a pixel."""

    PACK = "wince"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"PocketPC": "canvas", "NavigationBar": "appbar", "OkButton": "button", "StartMenu": "menu",
             "RecentPrograms": "hstack", "TodayScreen": "vstack", "TodayItem": "listitem", "CommandBar": "toolbar",
             "CommandBarMenu": "menu", "NewMenu": "menu", "CommandBarButton": "button", "InputPanelButton": "button",
             "InputPanel": "kbd", "TabControl": "tabs", "ListView": "list", "TreeView": "tree",
             "MessageBox": "dialog", "Notification": "dialog", "Button": "button", "CheckBox": "checkbox",
             "RadioButton": "radio", "Edit": "textfield", "ComboBox": "select", "DateTimePicker": "datepicker",
             "ScrollBar": "slider", "DayStrip": "hstack"}
    SAMPLED = ("PocketPC", "NavigationBar", "OkButton", "StartMenu", "RecentPrograms", "TodayScreen", "TodayItem",  # C9
               "CommandBar", "CommandBarMenu", "NewMenu", "CommandBarButton", "InputPanelButton", "InputPanel",
               "TabControl", "ListView", "TreeView", "MessageBox", "Notification", "Button", "CheckBox",
               "RadioButton", "Edit", "ComboBox", "DateTimePicker", "ScrollBar", "DayStrip")
    EXAMPLE_NEEDLES = ("PocketPC", 'NavigationBar("Start")', "TodayScreen", "StartMenu", "RecentPrograms",  # C4-C6
                       'TodayItem("Tuesday, November 26, 2002"', 'icon: "calendar"', 'icon: "inbox"',
                       'icon: "tasks"', 'MenuItem("Programs"', 'MenuItem("Settings"', 'MenuItem("Find"',
                       'MenuItem("Help"', "Divider()", "CommandBar", "NewMenu()", "InputPanelButton()")
    #: C3: the Pocket PC 2002 default theme, written by hand; the dark appearance repeats it.
    LIGHT = {"bg": "#ffffff", "surface": "#ffffff", "fg": "#000000", "nav-1": "#0a246a", "nav-2": "#3a6ea5",
             "nav-fg": "#ffffff", "cmd-bg": "#d6d3ce", "cmd-fg": "#000000", "sel": "#0a246a", "on-sel": "#ffffff",
             "accent": "#0a246a", "on-accent": "#ffffff", "menu-bg": "#ffffff", "menu-sel": "#0a246a",
             "on-menu-sel": "#ffffff", "field-bg": "#ffffff", "field-border": "#000000", "face": "#d6d3ce",
             "shadow": "#808080", "case": "#2e3138"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("wince")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def render(self, src):
        res = render(src, RenderOptions(pack="wince", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "wince")
        self.assertEqual(self.pack["name"], "Windows CE (Pocket PC)")
        self.assertIn("Pocket PC 2002", self.pack["framework"])
        self.assertIn("Windows CE 3.0", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Pocket PC 2002")
        self.assertEqual(self.pack["modules"], ["WindowsCE", "PocketPC", "WinCE", "WindowsMobile"])
        self.assertTrue(PackRegistry().get("wince"))

    def test_device_sizes_and_chrome(self):  # C2: the 240 x 320 screen at two points a pixel, every form
        self.assertEqual(self.pack["device"], "phone")
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [480, 640], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertTrue(self.light["font"].startswith("Tahoma"), self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: Pocket PC 2002 had no dark theme
        self.assertEqual(self.dark, self.light)

    def test_period(self):  # R-PACK-031.C1, ADR-25: 16-bit colour, its own icons, photographs shown
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in (("doc", "document"), ("note.text", "notes"), ("person", "contacts"),
                          ("calendar", "calendar"), ("clock", "clock"), ("checklist", "tasks"), ("envelope", "inbox"),
                          ("gear", "settings"), ("globe", "ie"), ("folder", "folder"), ("square.grid.2x2", "programs"),
                          ("play", "media"), ("arrow.triangle.2.circlepath", "activesync"),
                          ("info.circle", "alert-info"), ("questionmark.circle", "alert-question"),
                          ("exclamationmark.triangle", "alert-warning"), ("xmark.octagon", "alert-error"),
                          ("checkmark", "check"), ("chevron.up", "arrow-up"), ("chevron.down", "arrow-down"),
                          ("chevron.left", "arrow-left"), ("chevron.right", "arrow-right"), ("keyboard", "sip")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: a search field is a plain field; Find is the Start menu's
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("windows-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"],
                         "Microsoft, Windows, Windows CE, Pocket PC, ActiveSync, Outlook and the Windows logo are "
                         "trademarks of the Microsoft group of companies.")
        html = self.render('NavigationBar("Today")')
        self.assertIn('data-icon="wince:windows-logo"', html)
        self.assertLess(html.index('data-icon="wince:windows-logo"'), html.index(">Today<"))

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_navigation_bar(self):  # C4: the flag and title at the left, then the icons, the time and ok
        html = self.render(self.pack["elements"]["NavigationBar"]["sample"])
        self.assertIn('class="mkd-appbar__title">Settings<', html)
        actions = html[html.index("mkd-appbar__actions"):]
        for needle in ('data-icon="wince:connectivity"', 'data-icon="wince:speaker"', ">4:52<",
                       'data-el="OkButton"'):
            self.assertIn(needle, actions)
        self.assertLess(actions.index(">4:52<"), actions.index('data-el="OkButton"'))
        ok = self.render("OkButton()")
        self.assertIn('data-variant="ok"', ok)
        self.assertIn(">ok<", ok)
        self.assertIn('data-kind="close"', self.render('OkButton(kind: "close")'))

    def test_start_menu(self):  # C5: recent icons, the programs, then Programs, Settings, Find, Help
        html = self.render(self.pack["elements"]["StartMenu"]["sample"])
        self.assertIn('data-open="true"', html)
        self.assertLess(html.index('data-el="RecentPrograms"'), html.index(">Today<"))
        labels = re.findall(r'class="mkd-menuitem__label">([^<]+)<', html)
        self.assertEqual(labels[-4:], ["Programs", "Settings", "Find", "Help"])
        self.assertLess(html.index('class="mkd-divider"'), html.index(">Programs<"))
        for icon in ("windows-logo", "calendar", "contacts", "inbox", "programs", "settings", "find", "help"):
            self.assertIn(f'data-icon="wince:{icon}"', html)

    def test_today_screen(self):  # C6: the date and owner, then Calendar, Inbox and Tasks with their icons
        html = self.render(self.pack["elements"]["TodayScreen"]["sample"])
        self.assertIn('data-kind="date"', html)
        order = [html.index(f'data-icon="wince:{icon}"') for icon in ("windows-logo", "contacts", "calendar",
                                                                       "inbox", "tasks")]
        self.assertEqual(order, sorted(order))

    def test_command_bar(self):  # C7: New, the menus, the buttons, the input-panel button at the right
        html = self.render(self.pack["elements"]["CommandBar"]["sample"])
        self.assertIn('data-kind="new"', html)
        self.assertIn(">Edit<", html)
        self.assertIn('data-kind="sip"', html)
        self.assertGreater(html.index('data-kind="sip"'), html.index(">Tools<"))
        menu = self.render(self.pack["elements"]["CommandBarMenu"]["sample"])
        self.assertIn('data-open="true"', menu)
        self.assertNotIn("mkd-button__caret", menu)

    def test_tabs_at_the_bottom(self):  # C7
        html = self.render(self.pack["elements"]["TabControl"]["sample"])
        self.assertIn('data-placement="bottom"', html)
        self.assertEqual(html.count('role="tab"'), 3)

    def test_message_box_and_notification(self):  # C8
        html = self.render(self.pack["elements"]["MessageBox"]["sample"])
        self.assertIn('data-variant="messagebox"', html)
        self.assertIn('data-icon="wince:alert-question"', html)
        self.assertIn('class="mkd-dialog__title">Pocket Word<', html)
        html = self.render(self.pack["elements"]["Notification"]["sample"])
        self.assertIn('data-variant="notification"', html)
        self.assertIn(">Dismiss<", html)

    def test_input_panel_keys(self):  # C8: the Pocket PC keyboard's 60 keys in five rows
        html = self.render("InputPanel()")
        keys = re.findall(r'<kbd class="mkd-kbd__key">([^<]*)</kbd>', html)
        self.assertEqual(len(keys), 60)
        for key in ("123", "q", "p", "a", "l", "z", "m", "Tab", "CAP", "Shift", "Ctl", "áü", " "):
            self.assertIn(key, keys)
        self.assertEqual((keys[0], keys[14], keys[27], keys[39], keys[51]), ("123", "Tab", "CAP", "Shift", "Ctl"))

    def test_controls(self):  # C8
        self.assertIn('data-variant="scrollbar"', self.render("ScrollBar(value: 0.2).frame(height: 160)"))
        self.assertIn('data-variant="document"', self.render(self.pack["elements"]["Edit"]["sample"]) +
                      self.render('Edit(text: "a", kind: "multiline").variant("document")'))
        self.assertIn('data-icon="wince:arrow-down"', self.render(self.pack["elements"]["ComboBox"]["sample"]))
        self.assertIn('data-el="DateTimePicker"', self.render(self.pack["elements"]["DateTimePicker"]["sample"]))

    def test_stylesheet_parts(self):  # C3-C7
        css = (SHARED / "packs" / "wince" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-nav-1)", "var(--mkd-nav-2)", "var(--mkd-cmd-bg)", "var(--mkd-sel)",
                       "var(--mkd-case)", '[data-el="PocketPC"]', '[data-el="NavigationBar"]',
                       '[data-el="StartMenu"]', '[data-el="RecentPrograms"]', '[data-el="TodayScreen"]',
                       '[data-el="TodayItem"]', '[data-el="CommandBar"]', '[data-kind="new"]', '[data-kind="sip"]',
                       '[data-el="InputPanel"]', '[data-variant="ok"]', '[data-placement="bottom"]',
                       '[data-variant="messagebox"]', '[data-variant="notification"]', '[data-variant="scrollbar"]',
                       '[data-variant="document"]', ".mkd-checkbox__box", ".mkd-radio__dot", ".mkd-kbd__key"):
            self.assertIn(needle, css)

    def test_mobile_group_place(self):  # C1: after palm (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Mobile")
        self.assertEqual(mobile[mobile.index("palm") + 1], "wince")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("wince-desktop", "wince-running", "wince-calendar")
    #: What each example must show.
    NEEDLES = {
        "wince-desktop": EXAMPLE_NEEDLES,
        "wince-running": ('NavigationBar("Pocket Word")', 'kind: "multiline"', '.variant("document")',
                          "InputPanel()", 'CommandBarMenu("Edit")', 'CommandBarMenu("Format")',
                          'CommandBarMenu("Tools")', 'CommandBarButton(icon: "bold")', "InputPanelButton()"),
        "wince-calendar": ('NavigationBar("Calendar")', "DayStrip", "Table(", 'CommandBarMenu("Tools")',
                           'CommandBarButton(icon: "agenda")', 'CommandBarButton(icon: "day").selected()',
                           'CommandBarButton(icon: "week")', 'CommandBarButton(icon: "month")', "Notification("),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"wince-running": "Pocket Word", "wince-calendar": "Calendar"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "wince" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["wince"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("Pocket PC 2002: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="wince", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_bars_frame_every_example(self):  # C4, C7: the navigation bar first, the command bar last
        for pid in self.EXAMPLES:
            html = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                          RenderOptions(pack="wince", device="phone", chrome="none")).html
            root = html[html.index('data-el="PocketPC"'):]
            self.assertEqual(root.count('data-el="NavigationBar"'), 1, pid)
            self.assertEqual(root.count('data-el="CommandBar"'), 1, pid)
            self.assertLess(root.index('data-el="NavigationBar"'), root.index('data-el="CommandBar"'), pid)

    def test_shared_examples_omitted(self):  # R-PACK-031.C6: no faithful form on a 2001 handheld
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        omitted = {p["id"] for p in index if "wince" in p.get("omit", [])}
        self.assertEqual(omitted, {"admin-console", "kanban-board", "product-page", "dashboard", "data-table",
                                   "chat", "mail-client", "calendar", "list-detail"})

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "wince.md").read_text(encoding="utf-8")
        for pid in ("wince-desktop", "wince-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class BlackberryPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-029 TC-1: BlackBerry OS 5.0 on the BlackBerry Bold 9700 (2009), the 480 x 360 screen, Precision theme."""

    PACK = "blackberry"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"HomeScreen": "canvas", "MainScreen": "canvas", "Banner": "hstack", "Indicator": "label",
             "Dock": "hstack", "AppIcon": "label", "IconGrid": "vstack", "TitleBar": "appbar", "ListField": "list",
             "ListRow": "listitem", "MenuPopup": "menu", "MenuItem": "menuitem", "Dialog": "dialog",
             "ButtonField": "button", "CheckboxField": "checkbox", "RadioButtonField": "radio",
             "ObjectChoiceField": "select", "EditField": "textfield", "LabelField": "text",
             "SeparatorField": "divider", "ActivityIndicator": "progress", "GaugeField": "progress"}
    SAMPLED = ("HomeScreen", "MainScreen", "Banner", "Indicator", "Dock", "AppIcon", "IconGrid", "TitleBar",  # C9
               "ListField", "ListRow", "MenuPopup", "MenuItem", "Dialog", "ButtonField", "CheckboxField",
               "RadioButtonField", "ObjectChoiceField", "EditField", "LabelField", "SeparatorField",
               "ActivityIndicator", "GaugeField")
    EXAMPLE_NEEDLES = ("HomeScreen", 'Banner(kind: "home")', 'Indicator("3G", icon: "signal", kind: "signal")',  # C4
                       'Indicator(icon: "battery")', "IconGrid", 'AppIcon("Messages", icon: "messages")',
                       'AppIcon("BlackBerry Messenger", icon: "bbm")', 'AppIcon("Browser", icon: "browser")',
                       'AppIcon("Calendar", icon: "calendar")', 'AppIcon("Contacts", icon: "contacts")',
                       'AppIcon("Options", icon: "options")', ".selected()")
    #: C3: the Precision theme, written by hand; the dark appearance repeats it.
    LIGHT = {"bg": "#ffffff", "surface": "#ffffff", "fg": "#000000", "dark-1": "#1b1b1b", "dark-2": "#3a3a3a",
             "on-dark": "#ffffff", "hl-1": "#2f7bc9", "hl-2": "#1a4f8b", "on-hl": "#ffffff", "sel": "#1a4f8b",
             "on-sel": "#ffffff", "accent": "#2f7bc9", "on-accent": "#ffffff", "divider": "#d4d4d4",
             "title-1": "#f4f4f4", "title-2": "#d2d2d2", "title-fg": "#000000", "menu-bg": "#ffffff",
             "date-bg": "#e6e6e6", "field-bg": "#ffffff", "btn-1": "#fbfbfb", "btn-2": "#cfcfcf",
             "case": "#1c1c1c"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("blackberry")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def render(self, src):
        res = render(src, RenderOptions(pack="blackberry", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "blackberry")
        self.assertEqual(self.pack["name"], "BlackBerry")
        self.assertIn("BlackBerry OS 5.0", self.pack["framework"])
        self.assertIn("BlackBerry Bold 9700", self.pack["framework"])
        self.assertEqual(self.pack["version"], "BlackBerry OS 5.0")
        self.assertEqual(self.pack["modules"], ["BlackBerry", "BlackBerryOS", "RIM"])
        self.assertTrue(PackRegistry().get("blackberry"))

    def test_device_sizes_and_chrome(self):  # C2: the Bold's 480 x 360 screen on every form
        self.assertEqual(self.pack["device"], "phone")
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [480, 360], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertTrue(self.light["font"].startswith('"BBAlpha Sans"'), self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: the Precision theme had no dark variant
        self.assertEqual(self.dark, self.light)

    def test_period(self):  # R-PACK-031.C1, ADR-25: the 16-bit colour screen, its own icons, photographs shown
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in (("doc", "memopad"), ("note.text", "memopad"), ("person", "person"), ("book", "contacts"),
                          ("calendar", "calendar"), ("clock", "clock"), ("alarm", "alarm"), ("checklist", "tasks"),
                          ("envelope", "messages"), ("message", "text-messages"),
                          ("bubble.left.and.bubble.right", "bbm"), ("gear", "options"), ("globe", "browser"),
                          ("folder", "folder"), ("play", "media"), ("photo", "pictures"), ("camera", "camera"),
                          ("phone", "phone"), ("map", "maps"), ("number", "calculator"), ("key", "lock"),
                          ("trash", "delete"), ("info.circle", "alert-info"), ("questionmark.circle", "alert-question"),
                          ("exclamationmark.triangle", "alert-warning"), ("xmark.octagon", "alert-error"),
                          ("checkmark", "check"), ("chevron.up", "arrow-up"), ("chevron.down", "arrow-down"),
                          ("chevron.left", "arrow-left"), ("chevron.right", "arrow-right")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: a search field is a plain edit field
        self.assertNotIn("magnifyingglass", period["icons"])
        for own in set(period["icons"].values()):
            self.assertIn(own, self.pack["glyphs"], own)

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        glyphs = self.pack["glyphs"]
        self.assertIn("blackberry-logo", glyphs)
        # the seven pebbles of the logo, drawn in the glyph and inside the BlackBerry Messenger and App World icons
        self.assertEqual(glyphs["blackberry-logo"].count("<path"), 7)
        pebbles = re.findall(r'<path d="([^"]+)"', glyphs["blackberry-logo"])
        for icon in ("bbm", "app-world"):
            for pebble in pebbles:
                self.assertIn(f'd="{pebble}"', glyphs[icon], icon)
        self.assertEqual(self.pack["trademarks"],
                         "BlackBerry, BlackBerry Bold, BlackBerry Messenger, BlackBerry App World, BrickBreaker and "
                         "the BlackBerry logo are trademarks of BlackBerry Limited.")
        html = self.render('AppIcon("BlackBerry Messenger", icon: "bbm")')
        self.assertIn('data-icon="blackberry:bbm"', html)
        self.assertIn('data-icon="blackberry:blackberry-logo"', self.render('Icon("blackberry-logo")'))

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_banner(self):  # C4: the time, the date and the carrier at the left, the indicators at the right
        html = self.render(self.pack["elements"]["Banner"]["sample"])
        self.assertIn('data-kind="home"', html)
        self.assertLess(html.index(">10:42<"), html.index('class="mkd-spacer"'))
        self.assertLess(html.index(">Tue, Nov 24<"), html.index('class="mkd-spacer"'))
        self.assertLess(html.index(">Contoso<"), html.index('class="mkd-spacer"'))
        right = html[html.index('class="mkd-spacer"'):]
        for needle in ('data-icon="blackberry:msg-unread"', 'data-icon="blackberry:battery"'):
            self.assertIn(needle, right)
        self.assertGreater(right.index('data-icon="blackberry:battery"'), right.index('data-icon="blackberry:msg-unread"'))
        signal = self.render(self.pack["elements"]["Indicator"]["sample"])
        self.assertIn('data-kind="signal"', signal)
        self.assertIn(">3G<", signal)

    def test_dock_and_grid(self):  # C4: a dock row of icons, or the full grid, the focused one selected
        dock = self.render(self.pack["elements"]["Dock"]["sample"])
        self.assertEqual(dock.count('data-el="AppIcon"'), 6)
        self.assertEqual(dock.count('data-selected="true"'), 1)
        grid = self.render(self.pack["elements"]["IconGrid"]["sample"])
        self.assertGreaterEqual(grid.count('data-el="AppIcon"'), 12)
        self.assertEqual(grid.count('data-selected="true"'), 1)

    def test_list_rows(self):  # C5: one row per item, the date separators, the focused row selected
        html = self.render(self.pack["elements"]["ListField"]["sample"])
        self.assertIn('data-kind="date"', html)
        self.assertEqual(html.count('data-selected="true"'), 1)
        self.assertIn('class="mkd-listitem__detail">10:31a<', html)
        self.assertIn('data-icon="blackberry:msg-unread"', html)

    def test_menu_popup(self):  # C6: the BlackBerry menu, open, its items with their icons, one highlighted
        html = self.render(self.pack["elements"]["MenuPopup"]["sample"])
        self.assertIn('data-open="true"', html)
        self.assertNotIn("mkd-button__caret", html)
        labels = re.findall(r'class="mkd-menuitem__label">([^<]+)<', html)
        self.assertEqual(labels[:3], ["Open", "Reply", "Forward"])
        self.assertEqual(html.count('data-selected="true"'), 1)
        for icon in ("open", "reply", "forward", "delete"):
            self.assertIn(f'data-icon="blackberry:{icon}"', html)

    def test_dialog(self):  # C6: an icon, the message and a vertical stack of buttons
        html = self.render(self.pack["elements"]["Dialog"]["sample"])
        self.assertIn('data-icon="blackberry:alert-question"', html)
        self.assertIn('class="mkd-dialog__message">Save changes to this message?<', html)
        self.assertEqual(re.findall(r'class="mkd-button__label">([^<]+)<', html), ["Save", "Discard", "Cancel"])
        self.assertNotIn("mkd-dialog__header", html)

    def test_fields(self):  # C7
        choice = self.render(self.pack["elements"]["ObjectChoiceField"]["sample"])
        self.assertIn('data-icon="blackberry:arrow-down"', choice)
        self.assertIn(">Send Using:<", choice)
        self.assertIn('data-checked="true"', self.render(self.pack["elements"]["CheckboxField"]["sample"]))
        self.assertIn(">To:<", self.render(self.pack["elements"]["EditField"]["sample"]))
        self.assertIn('data-kind="circular"', self.render("ActivityIndicator()"))
        self.assertIn('role="separator"', self.render("SeparatorField()"))

    def test_stylesheet_parts(self):  # C3-C7
        css = (SHARED / "packs" / "blackberry" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-dark-1)", "var(--mkd-dark-2)", "var(--mkd-hl-1)", "var(--mkd-hl-2)",
                       "var(--mkd-title-1)", "var(--mkd-date-bg)", "var(--mkd-case)", '[data-el="HomeScreen"]',
                       '[data-el="MainScreen"]', '[data-el="Banner"]', '[data-kind="home"]', '[data-el="Dock"]',
                       '[data-el="IconGrid"]', '[data-el="AppIcon"]', '[data-el="TitleBar"]', '[data-el="ListRow"]',
                       '[data-kind="date"]', '[data-el="MenuPopup"]', '[data-el="Indicator"]',
                       '[data-el="ObjectChoiceField"]', ".mkd-checkbox__box", ".mkd-dialog__actions"):
            self.assertIn(needle, css)

    def test_mobile_group_place(self):  # C1: after wince (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Mobile")
        self.assertEqual(mobile[mobile.index("wince") + 1], "blackberry")
        self.assertEqual(mobile[-1], "blackberry")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("blackberry-desktop", "blackberry-running", "blackberry-messenger", "blackberry-calendar")
    #: What each example must show.
    NEEDLES = {
        "blackberry-desktop": EXAMPLE_NEEDLES,
        "blackberry-running": ("MainScreen", 'TitleBar("Messages", logo: "messages")', "ListField",
                               'ListRow("Tue, Nov 24, 2009", kind: "date")', 'icon: "msg-unread").selected()',
                               "MenuPopup", 'MenuItem("Reply", icon: "reply").selected()', 'MenuItem("Delete"'),
        "blackberry-messenger": ("MainScreen", 'TitleBar("Ana Lima", subtitle:', 'logo: "person"', "LabelField(",
                                 '"**Ana Lima:**', '"**Me:**', 'EditField('),
        "blackberry-calendar": ("MainScreen", 'logo: "calendar"', "Table(", "Dialog(", 'icon: "alarm"',
                                'buttons: ["Open", "Snooze", "Dismiss"]'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"blackberry-running": "Messages", "blackberry-messenger": "BlackBerry Messenger",
                    "blackberry-calendar": "Calendar"}

    def test_system_examples(self):  # C9, C11, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "blackberry" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["blackberry"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("BlackBerry OS 5: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="blackberry", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_banner_tops_every_example(self):  # C4: the banner first on every screen
        for pid in self.EXAMPLES:
            html = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                          RenderOptions(pack="blackberry", device="phone", chrome="none")).html
            root = html[html.index('class="mkd-canvas"'):]
            self.assertEqual(root.count('data-el="Banner"'), 1, pid)
            self.assertTrue(re.match(r'class="mkd-canvas" data-el="(HomeScreen|MainScreen)"[^>]*>'
                                     r'<div class="mkd-hstack" data-el="Banner"', root), pid)

    def test_shared_examples_omitted(self):  # R-PACK-031.C6: no faithful form on a 2009 handheld
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        omitted = {p["id"] for p in index if "blackberry" in p.get("omit", [])}
        self.assertEqual(omitted, {"admin-console", "kanban-board", "product-page", "dashboard", "data-table",
                                   "chat", "mail-client", "calendar", "list-detail"})

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "blackberry.md").read_text(encoding="utf-8")
        for pid in ("blackberry-desktop", "blackberry-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class GsosPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-021 TC-1: Apple IIgs GS/OS beyond the Finder window."""

    PACK = "gsos"

    NEW = ("BootScreen", "ExtensionIcon", "Launcher", "AboutBox", "Disk525", "Disk35", "RamDisk", "AliasIcon",
           "Calculator", "KeyboardNDA", "FindFile", "ControlPanelItem", "TeachWindow", "FontMenu", "SizeMenu",
           "StyleMenu", "ShutDownScreen")
    KEPT = ("Desktop", "MenuBar", "AppleMenu", "MenuTitle", "MenuItem", "Window", "FinderWindow", "NDAWindow",
            "ModalDialog", "ControlPanel", "InfoBar", "FinderIcon", "Folder", "Disk", "HardDisk", "DocumentIcon",
            "ApplicationIcon", "TrashIcon", "FinderList", "ScrollArea", "ListControl", "ListItem")

    #: C12: the parts the application mimics need that neither the core vocabulary nor C9 draws.
    MIMIC_PARTS = ("Ruler", "TabStop", "Palette", "ToolButton")

    SAMPLED = NEW + MIMIC_PARTS + ("Desktop", "ControlPanel", "Folder", "MenuBar", "AppleMenu")  # C10, C12
    EXAMPLE_NEEDLES = ("Desktop", "MenuBar", "AppleMenu", "FinderWindow", "Disk525", "Disk35", "RamDisk",  # C10
                       "HardDisk", "TrashIcon", "AliasIcon", ".iconColor(", "ControlPanel", "ControlPanelItem",
                       'FinderList(columns: ["Name", "Size", "Kind"]')  # C12

    #: C12: the application mimics and what each must show.
    MIMICS = {
        "gsos-word-processor": ("MenuBar", "AppleMenu", 'MenuTitle("Format")', "Window(", "Ruler", "TabStop(",
                                ".bold()", ".italic()", ".underline()"),
        "gsos-card-stack": ("MenuBar", "AppleMenu", 'MenuTitle("Go")', "LineEdit(", "TextEdit(", "Button(", "IconButton(",
                            'Palette("Tools")', 'Palette("Navigation")', "ToolButton("),
        "gsos-paint": ("MenuBar", "Canvas", "ColorSwatches(", "ToolButton("),
    }
    #: C12: the paint program's palette bar, the sixteen colours of C3 in the Color menu's order.
    PAINT_COLOURS = ("gs-black", "gs-dark-blue", "gs-brown", "gs-grey", "gs-green", "gs-blue", "gs-orange",
                     "gs-light-grey", "gs-red", "gs-purple", "gs-yellow", "gs-pink", "gs-light-green",
                     "gs-light-blue", "gs-white", "gs-mid-grey")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("gsos")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "gsos")
        self.assertEqual(self.pack["name"], "GS/OS (Apple IIgs)")
        self.assertIn("GS/OS System 6", self.pack["framework"])
        self.assertEqual(self.pack["version"], "System 6.0.1")
        self.assertEqual(self.pack["modules"], ["GSOS", "AppleIIgs", "IIgs"])

    def test_device_sizes_and_chrome(self):  # C2
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["screen"], [640, 400])
        self.assertEqual(self.pack["chrome"]["screen"], "none")
        self.assertEqual(self.pack["chrome"]["desktop"], "window")

    def test_colour_menu_tokens(self):  # C3: the Finder's Color menu, the IIgs standard palette
        expected = {
            "gs-black": "#000000", "gs-dark-blue": "#000099", "gs-brown": "#885500", "gs-grey": "#555555",
            "gs-green": "#007722", "gs-blue": "#2222ff", "gs-orange": "#ff6600", "gs-light-grey": "#aaaaaa",
            "gs-red": "#dd0033", "gs-purple": "#dd22dd", "gs-yellow": "#ffff00", "gs-pink": "#ff9988",
            "gs-light-green": "#11dd00", "gs-light-blue": "#66aaff", "gs-white": "#ffffff", "gs-mid-grey": "#888888",
        }
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)
        # the colours of the Color menu are the same in both appearances
        for key in expected:
            self.assertNotIn(key, self.dark, key)

    def test_logo_stripe_tokens(self):  # C3: the Apple logo's six stripes, top to bottom, in Color-menu colours
        expected = {"logo-1": "#11dd00", "logo-2": "#ffff00", "logo-3": "#ff6600", "logo-4": "#dd0033",
                    "logo-5": "#dd22dd", "logo-6": "#2222ff"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)

    def test_elements(self):  # C1, C9
        for name in self.NEW + self.KEPT:
            self.assertIn(name, self.pack["elements"], name)
        self.assertEqual(len(self.pack["elements"]), 38 + len(self.NEW) + len(self.MIMIC_PARTS))

    def test_mimic_parts(self):  # C12
        elements = self.pack["elements"]
        self.assertEqual(elements["Ruler"]["role"], "canvas")
        self.assertEqual(elements["TabStop"]["variants"], ["left", "center", "right", "decimal", "margin"])
        self.assertEqual(elements["TabStop"]["defaults"]["variant"], "left")
        self.assertEqual(elements["Palette"]["role"], "card")
        self.assertEqual(elements["Palette"]["defaults"]["variant"], "palette")
        self.assertEqual(elements["ToolButton"]["role"], "button")
        self.assertEqual(elements["ToolButton"]["params"], ["label"])
        css = (SHARED / "packs" / "gsos" / "pack.css").read_text(encoding="utf-8")
        for needle in ('[data-el="Ruler"]', '[data-el="TabStop"]', '[data-variant="palette"]', '[data-el="ToolButton"]'):
            self.assertIn(needle, css)

    def test_icon_color_modifier(self):  # C6, C9
        self.assertEqual(self.pack["modifiers"]["iconColor"], {"attr": "color"})
        res = render('Folder("Games").iconColor(.red)', RenderOptions(pack="gsos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-el="Folder" data-color="red"', res.html)

    def test_shut_down_and_about_defaults(self):  # C8
        res = render("ShutDownScreen()", RenderOptions(pack="gsos", device="screen"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        for needle in ('data-el="ShutDownScreen"', ">Restart<", ">Shut Down<", "turn off"):
            self.assertIn(needle, res.html)
        res = render("AboutBox()", RenderOptions(pack="gsos", device="fit"))
        self.assertIn("Version 6.0.1", res.html)

    def test_control_panel_items(self):  # C7
        sample = self.pack["elements"]["ControlPanel"]["sample"]
        for item in ("General", "Monitor", "Sound", "Mouse", "Keyboard", "Clock", "Printer", "Slots", "RAM"):
            self.assertIn(f'ControlPanelItem("{item}"', sample, item)

    def test_example_on_the_screen_device(self):  # C10, C11
        example = _patterns_for("gsos")[0]
        self.assertEqual(example["id"], "gsos-desktop")
        self.assertEqual(example.get("device"), "screen")
        self.assertEqual(example.get("chrome"), "none")

    def test_desktop_has_a_list_window_over_the_first(self):  # C12
        src = (SHARED / "patterns" / "gsos-desktop.mockitdown").read_text(encoding="utf-8")
        res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertEqual(res.html.count('data-el="FinderWindow"'), 2)
        # the list window comes after the icon window, so it is drawn over it
        self.assertLess(res.html.index('data-el="ScrollArea"'), res.html.index('data-el="FinderList"'))
        for column in ("Name", "Size", "Kind"):
            self.assertRegex(res.html, rf'<th class="mkd-table__head">{column}(<|</th>)')

    def test_application_mimics(self):  # C12, R-PACK-008.C10
        index = {p["id"]: p for p in json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]}
        for pid, needles in self.MIMICS.items():
            with self.subTest(pattern=pid):
                entry = index[pid]
                self.assertEqual(entry["packs"], ["gsos"])
                self.assertEqual(entry["device"], "screen")
                self.assertEqual(entry["chrome"], "none")
                self.assertEqual(entry["file"], pid + ".mockitdown")
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in needles:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)
        self.assertIn("AppleWorks GS", index["gsos-word-processor"]["title"])
        self.assertIn("HyperCard IIgs", index["gsos-card-stack"]["title"])
        self.assertIn("Deluxe Paint II", index["gsos-paint"]["title"])

    def test_paint_palette_bar(self):  # C12: the 16-colour palette bar
        src = (SHARED / "patterns" / "gsos-paint.mockitdown").read_text(encoding="utf-8")
        res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none"))
        swatches = res.html[res.html.index('data-el="ColorSwatches"'):]
        got = re.findall(r"--mkd-swatch:var\(--mkd-(gs-[a-z-]+),", swatches)
        self.assertEqual(tuple(got), self.PAINT_COLOURS)

    def test_stylesheet_parts(self):  # C3, C4, C6, C8
        css = (SHARED / "packs" / "gsos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-gs-red)", "var(--mkd-gs-dark-blue)", "var(--mkd-gs-mid-grey)", "var(--mkd-logo-1)",
                       "var(--mkd-logo-6)", '[data-el="AliasIcon"]', '[data-kind="floppy525"]', '[data-kind="ramdisk"]',
                       '[data-el="BootScreen"]', '[data-el="ShutDownScreen"]', '[data-design="serif"]'):
            self.assertIn(needle, css)
        self.assertTrue(PackRegistry().get("gsos"))

    # ---------- faithful system examples (#114): R-PACK-021 C15, C16; R-PACK-008.C10, C11; R-PACK-031 ----------

    #: C16, R-PACK-031.C1: the sixteen colours of the Finder's Color menu (C3), in both appearances.
    PALETTE = {"#000000", "#000099", "#885500", "#555555", "#007722", "#2222ff", "#ff6600", "#aaaaaa",
               "#dd0033", "#dd22dd", "#ffff00", "#ff9988", "#11dd00", "#66aaff", "#ffffff", "#888888"}
    NOTICE = "Apple, the Apple logo, Apple IIGS and GS/OS are trademarks of Apple Inc."
    #: C15, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("gsos-desktop", "gsos-running", "gsos-word-processor", "gsos-card-stack", "gsos-paint")
    #: C16: core icon → the pack's own icon.
    PERIOD_ICONS = {"doc": "document", "doc.text": "document", "folder": "folder", "trash": "trash",
                    "printer": "printer", "clock": "clock", "number": "calculator", "gear": "general",
                    "speaker": "sound", "archivebox": "disk", "checkmark": "check", "apple.logo": "appleLogo",
                    "house": "home", "arrow.left": "left", "arrow.right": "right", "pencil": "pencil",
                    "app": "application"}
    #: C15: the pack's own icons the Control Panel, the palettes and the paint program's tools draw.
    OWN_GLYPHS = ("appleLogo", "application", "document", "folder", "trash", "printer", "clock", "calculator", "general", "monitor",
                  "sound", "mouse", "keyboard", "slots", "ram", "disk", "check", "pencil", "spray", "bucket",
                  "zoom", "grid", "undo", "home", "left", "right", "first", "last", "buttonTool", "fieldTool")
    #: What each example must show (C15).
    RUNNING_NEEDLES = ("AppleMenu()", 'MenuTitle("File")', 'MenuTitle("Edit")', "FontMenu()", "StyleMenu()",
                       "SizeMenu()", 'TeachWindow("Harbour.Notes")', ".inactive()", "Calculator()",
                       'FindFile()')
    DESKTOP_MENUS = ("File", "Edit", "Windows", "View", "Disk", "Special", "Colors", "Extras")
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"gsos-running": ("Teach", "Calculator", "Find File"), "gsos-word-processor": ("AppleWorks GS",),
                    "gsos-card-stack": ("HyperCard IIgs",), "gsos-paint": ("Deluxe Paint II",)}

    def test_period(self):  # C16, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(len(period["palette"]), 16)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in self.PERIOD_ICONS.items():
            self.assertEqual(period["icons"].get(core), own, core)
        # the search field's magnifier is not mapped, so a search field shows none (R-PACK-031.C5)
        self.assertNotIn("magnifyingglass", period["icons"])
        self.assertNotIn("search", period["icons"])
        for name in self.OWN_GLYPHS:
            self.assertIn(name, self.pack["glyphs"], name)
        # the glyphs replace the former icon aliases
        self.assertNotIn("icons", self.pack)

    def test_tokens_are_color_menu_colours(self):  # C16, R-PACK-031.C4
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for v in tokens.values() if isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
            for v in tokens.values():
                self.assertNotRegex(str(v), r"#[0-9a-fA-F]{3}\b|rgb\(", mode)
        # every colour token base sets in an appearance is set by the pack, so none of base's shows through
        base = _pack_json("base")["tokens"]
        for mode in ("light", "dark"):
            for key, value in base[mode].items():
                if re.search(r"#[0-9a-fA-F]{3,8}\b|rgba?\(", str(value)) and key not in ("scrim", "shadow-1"):
                    with self.subTest(mode=mode, token=key):
                        self.assertIn(key, self.pack["tokens"][mode])
        # the dither desktop: blue and light blue in light, black and dark blue in dark
        self.assertEqual((self.light["desktop"].lower(), self.light["desktop-2"].lower()), ("#2222ff", "#66aaff"))
        self.assertEqual((self.dark["desktop"].lower(), self.dark["desktop-2"].lower()), ("#000000", "#000099"))
        css = (SHARED / "packs" / "gsos" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_apple_logo_and_trademarks(self):  # C3, C4, C8, R-PACK-008.C11, ADR-16.D1: the real rainbow Apple logo
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="gsos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="gsos:appleLogo"', res.html)
        self.assertEqual(self.pack["elements"]["AppleMenu"]["defaults"]["icon"], "appleLogo")
        for name in ("AppleMenu", "BootScreen"):
            self.assertNotIn("neutral", self.pack["elements"][name]["doc"], name)
            self.assertNotIn("striped glyph", self.pack["elements"][name]["doc"], name)
        css = (SHARED / "packs" / "gsos" / "pack.css").read_text(encoding="utf-8")
        self.assertNotIn("neutral", css)
        # the Apple menu, the boot screen and the About box draw the stripes through the logo's SVG mask
        for selector in (r'\.mkd-menu\[data-el="AppleMenu"\] \.mkd-button__icon::before',
                         r'\.mkd-card\[data-el="BootScreen"\] > \.mkd-card__header::before',
                         r'\.mkd-dialog\[data-el="AboutBox"\] \.mkd-dialog__header::before'):
            with self.subTest(selector=selector):
                self.assertRegex(css, selector + r' \{[^}]*var\(--mkd-logo-stripes\)[^}]*mask: var\(--mkd-apple-logo\)')
        self.assertRegex(css, r'--mkd-apple-logo: url\("data:image/svg\+xml')

    def test_system_examples(self):  # C15, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "gsos" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        self.assertFalse((SHARED / "patterns" / "gsos-finder-desktop.mockitdown").exists())
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["gsos"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("GS/OS: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                self.assertRegex(src, r"MenuBar \{\s*AppleMenu\(")
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_desktop_menus(self):  # C15: the System 6.0.1 Finder's menus
        src = (SHARED / "patterns" / "gsos-desktop.mockitdown").read_text(encoding="utf-8")
        self.assertEqual(tuple(re.findall(r'MenuTitle\("([^"]+)"', src)), self.DESKTOP_MENUS)

    def test_running_applications(self):  # C15: Teach running with desk accessories open, no Finder icons
        src = (SHARED / "patterns" / "gsos-running.mockitdown").read_text(encoding="utf-8")
        for needle in self.RUNNING_NEEDLES:
            self.assertIn(needle, src)
        # the Finder quits when an application starts, so its volumes and Trash are not on the desktop
        for finder in ("HardDisk", "Disk35", "Disk525", "RamDisk", "TrashIcon", "FinderWindow"):
            self.assertNotIn(finder, src)
        res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none"))
        # one active window: the front desk accessory; Teach and the other accessory behind it are inactive
        cards = re.findall(r'<div class="mkd-card"[^>]*data-el="(TeachWindow|Calculator|FindFile)"[^>]*>', res.html)
        self.assertEqual(len(cards), 3)
        self.assertEqual(len(re.findall(r'data-el="(?:TeachWindow|Calculator|FindFile)"[^>]*data-state="inactive"',
                                        res.html)), 2)

    def test_examples_name_only_color_menu_colours(self):  # C15, C16
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"paper", "ink", "black", "white"} | {
                    "gs" + "".join(w.title() for w in k[3:].split("-")) for k in self.PAINT_COLOURS})

    def test_tools_draw_own_icons(self):  # C15: tool cells draw the pack's icons or a character, never words
        for pid in ("gsos-card-stack", "gsos-paint"):
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                for icon in re.findall(r'(?:ToolButton\(icon:|IconButton\() *"([^"]+)"', src):
                    self.assertIn(icon, self.pack["glyphs"], icon)
                res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none"))
                self.assertNotIn("mkd-icon--text", res.html)

    def test_no_shared_example_is_left_out(self):  # C16: every shared example is drawn in GS/OS's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("gsos", entry.get("omit", []))
                    self.assertNotIn("gsos", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "gsos.md").read_text(encoding="utf-8")
        for pid in ("gsos-desktop", "gsos-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class NlsPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-032 TC-1 step 1: the 1968 oN-Line System, and only what its display could show."""

    PACK = "nls"
    #: Every own element declares a sample in the pack's terms, so the gallery shows no modern stand-in.
    SAMPLED = ("Display", "Screen", "DisplayArea", "Window", "SplitScreen", "FeedbackLine", "CommandFeedback",
               "Echo", "CommandWord", "ViewSpec", "Register", "SystemMessage", "StatementFile", "Outline",
               "Statement", "StatementLink", "FileLink", "Marker", "Bug", "PartnerBug", "CommandButton", "Chord",
               "Drawing", "Stroke", "Node", "RouteMap", "VideoInset", "Heading", "Caption", "Rule")
    EXAMPLE_NEEDLES = ("Display(", "FeedbackLine(", "StatementFile", "Statement(", "Register(")  # C5
    #: C2: the field, the character colour and its intensified level, per appearance.
    PALETTE = {"light": ["#1d201e", "#d3d7cf", "#eef1ea"], "dark": ["#060706", "#f1f4ee", "#ffffff"]}
    #: C4 and C5, in gallery order: the bare display and the session first, then the demonstration's screens.
    EXAMPLES = ("nls-desktop", "nls-running", "nls-shopping-list", "nls-three-views", "nls-jump-link",
                "nls-mid-command", "nls-shared-screen", "nls-route-map", "nls-structure-diagram", "nls-video-session")
    #: What each example must show (C4, C5).
    NEEDLES = {
        "nls-desktop": ("Display(", "FeedbackLine(", 'Register("ARC 940")'),
        "nls-running": ("SplitScreen", "DisplayArea(", "Bug()", "PartnerBug()", "VideoInset("),
        "nls-shopping-list": ("StatementFile", "Bug()", "StatementLink("),
        "nls-three-views": ("SplitScreen", "levels: 1", "lines: 1", "numbers: false"),
        "nls-jump-link": ("SplitScreen(orientation: .vertical)", "FileLink(", 'FeedbackLine("JUMP LINK")'),
        "nls-mid-command": ('FeedbackLine("DELETE WORD")', "Chord(", "Bug()"),
        "nls-shared-screen": ("Bug()", "PartnerBug()", "SplitScreen"),
        "nls-route-map": ("RouteMap(", "route: true"),
        "nls-structure-diagram": ("Drawing", "Node(", "Stroke("),
        "nls-video-session": ('VideoInset(', ".variant(.overlay)"),
    }

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("nls")
        cls.index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]

    def _levels(self, appearance):
        """The colours of C1: the palette, transparent, and any palette colour or black at a lower alpha."""
        palette = self.PALETTE[appearance]
        rgb = {tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) for c in palette} | {(0, 0, 0)}
        def ok(value):
            v = value.strip().lower()
            if v in palette or v in ("transparent", "none", "currentcolor"):
                return True
            m = re.fullmatch(r"rgb\((\d+) (\d+) (\d+) / (0?\.\d+)\)", v)
            return bool(m) and tuple(int(x) for x in m.groups()[:3]) in rgb
        return ok

    def test_period(self):  # C2
        period = self.pack["period"]
        self.assertEqual(period["palette"], self.PALETTE)
        self.assertEqual(period["icons"], {})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "placeholder")
        self.assertNotIn("glyphs", self.pack)

    def test_tokens_are_one_colour_at_its_levels(self):  # C1
        base = json.loads((SHARED / "packs" / "base" / "pack.json").read_text(encoding="utf-8"))["tokens"]["light"]
        for appearance in ("light", "dark"):
            ok = self._levels(appearance)
            tokens = {**self.pack["tokens"]["light"], **self.pack["tokens"].get(appearance, {})}
            for key in base:  # every colour token of the core vocabulary is set by the pack
                if isinstance(base[key], str) and re.match(r"#|rgb", base[key]):
                    self.assertIn(key, tokens, key)
            for key, value in tokens.items():
                if isinstance(value, str) and re.match(r"#|rgb", value.strip()):
                    with self.subTest(appearance=appearance, token=key):
                        self.assertTrue(ok(value), value)

    def test_icons_are_bracketed_words(self):  # C1, C2
        res = render('HStack { Image(systemName: "gear"); Button(action: {}) { Image(systemName: "trash") } }',
                     RenderOptions(pack="nls", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertNotIn("<svg", res.html.split('class="mkd-screen"', 1)[1])
        self.assertIn('<span class="mkd-icon mkd-icon--text"', res.html)
        css = (SHARED / "packs" / "nls" / "pack.css").read_text(encoding="utf-8")
        self.assertIn('.mkd-icon--text::before { content: "["', css)

    def test_shared_patterns_omit_nls(self):  # C3
        for entry in self.index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertIn("nls", entry.get("omit", []))

    def test_examples(self):  # C4, C5
        entries = [p for p in self.index if "nls" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["nls"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual(entry.get("chrome"), "none")
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="nls", device=entry.get("device"), chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_samples_show_no_picture_swatch_or_gradient(self):  # C1
        reference = json.loads((SHARED / "reference" / "nls.json").read_text(encoding="utf-8"))
        tokens = {a: {**self.pack["tokens"]["light"], **self.pack["tokens"].get(a, {})} for a in ("light", "dark")}
        for el in reference["elements"]:
            for key in ("sample", "variants_sample"):
                if not el.get(key):
                    continue
                with self.subTest(element=el["name"], sample=key):
                    html = render(el[key], RenderOptions(pack="nls", device="fit")).html
                    self.assertNotIn("<img", html)
                    self.assertNotIn("gradient(", html)
                    for style in re.findall(r'style="([^"]*)"', html):
                        self.assertNotRegex(style, r"#[0-9a-fA-F]{3,8}\b|rgb\(")
                        for name in re.findall(r"var\(--mkd-([a-z0-9-]+)\)", style):
                            for appearance in ("light", "dark"):
                                value = tokens[appearance].get(name)
                                if value is not None and re.match(r"#|rgb", value):
                                    self.assertTrue(self._levels(appearance)(value), f"{name}: {value}")

    def test_swatches_are_line_drawings(self):  # C1: a colour is drawn as an outlined box, never filled
        css = (SHARED / "packs" / "nls" / "pack.css").read_text(encoding="utf-8")
        for needle in (".mkd-color", ".mkd-swatches", ".mkd-picture", ".mkd-chart__bar", ".mkd-toggle", ".mkd-slider",
                       ".mkd-progress"):
            self.assertIn(needle, css)

    def test_example_site_page_shows_every_example(self):  # C6, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "nls.md").read_text(encoding="utf-8")
        for pid in self.EXAMPLES:
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn('import "nls/console"', page)


class NextstepPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C22, C23) and TC-3 (C11) for NeXTSTEP, which has no requirement of its own: NeXTSTEP 3.3
    on the MegaPixel display's four greys, compared with toastytech's NeXTSTEP 2.0 and 3.3 screenshots (SRC-18#refs)."""

    PACK = "nextstep"
    SAMPLED = ("Dock", "DockTile", "CategoryTile")
    EXAMPLE_NEEDLES = ('Menu("Workspace")', 'SubmenuItem("Info")', 'SubmenuItem("Services")', 'MenuItem("Hide", shortcut: "h")',
                       'MenuItem("Log Out", shortcut: "q")', 'Window("File Viewer")', "Shelf {", "available on hard disk",
                       "PathView {", 'FileIcon("/", icon: "computer")', "NXBrowser {", "BrowserColumn {",
                       'DockTile(icon: "Workspace")', 'DockTile("Recycler", icon: "Recycler")')
    #: C23: the MegaPixel display's two-bit greyscale, in both appearances.
    PALETTE = {"#000000", "#555555", "#aaaaaa", "#ffffff"}
    NOTICE = "NeXT, the NeXT logo and NeXTSTEP are trademarks of Apple Inc."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("nextstep")
        cls.css = (SHARED / "packs" / "nextstep" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C22: the MegaPixel display
        self.assertEqual(self.pack["sizes"]["screen"], [1120, 832])

    def test_period(self):  # C23, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(period["palette"], ["#000000", "#555555", "#aaaaaa", "#ffffff"])
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("folder", "folder"), ("doc", "document"), ("doc.text", "document"), ("app", "application"),
                          ("house", "home"), ("archivebox", "disk"), ("trash", "recycler"), ("printer", "printer"),
                          ("envelope", "mail"), ("clock", "clock"), ("calendar", "calendar"), ("number", "calculator"),
                          ("book", "librarian"), ("square.and.pencil", "edit"), ("pencil", "edit"),
                          ("gear", "preferences"), ("checkmark", "check"), ("arrow.up", "arrowUp"),
                          ("arrow.down", "arrowDown"), ("photo", "picture")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_glyphs(self):  # C23, R-PACK-031.C8: the Workspace's and the applications' own icons
        for name in ("nextLogo", "folder", "document", "application", "home", "computer", "disk", "recycler", "mail",
                     "edit", "terminal", "preferences", "librarian", "improv", "deleteSign", "find", "compose", "reply",
                     "mailboxes", "arrowUp", "arrowDown"):
            self.assertIn(name, self.pack["glyphs"], name)
        for app, glyph in (("Workspace", "nextLogo"), ("Mail", "mail"), ("Edit", "edit"), ("Terminal", "terminal"),
                           ("Recycler", "recycler"), ("Improv", "improv"), ("Preferences", "preferences")):
            self.assertEqual(self.pack["icons"][app], glyph, app)
        res = render('DockTile("Mail", icon: "Mail")', RenderOptions(pack="nextstep", device="fit"))
        self.assertIn('data-icon="nextstep:mail"', res.html)
        # Mail's buttons whose glyph names the shared set would resolve elsewhere (delete → trash)
        for app, glyph in (("Delete", "deleteSign"), ("Compose", "compose")):
            self.assertEqual(self.pack["period"]["icons"][app], glyph, app)
            res = render(f'ImageButton("{app}", icon: "{app}")', RenderOptions(pack="nextstep", device="fit"))
            self.assertIn(f'data-icon="nextstep:{glyph}"', res.html)

    def test_tokens_are_the_four_greys(self):  # C23, R-PACK-031.C4
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {c.lower() for v in tokens.values() if isinstance(v, str) for c in re.findall(r"#[0-9a-fA-F]{6}\b", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
            self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", " ".join(str(v) for v in tokens.values())), [], mode)
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        # the light screen: a dark grey workspace, light grey windows, the key window's title black
        self.assertEqual({k: light[k] for k in ("desktop", "face", "title-key", "title-key-fg", "title-inactive", "sel")},
                         {"desktop": "#555555", "face": "#aaaaaa", "title-key": "#000000", "title-key-fg": "#ffffff",
                          "title-inactive": "#aaaaaa", "sel": "#ffffff"})
        # the dark screen defines its own desktop, map and menu colours, never base's
        for key in ("desktop", "map-land", "map-water", "map-park", "map-road", "menu-sel", "menu-bg", "callout"):
            self.assertIn(key, dark, key)
        self.assertEqual(dark["desktop"], "#000000")
        self.assertIn("filter: var(--mkd-imagery)", self.css)

    def test_logo_and_trademarks(self):  # C22, R-PACK-008.C11, ADR-16.D1: the NeXT cube tops the Dock
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("nextLogo", self.pack["glyphs"])
        self.assertIn('--mkd-next-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-next-logo)", self.css)
        self.assertIn("var(--mkd-logo-cube)", self.css)
        res = render('DockTile(icon: "Workspace")', RenderOptions(pack="nextstep", device="fit"))
        self.assertIn('data-icon="nextstep:nextLogo"', res.html)

    def test_category_tile(self):  # C22: Lotus Improv's category tiles
        tile = self.pack["elements"]["CategoryTile"]
        self.assertEqual(tile["role"], "chip")
        self.assertEqual(tile["defaults"], {"variant": "category"})
        self.assertIn('.mkd-chip[data-variant="category"]', self.css)

    #: C22, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("nextstep-desktop", "nextstep-running", "nextstep-improv")
    #: What each example must show (C22).
    NEEDLES = {
        "nextstep-desktop": EXAMPLE_NEEDLES,
        "nextstep-running": ('Menu("Mail")', 'SubmenuItem("Message")', 'TornOffMenu("Message")',
                             'Window("Active.mbox — ~/Mailboxes")', "ButtonRow {", 'IconButton(icon: "Previous")',
                             'IconButton(icon: "Next")', 'ImageButton("Delete", icon: "Delete")',
                             'ImageButton("Compose", icon: "Compose")', 'ImageButton("Mailboxes", icon: "Mailboxes")',
                             'ImageButton("Find", icon: "Find")', "TableView(", "SplitView {",
                             'Window("north-quay.rtf — ~/Survey")', "Ruler {", "TextView(", ".variant(.inactive)",
                             'MiniWindow(', 'DockTile(icon: "Workspace")', 'DockTile("Recycler", icon: "Recycler")'),
        "nextstep-improv": ('Menu("Improv")', 'SubmenuItem("Worksheet")', 'Window("Sales Plan: Worksheet")',
                            'CategoryTile("Year")', 'CategoryTile("Quarter")', 'CategoryTile("Product")', "TableView(",
                            'Text("Formulas")', "groupsum(", 'Window("Sales Plan: Chart")', "Chart(",
                            ".variant(.inactive)", 'DockTile(icon: "Workspace")', 'DockTile("Improv", icon: "Improv")'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"nextstep-running": ("Mail", "Edit"), "nextstep-improv": ("Lotus Improv",)}

    def test_system_examples(self):  # C22, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "nextstep" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["nextstep"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("NeXTSTEP 3.3: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="nextstep", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_the_four_greys(self):  # C22, C23
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
                self.assertLessEqual(colours, self.PALETTE)
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "gray", "primary", "secondary", "background"})

    def test_one_key_window_per_screen(self):  # C22: only the key window has a black title bar
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                windows = re.findall(r"^  Window\(", src, re.M)
                other = re.findall(r"^  \.variant\(\.(?:inactive|main)\)", src, re.M)
                self.assertEqual(len(windows) - len(other), 1)

    def test_no_shared_example_is_left_out(self):  # C23: every shared example is drawn in NeXTSTEP's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("nextstep", entry.get("omit", []))
                    self.assertNotIn("nextstep", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "nextstep.md").read_text(encoding="utf-8")
        for pid in ("nextstep-desktop", "nextstep-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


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


class IrixPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-033 TC-1 step 1: SGI IRIX 6.5 with the IRIX Interactive Desktop (the Indigo Magic look), compared with
    the GUI Gallery's IRIX 6.5 screenshots (SRC-26#refs)."""

    PACK = "irix"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"IrixDesktop": "canvas", "Toolchest": "card", "ToolchestMenu": "menu", "Window": "card",
             "MinimizedIcon": "label", "HomeIcon": "label", "FolderIcon": "label", "FileIcon": "label",
             "CdromIcon": "label", "DumpsterIcon": "label", "CameraIcon": "label", "MicIcon": "label",
             "DirectoryView": "card", "ContentViewer": "vstack", "DesktopOverview": "card", "Thumbwheel": "slider",
             "OptionMenu": "select", "WinTerm": "card", "JotWindow": "card", "SystemManager": "card",
             "AboutIrix": "card", "Alert": "dialog"}
    #: C9: every own element declares a sample showing its job.
    SAMPLED = tuple(ROLES) + ("SgiLogo", "IconView", "Desk", "DeskWindow", "MenuBar", "MenuTitle")
    EXAMPLE_NEEDLES = ("IrixDesktop {", "Toolchest {", 'ToolchestMenu("Desktop")', 'ToolchestMenu("Selected")',
                       'ToolchestMenu("Find")', 'ToolchestMenu("System")', 'ToolchestMenu("Help")', 'HomeIcon("guest")',
                       "CdromIcon()", "DumpsterIcon()", "CameraIcon()", "MicIcon()",
                       'DirectoryView("/usr/people/guest"', "Thumbwheel(", "IconView {", "ContentViewer {")
    #: C3: the IRIX 6.5 default scheme, read from the reference screenshots by hand.
    LIGHT = {"desktop": "#4c719e", "bg": "#c1c1c1", "bevel-light": "#e8e8e8", "bevel-dark": "#707070",
             "title-bg": "#a59f80", "title-fg": "#000000", "title-inactive-bg": "#808080",
             "title-inactive-fg": "#000000", "menu-bg": "#c1c1c1", "menu-fg": "#000000", "hilite-bg": "#c1c1c1",
             "hilite-fg": "#000000", "field-bg": "#c1c1c1", "select-bg": "#e8e8e8", "icon-label-fg": "#ffffff",
             "icon-label-file": "#ffffbf", "path-bg": "#b98e8e", "view-bg": "#729c9c", "viewer-bg": "#5f5f5f",
             "button-bg": "#aaaaaa", "radio-on": "#0000ff", "check-mark": "#dd0000"}
    NOTICE = ("Silicon Graphics, SGI, IRIX and the SGI cube logo are trademarks of Hewlett Packard Enterprise "
              "Development LP.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("irix")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]
        cls.css = (SHARED / "packs" / "irix" / "pack.css").read_text(encoding="utf-8")

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "irix")
        self.assertIn("IRIX 6.5", self.pack["framework"])
        self.assertIn("Indigo Magic", self.pack["framework"])
        self.assertEqual(self.pack["version"], "IRIX 6.5")
        self.assertEqual(self.pack["modules"], ["IRIX", "IndigoMagic", "SGIMotif", "SGI"])  # Motif is cde's
        self.assertTrue(PackRegistry().get("irix"))

    def test_device_sizes_and_chrome(self):  # C2: the 1280 x 1024 screen; a window device drawn as a 4Dwm window
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [1280, 1024], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [640, 480])
        self.assertEqual(self.pack["chrome"]["window"], "window")
        # the bezel is an outline, outside the screen (R-DEV-001.C4)
        self.assertIn('.mkd-frame[data-chrome="none"] { border: 0; outline: 12px solid var(--mkd-bezel); }', self.css)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertTrue(self.light["font"].startswith("Helvetica"), self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: the desktop had no dark appearance
        self.assertEqual(self.dark, self.light)
        self.assertEqual(self.dark["desktop"], "#4c719e")
        self.assertNotIn("data-appearance", self.css)

    def test_elements_and_modifiers(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)
        self.assertEqual(self.pack["modifiers"]["inactive"], {"attr": "variant", "value": "inactive"})
        self.assertEqual(self.pack["modifiers"]["iconSize"], {"attr": "size"})

    def test_toolchest(self):  # C5: the titles, each opening a submenu at its right
        res = render(self.pack["elements"]["Toolchest"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('class="mkd-card__title">Toolchest<', res.html)
        titles = re.findall(r'data-el="ToolchestMenu".*?<span class="mkd-button__label">([^<]+)<', res.html)
        self.assertEqual(titles, ["Desktop", "Selected", "Find", "System", "Help"])
        self.assertIn('.mkd-card[data-el="Toolchest"] .mkd-menu[data-el="ToolchestMenu"][data-open="true"] > '
                      '.mkd-menu__popup { position: absolute; left: 100%; }', self.css)
        self.assertIn('.mkd-card[data-el="Toolchest"]:not([data-positioned]) { position: absolute; left: 10px; '
                      'top: 10px;', self.css)

    def test_window_and_inactive(self):  # C4: the active title bar khaki, an inactive one grey
        res = render('VStack { Window("a") { Text("x") }; Window("b") { Text("y") }.inactive() }',
                     RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertEqual(res.html.count('data-el="Window"'), 2)
        self.assertEqual(res.html.count('data-variant="inactive"'), 1)
        for needle in ("--irix-f: var(--mkd-title-bg)", "--irix-f: var(--mkd-title-inactive-bg)", "--irix-wm-menu",
                       "--irix-wm-min", "--irix-wm-max", "calc(100% - 24px)"):
            self.assertIn(needle, self.css)

    def test_desktop_icons_are_vector_and_scale(self):  # C5: scalable vector shapes at the size .iconSize gives
        for name, icon in (("HomeIcon", "home"), ("CdromIcon", "cdrom"), ("DumpsterIcon", "dumpster"),
                           ("CameraIcon", "camera"), ("MicIcon", "mic"), ("FolderIcon", "folder"), ("FileIcon", "file")):
            res = render(f'{name}("x").iconSize(96)', RenderOptions(pack="irix", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], name)
            self.assertIn(f'data-icon="irix:{icon}"', res.html, name)
            self.assertIn('data-size="96"', res.html, name)
            self.assertIn("<svg", res.html, name)
        self.assertIn('.mkd-label[data-size="96"] { --irix-icon: 96px; }', self.css)
        # the defaults name the desktop's own icons
        res = render("CdromIcon()", RenderOptions(pack="irix", device="fit"))
        self.assertIn(">CDROM<", res.html)
        res = render("DumpsterIcon()", RenderOptions(pack="irix", device="fit"))
        self.assertIn(">dumpster<", res.html)

    def test_directory_view(self):  # C7: path field, roller at the left, icons, Content Viewer
        res = render(self.pack["elements"]["DirectoryView"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-el="Thumbwheel" data-variant="thumbwheel" data-orientation="vertical"', res.html)
        self.assertIn('data-el="IconView"', res.html)
        self.assertIn("/usr/people/guest</span>", res.html)
        for needle in ('[data-el="DirectoryView"] > .mkd-card__body { display: grid; grid-template-columns: 30px',
                       'var(--mkd-path-bg)', 'var(--mkd-view-bg)', 'var(--mkd-viewer-bg)', '[data-el="ContentViewer"]'):
            self.assertIn(needle, self.css)

    def test_desktop_overview(self):  # C7: the desks, the current one highlighted
        res = render(self.pack["elements"]["DesktopOverview"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertEqual(res.html.count('data-el="Desk"'), 2)
        self.assertEqual(res.html.count('data-el="DeskWindow"'), 3)
        self.assertIn('[data-el="Desk"][data-selected="true"] { outline: 2px solid var(--mkd-desk-current);', self.css)

    def test_motif_controls(self):  # C6
        for needle in ('[data-variant="thumbwheel"]', "repeating-linear-gradient(90deg", ".mkd-radio__dot", "rotate: 45deg",
                       "var(--irix-check)", ".mkd-select .mkd-field__control::after", "var(--irix-sunken-2)",
                       '[data-variant="scrollbar"]'):
            self.assertIn(needle, self.css)
        res = render(self.pack["elements"]["Thumbwheel"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertIn('class="mkd-slider__value">64<', res.html)

    def test_period(self):  # C10, R-PACK-031.C1: thousands of colours, photographs shown as they are
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in (("doc", "file"), ("doc.text", "file"), ("folder", "folder"), ("house", "home"),
                          ("trash", "dumpster"), ("opticaldisc", "cdrom"), ("camera", "camera"), ("mic", "mic"),
                          ("terminal", "winterm"), ("pencil", "jot"), ("gear", "sysmgr"), ("app", "executable"),
                          ("printer", "printer"), ("envelope", "mail"), ("info.circle", "info"),
                          ("exclamationmark.triangle", "warning"), ("xmark.circle", "error"),
                          ("questionmark.circle", "help"), ("checkmark", "check"), ("chevron.down", "arrowDown"),
                          ("photo", "image"), ("film", "movie")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # R-PACK-031.C5: IRIX had no search field with a magnifier
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # C11, R-PACK-008.C11, ADR-16.D1/D4: the cube, drawn here, never fetched
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("sgiLogo", self.pack["glyphs"])
        self.assertIn('--mkd-sgi-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-sgi-logo)", self.css)
        self.assertNotRegex(self.css, r"url\([\"']?https?:")
        self.assertIn('[data-el="AboutIrix"] > .mkd-card__body::before', self.css)
        res = render(self.pack["elements"]["ToolchestMenu"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('>System<', res.html)
        popup = res.html[res.html.index('class="mkd-menu__popup"'):]
        self.assertLess(popup.index('data-icon="irix:sgiLogo"'), popup.index("About This System"))

    def test_stylesheet_partial_free_of_copies(self):  # C12: nothing copied from cde; the 4Dwm rules are its own
        self.assertNotIn("@import", self.css)
        self.assertNotIn("--cde-", self.css)

    def test_retro_group_place(self):  # C1: after win31, before win95 (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("win31") + 1], "irix")
        self.assertEqual(retro[retro.index("irix") + 1], "win95")

    #: C9: the pack's own examples, in gallery order.
    EXAMPLES = ("irix-desktop", "irix-running", "irix-winterm", "irix-jot", "irix-system-manager")
    #: What each example must show (C9, SRC-26#apps), written by hand.
    NEEDLES = {
        "irix-desktop": EXAMPLE_NEEDLES,
        "irix-running": ("IrixDesktop {", "Toolchest {", 'ToolchestMenu("Desktop")', 'HomeIcon("guest")', "CdromIcon()",
                         "DumpsterIcon()", "CameraIcon()", "MicIcon()", "MinimizedIcon(", "DesktopOverview {",
                         'Desk("Desk 1")', 'Desk("Desk 2")', "  .selected()", "WinTerm(", "JotWindow(",
                         'MenuTitle("File")', 'MenuTitle("Search")', "guest@octane"),
        "irix-winterm": ("IrixDesktop {", "Toolchest {", 'WinTerm("winterm")', "guest@octane 1%", "uname -a",
                         "IRIX64 octane 6.5", "hinv", "MIPS R10000", "Main memory size", "Graphics board"),
        "irix-jot": ("IrixDesktop {", "Toolchest {", 'JotWindow("jot - ', 'MenuTitle("File")', 'MenuTitle("Edit")',
                     'MenuTitle("Search")', 'MenuTitle("Format")', 'MenuTitle("Help")'),
        "irix-system-manager": ("IrixDesktop {", "Toolchest {", 'SystemManager("System Manager on octane"',
                                'MenuTitle("File")', 'MenuTitle("Help")', 'Text("System Manager")', 'Link("Overview")',
                                'Link("About This System")', 'Link("Search")', 'Link("Software")',
                                'Link("Hardware and Devices").selected()', 'Link("Security and Access Control")',
                                'Link("Networking and Connectivity")', 'Link("Files and Data")',
                                'Link("System Performance")', 'Text("Hardware and Devices")'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"irix-running": ("winterm", "jot", "Desks Overview"), "irix-winterm": ("winterm",),
                    "irix-jot": ("jot",), "irix-system-manager": ("System Manager",)}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "irix" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["irix"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("IRIX 6.5: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="irix", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_pack_colours(self):  # C3, C9: colours come from the pack's tokens, never written in
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"desktop", "primary", "background"})

    def test_one_active_window_per_desktop(self):  # C4, C9: only the front window is active
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^  (?:Toolchest|Window|DirectoryView|DesktopOverview|WinTerm|JotWindow|SystemManager|"
                                  r"AboutIrix)\b", src, re.M)
                inactive = re.findall(r"^  \.inactive\(\)", src, re.M)
                self.assertEqual(len(tops) - len(inactive), 1)

    def test_running_desktop(self):  # C9: winterm in front of jot, a minimised application, the Desks Overview
        src = (SHARED / "patterns" / "irix-running.mockitdown").read_text(encoding="utf-8")
        tops = re.findall(r"^  (Toolchest|DesktopOverview|WinTerm|JotWindow)\b", src, re.M)
        self.assertEqual(tops[-1], "WinTerm")  # drawn last, so on top
        self.assertLess(tops.index("JotWindow"), tops.index("WinTerm"))
        res = render(src, RenderOptions(pack="irix", device="desktop", chrome="none"))
        self.assertEqual(res.html.count('data-el="MinimizedIcon"'), 1)
        self.assertEqual(res.html.count('data-el="Desk"'), 2)
        self.assertEqual(res.html.count('data-el="Desk" data-selected="true"'), 1)

    def test_system_manager_categories(self):  # C8, C9: the categories at the left, the chosen one's tasks at the right
        res = render((SHARED / "patterns" / "irix-system-manager.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="irix", device="desktop", chrome="none"))
        self.assertEqual(re.findall(r'data-el="Link" data-selected="true"[^>]*>([^<]+)<', res.html),
                         ["Hardware and Devices"])
        # the System Manager's colours, read from the reference's About This System screenshot by hand
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            self.assertEqual({k: tokens.get(k, "").lower() for k in ("manager-bg", "page-bg", "bullet-on", "bullet-off")},
                             {"manager-bg": "#3e7188", "page-bg": "#ffffe7", "bullet-on": "#00aa55",
                              "bullet-off": "#555555"}, mode)
        for needle in ('[data-el="SystemManager"] > .mkd-card__body > :nth-child(1 of :not([data-el="MenuBar"]))',
                       '[data-el="SystemManager"] > .mkd-card__body > :nth-child(2 of :not([data-el="MenuBar"]))',
                       '.mkd-link[data-selected="true"]::before', "var(--mkd-bullet-on)"):
            self.assertIn(needle, self.css)

    def test_desktop_icons_line_up_unpositioned(self):  # C5: no .position on the desktop icons
        src = (SHARED / "patterns" / "irix-desktop.mockitdown").read_text(encoding="utf-8")
        for name in ("CameraIcon", "MicIcon", "HomeIcon", "DumpsterIcon", "CdromIcon"):
            line = next(ln for ln in src.splitlines() if ln.strip().startswith(name + "("))
            self.assertNotIn(".position(", line, name)
        self.assertNotIn('import "', src)

    def test_no_shared_example_is_left_out(self):  # C10: truecolor, so every shared example is shown as it is
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("irix", entry.get("omit", []))
                    self.assertNotIn("irix", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # C9, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "irix.md").read_text(encoding="utf-8")
        for pid in ("irix-desktop", "irix-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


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


class MacOS9PackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C28, C29) and TC-3 (C11) for Mac OS 9, which has no requirement of its own: Mac OS 9.2
    with the Platinum appearance on the 800 x 600 screen in millions of colours, compared with toastytech's Mac OS 9.2.2
    screenshots (SRC-18#refs)."""

    PACK = "macos9"
    SAMPLED = ("Ruler", "MetalWindow", "RoundButton", "TimeBar", "TimeSlider", "AppleMenu", "ApplicationMenu")
    EXAMPLE_NEEDLES = ("Desktop {", "MenuBar {", "AppleMenu(open: true) {", 'MenuItem("About This Computer")',
                       'MenuItem("Apple System Profiler", systemImage: "systemProfiler")',
                       'MenuItem("Calculator", systemImage: "calculator")', 'MenuItem("Chooser", systemImage: "chooser")',
                       'MenuItem("Control Panels", systemImage: "controlPanels")',
                       'MenuItem("Key Caps", systemImage: "keyCaps")',
                       'MenuItem("Network Browser", systemImage: "networkBrowser")',
                       'MenuItem("Sherlock 2", systemImage: "sherlock")', 'MenuItem("Stickies", systemImage: "stickies")',
                       'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("View")', 'MenuTitle("Window")',
                       'MenuTitle("Special")', 'MenuTitle("Help")', 'ApplicationMenu("Finder")',
                       'Finder("Macintosh HD", systemImage: "hardDisk")', "InfoBar(", 'Folder("System Folder")',
                       'Folder("Applications (Mac OS 9)")', 'Disk("Macintosh HD")', "TrashIcon()", "ControlStrip {",
                       "ControlStripModule(")
    #: C29: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "document"), ("folder", "folder"), ("trash", "trash"),
                    ("archivebox", "hardDisk"), ("app", "application"), ("printer", "printer"), ("checkmark", "check"),
                    ("gear", "controlPanels"), ("globe", "internet"), ("envelope", "mail"), ("photo", "picture"),
                    ("play", "qtPlay"), ("pause", "qtPause"), ("speaker", "sound"), ("clock", "clock"),
                    ("number", "calculator"), ("questionmark.circle", "help"), ("apple.logo", "appleLogo"),
                    ("doc.on.doc", "copy"), ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown"),
                    ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"))
    NOTICE = ("Apple, the Apple logo, Macintosh, Mac OS, Finder, AppleWorks, SimpleText, QuickTime and Sherlock are "
              "trademarks of Apple Inc.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("macos9")
        cls.css = (SHARED / "packs" / "macos9" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C28: the 800 x 600 screen of toastytech's Mac OS 9.2.2 screenshots
        self.assertEqual(self.pack["sizes"]["screen"], [800, 600])
        self.assertEqual(self.pack["chrome"]["screen"], "none")

    def test_period(self):  # C29, R-PACK-031.C1, ADR-25: millions of colours
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # C5: the search field keeps no magnifier, so the magnifier is no period icon
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_glyphs(self):  # C29, R-PACK-031.C8: the Finder's, the applications' and the Control Strip's icons
        for name in ("appleLogo", "finder", "hardDisk", "cdrom", "folder", "document", "application", "trash",
                     "simpleText", "appleWorks", "quickTime", "sherlock", "calculator", "chooser", "controlPanels",
                     "favorites", "keyCaps", "networkBrowser", "recent", "remoteAccess", "scrapbook", "speakable",
                     "stickies", "systemProfiler", "printer", "check", "help", "clock", "mail", "picture", "movie",
                     "sound", "monitor", "appleTalk", "fileSharing", "internet", "save", "cut", "copy", "paste",
                     "qtPlay", "qtPause", "qtRewind", "qtForward", "qtStepBack", "qtStepForward",
                     "arrowUp", "arrowDown", "arrowLeft", "arrowRight"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("Finder", "finder"), ("SimpleText", "simpleText"), ("AppleWorks", "appleWorks"),
                             ("QuickTime Player", "quickTime"), ("Sherlock", "sherlock"), ("Trash", "trash"),
                             ("Control Panels", "controlPanels"), ("Sound", "sound"), ("Monitor", "monitor")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons (none falls through to the shared set)
        for alias, target in self.pack["icons"].items():
            self.assertIn(target, self.pack["glyphs"], alias)
        res = render('Label("Macintosh HD", systemImage: "archivebox")', RenderOptions(pack="macos9", device="fit"))
        self.assertIn('data-icon="macos9:hardDisk"', res.html)
        res = render('ApplicationMenu("Finder")', RenderOptions(pack="macos9", device="fit"))
        self.assertIn('data-icon="macos9:finder"', res.html)

    def test_light_tokens(self):  # C28: the Mac OS 9.2 desktop and Platinum greys, read from the screenshots
        expected = {"desktop": "#31427b", "plat": "#dddddd", "plat-hi": "#ffffff", "plat-lo": "#999999",
                    "outline": "#000000", "logo-1": "#61bb46", "logo-2": "#fdb827", "logo-3": "#f5821f",
                    "logo-4": "#e03a3e", "logo-5": "#963d97", "logo-6": "#009ddc"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C29: the dark platinum scheme defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        self.assertNotEqual(dark["desktop"].lower(), light["desktop"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C28, R-PACK-008.C11, ADR-16.D1: the six-colour Apple logo on the Apple menu
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        apple = self.pack["elements"]["AppleMenu"]
        self.assertEqual(apple["defaults"]["icon"], "appleLogo")
        self.assertNotIn("neutral", apple["doc"])
        res = render("AppleMenu()", RenderOptions(pack="macos9", device="fit"))
        self.assertIn('data-icon="macos9:appleLogo"', res.html)
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="macos9", device="fit"))
        self.assertIn('data-icon="macos9:appleLogo"', res.html)
        self.assertIn('--mkd-apple-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-apple-logo)", self.css)
        for n in range(1, 7):
            self.assertIn(f"var(--mkd-logo-{n})", self.css)
        self.assertNotIn("neutral", self.css)

    def test_new_elements(self):  # C28: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("Ruler", "divider"), ("MetalWindow", "card"), ("RoundButton", "button"),
                           ("TimeBar", "hstack"), ("TimeSlider", "slider")):
            self.assertEqual(elements[name]["role"], role, name)
        self.assertEqual(elements["MetalWindow"]["defaults"]["variant"], "metal")
        self.assertEqual(elements["ApplicationMenu"]["defaults"]["icon"], "finder")

    #: C28, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("macos9-desktop", "macos9-running", "macos9-quicktime")
    #: What each example must show (C28).
    NEEDLES = {
        "macos9-desktop": EXAMPLE_NEEDLES,
        "macos9-running": ("AppleMenu()", 'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("Format")',
                           'MenuTitle("Font")', 'MenuTitle("Size")', 'MenuTitle("Style")', 'MenuTitle("Outline")',
                           'MenuTitle("Window")', 'ApplicationMenu("AppleWorks", icon: "appleWorks")',
                           'Window("Read Me", systemImage: "simpleText")', 'Window("Letter (WP)", systemImage: "appleWorks")',
                           "Toolbar {", "Ruler()", 'Disk("Macintosh HD")', "TrashIcon()", "ControlStrip {"),
        "macos9-quicktime": ("AppleMenu()", 'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("Movie")',
                             'MenuTitle("Favorites")', 'MenuTitle("Window")', 'MenuTitle("Help")',
                             'ApplicationMenu("QuickTime Player", icon: "quickTime")', 'MetalWindow("Harbour.mov")',
                             "Canvas {", "TimeBar {", "TimeSlider(", 'RoundButton(icon: "qtPause")',
                             'RoundButton(icon: "qtRewind")', 'RoundButton(icon: "qtForward")',
                             'Finder("Movies", systemImage: "folder")', 'Disk("Macintosh HD")', "TrashIcon()",
                             "ControlStrip {"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"macos9-running": ("AppleWorks", "SimpleText"), "macos9-quicktime": ("QuickTime Player",)}
    #: The frontmost application of each example, whose name the Application menu shows.
    FRONT = {"macos9-desktop": "Finder", "macos9-running": "AppleWorks", "macos9-quicktime": "QuickTime Player"}

    def test_system_examples(self):  # C28, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "macos9" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["macos9"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("Mac OS 9: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="macos9", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C28: colours come from the pack's tokens, never from the pattern
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "background"}, tokens)

    def test_one_active_window(self):  # C28: only the front window is active, its title bar striped
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^  (?:Window|Finder|MetalWindow)\(", src, re.M)
                inactive = re.findall(r"^  \.inactive\(\)", src, re.M)
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - len(inactive), 1)

    def test_menu_bar(self):  # C28: the Apple menu first, the frontmost application's menu last
        for pid in self.EXAMPLES:
            res = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                         RenderOptions(pack="macos9", device="screen", chrome="none"))
            with self.subTest(pattern=pid):
                bar = re.search(r'data-el="MenuBar".*', res.html, re.S).group(0)
                self.assertLess(bar.index('data-el="AppleMenu"'), bar.index('data-el="MenuTitle"'))
                self.assertIn(self.FRONT[pid], re.search(r'data-el="ApplicationMenu".*', bar, re.S).group(0)[:2000])
                self.assertEqual(res.html.count('data-el="AppleMenu"'), 1)
                self.assertEqual(res.html.count('data-el="ApplicationMenu"'), 1)
                self.assertIn('data-icon="macos9:appleLogo"', res.html)

    def test_no_shared_example_is_left_out(self):  # C29: every shared example is drawn in Mac OS 9's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("macos9", entry.get("omit", []))
                    self.assertNotIn("macos9", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "macos9.md").read_text(encoding="utf-8")
        for pid in ("macos9-desktop", "macos9-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral", page)


class CdePackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C30, C31) and TC-3 (C11) for CDE, which has no requirement of its own: the Common
    Desktop Environment of Solaris 8 in the Solaris default palette on a Sun's 1152 x 900 screen in 256 colours,
    compared with toastytech's Solaris 8 CDE screenshots (SRC-18#refs)."""

    PACK = "cde"
    SAMPLED = ("DtWindowIcon", "IconPath", "CalendarMonth", "CalendarDay", "SolarisLogo", "FrontPanel",
               "WorkspaceSwitch")
    EXAMPLE_NEEDLES = ("Workspace {", 'DtWindowIcon("Terminal", icon: "terminal")',
                       'DtWindowIcon("Calculator", icon: "calculator")', 'DtWindow("File Manager - dana")',
                       "XmMainWindow {", "XmMenuBar {", 'XmCascadeButton("File")', 'XmCascadeButton("Selected")',
                       'XmCascadeButton("View")', 'XmCascadeButton("Help")', "IconPath {", 'DtIcon("/", icon: "folder")',
                       'DtIcon("dana", icon: "folder")', 'XmTextField(text: "/export/home/dana")', "DtIconGrid {",
                       'DtIcon("..(go up)", icon: "goUp")', 'DtIcon("budget.txt", icon: "textFile").selected()',
                       'DtIcon("plot.pm", icon: "image")', 'DtIcon("logo.bm", icon: "bitmap")', "StatusLine {",
                       "FrontPanel {", "WorkspaceSwitch {", 'WorkspaceButton("One").selected()',
                       'WorkspaceButton("Two")', 'WorkspaceButton("Three")', 'WorkspaceButton("Four")',
                       'SwitchControl("Lock", icon: "lock")', 'SwitchControl("Busy", icon: "globe")',
                       'SwitchControl("Exit", icon: "exit")')
    #: C31: the static colours of CDE's icons (eight colours and eight greys), as the Icon Editor shows them in
    #: toastytech's screenshots (a 15-bit capture of the 256-colour screen).
    STATIC = ["#000000", "#ffffff", "#ff1042", "#39ff31", "#5252ff", "#ffff00", "#00ffff", "#ff00ff",
              "#dedede", "#bdbdbd", "#adadad", "#949494", "#737373", "#636363", "#424242", "#212121"]
    #: C31: the colour sets of the Solaris default palette (background, top and bottom shadow, select), the text
    #: background, the workspace buttons' set and the Solaris backdrop's three shades, read from the screenshots.
    LIGHT_SETS = ["#adb5c6", "#dedee7", "#5a636b", "#9494a5", "#b54a7b", "#deadc6", "#522139", "#fff7ef",
                  "#63639c", "#b5b5d6", "#29294a", "#524a8c", "#5a529c", "#31315a"]
    #: C31: the dark appearance's sets (CDE's Charcoal palette, a teal active frame) and its backdrop's shades.
    DARK_SETS = ["#5a5e62", "#8c9195", "#2c2e31", "#46494d", "#87b4b0", "#c5dddb", "#4a6a67", "#3a3d40",
                 "#2f3437", "#3a3f42", "#1e2022"]
    #: C31: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "textFile"), ("doc.richtext", "textFile"), ("folder", "folder"),
                    ("photo", "image"), ("archivebox", "homeFolder"), ("tray", "mailbox"), ("envelope", "letter"),
                    ("paperplane", "letter"), ("calendar", "calendar"), ("clock", "clock"), ("printer", "printer"),
                    ("questionmark.circle", "help"), ("trash", "trash"), ("lock", "lock"), ("power", "exit"),
                    ("globe", "globe"), ("terminal", "terminal"), ("square.and.pencil", "textEditor"),
                    ("pencil", "textEditor"), ("gearshape", "styleManager"), ("slider.horizontal.3", "styleManager"),
                    ("square.grid.2x2", "appManager"), ("app", "executable"), ("number", "calculator"),
                    ("checkmark", "check"), ("checkmark.circle", "check"), ("xmark.circle", "error"),
                    ("exclamationmark.triangle", "warning"), ("info.circle", "information"), ("palette", "color"),
                    ("keyboard", "keyboard"), ("speaker", "beep"), ("display", "screen"), ("hourglass", "working"),
                    ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown"), ("chevron.left", "arrowLeft"),
                    ("chevron.right", "arrowRight"))
    NOTICE = "Sun, Sun Microsystems, Solaris and the Solaris logo are trademarks of Oracle and/or its affiliates."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("cde")
        cls.css = (SHARED / "packs" / "cde" / "pack.css").read_text(encoding="utf-8")
        cls.base = _pack_json("base")["tokens"]["light"]

    def test_screen_size(self):  # C30: a Sun workstation's 1152 x 900 screen
        self.assertEqual(self.pack["sizes"]["desktop"], [1152, 900])
        self.assertEqual(self.pack["device"], "desktop")

    def test_period(self):  # C31, R-PACK-031.C1, ADR-25: the 8-colour-set palette model on a 256-colour screen
        period = self.pack["period"]
        self.assertEqual(period["palette"], {"light": self.LIGHT_SETS + self.STATIC, "dark": self.DARK_SETS + self.STATIC})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # C5: the search field keeps no magnifier, so the magnifier is no period icon
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_glyphs(self):  # C31, R-PACK-031.C8: the Front Panel's, the File Manager's and Style Manager's icons
        for name in ("folder", "goUp", "document", "textFile", "image", "bitmap", "executable", "homeFolder",
                     "textEditor", "mailbox", "letter", "calendar", "clock", "printer", "help", "trash", "lock", "exit",
                     "globe", "terminal", "styleManager", "appManager", "calculator", "check", "error", "warning",
                     "information", "question", "working", "color", "font", "backdrop", "keyboard", "mouse", "beep",
                     "screen", "window", "startup", "arrowUp", "arrowDown", "arrowLeft", "arrowRight", "solarisLogo"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("Dtfile", "homeFolder"), ("Dtpad", "textEditor"), ("Dtterm", "terminal"),
                             ("Dtmail", "mailbox"), ("Dtcm", "calendar"), ("Dtclock", "clock"), ("Dtprint", "printer"),
                             ("Dtstyle", "styleManager"), ("Dthelp", "help"), ("Dtappmgr", "appManager"),
                             ("Dttrash", "trash"), ("Dtlock", "lock"), ("Dtexit", "exit"), ("Dtbusy", "globe"),
                             ("Dtcalc", "calculator"), ("file", "document"), ("error", "error"), ("warning", "warning"),
                             ("information", "information"), ("question", "question"), ("working", "working"),
                             ("Dtcolor", "color"), ("Dtfont", "font"), ("Dtbackdrop", "backdrop"),
                             ("Dtkeyboard", "keyboard"), ("Dtmouse", "mouse"), ("Dtbeep", "beep"),
                             ("Dtscreen", "screen"), ("Dtwindow", "window"), ("Dtstartup", "startup")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons (none falls through to the shared set)
        for alias, target in self.pack["icons"].items():
            self.assertIn(target, self.pack["glyphs"], alias)
        # the icons are drawn only in CDE's static icon colours, or in the current colour
        for name, body in self.pack["glyphs"].items():
            colours = {c.lower() for c in re.findall(r'(?:fill|stroke)="(#[0-9a-fA-F]{6})"', body)}
            self.assertLessEqual(colours, set(self.STATIC), name)
        res = render('DtIcon("Mail", icon: "folder")', RenderOptions(pack="cde", device="fit"))
        self.assertIn('data-icon="cde:folder"', res.html)
        res = render('FrontPanelControl("Mail", icon: "Dtmail")', RenderOptions(pack="cde", device="fit"))
        self.assertIn('data-icon="cde:mailbox"', res.html)
        res = render('Label("Archive", systemImage: "archivebox")', RenderOptions(pack="cde", device="fit"))
        self.assertIn('data-icon="cde:homeFolder"', res.html)

    def test_light_tokens(self):  # C30: the Solaris default palette, read from toastytech's Solaris 8 screenshots
        expected = {"bg": "#adb5c6", "ts": "#dedee7", "bs": "#5a636b", "sel": "#9494a5", "fg": "#000000",
                    "act": "#b54a7b", "act-ts": "#deadc6", "act-bs": "#522139", "act-fg": "#ffffff",
                    "inact": "#adb5c6", "inact-fg": "#000000", "field-bg": "#fff7ef", "term-bg": "#fff7ef",
                    "ws-1": "#63639c", "ws-2": "#63639c", "ws-3": "#63639c", "ws-4": "#63639c", "ws-fg": "#ffffff",
                    "ws-ts": "#b5b5d6", "ws-bs": "#29294a", "backdrop": "#524a8c", "backdrop-2": "#5a529c",
                    "backdrop-3": "#31315a", "desktop": "#524a8c", "view-bg": "#9494a5"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_tokens_are_palette_colours(self):  # C31, R-PACK-031.C4
        palettes = {"light": set(self.LIGHT_SETS + self.STATIC), "dark": set(self.DARK_SETS + self.STATIC)}
        for mode, palette in palettes.items():
            tokens = self.pack["tokens"][mode]
            colours = {c.lower() for v in tokens.values() if isinstance(v, str) for c in re.findall(r"#[0-9a-fA-F]{6}\b", v)}
            self.assertLessEqual(colours, palette, mode)
            self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", " ".join(str(v) for v in tokens.values())), [], mode)
        # every colour the stylesheet writes is one of the palettes'
        written = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", self.css)}
        self.assertLessEqual(written, palettes["light"] & palettes["dark"])
        self.assertNotIn("data-appearance", self.css)

    def test_both_appearances_define_every_colour(self):  # C31: no colour of base's leaks into either appearance
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            for key, value in self.base.items():
                if isinstance(value, str) and value.startswith("#"):
                    self.assertIn(key, tokens, f"{mode} {key}")
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)

    def test_logo_and_trademarks(self):  # C30, R-PACK-008.C11, ADR-16.D1: the Solaris logo of the default backdrop
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertEqual(self.pack["elements"]["SolarisLogo"]["defaults"]["name"], "solarisLogo")
        res = render("SolarisLogo()", RenderOptions(pack="cde", device="fit"))
        self.assertIn('data-icon="cde:solarisLogo"', res.html)
        self.assertIn('--mkd-solaris-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-solaris-logo)", self.css)
        # the backdrop tiles the embossed logo over the workspace's colour
        self.assertIn("var(--mkd-solaris-logo) 0 0 / 113px 88px repeat", self.css)

    def test_new_elements(self):  # C30: the parts the examples need
        elements = self.pack["elements"]
        for name, role in (("DtWindowIcon", "label"), ("IconPath", "hstack"), ("CalendarMonth", "grid"),
                           ("CalendarDay", "card"), ("SolarisLogo", "icon")):
            self.assertEqual(elements[name]["role"], role, name)
        self.assertEqual(elements["CalendarMonth"]["defaults"]["columns"], 7)
        self.assertEqual(elements["WorkspaceSwitch"]["defaults"]["columns"], 4)

    #: C30, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("cde-desktop", "cde-running", "cde-calendar")
    #: What each example must show (C30).
    NEEDLES = {
        "cde-desktop": EXAMPLE_NEEDLES,
        "cde-running": ("Workspace {", 'DtWindowIcon("File Manager", icon: "homeFolder")',
                        'DtWindow("Terminal")', "DtTerm(", 'DtWindow("Mailer - Inbox")', 'XmCascadeButton("Mailbox")',
                        'XmCascadeButton("Message")', 'XmCascadeButton("Attachments")', 'XmCascadeButton("Compose")',
                        'XmCascadeButton("Move")', 'Table(columns: ["Sender", "Subject", "Date and Time", "Size"]',
                        'XmPushButton("Reply to Sender")', 'DtWindow("Text Editor - notes.txt")',
                        'XmCascadeButton("Format")', 'XmCascadeButton("Options")', "XmScrolledText(", "FrontPanel {",
                        "WorkspaceSwitch {"),
        "cde-calendar": ("Workspace {", 'DtWindow("Style Manager")', 'DtIconButton("Color", icon: "Dtcolor")',
                         'DtIconButton("Startup", icon: "Dtstartup")', 'DtWindow("Calendar : dana@kestrel")',
                         'XmCascadeButton("Browse")', 'XmPushButton("Today")', 'XmPushButton("Month").selected()',
                         'XmLabel("November 2001")', "CalendarMonth {", 'CalendarDay("30")', "FrontPanel {",
                         "WorkspaceSwitch {"),
    }
    #: The applications each mimic imitates, named in its title.
    MIMIC_TITLES = {"cde-running": ("Text Editor", "Mailer", "Terminal"), "cde-calendar": ("Calendar", "Style Manager")}
    #: The active window of each example.
    ACTIVE = {"cde-desktop": "File Manager - dana", "cde-running": "Text Editor - notes.txt",
              "cde-calendar": "Calendar : dana@kestrel"}

    def test_system_examples(self):  # C30, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "cde" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["cde"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("CDE: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="cde", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C30: colours come from the pack's tokens, never from the pattern
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background"}, tokens)

    def test_one_active_window(self):  # C30: only the front window is active, its frame in the active colour set
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r'^  DtWindow\("([^"]*)"\)', src, re.M)
                inactive = re.findall(r"^  \.variant\(\.inactive\)", src, re.M)
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - len(inactive), 1)
                self.assertEqual(tops[-1], self.ACTIVE[pid])  # the active window is written last, so drawn on top

    def test_front_panel(self):  # C30: the Front Panel's controls in Solaris 8's order, the workspace switch between
        for pid in self.EXAMPLES:
            res = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                         RenderOptions(pack="cde", device="desktop", chrome="none"))
            with self.subTest(pattern=pid):
                panel = re.search(r'data-el="FrontPanel".*', res.html, re.S).group(0)
                icons = re.findall(r'data-icon="cde:([A-Za-z]+)"', panel)
                self.assertEqual([i for i in icons if i not in ("lock", "exit")],
                                 ["globe", "calendar", "homeFolder", "textEditor", "mailbox", "globe", "printer",
                                  "styleManager", "appManager", "help", "trash"])
                self.assertEqual(len(re.findall(r'data-variant="workspace"', panel)), 4)

    def test_no_shared_example_is_left_out(self):  # C31: every shared example is drawn in CDE's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("cde", entry.get("omit", []))
                    self.assertNotIn("cde", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "cde.md").read_text(encoding="utf-8")
        for pid in ("cde-desktop", "cde-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class AquaPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C32, C33) and TC-3 (C11) for Mac OS X Aqua, which has no requirement of its own: Mac OS X
    10.2 Jaguar on the 1024 x 768 screen in millions of colours, compared with toastytech's Mac OS X 10.1 screenshots
    (SRC-18#refs)."""

    PACK = "aqua"
    SAMPLED = ("AppleMenu", "SourceList", "SourceItem", "BookmarksBar", "Bookmark")
    EXAMPLE_NEEDLES = ("Desktop {", "MenuBar {", "AppleMenu(open: true) {", 'MenuItem("About This Mac")',
                       'MenuItem("Get Mac OS X Software…")', 'MenuItem("System Preferences…")', 'MenuItem("Dock")',
                       'MenuItem("Location")', 'MenuItem("Recent Items")', 'MenuItem("Force Quit…"', 'MenuItem("Sleep")',
                       'MenuItem("Restart…")', 'MenuItem("Shut Down…")', 'MenuItem("Log Out…"', 'AppMenu("Finder")',
                       'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("View")', 'MenuTitle("Go")',
                       'MenuTitle("Window")', 'MenuTitle("Help")', 'Window("Macintosh HD", systemImage: "hardDisk")',
                       "Toolbar {", 'ToolbarButton("Back", icon: "goBack")', 'ToolbarButton("Computer", icon: "computer")',
                       'ToolbarButton("Home", icon: "home")', 'ToolbarButton("Favorites", icon: "favorites")',
                       'ToolbarButton("Applications", icon: "applications")', "InfoBar(",
                       'FolderIcon("Applications", icon: "applications")', 'FolderIcon("Documents")', 'FolderIcon("Library")',
                       'FolderIcon("System")', 'FolderIcon("Users")', 'DiskIcon("Macintosh HD")', "Dock {",
                       'DockItem("Finder", icon: "finder")', 'DockItem("Mail", icon: "mail")',
                       'DockItem("iTunes", icon: "itunes")', 'DockItem("Safari", icon: "safari")',
                       'DockItem("System Preferences", icon: "systemPreferences")', "DockSeparator()",
                       'DockItem("Trash", icon: "trash")')
    #: C33: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "document"), ("folder", "folder"), ("trash", "trash"),
                    ("archivebox", "hardDisk"), ("opticaldisc", "cdrom"), ("app", "application"), ("house", "home"),
                    ("desktopcomputer", "computer"), ("heart", "favorites"), ("globe", "network"),
                    ("gear", "systemPreferences"), ("envelope", "mail"), ("photo", "picture"), ("film", "movie"),
                    ("music.note", "music"), ("play", "play"), ("pause", "pause"), ("backward", "previous"),
                    ("forward", "next"), ("speaker", "sound"), ("clock", "clock"), ("calendar", "ical"),
                    ("number", "calculator"), ("printer", "printer"), ("checkmark", "check"),
                    ("questionmark.circle", "help"), ("apple.logo", "appleLogo"), ("lock", "lock"),
                    ("person", "person"), ("wifi", "airport"), ("arrow.clockwise", "reload"),
                    ("arrowshape.turn.up.left", "reply"), ("square.and.pencil", "compose"), ("plus", "add"),
                    ("book", "bookmarks"), ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown"),
                    ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"))
    NOTICE = ("Apple, the Apple logo, Mac OS X, Aqua, Finder, iTunes, Safari, iChat, iPhoto, iCal, QuickTime and Sherlock "
              "are trademarks of Apple Inc.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("aqua")
        cls.css = (SHARED / "packs" / "aqua" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C32: the 1024 x 768 screen of toastytech's Mac OS X screenshots
        self.assertEqual(self.pack["sizes"]["screen"], [1024, 768])
        self.assertEqual(self.pack["chrome"]["screen"], "none")
        self.assertEqual(self.pack["version"], "Mac OS X 10.2")

    def test_period(self):  # C33, R-PACK-031.C1, ADR-25: millions of colours
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # C5: Jaguar had no search field control, so the magnifier is no period icon
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_glyphs(self):  # C33, R-PACK-031.C8: the Finder's, the Dock's and the applications' icons
        for name in ("appleLogo", "finder", "hardDisk", "cdrom", "folder", "document", "application", "trash", "home",
                     "computer", "favorites", "applications", "network", "systemPreferences", "mail", "itunes",
                     "safari", "ichat", "addressBook", "ical", "iphoto", "quickTime", "textEdit", "sherlock",
                     "terminal", "clock", "calculator", "printer", "check", "help", "picture", "movie", "sound",
                     "music", "lock", "person", "airport", "battery", "play", "pause", "previous", "next", "goBack",
                     "goForward", "reload", "addBookmark", "bookmarks", "getMail", "compose", "reply", "replyAll",
                     "forwardMail", "junk", "library", "radio", "musicStore", "playlist", "smartPlaylist", "burn",
                     "shuffle", "repeat", "eject", "add", "arrowUp", "arrowDown", "arrowLeft", "arrowRight"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("Finder", "finder"), ("Home", "home"), ("Computer", "computer"),
                             ("Applications", "applications"), ("Favorites", "favorites"), ("Mail", "mail"),
                             ("Trash", "trash"), ("Safari", "safari"), ("iTunes", "itunes"),
                             ("System Preferences", "systemPreferences"), ("QuickTime", "quickTime")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons (none falls through to the shared set)
        for alias, target in self.pack["icons"].items():
            self.assertIn(target, self.pack["glyphs"], alias)
        res = render('Label("Macintosh HD", systemImage: "archivebox")', RenderOptions(pack="aqua", device="fit"))
        self.assertIn('data-icon="aqua:hardDisk"', res.html)
        res = render('DockItem("Finder", icon: "finder")', RenderOptions(pack="aqua", device="fit"))
        self.assertIn('data-icon="aqua:finder"', res.html)

    def test_light_tokens(self):  # C32: the Jaguar desktop and the blue gel Apple, read from the screenshots
        expected = {"desktop-a": "#4973ad", "desktop-b": "#2e599e", "desktop-c": "#234791",
                    "logo-top": "#9bc7f4", "logo-mid": "#357ccc", "logo-bot": "#68acf3", "logo-rim": "#173484"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C33: Graphite defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        self.assertNotEqual(dark["logo-mid"].lower(), light["logo-mid"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C32, R-PACK-008.C11, ADR-16.D1: the blue gel Apple logo on the Apple menu
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        for name in ("AppleMenu", "SystemMenu"):
            menu = self.pack["elements"][name]
            self.assertEqual(menu["defaults"]["icon"], "appleLogo", name)
            self.assertNotIn("neutral", menu["doc"])
            res = render(f"{name}()", RenderOptions(pack="aqua", device="fit"))
            self.assertIn('data-icon="aqua:appleLogo"', res.html)
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="aqua", device="fit"))
        self.assertIn('data-icon="aqua:appleLogo"', res.html)
        self.assertIn('--mkd-apple-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-apple-logo)", self.css)
        for token in ("logo-top", "logo-mid", "logo-bot"):
            self.assertIn(f"var(--mkd-{token})", self.css)
        self.assertNotIn("neutral", self.css)
        self.assertNotIn("gel orb", self.css)

    def test_new_elements(self):  # C32: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("AppleMenu", "menu"), ("SourceList", "list"), ("SourceItem", "listitem"),
                           ("BookmarksBar", "toolbar"), ("Bookmark", "button")):
            self.assertEqual(elements[name]["role"], role, name)

    #: C32, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("aqua-desktop", "aqua-running", "aqua-itunes", "aqua-safari")
    #: What each example must show (C32).
    NEEDLES = {
        "aqua-desktop": EXAMPLE_NEEDLES,
        "aqua-running": ("AppleMenu()", 'AppMenu("Mail")', 'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("View")',
                         'MenuTitle("Mailbox")', 'MenuTitle("Message")', 'MenuTitle("Format")', 'MenuTitle("Window")',
                         'MenuTitle("Help")', 'MetalWindow("iTunes")', "StatusDisplay(", 'Window("In',
                         'ToolbarButton("Get Mail", icon: "getMail")', 'ToolbarButton("Reply", icon: "reply")',
                         'Drawer("Mailboxes")', "TableView(", 'DiskIcon("Macintosh HD")', "Dock {",
                         'DockItem("Mail", icon: "mail").running()', 'DockItem("Safari", icon: "safari").running()',
                         'DockItem("iTunes", icon: "itunes").running()', 'DockItem("Trash", icon: "trash")'),
        "aqua-itunes": ("AppleMenu()", 'AppMenu("iTunes")', 'MenuTitle("File")', 'MenuTitle("Edit")',
                        'MenuTitle("Controls")', 'MenuTitle("Visualizer")', 'MenuTitle("Advanced")', 'MenuTitle("Window")',
                        'MenuTitle("Help")', 'MetalWindow("iTunes")', 'RoundButton(icon: "previous")',
                        'RoundButton(icon: "pause")', 'RoundButton(icon: "next")', "StatusDisplay(", "SourceList {",
                        'SourceItem("Library", icon: "library")', 'SourceItem("Radio", icon: "radio")',
                        'SourceItem("Music Store", icon: "musicStore")', 'icon: "smartPlaylist"', 'icon: "playlist"',
                        "TableView(", 'DiskIcon("Macintosh HD")', "Dock {", 'DockItem("iTunes", icon: "itunes").running()'),
        "aqua-safari": ("AppleMenu()", 'AppMenu("Safari")', 'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("View")',
                        'MenuTitle("History")', 'MenuTitle("Bookmarks")', 'MenuTitle("Window")', 'MenuTitle("Help")',
                        "MetalWindow(", 'icon: "goBack"', 'icon: "goForward"', 'icon: "reload"', 'icon: "addBookmark"',
                        "TextField(", "BookmarksBar {", "Bookmark(", 'Window("Untitled", systemImage: "textEdit")',
                        'DiskIcon("Macintosh HD")', "Dock {", 'DockItem("Safari", icon: "safari").running()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"aqua-running": ("Mail", "Safari", "iTunes"), "aqua-itunes": ("iTunes",), "aqua-safari": ("Safari",)}
    #: The frontmost application of each example, whose name the application menu shows in bold.
    FRONT = {"aqua-desktop": "Finder", "aqua-running": "Mail", "aqua-itunes": "iTunes", "aqua-safari": "Safari"}

    def test_system_examples(self):  # C32, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "aqua" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["aqua"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("Mac OS X: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="aqua", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C32: colours come from the pack's tokens, never from the pattern
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background"}, tokens)

    def test_one_active_window(self):  # C32: only the front window is active
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^  (?:Window|MetalWindow)\(", src, re.M)
                inactive = re.findall(r"^  \.inactive\(\)", src, re.M)
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - len(inactive), 1)

    def test_menu_bar(self):  # C32: the Apple menu first, the frontmost application's bold menu next
        for pid in self.EXAMPLES:
            res = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                         RenderOptions(pack="aqua", device="screen", chrome="none"))
            with self.subTest(pattern=pid):
                bar = re.search(r'data-el="MenuBar".*', res.html, re.S).group(0)
                self.assertLess(bar.index('data-el="AppleMenu"'), bar.index('data-el="AppMenu"'))
                self.assertLess(bar.index('data-el="AppMenu"'), bar.index('data-el="MenuTitle"'))
                self.assertIn(self.FRONT[pid], re.search(r'data-el="AppMenu".*', bar, re.S).group(0)[:2000])
                self.assertEqual(res.html.count('data-el="AppleMenu"'), 1)
                self.assertEqual(res.html.count('data-el="AppMenu"'), 1)
                self.assertIn('data-icon="aqua:appleLogo"', res.html)

    def test_no_shared_example_is_left_out(self):  # C33: every shared example is drawn in Aqua's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("aqua", entry.get("omit", []))
                    self.assertNotIn("aqua", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "aqua.md").read_text(encoding="utf-8")
        for pid in ("aqua-desktop", "aqua-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral", page)
        self.assertNotIn("bead", page)


class WinXPPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C34, C35) and TC-3 (C11) for Windows XP, which has no requirement of its own: the Luna
    Blue visual style on the 800 x 600 screen of toastytech's Windows XP screenshots in 32-bit colour (SRC-18#refs)."""

    PACK = "winxp"
    SAMPLED = ("WindowsLogo", "Throbber", "CascadeMenu", "GroupHeader", "FolderBar", "PaneHeader", "PreviewPane",
               "MediaPlayer", "PlayerTaskList", "PlayerTask", "NowPlaying", "Playlist", "PlaylistItem", "PlayerStatus",
               "TransportBar", "TransportButton", "PaintToolBox", "PaintTool", "ColorBox", "Workspace")
    EXAMPLE_NEEDLES = ("Desktop {", 'DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                       'Window("My Computer", systemImage: "my.computer")', 'MenuBarItem("Favorites")', "Throbber()",
                       "BackButton()", "ForwardButton()", "UpButton()", 'ToolBarButton("Search", systemImage: "search")',
                       'ToolBarButton("Folders", systemImage: "folders")', 'AddressBar("My Computer"', "GoButton()",
                       "TaskPane {", 'TaskPaneSection("System Tasks")', 'TaskPaneSection("Other Places")',
                       'TaskPaneSection("Details")', 'GroupHeader("Files Stored on This Computer")',
                       'GroupHeader("Hard Disk Drives")', 'GroupHeader("Devices with Removable Storage")',
                       'FileIcon("Shared Documents", systemImage: "shared.documents")',
                       'FileIcon("Local Disk (C:)", systemImage: "drive")', 'FileIcon("3½ Floppy (A:)", systemImage: "floppy")',
                       'FileIcon("CD Drive (D:)", systemImage: "cdrom")', "StartMenu(", "StartMenuPrograms {",
                       'StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet")',
                       'StartMenuItem("E-mail", subtitle: "Outlook Express", systemImage: "email")',
                       'StartMenuItem("Windows Media Player", systemImage: "media.player")',
                       'StartMenuItem("Paint", systemImage: "paint")', "AllProgramsButton().selected()",
                       "StartMenuPlaces {", 'StartMenuItem("My Documents", systemImage: "my.documents")',
                       'StartMenuItem("My Recent Documents", systemImage: "recent.documents", submenu: true)',
                       'StartMenuItem("My Pictures", systemImage: "my.pictures")',
                       'StartMenuItem("My Music", systemImage: "my.music")',
                       'StartMenuItem("My Computer", systemImage: "my.computer")',
                       'StartMenuItem("Control Panel", systemImage: "control.panel")',
                       'StartMenuItem("Printers and Faxes", systemImage: "printers.faxes")',
                       'StartMenuItem("Help and Support", systemImage: "help")',
                       'StartMenuItem("Search", systemImage: "search")', 'StartMenuItem("Run...", systemImage: "run")',
                       "LogOffButton()", "TurnOffButton()", "CascadeMenu {",
                       'MenuItem("Windows Catalog", systemImage: "windows.catalog")',
                       'MenuItem("Windows Update", systemImage: "windows.update")',
                       'MenuItem("Accessories", systemImage: "programs")', 'MenuItem("Games", systemImage: "programs")',
                       'MenuItem("Internet Explorer", systemImage: "internet")',
                       'MenuItem("Outlook Express", systemImage: "outlook.express")',
                       'MenuItem("Windows Media Player", systemImage: "media.player")', "Taskbar {",
                       "StartButton().selected()", 'TaskbarButton("My Computer", systemImage: "my.computer")',
                       "NotificationArea {", 'Clock("')
    #: C35: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "textDocument"), ("folder", "folder"), ("folder.fill", "folder"),
                    ("trash", "recycleBin"), ("trash.fill", "recycleBin"), ("printer", "printer"), ("gear", "controlPanel"),
                    ("envelope", "email"), ("tray", "inbox"), ("photo", "picture"), ("questionmark.circle", "help"),
                    ("globe", "internet"), ("desktopcomputer", "computer"), ("app", "application"),
                    ("music.note", "music"), ("play", "play"), ("pause", "pause"), ("stop", "stop"),
                    ("backward", "previous"), ("forward", "next"), ("speaker", "speaker"), ("checkmark", "check"),
                    ("person", "person"), ("clock", "clock"), ("key", "logOff"), ("power", "turnOff"),
                    ("pencil", "pencil"), ("paintbrush", "brush"), ("xmark", "oeDelete"), ("shield", "security"),
                    ("number", "calculator"), ("terminal", "commandPrompt"), ("arrowshape.turn.up.left", "reply"),
                    ("square.and.pencil", "createMail"), ("arrow.left", "goBack"), ("arrow.right", "goForward"),
                    ("arrow.up", "arrowUp"), ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown"),
                    ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"))
    NOTICE = ("Microsoft, Windows, the Windows logo, Windows XP, Windows Media, Internet Explorer and Outlook are trademarks "
              "of the Microsoft group of companies.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("winxp")
        cls.css = (SHARED / "packs" / "winxp" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C34: the 800 x 600 screen of toastytech's Windows XP screenshots
        self.assertEqual(self.pack["sizes"]["desktop"], [800, 600])
        self.assertEqual(self.pack["device"], "desktop")

    def test_period(self):  # C35, R-PACK-031.C1, ADR-25: 32-bit colour
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # C5: XP's search was a companion pane, never a field with a magnifier
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_glyphs(self):  # C35, R-PACK-031.C8: the shell's, Explorer's and the applications' icons
        for name in ("windowsLogo", "computer", "myDocuments", "myPictures", "myMusic", "recentDocuments",
                     "myNetworkPlaces", "recycleBin", "internet", "email", "outlookExpress", "mediaPlayer", "paint",
                     "notepad", "calculator", "commandPrompt", "controlPanel", "printer", "help", "find", "run", "logOff",
                     "turnOff", "programs", "folder", "document", "textDocument", "picture", "music", "application",
                     "drive", "floppy", "cdrom", "systemInfo", "addRemove", "goBack", "goForward", "goUp", "folders",
                     "views", "go", "security", "speaker", "clock", "check", "person", "inbox", "outbox", "sentItems",
                     "deletedItems", "drafts", "localFolders", "createMail", "reply", "replyAll", "oeForward",
                     "oeDelete", "sendReceive", "addresses", "play", "pause", "stop", "previous", "next", "arrowUp",
                     "arrowDown", "arrowLeft", "arrowRight", "freeSelect", "select", "eraser", "fill", "pick",
                     "magnifier", "pencil", "brush", "airbrush", "text", "line", "curve", "rectangle", "polygon",
                     "ellipse", "roundRect"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("start", "windowsLogo"), ("windows.update", "windowsLogo"), ("my.computer", "computer"),
                             ("my.documents", "myDocuments"), ("my.pictures", "myPictures"), ("my.music", "myMusic"),
                             ("recent.documents", "recentDocuments"), ("network", "myNetworkPlaces"),
                             ("recycle.bin", "recycleBin"), ("internet", "internet"), ("email", "email"),
                             ("outlook.express", "outlookExpress"), ("media.player", "mediaPlayer"), ("paint", "paint"),
                             ("control.panel", "controlPanel"), ("printers.faxes", "printer"), ("help", "help"),
                             ("search", "find"), ("run", "run"), ("log.off", "logOff"), ("turn.off", "turnOff"),
                             ("back", "goBack"), ("up", "goUp"), ("inbox", "inbox"), ("outbox", "outbox"),
                             ("reply", "reply"), ("delete.item", "oeDelete"), ("volume", "speaker")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons, and draws it: no period mapping takes it over
        for alias, target in self.pack["icons"].items():
            with self.subTest(alias=alias):
                self.assertIn(target, self.pack["glyphs"])
                res = render(f'Image(systemName: "{alias}")', RenderOptions(pack="winxp", device="fit"))
                self.assertIn(f'data-icon="winxp:{target}"', res.html)
        res = render('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")', RenderOptions(pack="winxp", device="fit"))
        self.assertIn('data-icon="winxp:recycleBin"', res.html)

    def test_light_tokens(self):  # C34: the Windows flag and the Bliss-like hill and sky, read from the screenshots
        expected = {"logo-red": "#ff6e13", "logo-green": "#8fda0b", "logo-blue": "#5078ff", "logo-yellow": "#fecd0b",
                    "bliss-sky": "#2c65e8", "bliss-hill": "#7aa12e"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C35: Luna Noir defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        self.assertNotEqual(dark["bliss-sky"].lower(), light["bliss-sky"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C34, R-PACK-008.C11, ADR-16.D1: the Windows flag on Start and its menu
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        start = self.pack["elements"]["StartButton"]
        self.assertEqual(start["defaults"]["systemImage"], "start")
        for name in ("WindowsLogo", "Throbber", "BrandGlyph"):
            self.assertNotIn("neutral", self.pack["elements"][name]["doc"], name)
            res = render(f"{name}()", RenderOptions(pack="winxp", device="fit"))
            self.assertIn('data-icon="winxp:windowsLogo"', res.html, name)
        res = render("StartButton()", RenderOptions(pack="winxp", device="fit"))
        self.assertIn('data-icon="winxp:windowsLogo"', res.html)
        self.assertIn('--mkd-windows-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-windows-logo)", self.css)
        for token in ("logo-red", "logo-green", "logo-blue", "logo-yellow"):
            self.assertIn(f"var(--mkd-{token})", self.css)
        self.assertNotIn("neutral", self.css)

    def test_new_elements(self):  # C34: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("WindowsLogo", "icon"), ("Throbber", "icon"), ("CascadeMenu", "menu"),
                           ("GroupHeader", "text"), ("FolderBar", "text"), ("PaneHeader", "text"),
                           ("PreviewPane", "vstack"), ("MediaPlayer", "card"), ("PlayerTaskList", "vstack"),
                           ("PlayerTask", "button"), ("NowPlaying", "vstack"), ("Playlist", "list"),
                           ("PlaylistItem", "listitem"), ("PlayerStatus", "hstack"), ("TransportBar", "hstack"),
                           ("TransportButton", "button"), ("PaintToolBox", "grid"), ("PaintTool", "button"),
                           ("ColorBox", "swatches"), ("Workspace", "zstack")):
            self.assertEqual(elements[name]["role"], role, name)

    #: C34, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("winxp-desktop", "winxp-running", "winxp-media-player", "winxp-outlook-express", "winxp-paint")
    #: What each example must show (C34).
    NEEDLES = {
        "winxp-desktop": EXAMPLE_NEEDLES,
        "winxp-running": ('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                          'Window("My Computer", systemImage: "my.computer")', 'MediaPlayer("Windows Media Player")',
                          "NowPlaying(", 'Window("Inbox - Outlook Express", systemImage: "outlook.express")',
                          'FolderBar("Inbox")', "TreeView {", "ListView(", "PreviewPane(", "Taskbar {", "StartButton()",
                          'TaskbarButton("My Computer", systemImage: "my.computer")',
                          'TaskbarButton("Windows Media Player", systemImage: "media.player")',
                          'TaskbarButton("Inbox - Outlook Express", systemImage: "outlook.express").selected()'),
        "winxp-media-player": ('MediaPlayer("Windows Media Player")', "PlayerTaskList {", 'PlayerTask("Now Playing").selected()',
                               'PlayerTask("Media Guide")', 'PlayerTask("Copy from CD")', 'PlayerTask("Media Library")',
                               'PlayerTask("Radio Tuner")', 'PlayerTask("Copy to CD or Device")',
                               'PlayerTask("Skin Chooser")', "WindowsLogo()", "NowPlaying(", "Playlist(", "PlaylistItem(",
                               "PlayerStatus(", "TransportBar {", 'TransportButton(systemImage: "play")',
                               'TransportButton(systemImage: "stop")', 'TransportButton(systemImage: "previous")',
                               'TransportButton(systemImage: "next")', 'TransportButton(systemImage: "speaker")',
                               'TaskbarButton("Windows Media Player", systemImage: "media.player").selected()'),
        "winxp-outlook-express": ('Window("Inbox - Outlook Express", systemImage: "outlook.express")', 'MenuBarItem("File")',
                                  'MenuBarItem("Edit")', 'MenuBarItem("View")', 'MenuBarItem("Tools")',
                                  'MenuBarItem("Message")', 'MenuBarItem("Help")', "Throbber()",
                                  'ToolBarButton("Create Mail", systemImage: "create.mail")',
                                  'ToolBarButton("Reply", systemImage: "reply")',
                                  'ToolBarButton("Reply All", systemImage: "reply.all")',
                                  'ToolBarButton("Forward", systemImage: "forward.mail")',
                                  'ToolBarButton("Print", systemImage: "printer")',
                                  'ToolBarButton("Delete", systemImage: "delete.item")',
                                  'ToolBarButton("Send/Recv", systemImage: "send.receive")',
                                  'ToolBarButton("Addresses", systemImage: "addresses")',
                                  'ToolBarButton("Find", systemImage: "search")', 'FolderBar("Inbox")',
                                  'PaneHeader("Folders")', 'TreeViewItem("Local Folders", systemImage: "local.folders"',
                                  'TreeViewItem("**Inbox (2)**", systemImage: "inbox")', 'TreeViewItem("Outbox", systemImage: "outbox")',
                                  'TreeViewItem("Sent Items", systemImage: "sent.items")',
                                  'TreeViewItem("Deleted Items", systemImage: "deleted.items")',
                                  'TreeViewItem("Drafts", systemImage: "drafts")', 'PaneHeader("Contacts")', "ListView(",
                                  "PreviewPane(", "StatusBar {",
                                  'TaskbarButton("Inbox - Outlook Express", systemImage: "outlook.express").selected()'),
        "winxp-paint": ('Window("untitled - Paint", systemImage: "paint")', 'MenuBarItem("File")', 'MenuBarItem("Edit")',
                        'MenuBarItem("View")', 'MenuBarItem("Image")', 'MenuBarItem("Colors")', 'MenuBarItem("Help")',
                        "PaintToolBox {", 'PaintTool(systemImage: "freeSelect")', 'PaintTool(systemImage: "roundRect")',
                        'PaintTool(systemImage: "brush").selected()', "Workspace {", "Canvas {", "ColorBox(",
                        'StatusBarPanel("For Help, click Help Topics on the Help Menu.")',
                        'TaskbarButton("untitled - Paint", systemImage: "paint").selected()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"winxp-running": ("My Computer", "Windows Media Player", "Outlook Express"),
                    "winxp-media-player": ("Windows Media Player",), "winxp-outlook-express": ("Outlook Express",),
                    "winxp-paint": ("Paint",)}
    #: The active window of each example (none while the Start menu is open, which takes the focus).
    ACTIVE = {"winxp-desktop": [], "winxp-running": ["Inbox - Outlook Express"],
              "winxp-media-player": ["Windows Media Player"], "winxp-outlook-express": ["Inbox - Outlook Express"],
              "winxp-paint": ["untitled - Paint"]}

    def test_system_examples(self):  # C34, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "winxp" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["winxp"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows XP: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="winxp", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C34: colours come from the pack's tokens (Paint's picture excepted)
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                if pid != "winxp-paint":
                    self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background"}, tokens)

    def test_one_active_window(self):  # C34: only the front window is active, its taskbar button pressed
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                res = render(src, RenderOptions(pack="winxp", device="desktop", chrome="none"))
                tops = re.findall(r'^    (?:Window|MediaPlayer)\("([^"]+)"', src, re.M)
                inactive = len(re.findall(r"^    \.variant\(\.inactive\)", src, re.M))
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - inactive, len(self.ACTIVE[pid]))
                buttons = re.findall(r'TaskbarButton\("([^"]+)"', src)
                self.assertEqual(buttons, tops)
                pressed = re.findall(r'TaskbarButton\("([^"]+)"[^\n]*\.selected\(\)', src)
                self.assertEqual(pressed, self.ACTIVE[pid])
                self.assertEqual(res.html.count('data-el="TaskbarButton"'), len(tops))

    def test_start_menu(self):  # C34: the two-column Start menu with All Programs open, the flag in both places
        res = render((SHARED / "patterns" / "winxp-desktop.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="winxp", device="desktop", chrome="none"))
        menu = re.search(r'data-el="StartMenu".*', res.html, re.S).group(0)
        self.assertIn('data-el="StartMenuPrograms"', menu)
        self.assertIn('data-el="StartMenuPlaces"', menu)
        cascade = re.search(r'data-el="CascadeMenu".*', res.html, re.S).group(0)
        self.assertGreaterEqual(cascade.count('data-icon="winxp:windowsLogo"'), 2)
        start = re.search(r'data-el="StartButton".{0,300}', res.html, re.S).group(0)
        self.assertIn('data-icon="winxp:windowsLogo"', start)

    def test_no_shared_example_is_left_out(self):  # C35: every shared example is drawn in XP's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("winxp", entry.get("omit", []))
                    self.assertNotIn("winxp", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "winxp.md").read_text(encoding="utf-8")
        for pid in ("winxp-desktop", "winxp-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral", page)


class VistaPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C36, C37) and TC-3 (C11) for Windows Vista, which has no requirement of its own: Aero
    on the 1024 x 768 screen of toastytech's Windows Vista screenshots in 32-bit colour (SRC-18#refs)."""

    PACK = "vista"
    SAMPLED = ("WindowsLogo", "GroupHeader", "DriveTile", "Thumbnail", "SlideShowGadget", "FeedGadget", "RefreshButton",
               "MediaPlayer", "PlayerTabs", "PlayerTab", "TransportBar", "TransportButton", "SeekBar", "Playlist",
               "PlaylistItem", "ToolBar", "ToolBarButton", "PreviewPane")
    EXAMPLE_NEEDLES = ("Desktop {", 'DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                       'Window("Computer", systemImage: "computer")', "NavigationBar {", "BackButton()",
                       "ForwardButton()", 'BreadcrumbBar(["Computer"])', "RefreshButton()", "SearchBox()",
                       "CommandBar {", 'CommandButton("Organize", systemImage: "organize", dropdown: true)',
                       'CommandButton("Views", systemImage: "views", dropdown: true)',
                       'CommandButton("System properties", systemImage: "system.properties")',
                       'NavigationPane("Favorite Links")', 'FavoriteLink("Documents", systemImage: "documents")',
                       'FavoriteLink("Pictures", systemImage: "pictures")', 'FavoriteLink("Music", systemImage: "music")',
                       'GroupHeader("Hard Disk Drives (1)")', 'GroupHeader("Devices with Removable Storage (1)")',
                       'DriveTile("Local Disk (C:)", subtitle: "', 'DriveTile("DVD Drive (D:)"', "DetailsPane(",
                       "GadgetSidebar {", "ClockGadget(", "SlideShowGadget {", 'FeedGadget("View headlines")',
                       "StartMenu(", "StartMenuPrograms {",
                       'StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet")',
                       'StartMenuItem("E-mail", subtitle: "Windows Mail", systemImage: "email")',
                       'StartMenuItem("Welcome Center", systemImage: "welcome.center")',
                       'StartMenuItem("Windows Media Player", systemImage: "media.player")',
                       'StartMenuItem("Windows Photo Gallery", systemImage: "photo.gallery")',
                       'StartMenuItem("Paint", systemImage: "paint")', "AllProgramsButton()", "StartSearch()",
                       "StartMenuPlaces {", 'StartMenuItem("Documents")', 'StartMenuItem("Pictures")',
                       'StartMenuItem("Music")', 'StartMenuItem("Games")', 'StartMenuItem("Search")',
                       'StartMenuItem("Recent Items", submenu: true)', 'StartMenuItem("Computer")',
                       'StartMenuItem("Network")', 'StartMenuItem("Connect To")', 'StartMenuItem("Control Panel")',
                       'StartMenuItem("Default Programs")', 'StartMenuItem("Help and Support")', "PowerButton()",
                       "LockButton()", "PowerMenuButton()", "Taskbar {", "StartOrb().selected()", "QuickLaunch {",
                       'TaskbarButton("Computer", systemImage: "computer")', "NotificationArea {", 'Clock("')
    #: C37: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "textDocument"), ("folder", "folder"), ("folder.fill", "folder"),
                    ("trash", "recycleBin"), ("trash.fill", "recycleBin"), ("printer", "printer"), ("gear", "controlPanel"),
                    ("envelope", "email"), ("tray", "inbox"), ("photo", "picture"), ("questionmark.circle", "help"),
                    ("globe", "internet"), ("desktopcomputer", "computer"), ("app", "application"),
                    ("music.note", "musicFile"), ("film", "video"), ("play", "play"), ("pause", "pause"),
                    ("stop", "stop"), ("backward", "previous"), ("forward", "next"), ("shuffle", "shuffle"),
                    ("repeat", "repeat"), ("speaker", "speaker"), ("checkmark", "check"), ("person", "person"),
                    ("person.2", "contacts"), ("clock", "clock"), ("calendar", "windowsCalendar"), ("lock", "padlock"),
                    ("power", "powerOff"), ("star", "star"), ("star.fill", "star"), ("shield", "security"),
                    ("number", "calculator"), ("terminal", "commandPrompt"), ("pencil", "pencil"),
                    ("arrowshape.turn.up.left", "reply"), ("square.and.pencil", "createMail"),
                    ("arrow.clockwise", "refresh"), ("arrow.left", "goBack"), ("arrow.right", "goForward"),
                    ("arrow.up", "arrowUp"), ("arrow.down", "arrowDown"), ("chevron.up", "arrowUp"),
                    ("chevron.down", "arrowDown"), ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"),
                    ("xmark", "wmDelete"), ("wifi", "networkTray"))
    NOTICE = ("Microsoft, Windows, the Windows logo, Windows Vista, Aero, Windows Media, Internet Explorer and Windows "
              "Mail are trademarks of the Microsoft group of companies.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("vista")
        cls.css = (SHARED / "packs" / "vista" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C36: the 1024 x 768 screen of toastytech's Windows Vista screenshots
        self.assertEqual(self.pack["sizes"]["desktop"], [1024, 768])
        self.assertEqual(self.pack["device"], "desktop")

    def test_period(self):  # C37, R-PACK-031.C1, ADR-25: 32-bit colour
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # R-PACK-031.C5: a shared search field is a plain edit control; Vista's own search boxes draw the magnifier
        self.assertNotIn("magnifyingglass", period["icons"])
        self.assertIn('[data-el="SearchBox"]', self.css)

    def test_glyphs(self):  # C37, R-PACK-031.C8: the shell's, Explorer's and the applications' icons
        for name in ("windowsLogo", "computer", "documents", "pictures", "music", "games", "network", "recycleBin",
                     "controlPanel", "defaultPrograms", "help", "internet", "email", "windowsMail", "mediaPlayer",
                     "galleryApp", "welcomeCenter", "mediaCenter", "paint", "calculator", "notepad", "commandPrompt",
                     "userPicture", "folder", "document", "textDocument", "picture", "musicFile", "video",
                     "application", "drive", "dvdDrive", "organize", "views", "systemProperties", "mapDrive",
                     "refresh", "goBack", "goForward", "powerOff", "padlock", "feed", "clock", "speaker", "security",
                     "networkTray", "check", "person", "contacts", "star", "pencil", "inbox", "outbox", "sentItems",
                     "deletedItems", "drafts", "junkMail", "localFolders", "communities", "createMail", "reply",
                     "replyAll", "wmForward", "sendReceive", "windowsCalendar", "wmDelete", "play", "pause", "stop",
                     "previous", "next", "shuffle", "repeat", "mute", "playlist", "library", "rip", "burn", "sync",
                     "fix", "info", "printer", "makeMovie", "open", "slideShow", "zoomGlass", "actualSize",
                     "rotateLeft", "rotateRight", "tag", "dateTaken", "rating", "showDesktop", "switchWindows",
                     "arrowUp", "arrowDown", "arrowLeft", "arrowRight"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("start", "windowsLogo"), ("computer", "computer"), ("documents", "documents"),
                             ("pictures", "pictures"), ("music", "music"), ("recycle.bin", "recycleBin"),
                             ("internet", "internet"), ("email", "email"), ("windows.mail", "windowsMail"),
                             ("media.player", "mediaPlayer"), ("photo.gallery", "galleryApp"),
                             ("welcome.center", "welcomeCenter"), ("paint", "paint"), ("user.picture", "userPicture"),
                             ("drive", "drive"), ("dvd.drive", "dvdDrive"), ("organize", "organize"), ("views", "views"),
                             ("system.properties", "systemProperties"), ("back", "goBack"), ("refresh", "refresh"),
                             ("feed", "feed"), ("volume", "speaker"), ("security", "security"),
                             ("local.folders", "localFolders"), ("junk.mail", "junkMail"), ("reply.all", "replyAll"),
                             ("forward.mail", "wmForward"), ("send.receive", "sendReceive"), ("delete.item", "wmDelete"),
                             ("slide.show", "slideShow"), ("rotate.left", "rotateLeft"), ("library", "library")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons, and draws it: no period mapping takes it over
        for alias, target in self.pack["icons"].items():
            with self.subTest(alias=alias):
                self.assertIn(target, self.pack["glyphs"])
                res = render(f'Image(systemName: "{alias}")', RenderOptions(pack="vista", device="fit"))
                self.assertIn(f'data-icon="vista:{target}"', res.html)
        res = render('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")', RenderOptions(pack="vista", device="fit"))
        self.assertIn('data-icon="vista:recycleBin"', res.html)

    def test_light_tokens(self):  # C36: the Windows flag on the orb and the aurora, the flag read from the screenshots
        expected = {"logo-red": "#cd471e", "logo-green": "#80ae3b", "logo-blue": "#4aa3d5", "logo-yellow": "#fbc82b",
                    "aurora-base": "#0b3d4f", "aurora-glow": "#8ed34a"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C37: the graphite appearance defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        self.assertNotEqual(dark["aurora-base"].lower(), light["aurora-base"].lower())
        self.assertNotEqual(dark["aurora-glow"].lower(), light["aurora-glow"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C36, R-PACK-008.C11, ADR-16.D1: the Windows flag on the Start orb
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        for name in ("StartOrb", "StartButton"):
            self.assertEqual(self.pack["elements"][name]["defaults"]["systemImage"], "start", name)
            res = render(f"{name}()", RenderOptions(pack="vista", device="fit"))
            self.assertIn('data-icon="vista:windowsLogo"', res.html, name)
        for name in ("WindowsLogo", "BrandGlyph"):
            self.assertNotIn("neutral", self.pack["elements"][name]["doc"], name)
            res = render(f"{name}()", RenderOptions(pack="vista", device="fit"))
            self.assertIn('data-icon="vista:windowsLogo"', res.html, name)
        self.assertIn('--mkd-windows-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-windows-logo)", self.css)
        for token in ("logo-red", "logo-green", "logo-blue", "logo-yellow"):
            self.assertIn(f"var(--mkd-{token})", self.css)
        self.assertNotIn("neutral", self.css)

    def test_new_elements(self):  # C36: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("WindowsLogo", "icon"), ("GroupHeader", "text"), ("DriveTile", "listitem"),
                           ("Thumbnail", "label"), ("SlideShowGadget", "vstack"), ("FeedGadget", "text"),
                           ("RefreshButton", "button"), ("MediaPlayer", "card"), ("PlayerTabs", "hstack"),
                           ("PlayerTab", "button"), ("TransportBar", "hstack"), ("TransportButton", "button"),
                           ("SeekBar", "slider"), ("Playlist", "list"), ("PlaylistItem", "listitem"),
                           ("ToolBar", "toolbar"), ("ToolBarButton", "button"), ("PreviewPane", "vstack")):
            self.assertEqual(elements[name]["role"], role, name)
        self.assertEqual(elements["Thumbnail"]["variants"], ["sea", "hills", "autumn", "flower", "desert", "winter"])

    #: C36, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("vista-desktop", "vista-running", "vista-media-player", "vista-photo-gallery", "vista-mail")
    #: What each example must show (C36).
    NEEDLES = {
        "vista-desktop": EXAMPLE_NEEDLES,
        "vista-running": ('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")', "GadgetSidebar {",
                          'Window("Pictures", systemImage: "pictures")', 'BreadcrumbBar(["Nathan", "Pictures"])',
                          "Thumbnail(", 'MediaPlayer("Windows Media Player")', "PlayerTabs {", "TransportBar {",
                          'Window("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery")',
                          "Taskbar {", "StartOrb()", 'TaskbarButton("Pictures", systemImage: "pictures")',
                          'TaskbarButton("Windows Media Player", systemImage: "media.player")',
                          'TaskbarButton("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery")'
                          ".selected()"),
        "vista-media-player": ('MediaPlayer("Windows Media Player")', "PlayerTabs {", 'PlayerTab("Now Playing")',
                               'PlayerTab("Library").selected()', 'PlayerTab("Rip")', 'PlayerTab("Burn")',
                               'PlayerTab("Sync")', 'PlayerTab("Media Guide")',
                               'BreadcrumbBar(["Music", "Library", "Songs"])', "SearchBox(",
                               'TreeViewItem("Playlists", systemImage: "playlist"',
                               'TreeViewItem("Library", systemImage: "library"', 'TreeViewItem("Recently Added"',
                               'TreeViewItem("Artist"', 'TreeViewItem("Album"', 'TreeViewItem("Songs"',
                               'TreeViewItem("Genre"', "Thumbnail(", "ListView(", 'Playlist("Unsaved List")',
                               "PlaylistItem(", "TransportBar {", "SeekBar(", 'TransportButton(systemImage: "shuffle")',
                               'TransportButton(systemImage: "repeat")', 'TransportButton(systemImage: "stop")',
                               'TransportButton(systemImage: "previous")',
                               'TransportButton(systemImage: "pause").variant(.large)',
                               'TransportButton(systemImage: "next")', 'TransportButton(systemImage: "mute")',
                               'TaskbarButton("Windows Media Player", systemImage: "media.player").selected()'),
        "vista-photo-gallery": ('Window("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery")',
                                "NavigationBar {", "SearchBox(", "CommandBar {", 'CommandButton("File", dropdown: true)',
                                'CommandButton("Fix", systemImage: "fix")', 'CommandButton("Info", systemImage: "info")',
                                'CommandButton("Print", systemImage: "printer", dropdown: true)',
                                'CommandButton("E-mail", systemImage: "email")',
                                'CommandButton("Burn", systemImage: "burn", dropdown: true)',
                                'CommandButton("Make a Movie", systemImage: "make.movie")',
                                'CommandButton("Open", systemImage: "open", dropdown: true)', "TreeView {",
                                'TreeViewItem("All Pictures and Videos", systemImage: "photo.gallery"',
                                'TreeViewItem("Recently Imported"', 'TreeViewItem("Tags", systemImage: "tag"',
                                'TreeViewItem("Date Taken", systemImage: "date.taken"',
                                'TreeViewItem("Ratings", systemImage: "rating"', 'TreeViewItem("Folders", systemImage: "folder"',
                                "GroupHeader(", "IconView {", "Thumbnail(", "TransportBar {",
                                'TransportButton(systemImage: "zoom")', 'TransportButton(systemImage: "actual.size")',
                                'TransportButton(systemImage: "previous")',
                                'TransportButton(systemImage: "slide.show").variant(.large)',
                                'TransportButton(systemImage: "next")', 'TransportButton(systemImage: "rotate.left")',
                                'TransportButton(systemImage: "rotate.right")', 'TransportButton(systemImage: "delete.item")',
                                'TaskbarButton("All Pictures and Videos - Windows Photo Gallery", systemImage: '
                                '"photo.gallery").selected()'),
        "vista-mail": ('Window("Inbox - Windows Mail", systemImage: "windows.mail")', 'MenuBarItem("File")',
                       'MenuBarItem("Edit")', 'MenuBarItem("View")', 'MenuBarItem("Tools")', 'MenuBarItem("Message")',
                       'MenuBarItem("Help")', "ToolBar {",
                       'ToolBarButton("Create Mail", systemImage: "create.mail", dropdown: true)',
                       'ToolBarButton("Reply", systemImage: "reply")', 'ToolBarButton("Reply All", systemImage: "reply.all")',
                       'ToolBarButton("Forward", systemImage: "forward.mail")',
                       'ToolBarButton("Send/Receive", systemImage: "send.receive", dropdown: true)',
                       'ToolBarButton("Contacts", systemImage: "contacts")',
                       'ToolBarButton("Windows Calendar", systemImage: "calendar")', "SearchBox(",
                       'TreeViewItem("Local Folders", systemImage: "local.folders"',
                       'TreeViewItem("**Inbox (2)**", systemImage: "inbox")', 'TreeViewItem("Outbox", systemImage: "outbox")',
                       'TreeViewItem("Sent Items", systemImage: "sent.items")',
                       'TreeViewItem("Deleted Items", systemImage: "deleted.items")',
                       'TreeViewItem("Drafts", systemImage: "drafts")', 'TreeViewItem("Junk E-mail", systemImage: "junk.mail")',
                       'TreeViewItem("Microsoft Communities", systemImage: "communities")', "ListView(", "PreviewPane(",
                       "StatusBar {", 'TaskbarButton("Inbox - Windows Mail", systemImage: "windows.mail").selected()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"vista-running": ("Windows Explorer", "Windows Media Player", "Windows Photo Gallery"),
                    "vista-media-player": ("Windows Media Player 11",), "vista-photo-gallery": ("Windows Photo Gallery",),
                    "vista-mail": ("Windows Mail",)}
    #: The active window of each example (none while the Start menu is open, which takes the focus).
    ACTIVE = {"vista-desktop": [], "vista-running": ["All Pictures and Videos - Windows Photo Gallery"],
              "vista-media-player": ["Windows Media Player"],
              "vista-photo-gallery": ["All Pictures and Videos - Windows Photo Gallery"],
              "vista-mail": ["Inbox - Windows Mail"]}

    def test_system_examples(self):  # C36, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "vista" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["vista"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows Vista: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="vista", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C36: colours come from the pack's tokens
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background"}, tokens)

    def test_one_active_window(self):  # C36: only the front window is active, its taskbar button pressed
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                res = render(src, RenderOptions(pack="vista", device="desktop", chrome="none"))
                tops = re.findall(r'^    (?:Window|MediaPlayer)\("([^"]+)"', src, re.M)
                inactive = len(re.findall(r"^    \.variant\(\.inactive\)", src, re.M))
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - inactive, len(self.ACTIVE[pid]))
                buttons = re.findall(r'TaskbarButton\("([^"]+)"', src)
                self.assertEqual(buttons, tops)
                pressed = re.findall(r'TaskbarButton\("([^"]+)"[^\n]*\.selected\(\)', src)
                self.assertEqual(pressed, self.ACTIVE[pid])
                self.assertEqual(res.html.count('data-el="TaskbarButton"'), len(tops))

    def test_start_menu(self):  # C36: the two-pane Start menu, the places without icons, the flag on the orb
        res = render((SHARED / "patterns" / "vista-desktop.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="vista", device="desktop", chrome="none"))
        menu = re.search(r'data-el="StartMenu".*', res.html, re.S).group(0)
        self.assertIn('data-el="StartMenuPrograms"', menu)
        self.assertIn('data-el="StartMenuPlaces"', menu)
        self.assertIn('data-icon="vista:userPicture"', menu)
        orb = re.search(r'data-el="StartOrb".{0,300}', res.html, re.S).group(0)
        self.assertIn('data-icon="vista:windowsLogo"', orb)

    def test_no_shared_example_is_left_out(self):  # C37: every shared example is drawn in Vista's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("vista", entry.get("omit", []))
                    self.assertNotIn("vista", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "vista.md").read_text(encoding="utf-8")
        for pid in ("vista-desktop", "vista-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral", page)


class SystemExamplesTests(unittest.TestCase):
    """R-PACK-008 TC-2 step 1 (C10): a full desktop and at least two application mimics per system pack.

    Each pack issue of R-PACK-008.C8 adds its pack to PACKS."""

    PACKS = ("nls", "xerox-star", "lisa", "mac-classic", "gsos", "win1", "win2", "gem", "geos", "amiga", "nextstep", "riscos", "win31", "irix", "win95", "beos", "macos9", "cde", "aqua", "winxp", "vista", "newton", "palm", "wince", "blackberry", "fluent")
    #: Packs whose full desktop is built ahead of their other examples.
    DESKTOP_ONLY = ()
    #: Packs whose desktop with running applications is built (R-PACK-008.C10).
    RUNNING = ("nls", "xerox-star", "lisa", "mac-classic", "gsos", "win1", "win2", "gem", "geos", "amiga", "nextstep", "riscos", "win31", "irix", "win95", "beos", "macos9", "cde", "aqua", "winxp", "vista", "newton", "palm", "wince", "blackberry", "fluent")

    @classmethod
    def setUpClass(cls):
        cls.index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]

    def _entries(self, pid):
        return [p for p in self.index if pid in p.get("packs", [])]

    def test_a_desktop_and_two_mimics(self):
        for pid in self.PACKS:
            with self.subTest(pack=pid):
                ids = [p["id"] for p in self._entries(pid)]
                self.assertGreaterEqual(len(ids), 3, ids)
                desktops = [i for i in ids if i.endswith("-desktop")]
                self.assertEqual(len(desktops), 1, ids)
                self.assertGreaterEqual(len(ids) - len(desktops), 2, ids)

    def test_a_desktop_with_running_applications(self):
        for pid in self.RUNNING:
            with self.subTest(pack=pid):
                ids = [p["id"] for p in self._entries(pid)]
                self.assertIn(f"{pid}-desktop", ids)
                self.assertIn(f"{pid}-running", ids)

    def test_a_full_desktop(self):
        for pid in self.PACKS + self.DESKTOP_ONLY:
            with self.subTest(pack=pid):
                self.assertIn(f"{pid}-desktop", [p["id"] for p in self._entries(pid)])

    def test_files_import_only_the_pack(self):
        for pid in self.PACKS + self.DESKTOP_ONLY:
            modules = set(_pack_json(pid)["modules"])
            for entry in self._entries(pid):
                with self.subTest(pattern=entry["id"]):
                    src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                    imported = re.findall(r"^\s*import\s+([A-Za-z_][A-Za-z0-9_]*)\s*$", src, re.M)
                    self.assertLessEqual(set(imported), modules)

    def test_render_without_errors(self):
        for pid in self.PACKS + self.DESKTOP_ONLY:
            for entry in self._entries(pid):
                with self.subTest(pattern=entry["id"]):
                    src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                    res = render(src, RenderOptions(pack=pid, device=entry.get("device"), chrome=entry.get("chrome")))
                    self.assertEqual([str(d) for d in res.diagnostics if d.severity.value == "error"], [])


if __name__ == "__main__":
    unittest.main()
