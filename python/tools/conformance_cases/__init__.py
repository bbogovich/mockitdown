"""The conformance corpus's case definitions by topic (R-REPO-004), rendered by `tools/gen_conformance.py`.

The importer puts the package's `src/` on the path first. A new case goes into its area's function; a new
area also into :func:`build_cases`, whose order is the order of `index.json`.
"""

from __future__ import annotations

from .components import COMPONENTS
from .frames import appearance_cases, chrome_cases, device_cases, option_cases
from .language import diag_cases, edit_cases, eval_cases, import_cases, lang_cases, template_cases
from .model import OPTION_KEYS, Case
from .packs import detail_cases, mac_cases, pack_cases, role_cases, screen_cases, themed_cases, watch_cases
from .views import annotate_cases, chart_cases, control_cases, image_cases, overlay_cases, period_cases, \
    present_cases, shape_cases

__all__ = ["COMPONENTS", "OPTION_KEYS", "Case", "build_cases"]


def build_cases() -> list[Case]:
    """Every case, in the order of `index.json`."""
    cases = (role_cases() + pack_cases() + mac_cases() + detail_cases() + watch_cases() + screen_cases()
             + themed_cases() + appearance_cases()
             + device_cases() + chrome_cases() + option_cases() + import_cases() + annotate_cases() + overlay_cases() + chart_cases()
             + shape_cases() + control_cases() + present_cases() + image_cases() + period_cases() + lang_cases()
             + eval_cases() + template_cases() + edit_cases() + diag_cases())
    names = [c.name for c in cases]
    dupes = {n for n in names if names.count(n) > 1}
    if dupes:
        raise SystemExit(f"duplicate case names: {sorted(dupes)}")
    for c in cases:
        bad = set(c.options) - set(OPTION_KEYS)
        if bad:
            raise SystemExit(f"{c.name}: unknown option keys {sorted(bad)}")
    return cases
