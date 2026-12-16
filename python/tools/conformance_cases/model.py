"""What a conformance case is, and what the modules defining cases share (R-REPO-004)."""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path

#: The Python package's folder (`python/`).
ROOT = Path(__file__).resolve().parents[2]
SHARED = ROOT.parent / "shared"
CONF = SHARED / "conformance"
REFERENCE = SHARED / "reference"

#: The render options a case may set, with their JSON types (Python RenderOptions field names).
OPTION_KEYS: dict[str, type] = {
    "pack": str, "default_pack": str, "device": str, "default_device": str, "appearance": str,
    "default_appearance": str, "width": int, "height": int, "chrome": str, "title": str, "id": str,
    "caption": bool, "elements": bool, "source": bool, "window": str, "url": str, "show_warnings": bool,
    "windowed": bool, "menubar": (bool, str), "app": str, "platform": str, "edit": bool, "libraries": dict,
}

#: A 1×1-ish inline SVG, used wherever a case needs an image without a file.
SVG_URI = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0"
           "IDMiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjMiIGZpbGw9IiM4OGIiLz48L3N2Zz4=")


@dataclass
class Case:
    name: str
    about: str
    body: str
    options: dict = field(default_factory=dict)
    #: The renderer must report at least one diagnostic (diag-* cases); otherwise none.
    diagnostics: bool = False

    @property
    def area(self) -> str:
        return self.name.split("-", 1)[0]

    @property
    def source(self) -> str:
        return f"// {self.about}\n{self.body.strip()}\n"


def reference(pack_id: str) -> dict:
    """A pack's reference data, `shared/reference/<pack>.json`."""
    return json.loads((REFERENCE / f"{pack_id}.json").read_text(encoding="utf-8"))
