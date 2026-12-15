#!/usr/bin/env python3
"""Copy and draw the `ionic` pack's Ionicons (R-PACK-043.C5, ADR-26.D1, SRC-31#licences).

    python tools/gen_ionic_icons.py                        # write shared/packs/_partials/ionic-icons.css
    python tools/gen_ionic_icons.py --check                # exit 1 when it is out of date or a file has changed
    python tools/gen_ionic_icons.py --import <package>     # copy the files it names from an unpacked ionicons
                                                           # tarball's package/ folder and write SOURCES.json

`shared/packs/ionic/icons/` holds Ionic's SVG files from the npm package `ionicons` (MIT), copied unchanged,
`LICENSE.md` (the licence text) and `SOURCES.json`, which names for each file its path in the package, its SHA-256,
the mode it is drawn in (`ios`, `md` or both) and the `data-icon` values it draws. Ionic draws an icon in its outline
form in the iOS mode and in its sharp form in the Material mode, as its own starter apps do (`ios=` and `md=` of
`ion-icon`); an icon whose meaning is its outline (an empty star or heart beside the filled one) keeps the outline in
both. The partial holds the same bytes, percent-encoded as `data:` URIs so that neither the px scaling nor the
minifying of `mockitdown.styles` can touch them: the icon's own box becomes a mask over the text colour, and a frame in
the Material mode (`data-idiom="md"`) swaps the drawing. A core icon the set has no counterpart for keeps the shared
drawing. The package is fetched by hand into a scratch folder (never at run time, ADR-16.D4) and read as data: nothing
in it is executed.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import sys
from pathlib import Path
from urllib.parse import quote

SHARED = Path(__file__).resolve().parents[2] / "shared"
FOLDER = SHARED / "packs" / "ionic" / "icons"
PARTIAL = SHARED / "packs" / "_partials" / "ionic-icons.css"
PACKAGE = {
    "work": "Ionicons",
    "package": "ionicons",
    "version": "8.1.1",
    "url": "https://registry.npmjs.org/ionicons/-/ionicons-8.1.1.tgz",
    "archiveSha256": "24ff9502dc2ebd1596330d384a1a526360955f4fb14ad24710d571bbc423d370",
    "repository": "https://github.com/ionic-team/ionicons",
    "checked": "2026-12-14",
    "licence": "MIT",
}
#: The pack's prefix of its own glyphs in `data-icon`.
OWN = "ionic:"
#: In the stylesheet, where minifying drops comments and the space after a comma: hence neither here.
ATTRIBUTION = "Ionicons (c) Ionic - unmodified - MIT License - https://github.com/ionic-team/ionicons"

#: The core vocabulary's icons (shared/icons/icons.json) → the Ionicon drawing each: its outline form in the iOS mode
#: and its sharp form in the Material mode, unless marked `=outline` (the outline in both: an empty star) or `=filled`
#: (the filled form in iOS, the sharp one in Material). `truck`, `sidebar.left`, `number`, `app` and `apple.logo` have
#: no counterpart and keep the shared drawing.
CORE = {
    "search": "search", "house": "home", "gear": "settings", "person": "person", "person.circle": "person-circle",
    "person.2": "people", "plus": "add", "minus": "remove", "xmark": "close", "checkmark": "checkmark",
    "chevron.right": "chevron-forward", "chevron.left": "chevron-back", "chevron.up": "chevron-up",
    "chevron.down": "chevron-down", "chevron.up.down": "chevron-expand", "arrow.left": "arrow-back",
    "arrow.right": "arrow-forward", "arrow.up": "arrow-up", "arrow.down": "arrow-down", "arrow.clockwise": "refresh",
    "arrow.up.arrow.down": "swap-vertical", "arrow.down.to.line": "download", "arrow.up.to.line": "push",
    "arrowshape.turn.up.left": "arrow-undo", "ellipsis": "ellipsis-horizontal", "ellipsis.vertical": "ellipsis-vertical",
    "line.3.horizontal": "menu", "line.3.horizontal.decrease": "filter", "list.bullet": "list",
    "square.grid.2x2": "grid", "square.grid.3x3": "apps", "trash": "trash", "pencil": "pencil",
    "square.and.pencil": "create", "square.and.arrow.up": "share", "bell": "notifications", "envelope": "mail",
    "tray": "file-tray", "paperplane": "paper-plane", "archivebox": "archive", "calendar": "calendar", "clock": "time",
    "star": "star=outline", "star.fill": "star=filled", "heart": "heart=outline", "heart.fill": "heart=filled",
    "bookmark": "bookmark", "folder": "folder", "doc": "document", "doc.on.doc": "copy", "photo": "image",
    "camera": "camera", "video": "videocam", "phone": "call", "message": "chatbubble", "mappin": "location",
    "map": "map", "lock": "lock-closed", "lock.open": "lock-open", "key": "key", "shield": "shield", "globe": "globe",
    "cart": "cart", "bag": "bag", "creditcard": "card", "dollarsign": "cash", "building": "business",
    "briefcase": "briefcase", "cube": "cube", "airplane": "airplane", "play": "play", "pause": "pause", "stop": "stop",
    "forward": "play-forward", "backward": "play-back", "mic": "mic", "speaker": "volume-high",
    "music.note": "musical-note", "wifi": "wifi", "battery": "battery-full", "cellularbars": "cellular",
    "info.circle": "information-circle", "exclamationmark.triangle": "warning", "exclamationmark.circle": "alert-circle",
    "xmark.circle": "close-circle", "checkmark.circle": "checkmark-circle", "plus.circle": "add-circle",
    "minus.circle": "remove-circle", "questionmark.circle": "help-circle", "circle": "ellipse=outline",
    "circle.fill": "ellipse=filled", "square": "square=outline", "cloud": "cloud", "link": "link",
    "paperclip": "attach", "tag": "pricetag", "flag": "flag", "eye": "eye", "eye.slash": "eye-off",
    "chart.bar": "bar-chart", "chart.line": "analytics", "chart.pie": "pie-chart", "gauge": "speedometer",
    "bolt": "flash", "sun": "sunny", "moon": "moon", "lightbulb": "bulb", "printer": "print",
    "slider.horizontal.3": "options", "book": "book", "power": "power", "rectangle.portrait.and.arrow.right": "log-out",
    "hand.thumbsup": "thumbs-up", "sparkles": "sparkles", "wrench": "build", "questionmark": "help",
    "switch.2": "toggle",
}
#: The pack's own glyphs (pack.json `glyphs`, drawn here): Ionicons the core vocabulary has no name for, which the
#: pack's elements and examples name.
OWN_ICONS = (
    "compass", "bed", "restaurant", "ticket", "navigate", "car", "boat", "train", "bus", "walk", "wallet", "earth",
    "cafe", "umbrella", "partly-sunny", "chatbubbles", "mail-open", "mail-unread", "send", "albums", "trending-up",
    "share-social", "reorder-three", "log-in", "camera-reverse", "images", "flame", "leaf", "snow",
)

#: Custom properties set on the frame for the pack's stylesheet: the Material mode's back arrow (IonBackButton draws
#: the chevron in iOS and the arrow in Material).
VARS = {"md-back": "arrow-back-sharp.svg"}


def files_of(drawing: str) -> tuple[str, str]:
    """The package's files of a drawing in the iOS and the Material mode."""
    name, _, form = drawing.partition("=")
    if form == "outline":
        return f"{name}-outline.svg", f"{name}-outline.svg"
    if form == "filled":
        return f"{name}.svg", f"{name}-sharp.svg"
    if name.endswith("-outline"):  # an own glyph named for its outline: the outline in both modes
        return f"{name}.svg", f"{name}.svg"
    return f"{name}-outline.svg", f"{name}-sharp.svg"


