#!/usr/bin/env python3
"""Copy and draw the `chakra` pack's Lucide icons (R-PACK-044.C5, ADR-26.D1, SRC-31#licences).

    python tools/gen_lucide_icons.py                        # write shared/packs/_partials/lucide-icons.css
    python tools/gen_lucide_icons.py --check                # exit 1 when it is out of date or a file has changed
    python tools/gen_lucide_icons.py --import <package>     # copy the files it names from an unpacked
                                                            # lucide-static tarball and write SOURCES.json

`shared/packs/chakra/icons/` holds Lucide's SVG files from the npm package `lucide-static` (ISC; the icons that come
from Feather, MIT), copied unchanged, `LICENSE.md` (what was copied, with the package's own licence text) and
`SOURCES.json`, which names for each file its path in the package, its SHA-256 and the `data-icon` values it draws
(or, starting `--`, the custom property it sets on the frame). The partial holds the same bytes, percent-encoded as
`data:` URIs so that neither the px scaling nor the minifying of `mockitdown.styles` can touch them, one rule per
file: the icon's own box becomes a mask over the text colour. A core icon the set has no counterpart for (Lucide has
outlines only, so `star.fill`, `heart.fill`, `circle.fill`; and `apple.logo`) has no rule and keeps the shared drawing.
Another pack can draw the same icons by importing the partial (R-PACK-018.C9). The package is fetched by hand into a
scratch folder (never at run time, ADR-16.D4) and read as data: nothing in it is executed.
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
FOLDER = SHARED / "packs" / "chakra" / "icons"
PARTIAL = SHARED / "packs" / "_partials" / "lucide-icons.css"
PACKAGE = {
    "work": "Lucide",
    "package": "lucide-static",
    "version": "1.91.0",
    "url": "https://registry.npmjs.org/lucide-static/-/lucide-static-1.91.0.tgz",
    "archiveSha256": "98e0b4bf2995f4fcf356442c6dc6e66980c4d5d45f71a2635d01be1a0b327b5d",
    "repository": "https://github.com/lucide-icons/lucide",
    "checked": "2026-12-15",
    "licence": "ISC",
}
#: The pack's prefix of its own glyphs in `data-icon`.
OWN = "chakra:"
#: In the stylesheet, where minifying drops comments and the space after a comma: hence neither here.
ATTRIBUTION = ("Lucide (c) Lucide Icons and Contributors - unmodified - ISC License - parts from Feather (c) Cole Bemis - "
               "MIT License - https://lucide.dev/license")

#: The core vocabulary's icons (shared/icons/icons.json) → the Lucide icon drawing each.
CORE = {
    "search": "search", "house": "house", "gear": "settings", "person": "user", "person.circle": "circle-user",
    "person.2": "users", "plus": "plus", "minus": "minus", "xmark": "x", "checkmark": "check",
    "chevron.right": "chevron-right", "chevron.left": "chevron-left", "chevron.up": "chevron-up",
    "chevron.down": "chevron-down", "chevron.up.down": "chevrons-up-down", "arrow.left": "arrow-left",
    "arrow.right": "arrow-right", "arrow.up": "arrow-up", "arrow.down": "arrow-down", "arrow.clockwise": "refresh-cw",
    "arrow.up.arrow.down": "arrow-up-down", "arrow.down.to.line": "download", "arrow.up.to.line": "upload",
    "arrowshape.turn.up.left": "reply", "ellipsis": "ellipsis", "ellipsis.vertical": "ellipsis-vertical",
    "line.3.horizontal": "menu", "line.3.horizontal.decrease": "list-filter", "list.bullet": "list",
    "square.grid.2x2": "layout-grid", "square.grid.3x3": "grid-3x3", "trash": "trash-2", "pencil": "pencil",
    "square.and.pencil": "square-pen", "square.and.arrow.up": "share", "bell": "bell", "envelope": "mail",
    "tray": "inbox", "paperplane": "send", "archivebox": "archive", "calendar": "calendar", "clock": "clock",
    "star": "star", "heart": "heart", "bookmark": "bookmark", "folder": "folder", "doc": "file-text", "doc.on.doc": "copy",
    "photo": "image", "camera": "camera", "video": "video", "phone": "phone", "message": "message-square",
    "mappin": "map-pin", "map": "map", "lock": "lock", "lock.open": "lock-open", "key": "key", "shield": "shield",
    "globe": "globe", "cart": "shopping-cart", "bag": "shopping-bag", "creditcard": "credit-card",
    "dollarsign": "dollar-sign", "building": "building-2", "briefcase": "briefcase", "cube": "box", "truck": "truck",
    "airplane": "plane", "play": "play", "pause": "pause", "stop": "square", "forward": "skip-forward",
    "backward": "skip-back", "mic": "mic", "speaker": "volume-2", "music.note": "music", "wifi": "wifi",
    "battery": "battery-full", "cellularbars": "signal", "info.circle": "info",
    "exclamationmark.triangle": "triangle-alert", "exclamationmark.circle": "circle-alert", "xmark.circle": "circle-x",
    "checkmark.circle": "circle-check", "plus.circle": "circle-plus", "minus.circle": "circle-minus",
    "questionmark.circle": "circle-question-mark", "circle": "circle", "square": "square", "cloud": "cloud",
    "link": "link", "paperclip": "paperclip", "tag": "tag", "flag": "flag", "eye": "eye", "eye.slash": "eye-off",
    "chart.bar": "chart-column", "chart.line": "chart-line", "chart.pie": "chart-pie", "gauge": "gauge", "bolt": "zap",
    "sun": "sun", "moon": "moon", "lightbulb": "lightbulb", "printer": "printer", "sidebar.left": "panel-left",
    "slider.horizontal.3": "sliders-horizontal", "book": "book-open", "power": "power",
    "rectangle.portrait.and.arrow.right": "log-out", "hand.thumbsup": "thumbs-up", "sparkles": "sparkles",
    "number": "hash", "wrench": "wrench", "app": "app-window", "questionmark": "question-mark", "switch.2": "toggle-left",
}
#: The pack's own glyphs (pack.json `glyphs`, drawn here): Lucide icons the core vocabulary has no name for, under
#: Lucide's names, which the pack's elements and examples name.
OWN_ICONS = (
    "activity", "at-sign", "bug", "calendar-check", "circle-dot", "code", "database", "external-link", "file-code",
    "git-branch", "git-merge", "git-pull-request", "kanban", "languages", "layers", "layout-dashboard", "leaf",
    "life-buoy", "loader-circle", "package", "palette", "pipette", "quote", "rocket", "save", "smartphone", "store", "terminal",
    "ticket", "trending-down", "trending-up", "user-plus", "wallet",
)
#: Custom properties set on the frame for the pack's stylesheet to draw in pseudo-elements: the mark of a
#: chosen option, the chevrons of a number input and a stat's arrows.
VARS = {"check": "check", "chevron-up": "chevron-up", "chevron-down": "chevron-down", "arrow-up": "arrow-up", "arrow-down": "arrow-down"}


def drawings() -> dict[str, list[str]]:
    """File name → the `data-icon` values it draws, sorted by file name."""
    out: dict[str, list[str]] = {}
    for core, drawing in CORE.items():
        out.setdefault(drawing + ".svg", []).append(core)
    for own in OWN_ICONS:
        out.setdefault(own + ".svg", []).append(OWN + own)
    for var, drawing in VARS.items():
        out.setdefault(drawing + ".svg", []).append(f"--mkd-lucide-{var}")
    return dict(sorted(out.items()))


def import_package(package: Path, folder: Path = FOLDER) -> None:
    """Copy the files `drawings()` names from an unpacked tarball's `package/` folder and write SOURCES.json."""
    files = {}
    folder.mkdir(parents=True, exist_ok=True)
    for name, draws in drawings().items():
        data = (package / "icons" / name).read_bytes()
        shutil.copyfile(package / "icons" / name, folder / name)
        files[name] = {"source": f"package/icons/{name}", "sha256": hashlib.sha256(data).hexdigest(), "draws": draws}
    for stale in {p.name for p in folder.glob("*.svg")} - set(files):
        (folder / stale).unlink()
    text = json.dumps({**PACKAGE, "files": files}, indent=2, ensure_ascii=False) + "\n"
    (folder / "SOURCES.json").write_text(text, encoding="utf-8")


