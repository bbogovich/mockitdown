"""The swiftui pack's stylesheet as its rules read in one piece: `shared/packs/swiftui/pack.css` with each of the
pack's own partials (`_partials/swiftui-*.css`, R-PACK-018) in place of its include line and the partials' placeholder
scope `.mkd-scope` written as `.mkd-pack-swiftui`. The includes of the partials other packs share stay as they are.
The name keeps test discovery from collecting it.
"""

import re

from tests.helpers import ROOT

PACKS = ROOT.parent / "shared" / "packs"
_OWN = re.compile(r'^@import "\.\./_partials/(swiftui-[a-z-]+)\.css";[ \t]*\n?', re.M)


def swiftui_css() -> str:
    css = (PACKS / "swiftui" / "pack.css").read_text(encoding="utf-8")

    def partial(m: re.Match) -> str:
        text = (PACKS / "_partials" / f"{m.group(1)}.css").read_text(encoding="utf-8")
        return text.replace(".mkd-scope", ".mkd-pack-swiftui")

    return _OWN.sub(partial, css)
