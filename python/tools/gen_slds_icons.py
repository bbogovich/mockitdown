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

import sys
from pathlib import Path

SHARED = Path(__file__).resolve().parents[2] / "shared"
ICONS = SHARED / "packs" / "slds" / "icons"
PARTIAL = SHARED / "packs" / "_partials" / "slds-icons.css"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from icon_partial import Kit, run  # noqa: E402

#: In the stylesheet, where minifying drops comments and the space after a comma: hence neither here.
ATTRIBUTION = ("Salesforce Lightning Design System icons (c) Salesforce Inc. - unmodified - CC BY-ND 4.0 - "
               "https://creativecommons.org/licenses/by-nd/4.0/")


KIT = Kit("gen_slds_icons.py", "the icons of the slds pack", "slds", "slds", "--mkd-slds-icons-licence", ATTRIBUTION, ICONS, frame_variables=False)


partial = KIT.flat_partial  # the text of the partial; ValueError on a changed file


def main() -> int:
    return run(__doc__.splitlines()[0], PARTIAL, partial)


if __name__ == "__main__":
    sys.exit(main())
