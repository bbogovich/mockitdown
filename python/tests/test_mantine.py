"""The `mantine` pack, Mantine 9 for React (R-PACK-045 TC-1 steps 1 and 2, TC-2). Expected values are written by hand from the
clauses and from Mantine's published default theme (`@mantine/core` 9, SRC-31); the icons are checked against the files
they were copied from.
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

PACK = "mantine"
FOLDER = SHARED / "packs" / PACK
ICONS = FOLDER / "icons"
OWN_PREFIX = "mantine:"
PALETTES = ("dark", "gray", "red", "pink", "grape", "violet", "indigo", "blue", "cyan", "teal", "green", "lime", "yellow",
            "orange")
BUTTON_VARIANTS = ("filled", "light", "outline", "subtle", "default", "white", "transparent", "gradient")
SIZES = ("xs", "sm", "md", "lg", "xl")

#: C4's components and the role each stands on.
ROLES = {
    "AppShell": "vstack", "AppShellHeader": "hstack", "AppShellNavbar": "sidebar", "AppShellMain": "vstack",
    "Burger": "button", "NavLink": "navitem", "Button": "button", "ActionIcon": "button", "CloseButton": "button",
    "CopyButton": "button", "TextInput": "textfield", "PasswordInput": "textfield", "NumberInput": "textfield",
    "Textarea": "textfield", "JsonInput": "textfield", "Select": "select", "MultiSelect": "select",
    "Autocomplete": "select", "TagsInput": "section", "PillsInput": "section", "Checkbox": "checkbox", "Radio": "radio",
    "Switch": "toggle", "Slider": "slider", "RangeSlider": "slider", "SegmentedControl": "segmented", "Rating": "rating",
    "ColorInput": "textfield", "FileInput": "textfield", "PinInput": "kbd", "Chip": "chip", "Fieldset": "section",
    "DatePickerInput": "datepicker", "DatePicker": "datepicker", "Calendar": "calendar", "Card": "card", "Paper": "card", "Table": "table",
    "List": "list", "Timeline": "timeline", "Tabs": "tabs", "Accordion": "vstack", "Breadcrumbs": "breadcrumb",
    "Pagination": "pagination", "Stepper": "steps", "Tree": "tree", "Menu": "menu", "Modal": "dialog", "Drawer": "dialog",
    "Popover": "card", "HoverCard": "card", "Tooltip": "tooltip", "Notification": "toast", "Alert": "alert",
    "Dialog": "dialog", "LoadingOverlay": "zstack", "Loader": "progress", "Progress": "progress",
    "RingProgress": "progress", "SemiCircleProgress": "progress", "Skeleton": "skeleton", "Badge": "badge",
    "Pill": "chip", "Indicator": "zstack", "Avatar": "avatar", "ThemeIcon": "button", "Kbd": "kbd", "Code": "badge",
    "Blockquote": "labeled", "Mark": "text", "Title": "text", "Text": "text", "Anchor": "link", "Divider": "divider",
    "Spotlight": "dialog", "Stack": "vstack", "Group": "hstack", "SimpleGrid": "grid", "Grid": "grid",
    "Container": "vstack",
}

#: C3: text 4.5:1.
TEXT_PAIRS = (
    *((ink, ground) for ink in ("fg", "fg-2", "fg-3", "danger", "warning", "success", "info")
      for ground in ("bg", "surface", "surface-2", "surface-3")),
    ("fg", "surface-4"), ("chrome-fg", "chrome-bg"), ("tooltip-color", "tooltip"), ("default-color", "default"),
    ("dimmed", "bg"), ("dimmed", "surface"), ("error", "bg"), ("anchor", "bg"), ("white", "danger-ground"),
    *((f"{p}-{role}", ground) for p in PALETTES for role, ground in (("light-color", f"{p}-light"), ("outline", "bg"))),
    *(("white", f"{p}-filled") for p in PALETTES),
    *((f"color-{c}", ground) for c in ("red", "orange", "yellow", "green", "mint", "teal", "cyan", "blue", "indigo",
                                       "purple", "pink", "brown", "gray", "grape", "violet", "lime", "dark")
      for ground in ("bg", "surface", "surface-3")),
    *((f"code-{c}", "code-bg") for c in ("fg", "kw", "str", "num", "comment", "fn", "type")),
    ("on-callout", "callout"), *(("on-chart", f"chart-{n}") for n in range(1, 7)),
)
#: C3: where the kit itself falls short of AA, recorded on the implementation page: white on most filled palettes, the
#: text of the light and outline variants in light, dimmed text, a field's error and, in light, the link.
KIT_SHORTFALLS = {
    ("light", "dimmed", "bg"), ("light", "dimmed", "surface"), ("light", "error", "bg"), ("light", "anchor", "bg"),
    ("light", "gray-outline", "bg"), ("light", "red-outline", "bg"), ("light", "pink-outline", "bg"),
    ("light", "grape-outline", "bg"), ("light", "indigo-outline", "bg"), ("light", "blue-outline", "bg"),
    ("light", "cyan-outline", "bg"), ("light", "teal-light-color", "teal-light"), ("light", "teal-outline", "bg"),
    ("light", "green-light-color", "green-light"), ("light", "green-outline", "bg"),
    ("light", "lime-light-color", "lime-light"), ("light", "lime-outline", "bg"),
    ("light", "yellow-light-color", "yellow-light"), ("light", "yellow-outline", "bg"),
    ("light", "orange-light-color", "orange-light"), ("light", "orange-outline", "bg"),
    ("light", "white", "gray-filled"), ("light", "white", "red-filled"), ("light", "white", "pink-filled"),
    ("light", "white", "grape-filled"), ("light", "white", "indigo-filled"), ("light", "white", "blue-filled"),
    ("light", "white", "cyan-filled"), ("light", "white", "teal-filled"), ("light", "white", "green-filled"),
    ("light", "white", "lime-filled"), ("light", "white", "yellow-filled"), ("light", "white", "orange-filled"),
    ("dark", "dimmed", "bg"), ("dark", "dimmed", "surface"), ("dark", "error", "bg"), ("dark", "dark-outline", "bg"),
    ("dark", "white", "cyan-filled"), ("dark", "white", "teal-filled"), ("dark", "white", "green-filled"),
    ("dark", "white", "lime-filled"), ("dark", "white", "yellow-filled"), ("dark", "white", "orange-filled"),
}


def _modes():
    tokens = _pack_json(PACK)["tokens"]
    for appearance, merged in (("light", tokens["light"]), ("dark", {**tokens["light"], **tokens["dark"]})):
        yield appearance, {name: _value(merged, name) for name in merged}


def _value(tokens, name):
    """A token's value, through the tokens it names."""
    value = tokens[name]
    while (ref := re.fullmatch(r"var\(--mkd-([\w-]+)\)", value)):
        value = tokens[ref[1]]
    return value


class MantinePackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-045 TC-1 step 1 (C1 to C4, C6, C8, C9, V1) and step 2 (its place, page and roadmap)."""

    PACK = PACK
    SAMPLED = ("AppShellNavbar", "Burger", "NavLink", "CopyButton", "PasswordInput", "JsonInput", "MultiSelect",
               "Autocomplete", "TagsInput", "PillsInput", "RangeSlider", "ColorInput", "FileInput", "PinInput",
               "Fieldset", "Accordion", "Modal", "Drawer", "HoverCard", "Dialog", "Loader", "RingProgress",
               "SemiCircleProgress", "Indicator", "ThemeIcon", "Blockquote")
    EXAMPLE_NEEDLES = ("AppShell {", "AppShellHeader {", "AppShellNavbar(", "AppShellMain {", "NavLink(", "expanded: true",
                       "RingProgress(", "Table(", "Badge(", "Burger(")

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
        self.assertEqual((p["id"], p["name"], p["version"]), (PACK, "Mantine", "9"))
        self.assertIn("Mantine 9", p["framework"])
        self.assertEqual(p["modules"], ["Mantine", "MantineCore", "MantineReact"])
        self.assertEqual(p["device"], "desktop")
        self.assertEqual((p["chrome"]["desktop"], p["chrome"]["phone"]), ("browser", "ios"))

    def test_listed_in_the_web_group(self):  # C1, R-PACK-008.TC-1
        spec = importlib.util.spec_from_file_location("pack_groups", ROOT / "tools" / "pack_groups.py")
        groups = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(groups)
        web = list(groups.WEB)
        self.assertEqual(web.count(PACK), 1)
        self.assertEqual(web[web.index("chakra") + 1], PACK)

    def test_theme(self):  # C3: the values of Mantine's default theme
        light, dark = (v for _, v in _modes())
        want = {"bg": ("#ffffff", "#242424"), "fg": ("#000000", "#c9c9c9"), "accent": ("#228be6", "#1971c2"),
                "on-accent": ("#ffffff", "#ffffff"), "dimmed": ("#868e96", "#828282"), "border": ("#dee2e6", "#424242"),
                "field-border": ("#ced4da", "#424242"), "grape-light-color": ("#862e9c", "#f8f0fc"),
                "error": ("#fa5252", "#e03131"), "anchor": ("#228be6", "#4dabf7")}
        for token, (lv, dv) in want.items():
            self.assertEqual((light[token], dark[token]), (lv, dv), token)
        self.assertEqual((light["blue-filled"], dark["blue-filled"]), (light["blue-6"], light["blue-8"]))  # shades 6, 8
        for token, value in {"radius-xs": "2px", "radius-sm": "4px", "radius-md": "8px", "radius-lg": "16px",
                             "radius-xl": "32px", "space-xs": "10px", "space-sm": "12px", "space-md": "16px",
                             "space-lg": "20px", "space-xl": "32px", "font-size": "16px"}.items():
            self.assertEqual((light[token], dark[token]), (value, value), token)
        self.assertTrue(light["font"].startswith("-apple-system, BlinkMacSystemFont"))
        for size in SIZES:
            self.assertIn(f"shadow-{size}", light)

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

    def test_stylesheet_tokens_exist(self):  # a misspelt token would draw nothing
        base = _pack_json("base")["tokens"]["light"]
        css = re.sub(r"/\*.*?\*/", "", self.css, flags=re.S)
        known = set(base) | set(self.pack["tokens"]["light"]) | set(re.findall(r"--mkd-([\w-]+):", css))
        known |= set(re.findall(r"--mkd-(tabler-[\w-]+):", (SHARED / "packs/_partials/tabler-icons.css").read_text("utf-8")))
        used = set(re.findall(r"var\(--mkd-([\w-]+)\)", css))
        self.assertEqual(used - known, set())

    def test_palettes(self):  # C3: .color(_:) recolours a component in one of the fourteen ten-shade palettes
        light = self.pack["tokens"]["light"]
        for palette in PALETTES:
            for shade in range(10):
                self.assertRegex(light[f"{palette}-{shade}"], r"^#[0-9a-f]{6}$")
            rule = re.search(rf'\.mkd-pack-mantine :is\(\[data-color="{palette}"\][^{{]*\{{([^}}]*)\}}', self.css)
            self.assertIsNotNone(rule, palette)
            for name, role in (("accent", "filled"), ("cp-light", "light"), ("cp-light-color", "light-color"),
                               ("cp-outline", "outline")):
                self.assertIn(f"--mkd-{name}: var(--mkd-{palette}-{role});", rule[1])
            self.assertIn(f'data-color="{palette}"', self._render(f'Button("Save").color(.{palette})'))
            self.assertIn(f'data-color="{palette}"', self._render(f'Button("Save", color: .{palette})'))

    def test_radius(self):  # C3: .radius(_:) sets the corner from xs to xl
        for size, value in zip(SIZES, ("2px", "4px", "8px", "16px", "32px")):
            self.assertIn(f'data-shape="{size}"', self._render(f'Button("Save").radius(.{size})'))
            self.assertIn(f'data-shape="{size}"', self._render(f'Card("Save", radius: "{size}")'))
            self.assertIn(f'.mkd-pack-mantine [data-shape="{size}"] {{ --mkd-r: {value}; }}', self.css)

    def test_light_grape(self):  # V1
        html = self._render('Button("Save").variant(.light).color(.grape)')
        self.assertRegex(html, r'<[^>]*mkd-button(?=[^>]*data-variant="light")(?=[^>]*data-color="grape")')
        self.assertRegex(self.css, r'\.mkd-button:is\(\[data-variant="light"\][^{]*\{[^}]*background: var\(--mkd-cp-light\);'
                                   r' color: var\(--mkd-cp-light-color\);')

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

    def test_container_samples(self):  # C4: the containers' samples open with the container itself
        for name in ("AppShell", "AppShellHeader", "Timeline", "Popover", "LoadingOverlay", "Spotlight"):
            self.assertTrue(self.pack["elements"][name]["sample"].startswith(name + " {"), name)

    def test_variants_and_sizes(self):  # C9: every variant and size the components name has its own rule
        self.assertEqual(tuple(self.pack["elements"]["Button"]["variants"]), BUTTON_VARIANTS)
        for variant in BUTTON_VARIANTS:
            self.assertIn(f'data-variant="{variant}"', self._render(f'Button("Save", variant: .{variant})'))
            self.assertRegex(self.css, rf'\.mkd-button[^{{]*\[data-variant="{variant}"\]')
        for name, css_class, default in (("Button", "button", "sm"), ("TextInput", "field", "sm"), ("Avatar", "avatar", "md"),
                                         ("Badge", "badge", "md"), ("Switch", "toggle", "sm")):
            for size in SIZES:
                self.assertIn(f'data-size="{size}"', self._render(f'{name}("Save", size: "{size}")'))
                if size != default:  # the form without a size
                    self.assertRegex(self.css, rf'\.mkd-{css_class}(:is\([^)]*)?\[data-size="{size}"\]', f"{name} {size}")

    def test_error_state(self):  # C9: an error's message stands under the control, in the error colour
        html = self._render('TextInput("Email", value: "ana@", error: "Not an address")')
        self.assertRegex(html, r'mkd-field"?[^>]*data-state="error"')
        self.assertIn("Not an address", html)
        self.assertRegex(self.css, r'\.mkd-field\[data-state="error"\] \.mkd-field__helper \{[^}]*color: var\(--mkd-error\);')
        self.assertRegex(self.css, r'\.mkd-field\[data-state="error"\] \.mkd-field__control \{ border-color: var\(--mkd-error\);')

    def test_core_controls(self):  # C9: the core vocabulary's controls in the kit's style too
        for name in ("button", "field__control", "checkbox__box", "radio__dot", "toggle__track", "slider__thumb",
                     "segmented__item", "tabs__tab", "breadcrumb", "pagination__item", "steps__marker", "navitem__row",
                     "treeitem__row", "accordion__header", "avatar", "badge", "chip", "kbd__key", "card", "listitem",
                     "table th", "stat__change", "timelineitem__dot", "alert", "toast", "dialog", "menu__popup",
                     "select__popup", "stepper__buttons", "tooltip__bubble", "progress__ring", "skeleton__line",
                     "calendar__day", "kanbancard", "dropzone", "fab", "rating__star"):
            self.assertRegex(self.css, rf"\.mkd-{re.escape(name)}\b", name)
        # a button with a text colour of its own stands on the default ground, not on the filled one
        self.assertIn('style="color:', self._render('Button("Delete account").foregroundStyle(.red)'))
        self.assertIn('.mkd-button[data-variant="filled"]:is([style^="color:"]', self.css)

    def test_no_logo(self):  # C6
        self.assertNotIn("trademarks", self.pack)
        for text in (self.css, json.dumps(self.pack)):
            self.assertNotRegex(text, r"(?i)logo\"|-logo\b(?!--icon)")

    def test_partials(self):  # C8
        self.assertIn('@import "../_partials/tabler-icons.css";', self.css)

    def test_conformance_case(self):  # C9
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == "mantine-app-shell" for c in index["cases"]))
        options = json.loads((SHARED / "conformance" / "mantine-app-shell.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": PACK, "device": "desktop", "chrome": "browser"})
        body = (SHARED / "patterns" / "mantine-app-shell.mockitdown").read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / "mantine-app-shell.mockitdown").read_text(encoding="utf-8"))

    def test_own_examples(self):  # C7, TC-2: the pack's own examples, the app shell first
        self.assertEqual([(e["id"], e["packs"], e["device"], e["chrome"]) for e in _patterns_for(PACK)],
                         [(f"mantine-{name}", [PACK], "desktop", "browser") for name in ("app-shell", "spotlight", "form")])
        sources = {name: (SHARED / "patterns" / f"mantine-{name}.mockitdown").read_text(encoding="utf-8")
                   for name in ("app-shell", "spotlight", "form")}
        self.assertTrue(sources["spotlight"].startswith(sources["app-shell"].rstrip().removesuffix("}").rstrip()))  # the same shell
        for name, needles in {
            "spotlight": ("Spotlight {", "SpotlightSearch(", "SpotlightGroup(", "SpotlightAction(", "SpotlightFooter {"),
            "form": ("DatePickerInput(", "TimeInput(", "TagsInput(", "Switch(", "error: ", "withAsterisk: true"),
        }.items():
            for needle in needles:
                self.assertIn(needle, sources[name])
            for appearance in ("light", "dark"):
                html = self._render(sources[name], appearance=appearance, device="desktop", chrome="browser")
                self.assertNotIn("http", html.replace("https://app.example.com", ""))  # nothing fetched

    def test_shared_examples(self):  # C7, TC-2: every shared example renders without a diagnostic, its controls drawn
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))
        shared = [p for p in index["patterns"] if not p.get("packs")]
        self.assertGreaterEqual(len(shared), 12)
        for entry in shared:
            self.assertNotIn(PACK, entry.get("omit", ()))
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for appearance in ("light", "dark"):
                with self.subTest(example=entry["id"], appearance=appearance):
                    html = self._render(src, appearance=appearance, device=entry.get("device", "desktop"))
                    self.assertEqual(html.count('class="mkd-stepper"'), src.count("Stepper("))

    def test_week_starts_on_monday(self):  # C4: as Mantine's calendars do; firstWeekday: 0 for Sunday
        for src in ('Calendar(value: "2026-12-15")', 'DatePicker("Starts", value: "2026-12-15").datePickerStyle(.graphical)',
                    'DatePickerInput("Starts", value: "2026-12-15").datePickerStyle(.graphical)'):
            self.assertEqual(re.findall(r'mkd-calendar__weekday">(\w+)<', self._render(src)), ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], src)
        self.assertEqual(re.findall(r'mkd-calendar__weekday">(\w+)<', self._render('Calendar(firstWeekday: 0)'))[0], "Su")

    def test_own_example(self):  # C7: the app shell first, the pack's own
        entry = _patterns_for(PACK)[0]
        self.assertEqual((entry["id"], entry["packs"], entry["device"], entry["chrome"]),
                         ("mantine-app-shell", [PACK], "desktop", "browser"))
        src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
        for appearance in ("light", "dark"):
            html = self._render(src, appearance=appearance, device="desktop", chrome="browser")
            self.assertNotIn("http", html.replace("https://app.example.com", ""))  # nothing fetched

    def test_site_page_and_roadmap(self):  # step 2
        site = ROOT / "examples" / "site"
        page = (site / "docs" / "packs" / "mantine.md").read_text(encoding="utf-8")
        for name in ("app-shell", "spotlight"):  # C7: the first two
            self.assertIn((SHARED / "patterns" / f"mantine-{name}.mockitdown").read_text(encoding="utf-8").strip(), page)
        nav = (site / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertRegex(nav, r"packs/chakra\.md\n\s+- Mantine: packs/mantine\.md\n")
        self.assertRegex(nav, r"reference/chakra\.md\n\s+- Mantine: reference/mantine\.md\n")
        self.assertNotIn("Mantine", (site / "docs" / "roadmap.md").read_text(encoding="utf-8"))


class MantineIconTests(unittest.TestCase):
    """R-PACK-045 TC-1 step 1 (C5): Tabler icons, copied unchanged with their licence."""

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
                stem = name.removesuffix(".svg")
                folder = "filled/" + stem.removesuffix("-filled") if stem.endswith("-filled") else "outline/" + stem
                self.assertEqual(entry["source"], f"package/icons/{folder}.svg")
        self.assertEqual((self.sources["package"], self.sources["licence"]), ("@tabler/icons", "MIT"))
        self.assertTrue(self.sources["url"].startswith("https://registry.npmjs.org/@tabler/icons/-/"))

    def test_files_hold_shapes_only(self):  # nothing that runs or fetches
        for name in self.sources["files"]:
            text = re.sub(r"^<!--[^>]*-->", "", (ICONS / name).read_text(encoding="utf-8"))
            self.assertNotRegex(text, r"(?i)<(script|style|image|use|foreignObject|a)\b|\bon\w+\s*=|href|url\(|<!", name)

    def test_licence_beside_them(self):
        text = " ".join((ICONS / "LICENSE.md").read_text(encoding="utf-8").split())
        for needle in ("@tabler/icons", "MIT License", "Copyright (c) 2020-2026 Paweł Kuna",
                       "Permission is hereby granted, free of charge", "unmodified"):
            self.assertIn(needle, text)
        css = stylesheet([PACK])  # the rendered page carries the attribution too
        for needle in ("Tabler Icons (c) 2020-2026 Pawel Kuna", "MIT License", "unmodified"):
            self.assertIn(needle, css)

    def test_stylesheet_holds_the_same_bytes(self):
        spec = importlib.util.spec_from_file_location("gen_tabler_icons", ROOT / "tools" / "gen_tabler_icons.py")
        tool = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(tool)
        self.assertEqual(tool.PARTIAL.read_text(encoding="utf-8"), tool.partial())
        uris = re.findall(r'url\("data:image/svg\+xml,([^"]*)"\)', tool.partial())
        self.assertEqual({unquote_to_bytes(u) for u in uris}, {(ICONS / n).read_bytes() for n in self.sources["files"]})

    def test_core_vocabulary(self):  # every core icon but the Apple logo
        core = set(json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))["glyphs"])
        drawn = {icon for entry in self.sources["files"].values() for icon in entry["draws"]}
        self.assertEqual(core - drawn, {"apple.logo"})
        own = {d[len(OWN_PREFIX):] for d in drawn if d.startswith(OWN_PREFIX)}
        self.assertEqual(own, set(self.pack["glyphs"]))

    def test_names_resolve(self):  # Tabler's names and the core names reach the same files
        drawn = {icon: name for name, entry in self.sources["files"].items() for icon in entry["draws"]}
        for icon, file in {"search": "search.svg", "settings": "settings.svg", "gear": "settings.svg", "x": "x.svg",
                           "gauge": "gauge.svg", "rocket": "rocket.svg", "users": "users.svg", "star.fill": "star-filled.svg",
                           "report-analytics": "report-analytics.svg", "trash": "trash.svg"}.items():
            with self.subTest(icon=icon):
                res = render(f'Icon("{icon}")', RenderOptions(pack=PACK, device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertEqual(drawn.get(re.search(r'data-icon="([^"]*)"', res.html)[1]), file)

    def test_nothing_fetched(self):  # ADR-16.D4: every drawing is inline
        self.assertEqual(re.findall(r'url\((?!"data:)', stylesheet([PACK])), [])


if __name__ == "__main__":
    unittest.main()
