#!/usr/bin/env python3
"""Generate the Reference section of the example site: one gallery page per pack, or per platform of a pack.

    python tools/gen_reference.py            # write examples/site/docs/reference/*.md and
                                             #   ../shared/reference/*.json
    python tools/gen_reference.py --check    # exit 1 if a page or JSON file is missing or out of date

Every element a pack offers is shown rendered in that pack's style, with its role, positional
arguments, defaults, variants and doc line, taken from `pack.json`. The pack's own elements come
first, then the core vocabulary it inherits. Hidden (easter-egg) packs get no page and no nav entry
(R-PACK-010.C2); their hand-written pages live under `docs/eggs/`.

An element's sample is the `sample` its `pack.json` entry declares (R-PACK-013), used verbatim; a
declared sample that renders with a diagnostic stops the generator, naming the pack and the element.
A platform's `samples` in `pack.json` replace it on that platform (R-PACK-048.C5).
Otherwise the sample is built from the element's parameter names (`label`, `items`, `values`, …) and
its role (containers get two children, pickers options and a selection, date pickers a date, a tab a
place in a `TabView`), rendered once here and simplified until it renders without a diagnostic, so the
generated pages build cleanly under `strict: true`. The variants sample shows the sample once per
variant (`.variant("…")`), side by side (on a watch one under the other) and captioned.

A pack with `platforms` (R-PACK-047.C6) has a page and a menu entry per platform, each in the platform's
group: `reference/<pack>.md` for the default and `reference/<pack>-<platform>.md` for the others. A page
lists the elements available on its platform, those on no other platform first, every mockup drawn with
that `platform`.

The same data is written as JSON for the TypeScript variant's pack gallery (R-REPO-003.C5,
R-WEB-004): `shared/reference/<pack>.json` per pack, hidden packs included (R-PACK-010.C2), and
`shared/reference/index.json` with the menu groups. Shape of `<pack>.json`::

    {"id", "name", "framework", "version", "modules": [...], "device", "chrome",
     "devices": [{"name", "size": [w, h], "chrome"}, ...] (the pack's device forms, R-DEV-011.C11), "group",
     "trademarks": "<notice>" | null, "elements": [{"name", "role", "params": [...], "defaults": {...}, "variants": [...], "doc",
                   "own": bool, "sample": "<source>", "variants_sample": "<source>" | null}, ...]}

and, for a pack with platforms only (R-PACK-047.C5), so that nothing is repeated::

    "platforms": [{"id", "name", "group", "devices": [...], "version"?, "shared_examples"?}, ...] (the default first;
    "shared_examples" is false where the gallery does not offer the shared examples, else absent), and in an element
    "platforms": [id, ...] (absent: all), "variant_platforms": {variant: [id, ...]} (the variants not on all
    the element's), "platform_samples": {id: {"sample"?, "variants_sample"?}} (what differs on a platform from
    `sample` and `variants_sample`, which are those of the first platform that has the element)

Elements are in page order: the pack's own elements first, then the inherited core vocabulary, each
sorted by name. `index.json` is `{"groups": [{"title", "packs": [id, ...], "entries": [...]}, ...], "hidden": [id, ...]}`:
`packs` holds each pack once, `entries` what the menu lists, `{"pack"}` (`{"pack", "name"}` for a pack with
a label of its own, pack_groups.LABELS) or, per platform, `{"pack", "platform", "name"}`; a group only platforms name has no packs. The hidden packs are sorted by id and in no
group; a hidden pack's `group` is null.

A pack that declares a `trademarks` notice (R-PACK-008.C11) has it at the foot of its page, under
"Trademarks", and in its JSON; `trademarks` is null for a pack without one.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT / "src"), str(ROOT / "tools")]

from mockitdown import RenderOptions, render  # noqa: E402
from mockitdown.options import DEVICES  # noqa: E402
from mockitdown.packs import registry  # noqa: E402
from pack_groups import BY_LABEL, GROUPS, KITS, LABELS, PLATFORM_AFTER, RETRO, RETRO_MOBILE, WIREFRAME, label_key  # noqa: E402

OUT = ROOT / "examples" / "site" / "docs" / "reference"
JSON_OUT = ROOT.parent / "shared" / "reference"

KIND_TITLES = {"desktop": "Desktop", "web": "Web", "mobile": "Mobile"}

STR = {"label": "Label", "title": "Title", "text": "Text", "content": "Content", "name": "Ana Lima",
       "message": "Message", "placeholder": "Placeholder", "header": "Header", "subtitle": "Subtitle",
       "summary": "Summary", "description": "Description", "primary": "Primary", "brand": "Brand",
       "status": "Status", "detail": "Detail", "footer": "Footer", "shortcut": "⌘S",
       "initials": "AL", "code": "let total = items.count", "icon": "star", "keySequence": "Ctrl+S",
       "image": "assets/images/photo-1.svg", "url": "assets/images/photo-1.svg",
       "src": "assets/images/photo-1.svg", "href": "#", "date": "2026-11-24", "time": "09:41"}
LISTS = {"items": '["One", "Two", "Three"]', "steps": '["Cart", "Shipping", "Payment"]',
         "values": "[3, 5, 2, 6, 4]", "columns": '["Name", "Status"]', "options": '["One", "Two"]',
         "keys": '["⌘", "K"]'}
NUMS = {"number": "1", "count": "3", "percent": "60", "level": "1"}
NUMERIC_VALUE_ROLES = {"progress", "slider", "rating", "stepper", "stat", "chart", "gauge"}

CONTAINERS = {"vstack", "hstack", "zstack", "group", "scroll", "section", "form", "card", "list",
              "navstack", "split", "sidebar", "toolbar", "menu", "dialog", "accordion", "grid",
              "gridrow", "tabs", "board", "boardcolumn", "tree", "timeline", "canvas",
              "appbar", "toolbaritem", "labeled", "tooltip", "tablerow"}
CHILDREN = {
    "list": 'Text("First item"); Text("Second item")',
    "section": 'Text("First item"); Text("Second item")',
    "form": 'TextField("Name"); Toggle("Notifications", isOn: true)',
    "menu": 'Button("Open"); Button("Save"); Divider(); Button("Close")',
    "toolbar": 'Button("Save"); Button("Share")',
    "board": 'BoardColumn("To do") { KanbanCard("Write copy") }',
    "boardcolumn": 'KanbanCard("Write copy"); KanbanCard("Review")',
    "tree": 'TreeItem("Folder") { TreeItem("File") }',
    "timeline": 'TimelineItem("Created"); TimelineItem("Shipped")',
    "tablerow": 'Text("Ana Lima"); Text("Active")',
    "tabs": 'Text("First tab").tabItem { Text("One") }; Text("Second tab").tabItem { Text("Two") }',
}
EXTRA = {  # named arguments that make data roles show something
    "table": 'columns: ["Name", "Status"], rows: [["Ana Lima", "Active"], ["Ben Okafor", "Away"]]',
    "spreadsheet": 'columns: ["A", "B"], rows: [[1, 2], [3, 4]]',
    "chart": "values: [3, 5, 2, 6, 4]",
    "gantt": 'tasks: [("Design", 0, 3), ("Build", 2, 5)]',
    "select": 'options: ["Small", "Medium", "Large"], selection: "Medium"',
    "radiogroup": 'options: ["Small", "Medium", "Large"], selection: "Medium"',
    "segmented": 'options: ["Day", "Week", "Month"], selection: "Week"',
    "datepicker": 'selection: "2026-11-23"',
}
#: Roles whose EXTRA names the options: left out when a positional argument already gave a list.
OPTION_ROLES = {"select", "radiogroup", "segmented"}
#: The two tabs a tab-role element is shown with, inside a `TabView` (R-PACK-013.C4).
TAB_LABELS = ("Inbox", "Archive")
SIZED = {"shape", "color", "skeleton", "image", "map", "media", "placeholder", "canvas"}
WIDE = {"table", "spreadsheet", "chart", "gantt", "schedule", "calendar", "board", "split", "navstack",
        "map", "media", "appbar", "sidebar", "dialog", "tabs", "timeline", "code", "canvas", "datepicker"}


class SampleError(Exception):
    """A declared sample that cannot be shown: the generator stops (R-PACK-013.C2)."""


def _q(s: str) -> str:
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def _args(e) -> list[str]:
    out = []
    has_default = {k for k, _ in (e.defaults or ())}
    for p in e.params or ():
        if p in has_default:
            break  # keep the element's own default (and everything after it, being positional)
        if e.role == "icon" and p in ("name", "icon", "systemName"):
            out.append(_q("star"))
        elif e.role in ("image", "media") and p in ("name", "url", "image", "src"):
            out.append(_q("assets/images/photo-1.svg"))
        elif p == "color":
            out.append(".blue")
        elif p == "kind" and e.role == "pointer":
            out.append(".arrow")
        elif p == "value":
            out.append("60" if e.role in NUMERIC_VALUE_ROLES else _q("Value"))
        elif p == "checked":
            out.append("true")
        elif p in STR:
            out.append(_q(STR[p]))
        elif p in LISTS:
            out.append(LISTS[p])
        elif p in NUMS:
            out.append(NUMS[p])
        else:
            break  # positional order: stop at the first parameter we cannot fill
    return out


def _call(name: str, e, args: list[str], named: str | None, children: bool, variant: str | None) -> str:
    parts = list(args) + ([named] if named else [])
    src = f"{name}({', '.join(parts)})"
    if children:
        src += " { " + CHILDREN.get(e.role, 'Text("Content"); Button("Action")') + " }"
    if variant is not None:
        src += f".variant({_q(variant)})"
    if e.role in SIZED:
        src += ".frame(width: 160, height: 96)"
    return src


def _diagnostics(src: str, pid: str, plat: str | None = None) -> list[str] | None:
    """The diagnostics of `src` rendered at fit in pack `pid`, for platform `plat` (None when it crashes)."""
    try:
        res = render(src, RenderOptions(pack=pid, device="fit", platform=plat))
    except Exception:  # noqa: BLE001 - a crash simply disqualifies the sample
        return None
    return [f"{d.code}: {d.message}" for d in res.diagnostics]


def _clean(src: str, pid: str, plat: str | None = None) -> bool:
    return _diagnostics(src, pid, plat) == []


def _declared(name: str, e, pid: str, src: str, plat: str | None = None) -> str:
    """A declared sample, verbatim, or SampleError naming the pack and the element (R-PACK-013.C2)."""
    diags = _diagnostics(src, pid, plat)
    if diags is None:
        raise SampleError(f"pack {pid!r}, element {name!r}: the declared sample does not render: {src}")
    if diags:
        raise SampleError(f"pack {pid!r}, element {name!r}: the declared sample renders with diagnostics "
                          f"({'; '.join(diags)}): {src}")
    return src


def _tab_sample(name: str, e, args: list[str]) -> str:
    """A tab-role element as two tabs of a `TabView` (a lone tab shows nothing of its job)."""
    if not args or not args[0].startswith('"'):
        return f"TabView {{ {name}() {{ Text(\"First tab\") }}; {name}() {{ Text(\"Second tab\") }} }}"
    one, two = TAB_LABELS
    rest = "".join(", " + a for a in args[1:])
    return (f"TabView {{ {name}({_q(one)}{rest}) {{ Text({_q(one + ' content')}) }}; "
            f"{name}({_q(two)}{rest}) {{ Text({_q(two + ' content')}) }} }}")


def _named(e, args: list[str]) -> str | None:
    named = EXTRA.get(e.role)
    if (e.role in OPTION_ROLES or e.role == "chart") and any(a.startswith("[") for a in args):
        return None  # a positional argument already gave the list
    return named


def _declared_source(name: str, e, pid: str, plat: str | None) -> str:
    """The sample pack.json declares for the element: the platform's, else the element's own (R-PACK-048.C5)."""
    platform = registry().get(pid).platform(plat) if plat else None
    return (platform.samples.get(name, "") if platform else "") or getattr(e, "sample", "")


def sample(name: str, e, pid: str, plat: str | None = None) -> str:
    """The platform's sample, else the declared one, else the richest generic sample call that renders without
    diagnostics."""
    declared = _declared_source(name, e, pid, plat)
    if declared:
        return _declared(name, e, pid, declared, plat)
    args = _args(e)
    if e.role == "tab":
        for src in (_tab_sample(name, e, args), _tab_sample(name, e, [])):
            if _clean(src, pid, plat):
                return src
    named = _named(e, args)
    kids = e.role in CONTAINERS
    tries = [(args, named, kids), (args, None, kids), (args, named, False), (args, None, False),
             (args[:1], None, False), ([], None, kids), ([], None, False)]
    for a, n, k in tries:
        src = _call(name, e, a, n, k, None)
        if _clean(src, pid, plat):
            return src
    return f"{name}()"


def _variant_row(cells: list[tuple[str, str]], plat: str | None = None) -> str:
    """Variants side by side at their natural size, each captioned (R-PACK-013.C5); one under the other on a watch,
    whose display holds one."""
    lines = []
    for v, call in cells:
        call = call.replace("\n", "\n    ")
        lines.append(f'  VStack(alignment: .leading, spacing: 4) {{ {call}; '
                     f'Text({_q(v)}).font(.caption).foregroundStyle(.secondary) }}')
    stack = "VStack(alignment: .leading, spacing: 12)" if plat == "watchos" else "HStack(alignment: .top, spacing: 24)"
    return stack + " {\n" + "\n".join(lines) + "\n}"


def offered_variants(name: str, e, pid: str, plat: str | None = None) -> list[str]:
    """The element's variants, on platform `plat` those available there (R-PACK-047.C2)."""
    vs = [v for v in (e.variants or ()) if isinstance(v, str)]
    return vs if plat is None else [v for v in vs if plat in registry().get(pid).availability(name, v)]


