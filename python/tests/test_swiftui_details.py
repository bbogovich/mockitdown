"""Eleven small faults, most of them in `swiftui` (issue #213): points, icons, a chosen colour, the arrows of catalyst's
stepper, the help of a tool. What only a browser shows (the spinner, the alert's field, the riscos badge) is in
`typescript/tests/browser/swiftui-details.spec.mjs`."""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from mockitdown import RenderOptions, icons, render, roles
from mockitdown.packs import registry

from tests.helpers import ROOT

SHARED = ROOT.parent / "shared"
TOOL = ROOT / "tools" / "gen_catalogue.py"


def draw(source: str, **options: object) -> str:
    result = render(source, RenderOptions(**{"pack": "swiftui", "device": "phone", **options}))
    assert not result.diagnostics, (source, [str(d) for d in result.diagnostics])
    return result.html


def axis(html: str) -> list[str]:
    """The texts under the x axis."""
    texts = re.findall(r'<text class="mkd-chart__label" x="[\d.]+" y="([\d.]+)" text-anchor="middle"[^>]*>([^<]*)<', html)
    low = max((float(y) for y, _ in texts), default=0)
    return [t for y, t in texts if float(y) == low]


class Points(unittest.TestCase):
    """R-PACK-014.TC-1, R-REND-012.TC-3: a PointMark draws points, with the categories it was given under them."""

    def test_a_point_mark_draws_points(self) -> None:
        for options in ({"platform": "ios"}, {"platform": "macos", "device": "desktop"}, {"platform": "watchos", "device": "watch"},
                        {"platform": "visionos", "device": "fit"}, {"platform": "tvos", "device": "tv"}, {"pack": "catalyst", "device": "desktop"}):
            html = draw("PointMark(values: [3, 5, 2, 6, 4])", **options)
            self.assertIn('data-kind="scatter"', html, options)
            self.assertEqual(html.count('class="mkd-chart__dot"'), 5, options)
            self.assertNotIn("mkd-chart__line", html, options)

    def test_the_labels_stand_under_the_points(self) -> None:
        html = draw('PointMark(values: [3, 5, 2], labels: ["Mon", "Tue", "Wed"])')
        self.assertEqual(axis(html), ["Mon", "Tue", "Wed"])
        dots = [float(x) for x in re.findall(r'mkd-chart__dot" cx="([\d.]+)"', html)]
        marks = [float(x) for x in re.findall(r'x="([\d.]+)" y="[\d.]+" text-anchor="middle"[^>]*>(?:Mon|Tue|Wed)<', html)]
        self.assertEqual(dots, marks)

    def test_many_labels_are_thinned_as_a_line_chart_thins_them(self) -> None:
        labels = json.dumps([f"D{i}" for i in range(20)])
        values = json.dumps(list(range(20)))
        self.assertEqual(axis(draw(f"PointMark(values: {values}, labels: {labels})")),
                         axis(draw(f"LineMark(values: {values}, labels: {labels})")))

    def test_points_with_an_x_keep_the_numbers(self) -> None:
        html = draw('ScatterChart(points: [[10, 3], [20, 5]], labels: ["a", "b"])')
        self.assertNotIn(">a<", html)
        self.assertIn(">20<", html)
        self.assertIn(">4<", draw("PointMark(values: [3, 5, 2, 6, 4])"))  # without labels: the indexes


class Icons(unittest.TestCase):
    """R-ASSET-005.TC-1, R-PACK-014.TC-1."""

    def test_a_drop_is_a_drop(self) -> None:
        for pack in ("swiftui", "catalyst"):
            for name in ("drop", "drop.fill"):
                html = draw(f'Image(systemName: "{name}")', pack=pack)
                self.assertIn(f'data-icon="{pack}:{name}"', html)
                self.assertNotIn("<circle", re.search(r"<svg class=\"mkd-icon.*?</svg>", html).group(0))
        outline, filled = (re.search(r'data-icon="swiftui:drop.*?(<path[^>]*>)', draw(f'Image(systemName: "{name}")', pack="swiftui")).group(1)
                           for name in ("drop", "drop.fill"))
        self.assertIn('fill="none"', outline)
        self.assertNotIn('fill="none"', filled)

    def test_the_core_vocabulary_has_no_drop(self) -> None:
        """A core name is one every pack with artwork of its own must draw; the drop is SwiftUI's alone."""
        self.assertFalse({"drop", "drop.fill"} & set(icons.ICONS))

    def test_a_question_mark_has_no_circle_and_hangs_over_its_dot(self) -> None:
        mark, ringed = icons.ICONS["questionmark"], icons.ICONS["questionmark.circle"]
        self.assertNotIn('r="9"', mark)
        self.assertIn('r="9"', ringed)
        self.assertRegex(mark, r'<path d="[^"]*[aA]')  # the bow, which an exclamation mark lacks
        self.assertEqual(mark.count("<circle"), 1)  # the dot
        body, found = icons.svg("no-such-icon-at-all")
        self.assertFalse(found)
        self.assertIn(mark, body)  # the placeholder of an unknown icon is this glyph (C5)