def drawings() -> dict[str, dict]:
    """File name → {"modes": [...], "draws": [...]}, sorted by file name."""
    out: dict[str, dict] = {}

    def add(file: str, mode: str, icon: str) -> None:
        entry = out.setdefault(file, {"modes": [], "draws": []})
        if mode not in entry["modes"]:
            entry["modes"].append(mode)
        if icon not in entry["draws"]:
            entry["draws"].append(icon)

    for icon, drawing in [*CORE.items(), *((OWN + n, n) for n in OWN_ICONS)]:
        ios, md = files_of(drawing)
        add(ios, "ios", icon)
        add(md, "md", icon)
    for var, file in VARS.items():
        add(file, "md", f"--mkd-ionic-{var}")
    for entry in out.values():
        entry["modes"].sort()
    return dict(sorted(out.items()))


def import_package(package: Path, folder: Path = FOLDER) -> None:
    """Copy the files `drawings()` names from an unpacked tarball's `package/` folder and write SOURCES.json."""
    files = {}
    folder.mkdir(parents=True, exist_ok=True)
    for name, entry in drawings().items():
        source = package / "dist" / "svg" / name
        data = source.read_bytes()
        shutil.copyfile(source, folder / name)
        files[name] = {"source": f"package/dist/svg/{name}", "sha256": hashlib.sha256(data).hexdigest(), **entry}
    for stale in {p.name for p in folder.glob("*.svg")} - set(files):
        (folder / stale).unlink()
    text = json.dumps({**PACKAGE, "files": files}, indent=2, ensure_ascii=False) + "\n"
    (folder / "SOURCES.json").write_text(text, encoding="utf-8")