def variants_sample(name: str, e, pid: str, base: str, plat: str | None = None) -> str | None:
    vs = offered_variants(name, e, pid, plat)[:8]
    if not vs:
        return None
    if _declared_source(name, e, pid, plat):
        # The declared sample with each variant (R-PACK-013.C2): it must be a call of the element itself.
        if not (base.startswith(name + "(") or base.startswith(name + " {") or base.startswith(name + "{")):
            raise SampleError(f"pack {pid!r}, element {name!r}: the element has variants, so its declared "
                              f"sample must be a call of {name}: {base}")
        return _declared(name, e, pid, _variant_row([(v, f"{base}.variant({_q(v)})") for v in vs], plat), plat)
    args = _args(e)
    kids = e.role in CONTAINERS and base.endswith("}")
    named = _named(e, args)
    cells = [(v, _call(name, e, args, named if named and named in base else None, kids, v)) for v in vs]
    src = _variant_row(cells, plat)
    return src if _clean(src, pid, plat) else None


def _cell(x) -> str:
    return str(x).replace("|", "\\|").replace("\n", " ")


def element_data(name: str, e, pid: str, own: bool) -> dict:
    """One element of a pack, with its rendered-clean samples (the JSON entry and the page card)."""
    p = registry().get(pid)
    on = p.availability(name)
    first, *others = [_samples(name, e, pid, own, plat) for plat in on or (None,)]
    d = {"name": name, "role": e.role, "params": list(e.params or ()),
         "defaults": {k: v for k, v in (e.defaults or ())}, "variants": list(e.variants or ()),
         "doc": e.doc or "", "own": own, **first}
    if not p.platforms:
        return d
    if len(on) < len(p.platforms):
        d["platforms"] = list(on)
    limited = {v: list(p.availability(name, v)) for v in d["variants"] if p.availability(name, v) != on}
    if limited:
        d["variant_platforms"] = limited
    differ = {plat: {k: v for k, v in s.items() if v != first[k]} for plat, s in zip(on[1:], others)}
    if any(differ.values()):
        d["platform_samples"] = {plat: s for plat, s in differ.items() if s}
    return d


