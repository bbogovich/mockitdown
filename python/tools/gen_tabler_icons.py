#!/usr/bin/env python3
"""Copy and draw the `mantine` pack's Tabler icons (R-PACK-045.C5, ADR-26.D1, SRC-31#licences).

    python tools/gen_tabler_icons.py                        # write shared/packs/_partials/tabler-icons.css
    python tools/gen_tabler_icons.py --check                # exit 1 when it is out of date or a file has changed
    python tools/gen_tabler_icons.py --import <package>     # copy the files it names from an unpacked
                                                            # @tabler/icons tarball and write SOURCES.json

`shared/packs/mantine/icons/` holds Tabler's SVG files from the npm package `@tabler/icons` (MIT), copied unchanged
(a filled icon under its name with `-filled`, as Tabler's own components name it), `LICENSE.md` (what was copied, with
the package's own licence text) and `SOURCES.json`, which names for each file its path in the package, its SHA-256 and
the `data-icon` values it draws (or, starting `--`, the custom property it sets on the frame). The partial holds the
same bytes, percent-encoded as `data:` URIs so that neither the px scaling nor the minifying of `mockitdown.styles` can
touch them, one rule per file: the icon's own box becomes a mask over the text colour. `apple.logo` has no rule and
keeps the shared drawing: no brand's mark is copied. Another pack can draw the same icons by importing the partial
(R-PACK-018.C9). The package is fetched by hand into a scratch folder (never at run time, ADR-16.D4) and read as data:
nothing in it is executed.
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
FOLDER = SHARED / "packs" / "mantine" / "icons"
PARTIAL = SHARED / "packs" / "_partials" / "tabler-icons.css"
PACKAGE = {
    "work": "Tabler Icons",
    "package": "@tabler/icons",
    "version": "3.59.0",
    "url": "https://registry.npmjs.org/@tabler/icons/-/icons-3.59.0.tgz",
    "archiveSha256": "040d31c8f0ac051ac70973ce76e2c643b73aba5a19d94949ae8182a662c23164",
    "repository": "https://github.com/tabler/tabler-icons",
    "checked": "2026-12-15",
    "licence": "MIT",
}
#: The pack's prefix of its own glyphs in `data-icon`.
OWN = "mantine:"
#: In the stylesheet, where minifying drops comments and the space after a comma: hence neither here.
ATTRIBUTION = "Tabler Icons (c) 2020-2026 Pawel Kuna - unmodified - MIT License - https://tabler.io/license"
#: The name of a filled icon's file here and in `drawings()`: Tabler keeps it in a folder of its own.
FILLED = "-filled"

#: The core vocabulary's icons (shared/icons/icons.json) → the Tabler icon drawing each.
CORE = {
    "search": "search", "house": "home", "gear": "settings", "person": "user", "person.circle": "user-circle",
    "person.2": "users", "plus": "plus", "minus": "minus", "xmark": "x", "checkmark": "check",
    "chevron.right": "chevron-right", "chevron.left": "chevron-left", "chevron.up": "chevron-up",
    "chevron.down": "chevron-down", "chevron.up.down": "selector", "arrow.left": "arrow-left",
    "arrow.right": "arrow-right", "arrow.up": "arrow-up", "arrow.down": "arrow-down", "arrow.clockwise": "refresh",
    "arrow.up.arrow.down": "arrows-sort", "arrow.down.to.line": "download", "arrow.up.to.line": "upload",
    "arrowshape.turn.up.left": "arrow-back-up", "ellipsis": "dots", "ellipsis.vertical": "dots-vertical",
    "line.3.horizontal": "menu-2", "line.3.horizontal.decrease": "filter", "list.bullet": "list",
    "square.grid.2x2": "layout-grid", "square.grid.3x3": "grid-dots", "trash": "trash", "pencil": "pencil",
    "square.and.pencil": "edit", "square.and.arrow.up": "share", "bell": "bell", "envelope": "mail",
    "tray": "inbox", "paperplane": "send", "archivebox": "archive", "calendar": "calendar", "clock": "clock",
    "star": "star", "star.fill": "star-filled", "heart": "heart", "heart.fill": "heart-filled", "bookmark": "bookmark",
    "folder": "folder", "doc": "file-text", "doc.on.doc": "copy", "photo": "photo", "camera": "camera",
    "video": "video", "phone": "phone", "message": "message", "mappin": "map-pin", "map": "map", "lock": "lock",
    "lock.open": "lock-open", "key": "key", "shield": "shield", "globe": "world", "cart": "shopping-cart",
    "bag": "shopping-bag", "creditcard": "credit-card", "dollarsign": "currency-dollar", "building": "building",
    "briefcase": "briefcase", "cube": "cube", "truck": "truck", "airplane": "plane", "play": "player-play",
    "pause": "player-pause", "stop": "player-stop", "forward": "player-skip-forward", "backward": "player-skip-back",
    "mic": "microphone", "speaker": "volume", "music.note": "music", "wifi": "wifi", "battery": "battery-4",
    "cellularbars": "antenna-bars-5", "info.circle": "info-circle", "exclamationmark.triangle": "alert-triangle",
    "exclamationmark.circle": "alert-circle", "xmark.circle": "circle-x", "checkmark.circle": "circle-check",
    "plus.circle": "circle-plus", "minus.circle": "circle-minus", "questionmark.circle": "help-circle",
    "circle": "circle", "circle.fill": "circle-filled", "square": "square", "cloud": "cloud", "link": "link",
    "paperclip": "paperclip", "tag": "tag", "flag": "flag", "eye": "eye", "eye.slash": "eye-off",
    "chart.bar": "chart-bar", "chart.line": "chart-line", "chart.pie": "chart-pie", "gauge": "gauge", "bolt": "bolt",
    "sun": "sun", "moon": "moon", "lightbulb": "bulb", "printer": "printer", "sidebar.left": "layout-sidebar",
    "slider.horizontal.3": "adjustments-horizontal", "book": "book", "power": "power",
    "rectangle.portrait.and.arrow.right": "logout", "hand.thumbsup": "thumb-up", "sparkles": "sparkles",
    "number": "hash", "wrench": "tool", "app": "app-window", "questionmark": "question-mark", "switch.2": "toggle-left",
}
#: The pack's own glyphs (pack.json `glyphs`, drawn here): Tabler icons the core vocabulary has no name for, under
#: Tabler's names, which the pack's elements and examples name.
OWN_ICONS = (
    "activity", "anchor", "at", "bug", "building-store", "calendar-event", "calendar-stats", "category", "certificate",
    "circle-dot", "clipboard", "code", "color-picker", "cookie", "database", "device-desktop-analytics",
    "device-floppy", "device-laptop", "device-mobile", "discount-2", "external-link", "file-analytics", "file-code",
    "fingerprint", "git-branch", "git-merge", "git-pull-request", "grip-vertical", "language", "layout-dashboard",
    "layout-kanban", "leaf", "lifebuoy", "loader-2", "login", "notes", "package", "palette", "presentation-analytics",
    "quote", "receipt", "report-analytics", "rocket", "route", "sailboat", "speakerphone", "stack-2", "table", "target",
    "terminal-2", "ticket", "trending-down", "trending-up", "user-plus", "wallet",
)
#: Custom properties set on the frame for the pack's stylesheet to draw in pseudo-elements: the mark of a chosen
#: option, the chevrons of a number input and a stat's arrows.
VARS = {"check": "check", "chevron-up": "chevron-up", "chevron-down": "chevron-down", "arrow-up": "arrow-up-right",
        "arrow-down": "arrow-down-right", "selector": "selector"}


def drawings() -> dict[str, list[str]]:
    """File name → the `data-icon` values it draws, sorted by file name."""
    out: dict[str, list[str]] = {}
    for core, drawing in CORE.items():
        out.setdefault(drawing + ".svg", []).append(core)
    for own in OWN_ICONS:
        out.setdefault(own + ".svg", []).append(OWN + own)
    for var, drawing in VARS.items():
        out.setdefault(drawing + ".svg", []).append(f"--mkd-tabler-{var}")
    return dict(sorted(out.items()))


def import_package(package: Path, folder: Path = FOLDER) -> None:
    """Copy the files `drawings()` names from an unpacked tarball's `package/` folder and write SOURCES.json."""
    files = {}
    folder.mkdir(parents=True, exist_ok=True)
    for name, draws in drawings().items():
        stem = name.removesuffix(".svg")
        path = f"icons/filled/{stem.removesuffix(FILLED)}.svg" if stem.endswith(FILLED) else f"icons/outline/{name}"
        data = (package / path).read_bytes()
        shutil.copyfile(package / path, folder / name)
        files[name] = {"source": f"package/{path}", "sha256": hashlib.sha256(data).hexdigest(), "draws": draws}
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
        "/* Stylesheet partial: Tabler icons. Written by python/tools/gen_tabler_icons.py; do not edit.",
        f" * {ATTRIBUTION}.",
        f" * From {sources['package']} {sources['version']}; files, sources and licence: shared/packs/mantine/icons/.",
        " */",
        f'.mkd-scope .mkd-frame {{ --mkd-tabler-licence: "{ATTRIBUTION}"; }}',
        ".mkd-scope .mkd-icon {",
        "  background-color: var(--mkd-tabler-ink, transparent);",
        "  -webkit-mask: var(--mkd-tabler-svg, none) center / contain no-repeat;",
        "  mask: var(--mkd-tabler-svg, none) center / contain no-repeat;",
        "}",
        ".mkd-scope .mkd-icon > * { display: var(--mkd-tabler-drawn, inline); }",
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
            out.append(f'{selectors} {{ --mkd-tabler-drawn: none; --mkd-tabler-ink: currentColor; '
                       f'--mkd-tabler-svg: url("{data_uri(svg)}"); }}')
    out += [".mkd-scope .mkd-frame {", *variables, "}"]
    return "\n".join(out) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="only compare; exit 1 when out of date")
    ap.add_argument("--import", dest="package", type=Path, help="an unpacked @tabler/icons tarball's package/")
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
