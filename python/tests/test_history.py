"""R-PACK-049 TC-1 and TC-2: the History section of the example site, its timeline, its links and its citations.

The tests check the pages that are written and tighten as pages appear: the menu must list exactly the written pages
of C1 in order (all nine once all exist); a timeline row whose era page exists must link a section of it, which must
show a mockup in the row's pack and link the pack page, and the pack page must link back into the History; the two
theme pages, once written, must each hold a side-by-side group of four packs. The rendered placement of the footnotes
is checked by the site build (test_examples.ZensicalBuildTests).
"""

import datetime
import re
import unittest

from tests.helpers import ROOT
from history_pages import (COMPARE_PAGES, DOCS, ERAS, HISTORY, PAGES, TIMELINE_GROUPS, anchors, existing_pages,
                           footnote_definitions, footnote_references, headings, section, urls, without_fences)

MKDOCS = ROOT / "examples" / "site" / "mkdocs.yml"
INDEX = HISTORY / "index.md"
#: A year a sentence states (TC-2 step 2): four digits from 1940 to this year, not part of a longer number or name.
YEAR = re.compile(r"(?<![\w.\-/#])(19[4-9]\d|20\d\d)(?![\w\-/]|\.\d)")
LINK = re.compile(r"\[([^\]]*)\]\(([^)\s]+)\)")


def nav_section(text: str, title: str, indent: int) -> list[tuple[str, str]]:
    """The (title, value) entries directly under the nav entry `- title:` at the given indent."""
    lines = text[text.index("\nnav:"):].split("\n")
    start = lines.index(" " * indent + f"- {title}:")
    out, child = [], None
    for line in lines[start + 1:]:
        stripped = line.lstrip(" ")
        if not stripped or stripped.startswith("#"):
            continue
        depth = len(line) - len(stripped)
        if depth <= indent:
            break
        child = depth if child is None else child
        m = re.match(r"^- ([^:]+):\s*(.*)$", stripped)
        if m and depth == child:
            out.append((m.group(1).strip(), m.group(2).strip()))
    return out


def timeline_pack_pages() -> list[str]:
    """The pack pages of the User guide groups the timeline covers (C2), relative to docs/."""
    text = MKDOCS.read_text(encoding="utf-8")
    guide = text[text.index("\nnav:"):].split("\n  - Designer:", 1)[0]
    pages = []
    for group in TIMELINE_GROUPS:
        body = guide.split(f"\n    - {group}:\n", 1)[1]
        for line in body.split("\n"):
            m = re.match(r"^        - [^:]+:\s*(\S+\.md)$", line)
            if not m:
                break
            pages.append(m.group(1))
    return pages


def timeline_rows() -> list[list[str]]:
    """The cells of each row of the overview's timeline table."""
    body = section(INDEX.read_text(encoding="utf-8"), "timeline")
    rows = [ln for ln in body.split("\n") if ln.startswith("|")]
    return [[c.strip() for c in row.strip().strip("|").split("|")] for row in rows[2:]]


def pack_id(page: str) -> str:
    """The pack a pack page documents: its file name, the SwiftUI platforms' pages being the swiftui pack."""
    stem = page.rsplit("/", 1)[-1][:-3]
    return "swiftui" if stem.startswith("swiftui") else stem


def target(link: str) -> tuple[str, str]:
    """A link from a History page as (page relative to docs/, anchor)."""
    path, _, anchor = link.partition("#")
    parts = ["history"]
    for p in path.split("/"):
        if p == "..":
            parts.pop()
        elif p and p != ".":
            parts.append(p)
    return "/".join(parts), anchor


def blocks_stating_years(text: str) -> list[str]:
    """Paragraphs, list items and table rows that state a year, outside fences, headings, link targets and code."""
    body = without_fences(text)
    body = re.sub(r"^\[\^[^\]]+\]:.*(?:\n(?: {4}|\t).*)*", "", body, flags=re.M)  # footnote definitions
    found = []
    for block in re.split(r"\n[ \t]*\n|\n(?=[ \t]*(?:[-*+]|\d+\.)[ \t])|\n(?=\|)", body):
        if not block.strip() or re.match(r"^\s*#", block):
            continue
        visible = re.sub(r"\]\([^)]*\)|`[^`]*`|<[^>]*>|\{[^}]*\}", " ", block)
        if any(1940 <= int(y) <= datetime.date.today().year for y in YEAR.findall(visible)):
            found.append(block.strip())
    return found