def _samples(name: str, e, pid: str, own: bool, plat: str | None) -> dict:
    base = sample(name, e, pid, plat)
    return {"sample": base, "variants_sample": variants_sample(name, e, pid, base, plat) if own else None}


def element_block(name: str, e, pid: str, own: bool, data: dict | None = None, plat: str | None = None) -> str:
    d = data or element_data(name, e, pid, own)
    d = {**d, **d.get("platform_samples", {}).get(plat, {})}
    variants = offered_variants(name, e, pid, plat)
    var = d["variants_sample"]
    body = var or d["sample"]
    wide = e.role in WIDE or var is not None
    props = [f"role `{e.role}`"]
    if e.params:
        props.append("arguments " + ", ".join(f"`{p}`" for p in e.params))
    if e.defaults:
        props.append("defaults " + ", ".join(f"`{k}: {v!r}`".replace("'", '"') for k, v in e.defaults))
    if variants:
        props.append("variants " + ", ".join(f"`{v}`" for v in variants))
    lines = [f'<div class="ref-card{" ref-card--wide" if wide else ""}" markdown>', "",
             f"### `{name}`", ""]
    if e.doc:
        lines += [_cell(e.doc), ""]
    lines += ['<p class="ref-props">' + _html(" · ".join(props)) + "</p>", ""]
    of = f' platform="{plat}"' if plat else ""
    lines += [f'```mockitdown pack="{pid}"{of} device="fit" source="true"', body, "```", "", "</div>", ""]
    return "\n".join(lines)


