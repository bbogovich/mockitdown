"""The `fluent-web` pack, Fluent UI React v9 (R-PACK-042 TC-1 steps 1 and 2). Expected values are written by hand
from the clauses and from Fluent UI's published themes (`@fluentui/tokens`, SRC-31); the icons are checked against
the files they were copied from.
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

PACK = "fluent-web"
FOLDER = SHARED / "packs" / PACK
ICONS = FOLDER / "icons"
OWN_PREFIX = "fluent-web:"
#: C7: the pack's own examples in the gallery's order, and what each must show.
OWN_EXAMPLES = {
    "fluent-web-teams-tab": ("TeamsShell(", "ChannelHeader(", "TabList(", "DataGrid(", "Persona(", ".theme(.teams)"),
    "fluent-web-office-addin": ("OfficeShell(", "app: .word", "ribbon:", "TabList(", "Toolbar {", "Page {", "TaskPane(",
                                "Dropdown(", "DatePicker(", "Checkbox(", "MessageBar(", "appearance: .primary"),
    "fluent-web-admin": ("NavDrawer(", "NavCategory(", "Breadcrumb(", "MessageBar(", "intent: .warning",
                         "intent: .success", "Toolbar {", "ToolbarButton(", "DataGrid(", "selectionMode: .multiselect",
                         "Persona(", "Badge("),
}

#: C4's components and the role each stands on.
ROLES = {
    "FluentProvider": "vstack", "Button": "button", "CompoundButton": "listitem", "SplitButton": "button",
    "MenuButton": "button", "ToggleButton": "button", "Toolbar": "toolbar", "ToolbarButton": "button",
    "Input": "textfield", "SearchBox": "textfield", "Textarea": "textfield", "Field": "section", "Combobox": "select",
    "Dropdown": "select", "Option": "text", "Checkbox": "checkbox", "RadioGroup": "radiogroup", "Radio": "radio",
    "Switch": "toggle", "Slider": "slider", "SpinButton": "textfield", "DatePicker": "datepicker",
    "TagPicker": "section", "Tag": "chip", "InteractionTag": "chip", "Avatar": "avatar", "AvatarGroup": "toolbar",
    "Persona": "listitem", "PresenceBadge": "badge", "Badge": "badge", "CounterBadge": "badge", "Card": "card",
    "CardHeader": "listitem", "CardFooter": "hstack", "DataGrid": "table", "Table": "table", "List": "list",
    "Tree": "tree", "TreeItem": "treeitem", "Accordion": "vstack", "AccordionItem": "accordion", "TabList": "tabs",
    "Tab": "tab", "Nav": "sidebar", "NavItem": "navitem", "NavDrawer": "sidebar", "Drawer": "card",
    "Breadcrumb": "breadcrumb", "Dialog": "dialog", "Popover": "card", "TeachingPopover": "card", "Menu": "menu",
    "MenuItem": "menuitem", "MessageBar": "alert", "Toast": "toast", "Tooltip": "tooltip", "ProgressBar": "progress",
    "Spinner": "progress", "Skeleton": "skeleton", "Divider": "divider", "Link": "link", "Image": "image",
    "Rating": "rating", "Carousel": "tabs", "TeamsShell": "card", "OfficeShell": "card", "TaskPane": "card",
}

#: C3: what is written on what, in the web and the Teams themes. Text 4.5:1.
TEXT_PAIRS = (
    *((ink, ground) for ink in ("fg", "fg-2", "fg-3", "link", "brand-fg") for ground in ("surface", "surface-2", "surface-3")),
    *((ink, ground) for ink in ("fg", "fg-2") for ground in ("surface-4", "shell-bg", "hover", "pressed", "subtle-selected")),
    ("fg-3", "shell-bg"), ("fg-4", "field-bg"), ("fg-4", "surface"), ("fg", "field-bg"),
    ("on-accent", "accent"), ("on-accent", "accent-hover"), ("on-accent", "accent-selected"),
    ("brand-fg-2", "accent-soft"), ("inverted-fg", "inverted-bg"),
    ("danger", "danger-bg"), ("warning", "warning-bg"), ("success", "success-bg"),
    *(("fg", f"{s}-bg") for s in ("danger", "warning", "success", "info")),
    ("on-accent", "danger-fill"), ("on-static", "warning-fill"), ("on-accent", "success-fill"),
    ("on-accent", "severe-fill"), ("important-fg", "important-fill"), ("fg-2", "surface-5"),
    ("warning", "surface"), ("success", "surface"), ("danger", "surface"),
    *(("color-red", ground) for ground in ("surface", "surface-2", "surface-3")),
    ("on-page", "page"), *(("on-app", app) for app in ("word", "excel", "powerpoint")),
    *((f"avatar-{n}-fg", f"avatar-{n}-bg") for n in range(1, 9)),
    ("on-callout", "callout"), *(("on-chart", f"chart-{n}") for n in range(1, 7)),
)
#: C3: the outline of a control, a check mark and the selection marks: 3:1.
GRAPHIC_PAIRS = (("stroke-accessible", "surface"), ("field-bottom", "field-bg"), ("compound", "surface"),
                 ("compound-bg", "surface"), ("inverted-fg", "compound-bg"), ("brand-fg", "subtle-selected"),
                 *((f"presence-{p}", "surface") for p in ("available", "busy", "away", "oof")))
#: C3: where the kit itself falls short of AA, recorded on the implementation page: Fluent's own dark red text
#: (colorStatusDangerForeground1, #dc626d) on the dark surface reads 4.2:1; the away presence's yellow (#eaa300) in light
#: and the busy presence's red (#d13438) in dark, told apart by their icons' shapes as well, read 2.2:1 and 2.95:1.
KIT_SHORTFALLS = {("dark", "danger", "surface"), ("light", "presence-away", "surface"), ("dark", "presence-busy", "surface")}


def _themes():
    tokens = _pack_json(PACK)["tokens"]
    light = tokens["light"]
    dark = {**light, **tokens["dark"]}
    for appearance, values in (("light", light), ("dark", dark)):
        yield appearance, "web", values
        yield appearance, "teams", {**values, **{k[len("teams-"):]: v for k, v in values.items() if k.startswith("teams-")}}


class FluentWebPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-042 TC-1 step 1 (C1 to C4, C6, C8, C9) and step 2 (its place, page and roadmap)."""

    PACK = PACK
    SAMPLED = ("CompoundButton", "SplitButton", "Field", "TagPicker", "Persona", "PresenceBadge", "DataGrid", "Dialog",
               "TeachingPopover", "MessageBar", "Toast", "Carousel", "TeamsShell", "OfficeShell", "TaskPane")
    EXAMPLE_NEEDLES = ("TeamsShell(", "RailItem(", 'ChannelHeader("Crossings"', "TabList(", 'Tab("Crossing tracker")',
                       "DataGrid(", "presence: .available", "presence: .busy", "presence: .away", "Badge(",
                       ".theme(.teams)")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json(PACK)
        cls.css = (FOLDER / "pack.css").read_text(encoding="utf-8")

    def test_identity(self):  # C1, C2
        p = self.pack
        self.assertEqual((p["id"], p["name"], p["framework"], p["version"]),
                         (PACK, "Fluent UI React", "Fluent UI React v9 · Fluent 2 for the web", "9"))
        self.assertEqual(p["modules"], ["FluentWeb", "FluentUIReact", "FluentReactComponents"])
        self.assertNotIn("FluentUI", p["modules"])  # stays the fluent pack's
        self.assertIn("FluentUI", _pack_json("fluent")["modules"])
        self.assertEqual(p["device"], "desktop")
        self.assertEqual((p["chrome"]["desktop"], p["chrome"]["phone"]), ("browser", "ios"))
        self.assertNotIn("extends", p)  # extends base, not fluent

    def test_listed_in_the_web_group(self):  # C1, R-PACK-008.TC-1
        spec = importlib.util.spec_from_file_location("pack_groups", ROOT / "tools" / "pack_groups.py")
        groups = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(groups)
        web = list(groups.WEB)
        self.assertEqual(web.count(PACK), 1)
        self.assertEqual(web[web.index("atlassian") + 1], PACK)

    def test_web_themes(self):  # C3: the values of webLightTheme and webDarkTheme
        light, dark = (v for a, t, v in _themes() if t == "web")
        want = {"accent": ("#0f6cbd", "#115ea3"), "fg": ("#242424", "#ffffff"), "fg-2": ("#424242", "#d6d6d6"),
                "fg-3": ("#616161", "#adadad"), "surface": ("#ffffff", "#292929"), "surface-3": ("#f5f5f5", "#141414"),
                "border": ("#d1d1d1", "#666666"), "stroke-accessible": ("#616161", "#adadad"),
                "compound": ("#0f6cbd", "#479ef5"), "danger": ("#b10e1c", "#dc626d"),
                "presence-available": ("#13a10e", "#3db838")}
        for token, (lv, dv) in want.items():
            self.assertEqual((light[token], dark[token]), (lv, dv), token)
        for token, value in {"radius-s": "2px", "radius-m": "4px", "radius-l": "6px", "radius-xl": "8px",
                             "font-size": "14px", "fs-body": "14px", "control-h": "32px"}.items():
            self.assertEqual((light[token], dark[token]), (value, value), token)
        self.assertTrue(light["font"].startswith("'Segoe UI', 'Segoe UI Web (West European)'"))
        for n in ("1", "2", "3", "4", "28", "64"):  # the six shadows
            self.assertRegex(light[f"shadow-{n}"], r"^0 0 \d+px rgba\(0,0,0,0\.12\), 0 \d+px \d+px rgba\(0,0,0,0\.14\)$")
            self.assertRegex(dark[f"shadow-{n}"], r"rgba\(0,0,0,0\.28\)$")

    def test_teams_theme(self):  # C3: .theme(.teams) switches to the Teams theme and its brand ramp
        tokens = self.pack["tokens"]
        self.assertEqual((tokens["light"]["teams-accent"], tokens["dark"]["teams-accent"]), ("#5b5fc7", "#4f52b2"))
        self.assertEqual(tokens["dark"]["teams-brand-fg"], "#7f85f5")
        res = render('Text("Hi").theme(.teams)', RenderOptions(pack=PACK, device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-design="teams"', res.html)
        rule = re.search(r'\.mkd-frame:has\(\[data-design\^="teams"\]\) > \* \{([^}]*)\}', self.css)
        self.assertIsNotNone(rule)
        for token in ("accent", "brand-fg", "compound", "link", "surface-3", "shell-bg"):
            self.assertIn(f"--mkd-{token}: var(--mkd-teams-{token});", rule[1])

    def test_contrast(self):  # C3: WCAG 2.2 AA, light and dark, web and Teams
        for appearance, theme, tokens in _themes():
            for pairs, least in ((TEXT_PAIRS, 4.5), (GRAPHIC_PAIRS, 3.0)):
                for ink, ground in pairs:
                    if (appearance, ink, ground) in KIT_SHORTFALLS:
                        continue
                    with self.subTest(appearance=appearance, theme=theme, ink=ink, ground=ground):
                        self.assertGreaterEqual(pack_colours.contrast(tokens[ink], tokens[ground]), least)
        for appearance, ink, ground in KIT_SHORTFALLS:  # still the kit's own value, and still short
            tokens = next(v for a, t, v in _themes() if a == appearance and t == "web")
            self.assertLess(pack_colours.contrast(tokens[ink], tokens[ground]), 3.0 if ink.startswith("presence") else 4.5)

    def test_colours_from_tokens(self):  # C3: the stylesheet names no colour of its own outside its marks
        body = self.css.split("/* ---------- frame and marks ---------- */")[1]
        body = re.sub(r"--mkd-[a-z-]+-logo: url\(\"[^\"]*\"\);", "", body)
        self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,8}\b|rgba?\(", body), [])

    def test_elements_and_roles(self):  # C4
        elements = self.pack["elements"]
        for name, role in ROLES.items():
            with self.subTest(element=name):
                self.assertEqual(elements[name]["role"], role)
                self.assertTrue(elements[name].get("doc"))
        self.assertLessEqual({"primary", "outline", "subtle", "transparent"}, set(elements["Button"]["variants"]))
        for size in ("small", "medium", "large"):
            res = render(f'Button("Save", size: .{size})', RenderOptions(pack=PACK, device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], size)

    def test_persona_shows_presence(self):  # C4: a Persona's avatar of its own name, with its presence
        res = render('Persona("Ana Lima", secondaryText: "Captain", presence: .busy)', RenderOptions(pack=PACK, device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-status="busy"', res.html)
        self.assertRegex(res.html, r'class="mkd-avatar[^"]*"[^>]*>(<[^>]*>)*AL')

    def test_marks_and_notice(self):  # C6
        for mark in ("teams", "word", "excel", "powerpoint"):
            self.assertRegex(self.css, rf'--mkd-{mark}-logo: url\("data:image/svg\+xml,')
            self.assertIn(f"var(--mkd-{mark}-logo)", self.css)
        notice = self.pack["trademarks"]
        for name in ("Microsoft", "Fluent", "Microsoft Teams", "Office", "Word", "Excel", "PowerPoint"):
            self.assertIn(name, notice)
        for shell, mark in (("TeamsShell", "teams"), ("OfficeShell", "word")):
            res = render(self.pack["elements"][shell]["sample"], RenderOptions(pack=PACK, device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], shell)
            self.assertIn(f'data-variant="{mark}"', res.html)

    def test_web_forms(self):  # C9: Fluent's web forms where they differ from WinUI's
        self.assertRegex(self.css, r'\.mkd-field__control::after \{[^}]*height: 2px;[^}]*background: var\(--mkd-compound\)')
        self.assertRegex(self.css, r'\.mkd-field\[data-state="focused"\] \.mkd-field__control::after \{ transform: none; \}')
        self.assertRegex(self.css, r'\.mkd-tabs__tab\[aria-selected="true"\]::after \{[^}]*left: 12px; right: 12px;'
                                   r'[^}]*height: 3px;[^}]*background: var\(--mkd-compound\)')
        self.assertRegex(self.css, r'\.mkd-button,[^{]*\{[^}]*height: var\(--mkd-control-h\)')

    def test_partials(self):  # C8: the icon masks come from a partial
        self.assertIn('@import "../_partials/fluent-web-icons.css";', self.css)

    def test_conformance_case(self):  # C9
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == "fluent-web-teams-tab" for c in index["cases"]))
        options = json.loads((SHARED / "conformance" / "fluent-web-teams-tab.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": PACK, "device": "desktop", "chrome": "browser"})
        body = (SHARED / "patterns" / "fluent-web-teams-tab.mockitdown").read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / "fluent-web-teams-tab.mockitdown").read_text(encoding="utf-8"))

    def test_own_example(self):  # C7: the Teams tab first, the pack's own
        entry = _patterns_for(PACK)[0]
        self.assertEqual((entry["id"], entry["packs"], entry["device"], entry["chrome"]),
                         ("fluent-web-teams-tab", [PACK], "desktop", "browser"))

    def test_own_examples(self):  # C7, TC-2: the Teams tab, the Office add-in and the administration page, in that order
        entries = _patterns_for(PACK)
        self.assertEqual([e["id"] for e in entries], list(OWN_EXAMPLES))
        for entry in entries:
            self.assertEqual((entry["packs"], entry["device"], entry["chrome"]), ([PACK], "desktop", "browser"), entry["id"])
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for needle in OWN_EXAMPLES[entry["id"]]:
                self.assertIn(needle, src, entry["id"])
            for appearance in ("light", "dark"):
                res = render(src, RenderOptions(pack=PACK, appearance=appearance, device="desktop", chrome="browser"))
                self.assertEqual([str(d) for d in res.diagnostics], [], f"{entry['id']} {appearance}")
                self.assertNotIn("http", res.html.replace("https://app.example.com", ""), entry["id"])  # nothing fetched

    def test_office_page_on_its_canvas(self):  # C4: the page on the canvas, a task pane beside it reaching the ribbon
        self.assertRegex(self.css, r'\[data-variant="powerpoint"\]\) > \.mkd-card__body \{[^}]*padding: 24px 24px 0;')
        self.assertRegex(self.css, r'\.mkd-vstack\[data-el="Page"\] \{[^}]*min-width: 0; margin: 0 auto;')
        self.assertRegex(self.css, r'> \.mkd-card__body > \.mkd-card\[data-variant="taskpane"\] \{ margin: -24px -24px 0 24px; \}')

    def test_shared_views_readable_in_dark(self):  # C3, TC-2: the calendar's selected day and a stat's fall
        self.assertIn('.mkd-schedule__day[aria-selected="true"] .mkd-schedule__dayhead { color: var(--mkd-brand-fg); }', self.css)
        self.assertIn('.mkd-stat__change[data-positive="false"] { color: var(--mkd-color-red); }', self.css)
        # both inks are in TEXT_PAIRS on the three surfaces, which test_contrast holds to 4.5:1
        self.assertTrue({("brand-fg", g) for g in ("surface", "surface-2", "surface-3")} <= set(TEXT_PAIRS))
        self.assertTrue({("color-red", g) for g in ("surface", "surface-2", "surface-3")} <= set(TEXT_PAIRS))

    def test_site_page_and_roadmap(self):  # step 2
        site = ROOT / "examples" / "site"
        page = (site / "docs" / "packs" / "fluent-web.md").read_text(encoding="utf-8")
        for example in ("fluent-web-teams-tab", "fluent-web-office-addin"):  # C7: the first two
            self.assertIn((SHARED / "patterns" / f"{example}.mockitdown").read_text(encoding="utf-8").strip(), page)
        self.assertIn(self.pack["trademarks"], " ".join(page.split()))
        nav = (site / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertRegex(nav, r"packs/atlassian\.md\n\s+- Fluent UI React: packs/fluent-web\.md\n")
        self.assertRegex(nav, r"reference/atlassian\.md\n\s+- Fluent UI React: reference/fluent-web\.md\n")
        self.assertNotIn("fluent-web", (site / "docs" / "roadmap.md").read_text(encoding="utf-8"))


class FluentWebIconTests(unittest.TestCase):
    """R-PACK-042 TC-1 step 1 (C5): Fluent System Icons, copied unchanged with their licence."""

    @classmethod
    def setUpClass(cls):
        cls.sources = json.loads((ICONS / "SOURCES.json").read_text(encoding="utf-8"))
        cls.pack = _pack_json(PACK)

    def test_every_file_is_the_original(self):
        files = {p.name for p in ICONS.iterdir() if p.is_file()}
        self.assertEqual(files - {"LICENSE.md", "SOURCES.json"}, set(self.sources["files"]))
        for name, entry in self.sources["files"].items():
            with self.subTest(icon=name):
                self.assertEqual(hashlib.sha256((ICONS / name).read_bytes()).hexdigest(), entry["sha256"])
                self.assertEqual(entry["source"], "package/icons/" + name)
                self.assertRegex(name, r"^[a-z0-9_]+_20_(regular|filled)\.svg$")
        self.assertEqual((self.sources["package"], self.sources["licence"]), ("@fluentui/svg-icons", "MIT"))
        self.assertTrue(self.sources["url"].startswith("https://registry.npmjs.org/@fluentui/svg-icons/-/"))

    def test_files_hold_shapes_only(self):  # nothing that runs or fetches
        for name in self.sources["files"]:
            text = (ICONS / name).read_text(encoding="utf-8")
            self.assertNotRegex(text, r"(?i)<(script|style|image|use|foreignObject|a)\b|\bon\w+\s*=|href|url\(|<!", name)

    def test_licence_beside_them(self):
        text = " ".join((ICONS / "LICENSE.md").read_text(encoding="utf-8").split())
        for needle in ("Fluent System Icons", "@fluentui/svg-icons", "MIT License", "Copyright (c) 2020 Microsoft Corporation",
                       "Permission is hereby granted, free of charge", "unmodified"):
            self.assertIn(needle, text)
        css = stylesheet([PACK])  # the rendered page carries the attribution too
        for needle in ("Fluent System Icons", "Microsoft Corporation", "MIT License", "unmodified"):
            self.assertIn(needle, css)

    def test_stylesheet_holds_the_same_bytes(self):
        spec = importlib.util.spec_from_file_location("gen_fluent_web_icons", ROOT / "tools" / "gen_fluent_web_icons.py")
        tool = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(tool)
        self.assertEqual(tool.PARTIAL.read_text(encoding="utf-8"), tool.partial())
        uris = re.findall(r'url\("data:image/svg\+xml,([^"]*)"\)', tool.partial())
        files = {(ICONS / n).read_bytes() for n in self.sources["files"]}
        self.assertEqual({unquote_to_bytes(u) for u in uris}, files)

    def test_core_vocabulary(self):  # every core icon but the Apple logo, which Fluent has no icon for
        core = set(json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))["glyphs"])
        drawn = {icon for entry in self.sources["files"].values() for icon in entry["draws"]}
        self.assertEqual(core - drawn, {"apple.logo"})
        own = {d[len(OWN_PREFIX):] for d in drawn if d.startswith(OWN_PREFIX)}
        self.assertEqual(own, set(self.pack["glyphs"]))

    def test_names_resolve(self):  # Fluent's names and the core names reach the same files
        drawn = {icon: name for name, entry in self.sources["files"].items() for icon in entry["draws"]}
        for icon, file in {"search": "search_20_regular.svg", "add": "add_20_regular.svg",
                           "dismiss": "dismiss_20_regular.svg", "settings": "settings_20_regular.svg",
                           "people_team": "people_team_20_regular.svg", "chat_filled": "chat_20_filled.svg"}.items():
            with self.subTest(icon=icon):
                res = render(f'Icon("{icon}")', RenderOptions(pack=PACK, device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertEqual(drawn.get(re.search(r'data-icon="([^"]*)"', res.html)[1]), file)

    def test_nothing_fetched(self):  # ADR-16.D4: every drawing is inline
        self.assertEqual(re.findall(r'url\((?!"data:)', stylesheet([PACK])), [])


if __name__ == "__main__":
    unittest.main()
