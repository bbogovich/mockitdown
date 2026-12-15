"""The `chakra` pack, Chakra UI v3 for React (R-PACK-044 TC-1 steps 1 and 2, TC-2). Expected values are written by hand from
the clauses and from Chakra's published default theme (`@chakra-ui/react` 3, SRC-31); the icons are checked against the
files they were copied from.
"""

import hashlib
import importlib.util
import json
import re
import unittest
from urllib.parse import unquote_to_bytes

from tests.helpers import ROOT
from tests.own_colours import pack_colours
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json, _patterns_for
from mockitdown import RenderOptions, render, stylesheet

PACK = "chakra"
FOLDER = SHARED / "packs" / PACK
ICONS = FOLDER / "icons"
OWN_PREFIX = "chakra:"
PALETTES = ("gray", "red", "orange", "yellow", "green", "teal", "blue", "cyan", "purple", "pink")
BUTTON_VARIANTS = ("solid", "subtle", "surface", "outline", "ghost", "plain")
SIZES = ("2xs", "xs", "sm", "md", "lg", "xl", "2xl")

#: C4's components and the role each stands on.
ROLES = {
    "Button": "button", "IconButton": "button", "CloseButton": "button", "ButtonGroup": "toolbar", "Input": "textfield",
    "InputGroup": "textfield", "Textarea": "textfield", "Field": "section", "Fieldset": "section",
    "NumberInput": "textfield", "PinInput": "kbd", "PasswordInput": "textfield", "Select": "select",
    "NativeSelect": "select", "Combobox": "select", "Checkbox": "checkbox", "CheckboxCard": "listitem",
    "RadioGroup": "radiogroup", "RadioCard": "listitem", "Switch": "toggle", "Slider": "slider",
    "SegmentGroup": "segmented", "FileUpload": "dropzone", "ColorPicker": "swatches", "Editable": "textfield",
    "RatingGroup": "rating", "TagsInput": "section", "Card": "card", "Table": "table", "DataList": "list", "Stat": "stat",
    "Timeline": "timeline", "List": "list", "Tabs": "tabs", "Accordion": "vstack", "Collapsible": "accordion",
    "Breadcrumb": "breadcrumb", "Pagination": "pagination", "Steps": "steps", "TreeView": "tree", "Menu": "menu",
    "Dialog": "dialog", "Drawer": "dialog", "Popover": "card", "HoverCard": "card", "Tooltip": "tooltip",
    "Toast": "toast", "ActionBar": "toolbar", "Alert": "alert", "EmptyState": "emptystate", "Progress": "progress",
    "ProgressCircle": "progress", "Spinner": "progress", "Skeleton": "skeleton", "Badge": "badge", "Tag": "chip",
    "Status": "text", "Avatar": "avatar", "AvatarGroup": "toolbar", "Kbd": "kbd", "Code": "badge",
    "Blockquote": "labeled", "Highlight": "text", "Heading": "text", "Text": "text", "Link": "link",
    "Separator": "divider", "Stack": "vstack", "Grid": "grid", "Container": "vstack",
}

#: C3: text 4.5:1.
TEXT_PAIRS = (
    *((ink, ground) for ink in ("fg", "fg-2", "fg-3", "fg-muted", "danger", "warning", "success", "info")
      for ground in ("bg", "surface", "surface-2", "surface-3")),
    ("fg", "surface-4"), ("fg-inverted", "bg-inverted"), ("chrome-fg", "chrome-bg"),
    *((f"{p}-fg", ground) for p in PALETTES for ground in ("bg", "surface", f"{p}-subtle", f"{p}-muted")),
    *((f"color-{c}", ground) for c in ("red", "orange", "yellow", "green", "mint", "teal", "cyan", "blue", "indigo",
                                       "purple", "pink", "brown", "gray") for ground in ("bg", "surface", "surface-3")),
    *((f"{p}-contrast", f"{p}-solid") for p in PALETTES),
    *((f"code-{c}", "code-bg") for c in ("fg", "kw", "str", "num", "comment", "fn", "type")),
    ("on-callout", "callout"), *(("on-chart", f"chart-{n}") for n in range(1, 7)),
    ("fg-error", "bg"), ("fg-success", "bg"),
)
#: C3: where the kit itself falls short of AA, recorded on the implementation page: white on four palettes' solid fills
#: (3.3:1 to 3.8:1), the error text of a field (fg.error) and fg.success in light.
KIT_SHORTFALLS = {("light", "green-contrast", "green-solid"), ("dark", "green-contrast", "green-solid"),
                  ("light", "teal-contrast", "teal-solid"), ("dark", "teal-contrast", "teal-solid"),
                  ("light", "cyan-contrast", "cyan-solid"), ("dark", "cyan-contrast", "cyan-solid"),
                  ("light", "orange-contrast", "orange-solid"), ("light", "fg-error", "bg"), ("light", "fg-success", "bg")}