def _html(text: str) -> str:
    """Inline `code` spans to <code>, the rest escaped (the props line is raw HTML)."""
    import html as _h
    parts = text.split("`")
    return "".join(f"<code>{_h.escape(p)}</code>" if i % 2 else _h.escape(p) for i, p in enumerate(parts))


def _grid(blocks: list[str]) -> list[str]:
    return ['<div class="ref-grid" markdown>', "", *blocks, "</div>", ""]


def _split(p) -> tuple[list[str], list[str]]:
    """(own element names, inherited core names), each sorted."""
    own = sorted(p.own_elements) if p.parent is not None else sorted(p.elements)
    return own, sorted(n for n in p.elements if n not in set(own))


def pack_elements(pid: str) -> list[dict]:
    p = registry().get(pid)
    own, core = _split(p)
    return [element_data(n, p.elements[n], pid, True) for n in own] + \
           [element_data(n, p.elements[n], pid, False) for n in core]


def address(pid: str, plat: str | None = None) -> str:
    """The file name of a pack's page, or of a platform's: the default platform keeps the pack's (R-PACK-047.C6)."""
    p = registry().get(pid)
    return f"{pid}.md" if plat is None or plat == p.platforms[0].id else f"{pid}-{plat}.md"


def title(pid: str, plat: str | None = None) -> str:
    p = registry().get(pid)
    return p.platform(plat).name if plat else p.name


