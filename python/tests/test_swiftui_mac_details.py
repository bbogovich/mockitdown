"""Small faults of `swiftui` seen while finishing the macOS entry (issue #216): a picker style written on a container, the
shortcuts of a CommandMenu, the x of a PointMark, a Color by its parts. What only a browser shows (the page dots, a
ControlGroup, a List's selection, a Form's rows, catalyst's colour well and spinner, the riscos badge) is in
`typescript/tests/browser/swiftui-mac-details.spec.mjs`."""

from __future__ import annotations

import json
import re
import unittest

from mockitdown import RenderOptions, render

from tests.helpers import ROOT

SHARED = ROOT.parent / "shared"


def draw(source: str, **options: object) -> str:
    result = render(source, RenderOptions(**{"pack": "swiftui", "device": "phone", **options}))
    assert not result.diagnostics, (source, [str(d) for d in result.diagnostics])
    return result.html


def tags(html: str, element: str) -> list[str]:
    return re.findall(rf'<[^>]*data-el="{element}"[^>]*>', html)


class StyleOnAContainer(unittest.TestCase):
    """R-PACK-009.TC-1: .datePickerStyle on a container reaches the DatePickers in it that have no style of their own."""

    def test_the_pickers_in_a_stack_take_the_style(self) -> None:
        html = draw('VStack {\n  DatePicker("Starts", selection: "2026-11-23")\n  DatePicker("Ends", selection: "2026-11-24")\n}\n.datePickerStyle(.graphical)')
        pickers = tags(html, "DatePicker")
        self.assertEqual(len(pickers), 2)
        for p in pickers:
            self.assertIn('data-variant="graphical"', p)
        self.assertNotIn("data-variant", tags(html, "VStack")[0])

    def test_a_pickers_own_style_wins(self) -> None:
        html = draw('VStack {\n  DatePicker("A", selection: "2026-11-23")\n  DatePicker("B", selection: "2026-11-23").datePickerStyle(.compact)\n}\n.datePickerStyle(.graphical)')
        self.assertEqual([re.search(r'data-variant="(\w+)"', p).group(1) for p in tags(html, "DatePicker")], ["graphical", "compact"])

    def test_nested_containers_pass_it_on(self) -> None:
        html = draw('Form {\n  Section("When") {\n    HStack { DatePicker("A", selection: "2026-11-23") }\n  }\n}\n.datePickerStyle(.graphical)')
        self.assertIn('data-variant="graphical"', tags(html, "DatePicker")[0])
        self.assertNotIn('data-variant="graphical"', tags(html, "Form")[0])

    def test_a_picker_of_another_role_keeps_the_style_written_on_it(self) -> None:
        html = draw('DatePicker(selection: "2026-11-27").datePickerStyle(.graphical)', pack="android", device="desktop")
        self.assertIn('data-variant="graphical"', tags(html, "DatePicker")[0])

    def test_the_pack_lists_the_roles(self) -> None:
        spec = json.loads((SHARED / "packs" / "base" / "pack.json").read_text())["modifiers"]["datePickerStyle"]
        self.assertEqual(spec, {"attr": "variant", "roles": ["datepicker"]})


class MenuShortcuts(unittest.TestCase):
    """R-DEV-009.TC-1: a CommandMenu's items show their keyboard shortcuts, as a menu bar's other menus do."""

    def test_the_shortcuts_are_written_beside_the_items(self) -> None:
        html = draw('Desktop {\n  MenuBar {\n    CommandMenu("Format", open: true) {\n      Button("Bold").keyboardShortcut("b")\n'
                    '      Button("Italic").keyboardShortcut("i", modifiers: [.command, .shift])\n      Button("Plain")\n    }\n  }\n}',
                    platform="macos", device="fit")
        items = re.findall(r'<span class="mkd-menuitem__label">([^<]*)</span>(?:<span class="mkd-menuitem__shortcut">([^<]*)</span>)?', html)
        self.assertEqual(items, [("Bold", "⌘B"), ("Italic", "⇧⌘I"), ("Plain", "")])


class ScatterByX(unittest.TestCase):
    """R-PACK-014.TC-1: PointMarks with a number for x stand at that x, in the order of the numbers, not of the code."""

    def test_points_stand_at_their_x(self) -> None:
        html = draw('Chart {\n  PointMark(x: .value("Wind", 12), y: .value("Waves", 1.4))\n  PointMark(x: .value("Wind", 3), y: .value("Waves", 0.4))\n'
                    '  PointMark(x: .value("Wind", 25), y: .value("Waves", 2.9))\n}')
        xs = [float(x) for x in re.findall(r'<circle class="mkd-chart__dot" cx="([\d.]+)"', html)]
        self.assertEqual(len(xs), 3)
        self.assertLess(xs[1], xs[0])
        self.assertLess(xs[0], xs[2])
        # 12 lies 9/22 of the way from 3 to 25
        self.assertAlmostEqual((xs[0] - xs[1]) / (xs[2] - xs[1]), 9 / 22, places=2)

    def test_the_dot_is_eight_points_in_swiftui(self) -> None:
        css = (SHARED / "packs" / "_partials" / "swiftui-core.css").read_text()
        self.assertRegex(css, r'\.mkd-chart\[data-kind="scatter"\] \.mkd-chart__dot \{ r: 4px; opacity: 1;')


class ColorByParts(unittest.TestCase):
    """R-REND-004.TC-1: Color(red:green:blue:) is that colour, with its opacity, as a view and as a style, without a warning."""

    def test_a_colour_view(self) -> None:
        html = draw('VStack {\n  Color(red: 0.9, green: 0.3, blue: 0.2)\n  Color(red: 0.9, green: 0.3, blue: 0.2, opacity: 0.5)\n}')
        self.assertIn("background:rgb(230 76 51)", html)
        self.assertIn("background:color-mix(in srgb, rgb(230 76 51) 50%, transparent)", html)

    def test_a_colour_as_a_style(self) -> None:
        html = draw('VStack {\n  Text("Green").foregroundStyle(Color(red: 0, green: 0.5, blue: 0))\n  Text("Blue").foregroundStyle(Color(.blue))\n}')
        self.assertIn("color:rgb(0 128 0)", html)
        self.assertIn("var(--mkd-color-blue)", html)


if __name__ == "__main__":
    unittest.main()
