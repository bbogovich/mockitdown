"""The History section of the example site (R-PACK-049): its pages, its eras, and how its Markdown is read.

One place for what `tests/test_history.py` and `tools/check_history_links.py` both need. An era or theme issue adds
its page to `docs/history/` and to the nav; nothing here changes when it does.
"""

import re
from pathlib import Path

from markdown.extensions.toc import slugify

DOCS = Path(__file__).resolve().parent.parent / "examples" / "site" / "docs"
HISTORY = DOCS / "history"

#: The nine pages of R-PACK-049.C1, in their menu order, each with the title the overview's page list gives it.
PAGES = (
    ("index.md", "Overview"),
    ("research.md", "Research and first products"),
    ("personal-computers.md", "Personal computers"),
    ("mainstream-desktop.md", "The mainstream desktop"),
    ("modern-desktop.md", "The modern desktop"),
    ("handhelds.md", "Handhelds"),
    ("touch.md", "Touch"),
    ("interaction.md", "Interaction"),
    ("visual-design.md", "Visual design"),
)

#: The era pages (C1), by the name the timeline's Era column gives them.
ERAS = {title: name for name, title in PAGES[1:7]}

#: The theme pages that compare packs side by side (C9).
COMPARE_PAGES = ("interaction.md", "visual-design.md")

#: The User guide groups whose pack pages the timeline lists (C2): every group but Wireframe and the web frameworks.
TIMELINE_GROUPS = ("Desktop", "Mobile", "Watch, TV and headset", "Retro", "Retro Mobile")

FENCE = re.compile(r"^(`{3,}|~{3,})[^\n]*\n.*?^\1[ \t]*$", re.M | re.S)
FOOTNOTE_DEF = re.compile(r"^\[\^([^\]\s]+)\]:[ \t]*(.*(?:\n(?: {4}|\t).*)*)", re.M)
FOOTNOTE_REF = re.compile(r"\[\^([^\]\s]+)\](?!:)")
HEADING = re.compile(r"^(#{1,6})[ \t]+(.*?)[ \t]*(?:\{([^}]*)\})?[ \t]*#*[ \t]*$", re.M)
URL = re.compile(r"<(https?://[^>\s]+)>|\((https?://[^)\s]+)\)|(?<![<(])\b(https?://[^\s>)]+)")
CHECKED = re.compile(r"\bchecked (\d{4}-\d{2}-\d{2})\b")


def existing_pages() -> list[str]:
    """The pages of C1 that are written, in menu order."""
    return [name for name, _ in PAGES if (HISTORY / name).is_file()]


def without_fences(text: str) -> str:
    """The text with every fenced block (mockups, code) blanked, its length and lines kept, so offsets still hold."""
    return FENCE.sub(lambda m: re.sub(r"[^\n]", " ", m.group(0)), text)


def footnote_definitions(text: str) -> dict[str, str]:
    """Each footnote's id and its text, continuation lines joined."""
    return {m.group(1): re.sub(r"\s+", " ", m.group(2)).strip() for m in FOOTNOTE_DEF.finditer(without_fences(text))}


def footnote_references(text: str) -> list[str]:
    """The footnote ids referenced in the text, in order, repeats kept."""
    body = FOOTNOTE_DEF.sub("", without_fences(text))
    return [m.group(1) for m in FOOTNOTE_REF.finditer(body)]


def urls(definition: str) -> list[str]:
    """The addresses a footnote gives."""
    return [next(g for g in m.groups() if g) for m in URL.finditer(definition)]


def plain(heading: str) -> str:
    """A heading's text as the toc extension sees it: links, emphasis and code marks removed."""
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", heading)
    return re.sub(r"[*_`]", "", text).strip()


def headings(text: str) -> list[tuple[int, str, str, int]]:
    """Each heading as (level, text, anchor, offset); anchors as the toc extension makes them (`{#id}` kept,
    repeats numbered `_1`, `_2`)."""
    out, seen = [], {}
    for m in HEADING.finditer(without_fences(text)):
        level, title, attrs = len(m.group(1)), m.group(2), m.group(3) or ""
        explicit = re.search(r"#([\w-]+)", attrs)
        anchor = explicit.group(1) if explicit else slugify(plain(title), "-")
        if anchor in seen:
            seen[anchor] += 1
            anchor = f"{anchor}_{seen[anchor]}"
        else:
            seen[anchor] = 0
        out.append((level, plain(title), anchor, m.start()))
    return out


def anchors(text: str) -> set[str]:
    return {a for _, _, a, _ in headings(text)}


def section(text: str, anchor: str) -> str:
    """The Markdown of the section a heading anchor opens, up to the next heading of its level or higher."""
    found = headings(text)
    for i, (level, _, a, start) in enumerate(found):
        if a == anchor:
            end = next((s for lv, _, _, s in found[i + 1:] if lv <= level), len(text))
            return text[start:end]
    raise KeyError(anchor)