def label(pid: str, plat: str | None = None) -> str:
    """The label of a pack's or a platform's entry in the menus and the index: its title, or its LABELS entry."""
    return LABELS.get(pid, title(pid)) if plat is None else title(pid, plat)


def offered(pid: str, plat: str | None = None) -> tuple[list[str], list[str]]:
    """`_split`, on platform `plat` the elements available there (R-PACK-047.C2)."""
    p = registry().get(pid)
    own, core = _split(p)
    if plat is None:
        return own, core
    return [n for n in own if plat in p.availability(n)], [n for n in core if plat in p.availability(n)]


def _others(p, plat: str) -> list[str]:
    """The paragraph that links a platform's page to those of the pack's other platforms."""
    links = [f"[{x.name}]({address(p.id, x.id)})" for x in p.platforms if x.id != plat]
    mods = ", ".join(f"`import {m}`" for m in p.modules)
    return [f"This page shows the `{plat}` platform of the one `{p.id}` pack. Its platforms share one import, {mods}, and "
            f"any element can be written for any of them: {', '.join(links)}.", ""]


def imitated(p, plat: str | None) -> str:
    """What the pack imitates: its framework and version; for a platform with a version of its own the framework's name
    alone, whose list of systems would name the other platforms too, and that version."""
    version = next((x.version for x in p.platforms if x.id == plat and x.version), "")
    return f"{p.framework.split(' · ')[0]} · {version}" if version else f"{p.framework} {p.version}"