def _modes():
    tokens = _pack_json(PACK)["tokens"]
    yield "light", tokens["light"]
    yield "dark", {**tokens["light"], **tokens["dark"]}


class ChakraPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-044 TC-1 step 1 (C1 to C4, C6, C8, C9) and step 2 (its place, page and roadmap)."""

    PACK = PACK
    SAMPLED = ("ButtonGroup", "InputGroup", "Field", "Fieldset", "PinInput", "PasswordInput", "Combobox", "CheckboxCard",
               "RadioCard", "FileUpload", "ColorPicker", "TagsInput", "DataList", "Dialog",
               "Drawer", "Popover", "HoverCard", "EmptyState", "ProgressCircle", "Blockquote")
    EXAMPLE_NEEDLES = ("Stat(", "SimpleGrid(", "Table(", "Badge(", "colorPalette: .green", "Progress(", "Timeline {",
                       "TimelineItem(", "InputGroup(")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json(PACK)
        cls.css = (FOLDER / "pack.css").read_text(encoding="utf-8")

    def _render(self, src, **options):
        res = render(src, RenderOptions(pack=PACK, **{"device": "fit", **options}))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity(self):  # C1, C2
        p = self.pack
        self.assertEqual((p["id"], p["name"], p["version"]), (PACK, "Chakra UI", "3"))
        self.assertIn("Chakra UI v3", p["framework"])
        self.assertEqual(p["modules"], ["Chakra", "ChakraUI", "ChakraReact"])
        self.assertEqual(p["device"], "desktop")
        self.assertEqual((p["chrome"]["desktop"], p["chrome"]["phone"]), ("browser", "ios"))

    def test_listed_in_the_web_group(self):  # C1, R-PACK-008.TC-1
        spec = importlib.util.spec_from_file_location("pack_groups", ROOT / "tools" / "pack_groups.py")
        groups = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(groups)
        web = list(groups.WEB)
        self.assertEqual(web.count(PACK), 1)
        self.assertEqual(web[web.index("fluent-web") + 1], PACK)

    def test_theme(self):  # C3: the values of Chakra's default theme
        light, dark = (v for _, v in _modes())
        want = {"bg": ("#ffffff", "#09090b"), "surface": ("#ffffff", "#111111"), "bg-subtle": ("#fafafa", "#111111"),
                "bg-muted": ("#f4f4f5", "#18181b"), "bg-emphasized": ("#e4e4e7", "#27272a"), "fg": ("#09090b", "#fafafa"),
                "fg-muted": ("#52525b", "#a1a1aa"), "border": ("#e4e4e7", "#27272a"), "accent": ("#18181b", "#ffffff"),
                "on-accent": ("#ffffff", "#09090b")}
        for token, (lv, dv) in want.items():
            self.assertEqual((light[token], dark[token]), (lv, dv), token)
        for token, value in {"radius-s": "2px", "radius-m": "4px", "radius-l": "6px", "font-size": "16px",
                             "control-h": "40px", "fs-callout": "14px"}.items():  # l1, l2, l3
            self.assertEqual((light[token], dark[token]), (value, value), token)
        self.assertTrue(light["font"].startswith("Inter, -apple-system"))
        self.assertEqual(light["teal-solid"], "#0d9488")

    def test_contrast(self):  # C3: WCAG 2.2 AA but for the kit's own shortfalls
        for appearance, tokens in _modes():
            for ink, ground in TEXT_PAIRS:
                with self.subTest(appearance=appearance, ink=ink, ground=ground):
                    ratio = pack_colours.contrast(tokens[ink], tokens[ground])
                    if (appearance, ink, ground) in KIT_SHORTFALLS:  # still the kit's own value, and still short
                        self.assertLess(ratio, 4.5)
                    else:
                        self.assertGreaterEqual(ratio, 4.5)

    def test_colours_from_tokens(self):  # C3: the stylesheet names no colour of its own
        body = re.sub(r"/\*.*?\*/", "", self.css, flags=re.S)
        self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,8}\b|rgba?\(", body), [])

    def test_palettes(self):  # C3: .colorPalette(_:) switches the eight roles for an element and everything in it
        light = self.pack["tokens"]["light"]
        for palette in PALETTES:
            for role in ("solid", "contrast", "fg", "subtle", "muted", "emphasized", "border", "focus"):
                self.assertIn(f"{palette}-{role}", light)
            rule = re.search(rf'\.mkd-pack-chakra :is\(\[data-design="{palette}"\][^{{]*\{{([^}}]*)\}}', self.css)
            self.assertIsNotNone(rule, palette)
            self.assertIn(f"--mkd-accent: var(--mkd-{palette}-solid);", rule[1])
            self.assertIn(f"--mkd-on-accent: var(--mkd-{palette}-contrast);", rule[1])
            self.assertIn(f"--mkd-cp-fg: var(--mkd-{palette}-fg);", rule[1])
            self.assertIn(f'data-design="{palette}"', self._render(f'Button("Save").colorPalette(.{palette})'))
            self.assertIn(f'data-design="{palette}"', self._render(f'Button("Save", colorPalette: .{palette})'))
        self.assertRegex(self._render('Stack { Button("Save") }.colorPalette(.teal)'), r'mkd-vstack[^>]*data-design="teal"')

    def test_solid_teal_and_outline(self):  # V1
        html = self._render('Button("Save").colorPalette(.teal)')
        self.assertRegex(html, r'<[^>]*mkd-button[^>]*data-variant="solid"[^>]*data-design="teal"'
                               r'|<[^>]*mkd-button[^>]*data-design="teal"[^>]*data-variant="solid"')
        self.assertIn('data-variant="outline"', self._render('Button("Save").colorPalette(.teal).variant(.outline)'))
        self.assertRegex(self.css, r'\.mkd-button:is\(\[data-variant="outline"\][^{]*\{ border-color: var\(--mkd-cp-border\);'
                                   r' background: transparent; color: var\(--mkd-cp-fg\);')

    def test_elements_and_roles(self):  # C4
        elements = self.pack["elements"]
        for name, role in ROLES.items():
            with self.subTest(element=name):
                self.assertEqual(elements[name]["role"], role)
                self.assertTrue(elements[name].get("doc"))
        for name, element in elements.items():  # every sample renders cleanly, light and dark
            if element.get("sample"):
                for appearance in ("light", "dark"):
                    self._render(element["sample"], appearance=appearance)

    def test_variants_and_sizes(self):  # C9: every variant and size the recipes name has its own rule
        self.assertEqual(tuple(self.pack["elements"]["Button"]["variants"]), BUTTON_VARIANTS)
        for variant in BUTTON_VARIANTS:
            self.assertIn(f'data-variant="{variant}"', self._render(f'Button("Save", variant: .{variant})'))
        for name in ("Button", "Input", "Avatar"):
            css_class = {"Button": "button", "Input": "field", "Avatar": "avatar"}[name]
            for size in SIZES:
                self.assertIn(f'data-size="{size}"', self._render(f'{name}("Save", size: "{size}")'))
                if size != "md":  # the form without a size
                    self.assertRegex(self.css, rf'\.mkd-{css_class}(:is\([^)]*)?\[data-size="{size}"\]', f"{name} {size}")

    def test_core_controls(self):  # C9: the core vocabulary's controls in the kit's style too
        for name in ("button", "field__control", "checkbox__box", "radio__dot", "toggle__track", "slider__thumb",
                     "segmented__item", "tabs__tab", "breadcrumb", "pagination__item", "steps__marker", "navitem__row",
                     "treeitem__row", "accordion__header", "avatar", "badge", "chip", "kbd__key", "card", "listitem",
                     "table th", "stat__change", "timelineitem__dot", "alert", "toast", "dialog", "menu__popup",
                     "tooltip__bubble", "progress__ring", "skeleton__line", "calendar__day", "kanbancard", "dropzone"):
            self.assertRegex(self.css, rf"\.mkd-{re.escape(name)}\b", name)
        # a button with a text colour of its own is readable on the subtle fill, not on the near-black one
        self.assertIn('style="color:', self._render('Button("Delete account").foregroundStyle(.red)'))
        self.assertIn('.mkd-button[data-variant="solid"]:is([style^="color:"]', self.css)

    def test_no_logo(self):  # C6
        self.assertNotIn("trademarks", self.pack)
        for text in (self.css, json.dumps(self.pack)):
            self.assertNotRegex(text, r"(?i)logo\"|-logo\b(?!--icon)")

    def test_partials(self):  # C8
        self.assertIn('@import "../_partials/lucide-icons.css";', self.css)

    def test_conformance_case(self):  # C9
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == "chakra-dashboard" for c in index["cases"]))
        options = json.loads((SHARED / "conformance" / "chakra-dashboard.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": PACK, "device": "desktop", "chrome": "browser"})
        body = (SHARED / "patterns" / "chakra-dashboard.mockitdown").read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / "chakra-dashboard.mockitdown").read_text(encoding="utf-8"))

    def test_own_examples(self):  # C7, TC-2: the pack's own examples, the dashboard first
        self.assertEqual([(e["id"], e["packs"], e["device"], e["chrome"]) for e in _patterns_for(PACK)],
                         [(f"chakra-{name}", [PACK], "desktop", "browser") for name in ("dashboard", "checkout", "settings")])
        for name, needles in {
            "checkout": ("Steps([", "RadioCardGroup(", "RadioCard(", "addon: ", 'Card("Order summary"', "required: true"),
            "settings": ("Tabs(", "Tab(", "Fieldset(", "Field(", "Switch(", "RadioGroup(", "TagsInput(", "ActionBar {"),
        }.items():
            src = (SHARED / "patterns" / f"chakra-{name}.mockitdown").read_text(encoding="utf-8")
            for needle in needles:
                self.assertIn(needle, src)
            for appearance in ("light", "dark"):
                html = self._render(src, appearance=appearance, device="desktop", chrome="browser")
                self.assertNotIn("http", html.replace("https://app.example.com", ""))  # nothing fetched

    def test_required_addon_and_weight(self):  # C4, C9: arguments the elements' doc lines name reach the drawing
        self.assertIn('data-emphasis="true"', self._render('Field("Email", required: true) { Input() }'))
        self.assertRegex(self.css, r'\[data-el="Field"\]\[data-emphasis="true"\] > \.mkd-section__header::after \{ content: "\*";')
        for card in ("RadioCard", "CheckboxCard"):
            self.assertIn('<span class="mkd-listitem__detail">Free</span>', self._render(f'{card}("Standard", addon: "Free")'))
        for weight in ("normal", "medium", "semibold", "bold"):
            self.assertIn(f'data-emphasis="{weight}"', self._render(f'Text("Total", fontWeight: .{weight})'))
            self.assertIn(f'.mkd-text[data-el="Text"][data-emphasis="{weight}"]', self.css)

    def test_shared_examples(self):  # C7, TC-2: every shared example renders without a diagnostic
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))
        shared = [p for p in index["patterns"] if not p.get("packs") and PACK not in p.get("omit", ())]
        self.assertGreaterEqual(len(shared), 12)
        for entry in shared:
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for appearance in ("light", "dark"):
                with self.subTest(example=entry["id"], appearance=appearance):
                    self._render(src, appearance=appearance, device=entry.get("device", "desktop"))

    def test_own_example(self):  # C7: the dashboard first, the pack's own
        entry = _patterns_for(PACK)[0]
        self.assertEqual((entry["id"], entry["packs"], entry["device"], entry["chrome"]),
                         ("chakra-dashboard", [PACK], "desktop", "browser"))
        src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
        for appearance in ("light", "dark"):
            html = self._render(src, appearance=appearance, device="desktop", chrome="browser")
            self.assertNotIn("http", html.replace("https://app.example.com", ""))  # nothing fetched

    def test_site_page_and_roadmap(self):  # step 2
        site = ROOT / "examples" / "site"
        page = (site / "docs" / "packs" / "chakra.md").read_text(encoding="utf-8")
        for name in ("dashboard", "checkout"):  # C7: the first two
            self.assertIn((SHARED / "patterns" / f"chakra-{name}.mockitdown").read_text(encoding="utf-8").strip(), page)
        nav = (site / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertRegex(nav, r"packs/fluent-web\.md\n\s+- Chakra UI: packs/chakra\.md\n")
        self.assertRegex(nav, r"reference/fluent-web\.md\n\s+- Chakra UI: reference/chakra\.md\n")
        roadmap = (site / "docs" / "roadmap.md").read_text(encoding="utf-8")
        self.assertNotIn("Chakra", roadmap)
        self.assertIn("**Mantine**", roadmap)  # its row stays


class ChakraIconTests(unittest.TestCase):
    """R-PACK-044 TC-1 step 1 (C5): Lucide icons, copied unchanged with their licence."""

    @classmethod
    def setUpClass(cls):
        cls.sources = json.loads((ICONS / "SOURCES.json").read_text(encoding="utf-8"))
        cls.pack = _pack_json(PACK)

    def test_every_file_is_the_original(self):
        files = {p.name for p in ICONS.iterdir() if p.is_file()}
        self.assertEqual(files - {"LICENSE.md", "SOURCES.json"}, set(self.sources["files"]))
        for name, entry in self.sources["files"].items():
            with self.subTest(icon=name):
                data = (ICONS / name).read_bytes()
                self.assertEqual(hashlib.sha256(data).hexdigest(), entry["sha256"])
                self.assertEqual(entry["source"], "package/icons/" + name)
                self.assertTrue(data.startswith(b"<!-- @license lucide-static v1.91.0 - ISC -->"))
        self.assertEqual((self.sources["package"], self.sources["licence"]), ("lucide-static", "ISC"))
        self.assertTrue(self.sources["url"].startswith("https://registry.npmjs.org/lucide-static/-/"))

    def test_files_hold_shapes_only(self):  # nothing that runs or fetches
        for name in self.sources["files"]:
            text = re.sub(r"^<!--[^>]*-->", "", (ICONS / name).read_text(encoding="utf-8"))
            self.assertNotRegex(text, r"(?i)<(script|style|image|use|foreignObject|a)\b|\bon\w+\s*=|href|url\(|<!", name)

    def test_licence_beside_them(self):
        text = " ".join((ICONS / "LICENSE.md").read_text(encoding="utf-8").split())
        for needle in ("lucide-static", "ISC License", "Lucide Icons and Contributors", "Cole Bemis", "The MIT License",
                       "Permission to use, copy, modify, and/or distribute this software", "unmodified"):
            self.assertIn(needle, text)
        css = stylesheet([PACK])  # the rendered page carries the attribution too
        for needle in ("Lucide Icons and Contributors", "ISC License", "Cole Bemis", "unmodified"):
            self.assertIn(needle, css)

    def test_stylesheet_holds_the_same_bytes(self):
        spec = importlib.util.spec_from_file_location("gen_lucide_icons", ROOT / "tools" / "gen_lucide_icons.py")
        tool = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(tool)
        self.assertEqual(tool.PARTIAL.read_text(encoding="utf-8"), tool.partial())
        uris = re.findall(r'url\("data:image/svg\+xml,([^"]*)"\)', tool.partial())
        self.assertEqual({unquote_to_bytes(u) for u in uris}, {(ICONS / n).read_bytes() for n in self.sources["files"]})

    def test_core_vocabulary(self):  # every core icon but the filled ones, which Lucide has not, and the Apple logo
        core = set(json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))["glyphs"])
        drawn = {icon for entry in self.sources["files"].values() for icon in entry["draws"]}
        self.assertEqual(core - drawn, {"apple.logo", "star.fill", "heart.fill", "circle.fill"})
        own = {d[len(OWN_PREFIX):] for d in drawn if d.startswith(OWN_PREFIX)}
        self.assertEqual(own, set(self.pack["glyphs"]))

    def test_names_resolve(self):  # Lucide's names and the core names reach the same files
        drawn = {icon: name for name, entry in self.sources["files"].items() for icon in entry["draws"]}
        for icon, file in {"search": "search.svg", "settings": "settings.svg", "gear": "settings.svg", "x": "x.svg",
                           "layout-dashboard": "layout-dashboard.svg", "rocket": "rocket.svg", "users": "users.svg",
                           "triangle-alert": "triangle-alert.svg", "trash": "trash-2.svg"}.items():
            with self.subTest(icon=icon):
                res = render(f'Icon("{icon}")', RenderOptions(pack=PACK, device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertEqual(drawn.get(re.search(r'data-icon="([^"]*)"', res.html)[1]), file)

    def test_nothing_fetched(self):  # ADR-16.D4: every drawing is inline
        self.assertEqual(re.findall(r'url\((?!"data:)', stylesheet([PACK])), [])


if __name__ == "__main__":
    unittest.main()
