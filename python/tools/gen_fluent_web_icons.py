#!/usr/bin/env python3
"""Copy and draw the `fluent-web` pack's Fluent System Icons (R-PACK-042.C5, ADR-26.D1, SRC-31#licences).

    python tools/gen_fluent_web_icons.py                        # write shared/packs/_partials/fluent-web-icons.css
    python tools/gen_fluent_web_icons.py --check                # exit 1 when it is out of date or a file has changed
    python tools/gen_fluent_web_icons.py --import <package>     # copy the files it names from an unpacked
                                                                # @fluentui/svg-icons tarball and write SOURCES.json

`shared/packs/fluent-web/icons/` holds Microsoft's SVG files from the npm package `@fluentui/svg-icons` (MIT), copied
unchanged, `LICENSE.md` (the licence text) and `SOURCES.json`, which names for each file its path in the package, its
SHA-256 and the `data-icon` values it draws (or, starting `--`, the custom property it sets on the frame). The partial holds the same bytes, percent-encoded as `data:` URIs so that
neither the px scaling nor the minifying of `mockitdown.styles` can touch them, one rule per file: the icon's own box
becomes a mask over the text colour. A core icon the set has no counterpart for (`apple.logo`) has no rule and keeps
the shared drawing. The package is fetched by hand into a scratch folder (never at run time, ADR-16.D4) and read as
data: nothing in it is executed.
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
FOLDER = SHARED / "packs" / "fluent-web" / "icons"
PARTIAL = SHARED / "packs" / "_partials" / "fluent-web-icons.css"
PACKAGE = {
    "work": "Fluent System Icons",
    "package": "@fluentui/svg-icons",
    "version": "1.1.348",
    "url": "https://registry.npmjs.org/@fluentui/svg-icons/-/svg-icons-1.1.348.tgz",
    "archiveSha256": "480f00b88a01e901091be5fe3dfa2aeece46d3ad31da68414327a7e6161b0183",
    "repository": "https://github.com/microsoft/fluentui-system-icons",
    "checked": "2026-12-14",
    "licence": "MIT",
}
#: The pack's prefix of its own glyphs in `data-icon`.
OWN = "fluent-web:"
#: In the stylesheet, where minifying drops comments and the space after a comma: hence neither here.
ATTRIBUTION = ("Fluent System Icons (c) Microsoft Corporation - unmodified - MIT License - "
               "https://github.com/microsoft/fluentui-system-icons")

#: The core vocabulary's icons (shared/icons/icons.json) → the Fluent icon drawing each, 20-point regular unless
#: marked filled. `apple.logo` has no counterpart and keeps the shared drawing.
CORE = {
    "search": "search", "house": "home", "gear": "settings", "person": "person", "person.circle": "person_circle",
    "person.2": "people", "plus": "add", "minus": "subtract", "xmark": "dismiss", "checkmark": "checkmark",
    "chevron.right": "chevron_right", "chevron.left": "chevron_left", "chevron.up": "chevron_up",
    "chevron.down": "chevron_down", "chevron.up.down": "chevron_up_down", "arrow.left": "arrow_left",
    "arrow.right": "arrow_right", "arrow.up": "arrow_up", "arrow.down": "arrow_down",
    "arrow.clockwise": "arrow_clockwise", "arrow.up.arrow.down": "arrow_sort", "arrow.down.to.line": "arrow_download",
    "arrow.up.to.line": "arrow_upload", "arrowshape.turn.up.left": "arrow_reply", "ellipsis": "more_horizontal",
    "ellipsis.vertical": "more_vertical", "line.3.horizontal": "line_horizontal_3",
    "line.3.horizontal.decrease": "filter", "list.bullet": "text_bullet_list_ltr", "square.grid.2x2": "grid",
    "square.grid.3x3": "grid_dots", "trash": "delete", "pencil": "edit", "square.and.pencil": "compose",
    "square.and.arrow.up": "share", "bell": "alert", "envelope": "mail", "tray": "mail_inbox", "paperplane": "send",
    "archivebox": "archive", "calendar": "calendar_ltr", "clock": "clock", "star": "star", "star.fill": "star:filled",
    "heart": "heart", "heart.fill": "heart:filled", "bookmark": "bookmark", "folder": "folder", "doc": "document",
    "doc.on.doc": "copy", "photo": "image", "camera": "camera", "video": "video", "phone": "call", "message": "chat",
    "mappin": "location", "map": "map", "lock": "lock_closed", "lock.open": "lock_open", "key": "key",
    "shield": "shield", "globe": "globe", "cart": "cart", "bag": "shopping_bag", "creditcard": "payment",
    "dollarsign": "money", "building": "building", "briefcase": "briefcase", "cube": "cube", "truck": "vehicle_truck",
    "airplane": "airplane", "play": "play", "pause": "pause", "stop": "stop", "forward": "next",
    "backward": "previous", "mic": "mic", "speaker": "speaker_2", "music.note": "music_note_2", "wifi": "wifi_1",
    "battery": "battery_10", "cellularbars": "cellular_data_1", "info.circle": "info",
    "exclamationmark.triangle": "warning", "exclamationmark.circle": "error_circle", "xmark.circle": "dismiss_circle",
    "checkmark.circle": "checkmark_circle", "plus.circle": "add_circle", "minus.circle": "subtract_circle",
    "questionmark.circle": "question_circle", "circle": "circle", "circle.fill": "circle:filled", "square": "square",
    "cloud": "cloud", "link": "link", "paperclip": "attach", "tag": "tag", "flag": "flag", "eye": "eye",
    "eye.slash": "eye_off", "chart.bar": "data_bar_vertical", "chart.line": "data_line", "chart.pie": "data_pie",
    "gauge": "gauge", "bolt": "flash", "sun": "weather_sunny", "moon": "weather_moon", "lightbulb": "lightbulb",
    "printer": "print", "sidebar.left": "panel_left", "slider.horizontal.3": "options", "book": "book",
    "power": "power", "rectangle.portrait.and.arrow.right": "sign_out", "hand.thumbsup": "thumb_like",
    "sparkles": "sparkle", "number": "number_symbol", "wrench": "wrench", "app": "app_generic",
    "questionmark": "question", "switch.2": "toggle_left",
}
#: The pack's own glyphs (pack.json `glyphs`, drawn here): Fluent icons the core vocabulary has no name for, which
#: the pack's elements and examples name, regular and, with `_filled`, filled (a Teams rail item's selected form).
OWN_ICONS = (
    "people_team", "people_team_filled", "chat_filled", "alert_filled", "calendar_ltr_filled", "call_filled",
    "apps", "apps_filled", "cloud_filled", "people_add", "save", "arrow_undo", "arrow_redo", "clipboard_paste",
    "text_bold", "text_italic", "text_underline", "text_align_left", "text_align_center", "comment", "open",
    "table", "board", "pin", "document_add", "window_new", "panel_right", "vehicle_ship", "arrow_export",
)

#: Custom properties set on the frame for the pack's stylesheet to draw in pseudo-elements: the Teams title bar's
#: arrows, search and more, a chevron, and the PresenceBadge's six states (Fluent draws presence with these icons).
VARS = {
    "search": "search", "arrow-left": "arrow_left", "arrow-right": "arrow_right", "more": "more_horizontal",
    "chevron-down": "chevron_down", "chevron-right": "chevron_right", "dismiss": "dismiss",
    "presence-available": "presence_available:filled", "presence-busy": "presence_busy:filled",
    "presence-away": "presence_away:filled", "presence-dnd": "presence_dnd:filled",
    "presence-offline": "presence_offline", "presence-oof": "presence_oof",
}


def file_of(drawing: str) -> str:
    """The package's file name of a drawing: `chat` → chat_20_regular.svg, `star:filled` and `chat_filled` → the
    filled one."""
    name, _, style = drawing.partition(":")
    if name.endswith("_filled"):
        name, style = name[: -len("_filled")], "filled"
    return f"{name}_20_{style or 'regular'}.svg"


def drawings() -> dict[str, list[str]]:
    """File name → the `data-icon` values it draws, sorted by file name."""
    out: dict[str, list[str]] = {}
    for core, drawing in CORE.items():
        out.setdefault(file_of(drawing), []).append(core)
    for own in OWN_ICONS:
        out.setdefault(file_of(own), []).append(OWN + own)
    for var, drawing in VARS.items():
        out.setdefault(file_of(drawing), []).append(f"--mkd-fluent-{var}")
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
        "/* Stylesheet partial: the icons of the fluent-web pack. Written by python/tools/gen_fluent_web_icons.py; "
        "do not edit.",
        f" * {ATTRIBUTION}.",
        f" * From {sources['package']} {sources['version']}; files, sources and licence: shared/packs/fluent-web/icons/.",
        " */",
        f'.mkd-scope .mkd-frame {{ --mkd-fluent-icons-licence: "{ATTRIBUTION}"; }}',
        ".mkd-scope .mkd-icon {",
        "  background-color: var(--mkd-fluent-ink, transparent);",
        "  -webkit-mask: var(--mkd-fluent-svg, none) center / contain no-repeat;",
        "  mask: var(--mkd-fluent-svg, none) center / contain no-repeat;",
        "}",
        ".mkd-scope .mkd-icon > * { display: var(--mkd-fluent-drawn, inline); }",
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
            out.append(f'{selectors} {{ --mkd-fluent-drawn: none; --mkd-fluent-ink: currentColor; '
                       f'--mkd-fluent-svg: url("{data_uri(svg)}"); }}')
    out += [".mkd-scope .mkd-frame {", *variables, "}"]
    return "\n".join(out) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="only compare; exit 1 when out of date")
    ap.add_argument("--import", dest="package", type=Path, help="an unpacked @fluentui/svg-icons tarball's package/")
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