class TestHistoryMenu(unittest.TestCase):
    """TC-1 step 1 (C1)."""

    def test_history_tab_after_gallery_lists_the_written_pages_in_order(self):
        text = MKDOCS.read_text(encoding="utf-8")
        tops = re.findall(r"^  - ([^:]+):", text[text.index("\nnav:"):], re.M)
        self.assertEqual(tops[tops.index("Gallery") + 1], "History")
        entries = [v for _, v in nav_section(text, "History", 2)]
        self.assertEqual(entries, [f"history/{p}" for p in existing_pages()])
        self.assertIn("index.md", existing_pages())
        if len(existing_pages()) == len(PAGES):
            self.assertEqual(entries, [f"history/{p}" for p, _ in PAGES])

    def test_no_other_pages_in_the_folder(self):
        self.assertEqual(sorted(p.name for p in HISTORY.glob("*.md")), sorted(existing_pages()))

    def test_overview_lists_every_page_linking_those_written(self):
        organised = section(INDEX.read_text(encoding="utf-8"), "how-it-is-organised")
        for name, title in PAGES[1:]:
            with self.subTest(page=name):
                if (HISTORY / name).is_file():
                    self.assertIn(f"[{title}]({name})", organised)
                else:
                    self.assertIn(f"**{title}**", organised)
                    self.assertNotIn(f"]({name}", organised)


class TestTimeline(unittest.TestCase):
    """TC-1 step 2 (C2), steps 3 and 5 (C8, C10) for the rows whose era page is written."""

    def setUp(self):
        self.rows = timeline_rows()

    def test_every_pack_outside_the_web_group_has_one_row(self):
        packs = [target(LINK.search(row[4]).group(2))[0] if LINK.search(row[4]) else row[4] for row in self.rows]
        self.assertEqual(sorted(packs), sorted(timeline_pack_pages()))
        self.assertEqual(len(packs), len(set(packs)))

    def test_rows_have_a_cited_year_a_name_a_maker_and_an_era(self):
        for row in self.rows:
            with self.subTest(system=row[1]):
                self.assertEqual(len(row), 5)
                self.assertRegex(row[0], YEAR)
                self.assertRegex(row[0], r"\[\^[^\]]+\]")
                self.assertTrue(row[1] and row[2])
                era = LINK.search(row[3])
                self.assertIn(era.group(1) if era else row[3], ERAS)

    def test_era_cells_link_a_section_once_the_era_page_exists(self):
        for row in self.rows:
            link = LINK.search(row[3])
            name = ERAS[link.group(1) if link else row[3]]
            with self.subTest(system=row[1]):
                if not (HISTORY / name).is_file():
                    self.assertIsNone(link, f"{name} is not written yet")
                    continue
                self.assertIsNotNone(link, f"the era cell must link a section of {name}")
                page, anchor = target(link.group(2))
                self.assertEqual(page, f"history/{name}")
                self.assertIn(anchor, anchors((HISTORY / name).read_text(encoding="utf-8")))

    def test_era_sections_show_their_pack_and_link_its_page(self):
        for row in self.rows:
            link = LINK.search(row[3])
            if not link:
                continue
            page, anchor = target(link.group(2))
            pack_page = target(LINK.search(row[4]).group(2))[0]
            body = section((DOCS / page).read_text(encoding="utf-8"), anchor)
            with self.subTest(system=row[1]):
                fences = re.findall(r"^[ \t]*```mockitdown([^\n]*)", body, re.M)
                self.assertTrue(any(f'pack="{pack_id(pack_page)}"' in f for f in fences),
                                f"no mockitdown block in pack {pack_id(pack_page)}")
                self.assertTrue(any(target(u)[0] == pack_page for _, u in LINK.findall(without_fences(body))),
                                f"no link to {pack_page}")

    def test_pack_pages_link_into_the_history(self):
        for row in self.rows:
            if not LINK.search(row[3]):
                continue
            pack_page = target(LINK.search(row[4]).group(2))[0]
            text = (DOCS / pack_page).read_text(encoding="utf-8")
            links = re.findall(r"\]\(\.\./history/([\w-]+\.md)#([\w-]+)\)", text)
            with self.subTest(pack_page=pack_page):
                self.assertTrue(links, "no link to a section of the History")
                for name, anchor in links:
                    self.assertIn(anchor, anchors((HISTORY / name).read_text(encoding="utf-8")), name)