def data_uri(svg: bytes) -> str:
    """The file's bytes as a `data:` URI of characters CSS minifying leaves alone."""
    text = quote(svg, safe="/:=-_.~()' ")
    # minifying folds runs of spaces; the px scaling would rewrite a length such as `32px` (stroke-width)
    return "data:image/svg+xml," + text.replace("  ", "%20%20").replace("px", "p%78")


def partial(folder: Path = FOLDER) -> str:
    """The partial's text; ValueError when a file differs from the original SOURCES.json records."""
    sources = json.loads((folder / "SOURCES.json").read_text(encoding="utf-8"))
    out = [
        "/* Stylesheet partial: the icons of the ionic pack. Written by python/tools/gen_ionic_icons.py; do not edit.",
        f" * {ATTRIBUTION}.",
        f" * From {sources['package']} {sources['version']}; files, sources and licence: shared/packs/ionic/icons/.",
        " * The iOS mode draws each icon's outline form, the Material mode (data-idiom=\"md\") its sharp form.",
        " */",
        f'.mkd-scope .mkd-frame {{ --mkd-ionic-icons-licence: "{ATTRIBUTION}"; }}',
        ".mkd-scope .mkd-icon {",
        "  background-color: var(--mkd-ionic-ink, transparent);",
        "  -webkit-mask: var(--mkd-ionic-svg, none) center / contain no-repeat;",
        "  mask: var(--mkd-ionic-svg, none) center / contain no-repeat;",
        "}",
        ".mkd-scope .mkd-icon > * { display: var(--mkd-ionic-drawn, inline); }",
    ]
    ios_rules, md_rules, variables = [], [], []
    for name, entry in sources["files"].items():
        svg = (folder / name).read_bytes()
        if hashlib.sha256(svg).hexdigest() != entry["sha256"]:
            raise ValueError(f"{name}: not the original file (SHA-256 differs from SOURCES.json)")
        uri = data_uri(svg)
        variables += [f'  {d}: url("{uri}");' for d in entry["draws"] if d.startswith("--")]
        icons = [d for d in entry["draws"] if not d.startswith("--")]
        if "ios" in entry["modes"]:
            selectors = ", ".join(f'.mkd-scope .mkd-icon[data-icon="{icon}"]' for icon in icons)
            ios_rules.append(f'{selectors} {{ --mkd-ionic-drawn: none; --mkd-ionic-ink: currentColor; '
                             f'--mkd-ionic-svg: url("{uri}"); }}')
        if "md" in entry["modes"]:
            # only the icons whose Material drawing differs from their iOS one
            mine = [i for i in icons if files_of(_drawing(i))[0] != name]
            if mine:
                selectors = ", ".join(f'.mkd-scope .mkd-frame[data-idiom="md"] .mkd-icon[data-icon="{i}"]' for i in mine)
                md_rules.append(f'{selectors} {{ --mkd-ionic-svg: url("{uri}"); }}')
    return "\n".join(out + ios_rules + md_rules + [".mkd-scope .mkd-frame {", *variables, "}"]) + "\n"


def _drawing(icon: str) -> str:
    return icon[len(OWN):] if icon.startswith(OWN) else CORE[icon]


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="only compare; exit 1 when out of date")
    ap.add_argument("--import", dest="package", type=Path, help="an unpacked ionicons tarball's package/")
    args = ap.parse_args()
    try:
        if args.package:
            import_package(args.package)
        text = partial()
    except (OSError, ValueError) as e:
        print(f"error: {e}", file=sys.stderr)
        return 1
    if args.check:
        if not PARTIAL.is_file() or PARTIAL.read_text(encoding="utf-8") != text:
            print(f"out of date: {PARTIAL}")
            return 1
        return 0
    PARTIAL.write_text(text, encoding="utf-8")
    print(f"wrote {PARTIAL} ({len(text)} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