def page(pid: str, elements: list[dict] | None = None, plat: str | None = None) -> str:
    reg = registry()
    p = reg.get(pid)
    own, core = offered(pid, plat)
    device = p.platform(plat).device if plat else p.device
    forms = [f for f in _forms(p) if not plat or f[0] in p.platform(plat).devices]
    selected = f'`pack="{p.id}" platform="{plat}"`' if plat else f'`pack="{p.id}"`'
    data = {d["name"]: d for d in (elements or pack_elements(pid))}
    mods = ", ".join(f"`import {m}`" for m in p.modules) or "—"
    head = [f"# {title(pid, plat)}", "",
            "<!-- GENERATED by tools/gen_reference.py from the pack's pack.json — do not edit. -->", "",
            f"**Imitates:** {imitated(p, plat)} · **Pack id:** `{p.id}` · **Selected by:** "
            f'{selected}, {mods} · **Default device:** {device} ({p.chrome_for(device)} chrome)', "",
            *(_others(p, plat) if plat else []),
            "**Device forms:** " + ", ".join(f"`{f}` ({w} × {h}, {p.chrome_for(f)} chrome)" for f, (w, h) in forms)
            + ", `fit`", "",
            f"{len(own)} {'own ' if p.parent is not None else ''}elements"
            + (f", plus {len(core)} core elements in this pack's style." if core else "."),
            "Each entry shows the element rendered with sample arguments (and, for the pack's own",
            "elements, each of its variants), the role it maps onto, its positional arguments, its",
            "defaults and variants.", ""]
    only = [n for n in own + core if plat and p.availability(n) == (plat,)]
    out = list(head)
    if only:
        out += [f"## Only in {title(pid, plat)}", ""]
        out += _grid([element_block(n, p.elements[n], pid, n in p.own_elements, data[n], plat) for n in only])
        own, core = [n for n in own if n not in only], [n for n in core if n not in only]
    out += [f"## {'Pack elements' if p.parent is not None else 'Core vocabulary'}", ""]
    out += _grid([element_block(n, p.elements[n], pid, True, data[n], plat) for n in own])
    if core:
        out += ["## Core vocabulary in this style", ""]
        out += _grid([element_block(n, p.elements[n], pid, False, data[n], plat) for n in core])
    if p.trademarks:  # R-PACK-008.C11: the notice at the foot of the page
        out = [*"\n".join(out).rstrip().split("\n"), "", "## Trademarks", "", p.trademarks]
    return "\n".join(out).rstrip() + "\n"


def kind(p) -> str:
    """desktop · web · mobile, from the pack's default device and its chrome."""
    if p.chrome_for(p.device) == "browser":
        return "web"
    return "mobile" if p.device in ("phone", "tablet") else "desktop"