class TestComparePages(unittest.TestCase):
    """TC-1 step 4 (C9), once the theme pages exist."""

    def test_a_group_of_four_packs_side_by_side(self):
        for name in COMPARE_PAGES:
            if not (HISTORY / name).is_file():
                continue
            text = (HISTORY / name).read_text(encoding="utf-8")
            groups = re.findall(r'<div class="history-compare"[^>]*>(.*?)\n</div>', text, re.S)
            with self.subTest(page=name):
                packs = [set(re.findall(r'^[ \t]*```mockitdown[^\n]*\bpack="([\w-]+)"', g, re.M)) for g in groups]
                self.assertTrue(any(len(p) >= 4 for p in packs), "no group of four or more packs")


class TestCitations(unittest.TestCase):
    """TC-2 steps 1 and 2 (C4, C5) on every written History page."""

    def test_footnotes_match_and_name_an_address_and_a_date(self):
        for name in existing_pages():
            text = (HISTORY / name).read_text(encoding="utf-8")
            defs, refs = footnote_definitions(text), footnote_references(text)
            with self.subTest(page=name):
                self.assertTrue(defs)
                self.assertEqual(set(refs) - set(defs), set(), "references without a footnote")
                self.assertEqual(set(defs) - set(refs), set(), "footnotes never referenced")
                for fid, body in defs.items():
                    self.assertTrue(urls(body) and all(u.startswith("https://") for u in urls(body)), fid)
                    checked = re.search(r"\bchecked (\d{4}-\d{2}-\d{2})\b", body)
                    self.assertIsNotNone(checked, fid)
                    datetime.date.fromisoformat(checked.group(1))

    def test_a_footnote_label_names_one_source_on_every_page(self):
        """#235: [^material] named a different source on modern-desktop.md than on visual-design.md."""
        seen: dict[str, tuple[str, list[str]]] = {}
        for name in existing_pages():
            for fid, body in footnote_definitions((HISTORY / name).read_text(encoding="utf-8")).items():
                addresses = urls(body)
                if fid in seen:
                    with self.subTest(label=fid, page=name):
                        self.assertEqual(addresses, seen[fid][1], f"[^{fid}] differs from {seen[fid][0]}")
                else:
                    seen[fid] = (name, addresses)

    def test_sources_is_the_last_section_and_holds_the_footnotes(self):
        for name in existing_pages():
            text = (HISTORY / name).read_text(encoding="utf-8")
            level2 = [h for h in headings(text) if h[0] == 2]
            with self.subTest(page=name):
                self.assertEqual(level2[-1][1], "Sources")
                self.assertEqual([h for h in headings(text) if h[3] > level2[-1][3]], [])
                first = re.search(r"^\[\^[^\]]+\]:", text, re.M).start()
                self.assertGreater(first, level2[-1][3], "a footnote before the Sources heading")

    def test_every_block_stating_a_year_cites_a_source(self):
        for name in existing_pages():
            text = (HISTORY / name).read_text(encoding="utf-8")
            with self.subTest(page=name):
                self.assertEqual([b for b in blocks_stating_years(text) if not re.search(r"\[\^[^\]]+\]", b)], [])

    def test_the_year_rule_finds_an_uncited_year(self):
        self.assertEqual(blocks_stating_years("Shown in 1968.\n\n- Out in 2001.[^a]\n\n| 1973 | Alto |\n"),
                         ["Shown in 1968.", "- Out in 2001.[^a]", "| 1973 | Alto |"])
        self.assertEqual(blocks_stating_years("Windows 1.0 at 1440 px, [x](a-2001.md), `1999`.\n"), [])


if __name__ == "__main__":
    unittest.main()