class ColorWell(unittest.TestCase):
    """R-PACK-014.TC-1: ColorPicker(selection:) is understood, and its well has the colour."""

    def well(self, selection: str, **options: object) -> str | None:
        html = draw(f'ColorPicker("Tint", selection: {selection})', **options)
        found = re.search(r'data-el="ColorPicker"[^>]*style="[^"]*--mkd-well:([^;"]+)', html)
        return found.group(1) if found else None

    def test_the_well_has_the_chosen_colour(self) -> None:
        red = self.well(".red")
        self.assertIsNotNone(red)
        self.assertEqual(self.well(".constant(.red)"), red)
        self.assertEqual(self.well('"#0a7d5c"'), "#0a7d5c")
        self.assertEqual(self.well(".red", device="desktop"), red)
        self.assertEqual(self.well(".red", pack="catalyst", device="desktop"), red)

    def test_a_state_variable(self) -> None:
        html = draw('var tint = Color.green\nColorPicker("Tint", selection: $tint)')
        self.assertIn("--mkd-well:", html)

    def test_without_a_colour_it_keeps_the_accent(self) -> None:
        self.assertNotIn("--mkd-well", draw('ColorPicker("Tint")'))
        self.assertNotIn("--mkd-well", draw('ColorPicker("Tint", selection: "no colour;}")'))

    def test_the_role_table_lists_the_label(self) -> None:
        self.assertIn("selection", roles.reads("labeled"))
        result = render('LabeledContent("Tint", colour: .red)', RenderOptions(pack="swiftui"))
        self.assertEqual([d.code for d in result.diagnostics], ["argument"])


class Docs(unittest.TestCase):
    """R-PACK-009.C4: the Reference and the guides name TableColumn(minDevice:)."""

    def test_the_reference_names_min_device(self) -> None:
        for pack in ("base", "swiftui"):
            reference = json.loads((SHARED / "reference" / f"{pack}.json").read_text(encoding="utf-8"))
            doc = next(e["doc"] for e in reference["elements"] if e["name"] == "TableColumn")
            for word in ("minDevice", ".tablet", ".desktop"):
                self.assertIn(word, doc, pack)

    def test_the_guides_name_min_device(self) -> None:
        for page in (ROOT / "examples/site/docs/tour.md", ROOT / "tools/PACK-BRIEF.md"):
            self.assertIn("minDevice", page.read_text(encoding="utf-8"), page.name)

    def test_the_stepper_names_the_macs_arrows(self) -> None:
        for pack, name in (("swiftui", "Stepper"), ("catalyst", "UIStepper")):
            self.assertIn("arrows", registry().get(pack).element(name).doc)


class CatalogueTool(unittest.TestCase):
    def run_tool(self, *args: str, columns: int = 80) -> subprocess.CompletedProcess[str]:
        env = {**os.environ, "COLUMNS": str(columns)}
        return subprocess.run([sys.executable, str(TOOL), *args], capture_output=True, text=True, env=env, cwd=tempfile.gettempdir())

    def test_help_prints_the_usage(self) -> None:
        # the help names the default page by its full path, which argparse breaks anywhere at the terminal's width
        for columns in (20, 41, 62, 80, 83, 250):
            with self.subTest(columns=columns):
                done = self.run_tool("--help", columns=columns)
                self.assertEqual((done.returncode, done.stderr), (0, ""))
                words = "".join(done.stdout.split())
                self.assertIn("usage:", words)
                self.assertIn("catalogue.md", words)

    def test_a_missing_page_is_named(self) -> None:
        done = self.run_tool("/no/such/catalogue.md")
        self.assertEqual(done.returncode, 2)
        self.assertIn("/no/such/catalogue.md", done.stderr)
        self.assertNotIn("Traceback", done.stderr)

    def test_a_page_is_written(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            page = Path(folder) / "catalogue.md"
            page.write_text("<!-- packs-table -->\nold\n<!-- end packs-table -->\n", encoding="utf-8")
            self.assertEqual(self.run_tool(str(page)).returncode, 0)
            self.assertIn("| `swiftui` |", page.read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