def groups() -> list[tuple[str, list[str]]]:
    """The groups with their packs, in the order of pack_groups.py (R-PACK-012.C9, C11)."""
    reg = registry()
    ids = [i for i in reg.ids() if not reg.get(i).hidden]
    retro = [i for i in RETRO if i in ids]
    retro_mobile = [i for i in RETRO_MOBILE if i in ids]
    wire = [i for i in WIREFRAME if i in ids]
    rest = [i for i in ids if i not in retro + retro_mobile + wire and i != "base"]
    # A pack no group of pack_groups.py lists yet follows alphabetically.
    kits = [i for i in KITS if i in rest] + sorted(i for i in rest if i not in KITS)
    out = [("Core", ["base"])] + ([("Wireframe", wire)] if wire else [])
    out += [(t, [i for i in kits if kind(reg.get(i)) == k]) for k, t in KIND_TITLES.items()]
    out += [("Retro", retro), ("Retro Mobile", retro_mobile)]
    return [(t, sorted(ids, key=lambda i: label_key(label(i))) if t in BY_LABEL else ids) for t, ids in out]


#: The groups that follow a group only platforms name (R-PACK-047.C6).
_LAST = GROUPS[GROUPS.index("Retro"):]


def entries() -> list[tuple[str, list[tuple[str, str | None]]]]:
    """The menu: the groups with their entries, a pack or one platform of it (R-PACK-047.C6). A group no pack is in
    and only platforms name follows the groups of today's platforms, before Retro; a BY_LABEL group is sorted by the
    label of each entry (R-PACK-012.C9)."""
    reg = registry()
    out = {t: [(i, reg.get(i).platforms[0].id if reg.get(i).platforms else None) for i in ids] for t, ids in groups()}
    last = {t: out.pop(t) for t in _LAST if t in out}
    for pid in [i for _, ids in groups() for i in ids]:
        for p in reg.get(pid).platforms[1:]:
            listed = out.setdefault(p.group, [])
            after = [i for i, (q, _) in enumerate(listed) if q == PLATFORM_AFTER.get((pid, p.id))]
            listed.insert(after[0] + 1 if after else len(listed), (pid, p.id))
    out.update(last)
    return [(t, sorted(es, key=lambda e: label_key(label(*e))) if t in BY_LABEL else es) for t, es in out.items()]


def hidden() -> list[str]:
    """The hidden (easter-egg) packs, sorted by id (R-PACK-010.C2)."""
    reg = registry()
    return sorted(i for i in reg.ids() if reg.get(i).hidden)


def index() -> str:
    reg = registry()
    out = ["# Reference", "",
           "<!-- GENERATED by tools/gen_reference.py — do not edit. -->", "",
           "One page per pack, or per platform of a pack: every element it offers, rendered in its style, with",
           "the role it maps onto, its arguments, defaults and variants. **Core** is the vocabulary every pack inherits.", ""]
    for group, ids in entries():
        out += [f"## {group}", "", "| Pack | Imitates | Selected by | Elements |", "|---|---|---|---|"]
        for i, plat in ids:
            p = reg.get(i)
            mods = ", ".join(f"`{m}`" for m in p.modules) or "—"
            out.append(f"| [{label(i, plat)}]({address(i, plat)}) | {imitated(p, plat)} | {mods} "
                       f"| {sum(map(len, offered(i, plat)))} |")
        out.append("")
    return "\n".join(out)


def nav_yaml() -> str:
    """The Reference block of the example site's nav (pasted by `--nav`)."""
    lines = ["  - Reference:", "      - Overview: reference/index.md"]
    for group, ids in entries():
        if group == "Core":
            lines.append(f"      - Core (base): reference/base.md")
            continue
        lines.append(f"      - {group}:")
        lines += [f"          - {label(i, plat)}: reference/{address(i, plat)}" for i, plat in ids]
    return "\n".join(lines)


