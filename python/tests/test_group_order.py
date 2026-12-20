"""R-PACK-012 TC-3 steps 1 to 5: the order of the pack groups and of the packs in them, one list for the User guide
menu, the Reference block and `shared/reference/index.json` (C5, C9, C10, C11). Step 6, the gallery's side panel
and the designer's pack choice, is `typescript/tests/browser/group-order.spec.mjs`."""

import json
import re
import types
import unittest
from unittest import mock

from tests.helpers import ROOT
import gen_reference  # noqa: E402
from pack_groups import GROUPS, label_key

MKDOCS = ROOT / "examples" / "site" / "mkdocs.yml"
INDEX = ROOT.parent / "shared" / "reference" / "index.json"
DESKTOP = ["fluent", "swiftui-macos", "appkit-classic", "catalyst", "gtk", "kde-plasma", "qt", "avalonia"]
RETRO_MOBILE = [("psion", "1993"), ("magic-cap", "1994"), ("newton", "1997"), ("palm", "2000"), ("wince", "2001"), ("blackberry", "2009")]


def menu(text: str, head: str, indent: str) -> dict[str, list[tuple[str, str]]]:
    """A menu's groups: title → [(label, page id)], the page id being the file name without `.md`."""
    body = text.split(head, 1)[1]
    body = body[:re.search(r"^  [-#]", body, re.M).start()] if re.search(r"^  [-#]", body, re.M) else body
    out: dict[str, list[tuple[str, str]]] = {}
    current = None
    for line in body.splitlines():
        if m := re.match(rf"^{indent}- (.+):$", line):
            current = out.setdefault(m.group(1), [])
        elif current is not None and (m := re.match(rf"^{indent}    - (.+): \S*/([\w-]+)\.md$", line)):
            current.append((m.group(1), m.group(2)))
        elif re.match(rf"^{indent}- ", line):
            current = None  # a page of its own (Overview, Core (base), Recommended next packs)
    return out


class TestGroupOrder(unittest.TestCase):
    def setUp(self):
        text = MKDOCS.read_text(encoding="utf-8")
        self.menus = {"User guide": menu(text, "  - User guide:\n", "    "),
                      "Reference": menu(text, "  - Reference:\n", "      ")}
        self.index = json.loads(INDEX.read_text(encoding="utf-8"))["groups"]

    def test_groups_in_order(self):  # step 1 (C5)
        rest = [g for g in GROUPS if g != "Core"]
        for name, groups in self.menus.items():
            with self.subTest(name):
                self.assertEqual(list(groups), rest)
        self.assertEqual([g["title"] for g in self.index], list(GROUPS))

    def test_web_alphabetical(self):  # step 2 (C9)
        for name, groups in self.menus.items():
            with self.subTest(name):
                labels = [label for label, _ in groups["Web"]]
                self.assertEqual(labels, sorted(labels, key=str.casefold))
                self.assertGreaterEqual(len(labels), 16)

    def test_desktop_by_market_share(self):  # step 3 (C9)
        for name, groups in self.menus.items():
            with self.subTest(name):
                self.assertEqual([page for _, page in groups["Desktop"]], DESKTOP)

    def test_retro_mobile(self):  # step 4 (C10)
        labels = {}
        for name, groups in self.menus.items():
            with self.subTest(name):
                self.assertEqual([page for _, page in groups["Retro Mobile"]], [p for p, _ in RETRO_MOBILE])
                for (label, _), (_, year) in zip(groups["Retro Mobile"], RETRO_MOBILE):
                    self.assertRegex(label, rf"\b{year}\)$")  # the year in parentheses, as the Retro labels have it
                labels[name] = [label for label, _ in groups["Retro Mobile"]]
        mobile = next(g for g in self.index if g["title"] == "Retro Mobile")
        # One label in every place: the index names them for the gallery and the designer.
        self.assertEqual(labels["User guide"], labels["Reference"])
        self.assertEqual([e.get("name") for e in mobile["entries"]], labels["Reference"])
        for name, groups in self.menus.items():
            self.assertFalse({p for p, _ in RETRO_MOBILE} & {page for _, page in groups["Mobile"]}, name)
        text = MKDOCS.read_text(encoding="utf-8")
        for pid, _ in RETRO_MOBILE:  # the pages keep their addresses
            self.assertIn(f": packs/{pid}.md\n", text)
            self.assertTrue((ROOT / "examples" / "site" / "docs" / "packs" / f"{pid}.md").is_file())
            self.assertIn(f": reference/{pid}.md\n", text)

    def test_retro_labels_in_year_order(self):  # C9: Retro and Retro Mobile by the year in the name
        for group in ("Retro", "Retro Mobile"):
            with self.subTest(group):
                labels = [label for label, _ in self.menus["User guide"][group]]
                years = []
                for label in labels:
                    m = re.search(r"\b(\d{4})\)$", label)
                    self.assertIsNotNone(m, f"{label!r} names no year at its end")
                    years.append(int(m.group(1)))
                for (before, y0), (after, y1) in zip(zip(labels, years), zip(labels[1:], years[1:])):
                    self.assertLessEqual(y0, y1, f"{group}: {before!r} comes before {after!r}")
                # The Reference menu lists the same pages in the same order.
                self.assertEqual([page for _, page in self.menus["Reference"][group]],
                                 [page for _, page in self.menus["User guide"][group]])

    def test_index_has_the_same_groups_and_entries(self):  # step 5 (C11)
        ref = self.menus["Reference"]
        for g in self.index:
            if g["title"] == "Core":
                continue
            with self.subTest(g["title"]):
                pages = [e["pack"] if not e.get("platform") or e["platform"] == "ios" else f"{e['pack']}-{e['platform']}"
                         for e in g["entries"]]
                self.assertEqual(pages, [page for _, page in ref[g["title"]]])
        mobile = next(g for g in self.index if g["title"] == "Retro Mobile")
        self.assertEqual(mobile["packs"], [p for p, _ in RETRO_MOBILE])

    def test_a_new_web_pack_takes_its_place_by_name(self):  # C9: no hand edit of an order
        real = gen_reference.registry()
        fluent_web = real.get("fluent-web")
        new = types.SimpleNamespace(id="zz-new", name="bulma", hidden=False, platforms=(), device=fluent_web.device,
                                    chrome_for=fluent_web.chrome_for)
        fake = types.SimpleNamespace(ids=lambda: [*real.ids(), "zz-new"],
                                     get=lambda i: new if i == "zz-new" else real.get(i))
        with mock.patch.object(gen_reference, "registry", lambda: fake):
            web = dict(gen_reference.entries())["Web"]
            labels = [gen_reference.title(*e) for e in web]
        self.assertEqual(labels, sorted(labels, key=label_key))
        self.assertEqual(labels.index("bulma"), labels.index("Bootstrap") + 1)  # after Bootstrap, before Carbon
        self.assertEqual(labels.index("Carbon"), labels.index("bulma") + 1)


if __name__ == "__main__":
    unittest.main()
