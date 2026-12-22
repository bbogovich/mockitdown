"""A positional argument never silently replaces a labelled one (R-EVAL-004 TC-3: C2, C14, C15; #259).

Labelled arguments set their attributes first; positional arguments fill, in order, the parameters no
labelled argument gives; a positional argument left without a parameter is dropped and warned, unless its
own parameter is labelled with the same value. The conformance cases eval-positional-label-clash (mui) and
eval-positional-label-dropped (lisa) run in both suites; typescript/tests/unit/positional-labels.test.ts holds
the same checks for the TypeScript core.
"""

import unittest

from mockitdown.api import evaluate
from mockitdown.model import View
from mockitdown.packs import PackRegistry
from tests.helpers import RenderOptions, render

DROPPED = "is dropped in pack"


def walk(views: list[View]):
    for v in views:
        yield v
        yield from walk(v.children)
        for slot in v.slots.values():
            yield from walk(slot)


def first(src: str, name: str, pack: str) -> tuple[View | None, list[str]]:
    screen, diags = evaluate(src, RenderOptions(pack=pack))
    views = [v for v in walk(screen.views if screen else []) if v.name == name]
    return (views[0] if views else None), [d.message for d in diags.items if d.code == "argument"]


def argument_warnings(src: str, pack: str) -> list[str]:
    return [d.message for d in render(src, RenderOptions(pack=pack)).diagnostics if d.code == "argument"]


class AlertTitleFirst(unittest.TestCase):
    def test_a_title_and_a_message_both_show_where_alerts_have_titles(self):  # #251, #259
        for pack in ("gem", "mui", "bootstrap", "irix"):
            with self.subTest(pack=pack):
                res = render('Alert("Heads up", message: "The import finished.")', RenderOptions(pack=pack))
                self.assertIn("Heads up", res.html)
                self.assertIn("The import finished.", res.html)
                self.assertEqual([d.message for d in res.diagnostics if d.code == "argument"], [])

    def test_a_message_alone_is_unchanged(self):
        for pack in ("gem", "mui", "bootstrap", "irix", "apple2-desktop", "lisa", "mac-classic"):
            with self.subTest(pack=pack):
                view, warns = first('Alert(message: "Saved")', "Alert", pack)
                self.assertEqual(view.attrs.get("message"), "Saved")
                self.assertEqual(warns, [])
                if pack != "gem":  # gem's first argument is its title (#251)
                    positional, _ = first('Alert("Saved")', "Alert", pack)
                    self.assertEqual(positional.attrs, view.attrs)

    def test_the_message_wins_where_alerts_have_no_title(self):  # C15
        for pack in ("apple2-desktop", "lisa", "mac-classic"):
            with self.subTest(pack=pack):
                res = render('Alert("Heads up", message: "The import finished.")', RenderOptions(pack=pack))
                self.assertIn("The import finished.", res.html)
                self.assertNotIn("Heads up", res.html)
                self.assertEqual(argument_warnings('Alert("Heads up", message: "The import finished.")', pack),
                                 [f"argument 1 of Alert {DROPPED} '{pack}': a labelled argument gives its parameter"])
                self.assertEqual(argument_warnings('Alert("Same", message: "Same")', pack), [])


class FillRule(unittest.TestCase):
    def test_positional_arguments_fill_the_parameters_no_label_gives(self):  # C14
        for pack in ("lisa", "mac-classic"):
            with self.subTest(pack=pack):
                view, warns = first('TextField("Name", text: "Ana Lima")', "TextField", pack)
                self.assertEqual((view.attrs.get("text"), view.attrs.get("placeholder")), ("Ana Lima", "Name"))
                self.assertEqual(warns, [])
        view, warns = first('Alert("Heads up", "Second", message: "Kept")', "Alert", "mui")
        self.assertEqual((view.attrs.get("title"), view.attrs.get("message")), ("Heads up", "Kept"))
        self.assertEqual(warns, [f"argument 2 of Alert {DROPPED} 'mui': a labelled argument gives its parameter"])

    def test_without_labels_binding_is_unchanged(self):  # C2
        view, warns = first('Alert("Info", "Title")', "Alert", "mui")
        self.assertEqual((view.attrs.get("message"), view.attrs.get("title")), ("Info", "Title"))
        self.assertEqual(warns, [])
        view, _ = first('Text("a", "b", "c")', "Text", "base")
        self.assertEqual((view.attrs.get("content"), view.extra_args), ("a", ["b", "c"]))


class EveryElement(unittest.TestCase):
    """Across the vocabulary, a labelled first parameter is kept and the positional value is never lost
    silently: it fills a later parameter or is reported."""

    def test_no_positional_argument_replaces_a_label(self):
        registry = PackRegistry()
        checked = 0
        for pack_id in registry.ids():
            pack = registry.get(pack_id)
            for name, el in pack.elements.items():
                if not el.params:
                    continue
                key = dict(el.attrs).get(el.params[0]) or pack.attrs.get(el.params[0], el.params[0])
                view, warns = first(f'{name}("POSQ", {el.params[0]}: "LABQ")', name, pack_id)
                if view is None:
                    continue
                checked += 1
                with self.subTest(pack=pack_id, element=name):
                    self.assertEqual(view.attrs.get(key), "LABQ")
                    kept = "POSQ" in view.attrs.values()
                    reported = [w for w in warns if DROPPED in w]
                    self.assertTrue(kept != bool(reported), (view.attrs, warns))
        self.assertGreater(checked, 7000)


if __name__ == "__main__":
    unittest.main()