def data_uri(svg: bytes) -> str:
    """The file's bytes as a `data:` URI of characters CSS minifying leaves alone."""
    text = quote(svg, safe="/:=-_.~()' ")
    return "data:image/svg+xml," + text.replace("  ", "%20%20")  # minifying folds runs of spaces


def partial(folder: Path = FOLDER) -> str:
    """The partial's text; ValueError when a file differs from the original SOURCES.json records."""
    sources = json.loads((folder / "SOURCES.json").read_text(encoding="utf-8"))
    out = [
        "/* Stylesheet partial: Lucide icons. Written by python/tools/gen_lucide_icons.py; do not edit.",
        f" * {ATTRIBUTION}.",
        f" * From {sources['package']} {sources['version']}; files, sources and licence: shared/packs/chakra/icons/.",
        " */",
        f'.mkd-scope .mkd-frame {{ --mkd-lucide-licence: "{ATTRIBUTION}"; }}',
        ".mkd-scope .mkd-icon {",
        "  background-color: var(--mkd-lucide-ink, transparent);",
        "  -webkit-mask: var(--mkd-lucide-svg, none) center / contain no-repeat;",
        "  mask: var(--mkd-lucide-svg, none) center / contain no-repeat;",
        "}",
        ".mkd-scope .mkd-icon > * { display: var(--mkd-lucide-drawn, inline); }",
    ]
    variables = []
    for name, entry in sources["files"].items():
        svg = (folder / name).read_bytes()
        if hashlib.sha256(svg).hexdigest() != entry["sha256"]:
            raise ValueError(f"{name}: not the original file (SHA-256 differs from SOURCES.json)")
        icons = [d for d in entry["draws"] if not d.startswith("--")]
        variables += [f'  {d}: url("{data_uri(svg)}");' for d in entry["draws"] if d.startswith("--")]
        if icons:
            selectors = ", ".join(f'.mkd-scope .mkd-icon[data-icon="{icon}"]' for icon in icons)
            out.append(f'{selectors} {{ --mkd-lucide-drawn: none; --mkd-lucide-ink: currentColor; '
                       f'--mkd-lucide-svg: url("{data_uri(svg)}"); }}')
    out += [".mkd-scope .mkd-frame {", *variables, "}"]
    return "\n".join(out) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="only compare; exit 1 when out of date")
    ap.add_argument("--import", dest="package", type=Path, help="an unpacked lucide-static tarball's package/")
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