MKDOCS = ROOT / "examples" / "site" / "mkdocs.yml"
BEGIN, END = "  # >>> reference nav (generated by tools/gen_reference.py)\n", "  # <<< reference nav\n"


def mkdocs_text() -> str:
    """mkdocs.yml with the Reference nav block between the markers regenerated."""
    s = MKDOCS.read_text(encoding="utf-8")
    i, j = s.index(BEGIN) + len(BEGIN), s.index(END)
    return s[:i] + nav_yaml() + "\n" + s[j:]


def _json(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, indent=1) + "\n"


def _forms(p) -> list[tuple[str, tuple[int, int]]]:
    """The pack's device forms with their sizes (R-DEV-011.C11), ``fit`` aside."""
    return [(f, p.sizes.get(f) or DEVICES[f]) for f in p.forms()]


def pack_json(pid: str, group: str | None, elements: list[dict]) -> str:
    p = registry().get(pid)
    platforms = [{"id": x.id, "name": x.name, "group": x.group, "devices": list(x.devices),
                  **({"version": x.version} if x.version else {}),
                  **({} if x.shared_examples else {"shared_examples": False})} for x in p.platforms]
    return _json({"id": p.id, "name": p.name, "framework": p.framework, "version": p.version,
                  "modules": list(p.modules), "device": p.device, "chrome": p.chrome_for(p.device),
                  "devices": [{"name": f, "size": list(size), "chrome": p.chrome_for(f)} for f, size in _forms(p)],
                  "group": group, "trademarks": p.trademarks or None, **({"platforms": platforms} if platforms else {}),
                  "elements": elements})


def _entry(pid: str, plat: str | None) -> dict:
    if plat:
        return {"pack": pid, "platform": plat, "name": title(pid, plat)}
    return {"pack": pid, "name": LABELS[pid]} if pid in LABELS else {"pack": pid}


def files() -> dict[Path, str]:
    packs = dict(groups())
    out = {MKDOCS: mkdocs_text(), OUT / "index.md": index(),
           JSON_OUT / "index.json": _json({"groups": [{"title": t, "packs": packs.get(t, []), "entries": [_entry(*x) for x in es]}
                                                      for t, es in entries()],
                                           "hidden": hidden()})}
    for group, ids in packs.items():
        for i in ids:
            elements = pack_elements(i)
            for plat in [x.id for x in registry().get(i).platforms] or [None]:
                out[OUT / address(i, plat)] = page(i, elements, plat)
            out[JSON_OUT / f"{i}.json"] = pack_json(i, group, elements)
    for i in hidden():  # reference data for the gallery only: no page, no nav entry
        out[JSON_OUT / f"{i}.json"] = pack_json(i, None, pack_elements(i))
    return out


def _rel(p: Path) -> Path:
    return p.relative_to(ROOT.parent)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--nav", action="store_true", help="print the nav block")
    a = ap.parse_args()
    if a.nav:
        print(nav_yaml())
        return 0
    try:
        want = files()
    except SampleError as e:
        print(f"error: {e}", file=sys.stderr)
        return 1
    if a.check:
        stale = [p for p, t in want.items() if not p.exists() or p.read_text(encoding="utf-8") != t]
        for p in stale:
            print(f"stale: {_rel(p)}")
        return 1 if stale else 0
    OUT.mkdir(parents=True, exist_ok=True)
    JSON_OUT.mkdir(parents=True, exist_ok=True)
    for old in [*OUT.glob("*.md"), *JSON_OUT.glob("*.json")]:
        if old not in want:  # a pack that was removed
            old.unlink()
    for p, t in want.items():
        p.write_text(t, encoding="utf-8")
    pages = sum(1 for p in want if p.suffix == ".md")
    print(f"wrote {pages} pages to {_rel(OUT)} and {len(want) - pages - 1} files to {_rel(JSON_OUT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
