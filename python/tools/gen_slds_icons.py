#!/usr/bin/env python3
"""Write the stylesheet partial that draws the `slds` pack's icons (R-PACK-034.C7, ADR-26.D2).

    python tools/gen_slds_icons.py            # write shared/packs/_partials/slds-icons.css
    python tools/gen_slds_icons.py --check    # exit 1 when it is out of date or an icon file has changed

`shared/packs/slds/icons/` holds Salesforce's SVG files, copied byte for byte (CC BY-ND 4.0: never edit one), and
`SOURCES.json`, which names for each its path in the published package, its SHA-256 and the `data-icon` values it
draws. The partial holds the same bytes, percent-encoded as `data:` URIs so that neither the px scaling nor the
minifying of `mockitdown.styles` can touch them, one rule per file: the icon's own box becomes a mask over the text
colour. An icon without an SLDS counterpart has no rule and keeps the shared drawing.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import sys
from pathlib import Path
from urllib.parse import quote

SHARED = Path(__file__).resolve().parents[2] / "shared"
ICONS = SHARED / "packs" / "slds" / "icons"
PARTIAL = SHARED / "packs" / "_partials" / "slds-icons.css"
#: In the stylesheet, where minifying drops comments and the space after a comma: hence neither here.
ATTRIBUTION = ("Salesforce Lightning Design System icons (c) Salesforce Inc. - unmodified - CC BY-ND 4.0 - "
               "https://creativecommons.org/licenses/by-nd/4.0/")


def data_uri(svg: bytes) -> str:
    """The file's bytes as a `data:` URI of characters CSS minifying leaves alone."""
    text = quote(svg, safe="/:=-_.~()' ")
    return "data:image/svg+xml," + text.replace("  ", "%20%20")  # minifying folds runs of spaces


def partial(icons: Path = ICONS) -> str:
    """The partial's text; ValueError when a file differs from the original SOURCES.json records."""
    sources = json.loads((icons / "SOURCES.json").read_text(encoding="utf-8"))
    out = [
        "/* Stylesheet partial: the icons of the slds pack. Written by python/tools/gen_slds_icons.py; do not edit.",
        f" * {ATTRIBUTION}.",
        f" * From {sources['package']} {sources['version']}; files, sources and licence: shared/packs/slds/icons/.",
        " */",
        f'.mkd-scope .mkd-frame {{ --mkd-slds-icons-licence: "{ATTRIBUTION}"; }}',
        ".mkd-scope .mkd-icon {",
        "  background-color: var(--mkd-slds-ink, transparent);",
        "  -webkit-mask: var(--mkd-slds-svg, none) center / contain no-repeat;",
        "  mask: var(--mkd-slds-svg, none) center / contain no-repeat;",
        "}",
        ".mkd-scope .mkd-icon > * { display: var(--mkd-slds-drawn, inline); }",
    ]
    for name, entry in sources["files"].items():
        svg = (icons / name).read_bytes()
        if hashlib.sha256(svg).hexdigest() != entry["sha256"]:
            raise ValueError(f"{name}: not the original file (SHA-256 differs from SOURCES.json)")
        selectors = ", ".join(f'.mkd-scope .mkd-icon[data-icon="{icon}"]' for icon in entry["draws"])
        out.append(f'{selectors} {{ --mkd-slds-drawn: none; --mkd-slds-ink: currentColor; '
                   f'--mkd-slds-svg: url("{data_uri(svg)}"); }}')
    return "\n".join(out) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="only compare; exit 1 when out of date")
    args = ap.parse_args()
    try:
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
