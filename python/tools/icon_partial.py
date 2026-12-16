"""What the icon generators (`gen_*_icons.py`) share: the `data:` URI of a file, the check against SOURCES.json, the
partial's header and its rules, the copy of an unpacked package and the `--check` / `--import` / write command line
(A-TOOLS-1). A generator keeps only what is its own: PACKAGE, ATTRIBUTION, its name tables, the file naming of a
drawing and the selectors of its rules. Nothing here is executed from a package: its files are read as data.

A generator imports it as `from icon_partial import ...` after putting its own folder on `sys.path`, so that it runs
as `python tools/gen_x_icons.py` and loads by path alike.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Callable, Iterator
from urllib.parse import quote

SHARED = Path(__file__).resolve().parents[2] / "shared"
PARTIALS = SHARED / "packs" / "_partials"


@dataclass(frozen=True)
class Kit:
    """One icon set's names: `what` opens the partial's first line, `pack` is the folder of its files, `prefix` the
    custom properties' middle (`--mkd-<prefix>-svg`), `licence_var` the frame's licence property, `folder` the
    default place of its files and `frame_variables` whether the partial ends with the frame's custom properties."""

    script: str
    what: str
    pack: str
    prefix: str
    licence_var: str
    attribution: str
    folder: Path
    frame_variables: bool = True

    def flat_partial(self, folder: Path | None = None) -> str:
        return flat_partial(self, folder)


def data_uri(svg: bytes, fold_px: bool = False) -> str:
    """The file's bytes as a `data:` URI of characters CSS minifying leaves alone. `fold_px` also hides a length such
    as `32px` (a stroke-width) from the px scaling."""
    text = quote(svg, safe="/:=-_.~()' ")
    text = text.replace("  ", "%20%20")  # minifying folds runs of spaces
    return "data:image/svg+xml," + (text.replace("px", "p%78") if fold_px else text)


def flat_drawings(file_of: Callable[[str], str], core: dict[str, str], own_icons: tuple[str, ...], own: str,
                  variables: dict[str, str], var_prefix: str) -> dict[str, list[str]]:
    """File name → the `data-icon` values it draws, sorted by file name: the core icons, the pack's own glyphs and the
    custom properties set on the frame."""
    out: dict[str, list[str]] = {}
    for name, drawing in core.items():
        out.setdefault(file_of(drawing), []).append(name)
    for name in own_icons:
        out.setdefault(file_of(name), []).append(own + name)
    for var, drawing in variables.items():
        out.setdefault(file_of(drawing), []).append(f"{var_prefix}{var}")
    return dict(sorted(out.items()))


def import_package(package: Path, folder: Path, meta: dict, entries: dict[str, tuple[str, dict]]) -> None:
    """Copy each file of `entries` (name → its path in the unpacked tarball's `package/` folder, the rest of its
    SOURCES.json entry) into `folder`, drop the SVG files no longer named, and write SOURCES.json."""
    files = {}
    folder.mkdir(parents=True, exist_ok=True)
    for name, (relative, extra) in entries.items():
        data = (package / relative).read_bytes()
        shutil.copyfile(package / relative, folder / name)
        files[name] = {"source": f"package/{relative}", "sha256": hashlib.sha256(data).hexdigest(), **extra}
    for stale in {p.name for p in folder.glob("*.svg")} - set(files):
        (folder / stale).unlink()
    text = json.dumps({**meta, "files": files}, indent=2, ensure_ascii=False) + "\n"
    (folder / "SOURCES.json").write_text(text, encoding="utf-8")


def read_sources(folder: Path) -> tuple[dict, Iterator[tuple[str, dict, bytes]]]:
    """SOURCES.json and its files as (name, entry, bytes); ValueError when a file differs from the original."""
    sources = json.loads((folder / "SOURCES.json").read_text(encoding="utf-8"))

    def files() -> Iterator[tuple[str, dict, bytes]]:
        for name, entry in sources["files"].items():
            svg = (folder / name).read_bytes()
            if hashlib.sha256(svg).hexdigest() != entry["sha256"]:
                raise ValueError(f"{name}: not the original file (SHA-256 differs from SOURCES.json)")
            yield name, entry, svg

    return sources, files()


def header(kit: Kit, sources: dict, extra: tuple[str, ...] = ()) -> list[str]:
    """The partial's comment, the licence property and the mask every icon of the set draws through."""
    p = kit.prefix
    return [
        f"/* Stylesheet partial: {kit.what}. Written by python/tools/{kit.script}; do not edit.",
        f" * {kit.attribution}.",
        f" * From {sources['package']} {sources['version']}; files, sources and licence: shared/packs/{kit.pack}/icons/.",
        *extra,
        " */",
        f'.mkd-scope .mkd-frame {{ {kit.licence_var}: "{kit.attribution}"; }}',
        ".mkd-scope .mkd-icon {",
        f"  background-color: var(--mkd-{p}-ink, transparent);",
        f"  -webkit-mask: var(--mkd-{p}-svg, none) center / contain no-repeat;",
        f"  mask: var(--mkd-{p}-svg, none) center / contain no-repeat;",
        "}",
        f".mkd-scope .mkd-icon > * {{ display: var(--mkd-{p}-drawn, inline); }}",
    ]


def selector(icons: list[str]) -> str:
    return ", ".join(f'.mkd-scope .mkd-icon[data-icon="{icon}"]' for icon in icons)


def rule(kit: Kit, selectors: str, uri: str) -> str:
    """One icon's rule: it hides the shared drawing and masks the box with the file."""
    p = kit.prefix
    return (f'{selectors} {{ --mkd-{p}-drawn: none; --mkd-{p}-ink: currentColor; '
            f'--mkd-{p}-svg: url("{uri}"); }}')


def flat_partial(kit: Kit, folder: Path | None = None) -> str:
    """The partial of a set with one rule per file; a drawing starting `--` is a custom property of the frame (or
    none, when the set has `frame_variables` off)."""
    sources, files = read_sources(folder or kit.folder)
    out = header(kit, sources)
    variables = []
    for _, entry, svg in files:
        icons = [d for d in entry["draws"] if not d.startswith("--")]
        variables += [f'  {d}: url("{data_uri(svg)}");' for d in entry["draws"] if d.startswith("--")]
        if icons:
            out.append(rule(kit, selector(icons), data_uri(svg)))
    if kit.frame_variables:
        out += [".mkd-scope .mkd-frame {", *variables, "}"]
    return "\n".join(out) + "\n"


def run(description: str, partial_file: Path, partial: Callable[[], str],
        importer: Callable[[Path], None] | None = None, package_help: str = "") -> int:
    """The command line: write the partial, `--check` that it is current, `--import` an unpacked package first."""
    ap = argparse.ArgumentParser(description=description)
    ap.add_argument("--check", action="store_true", help="only compare; exit 1 when out of date")
    if importer:
        ap.add_argument("--import", dest="package", type=Path, help=package_help)
    args = ap.parse_args()
    try:
        if importer and args.package:
            importer(args.package)
        text = partial()
    except (OSError, ValueError) as e:
        print(f"error: {e}", file=sys.stderr)
        return 1
    if args.check:
        if not partial_file.is_file() or partial_file.read_text(encoding="utf-8") != text:
            print(f"out of date: {partial_file}")
            return 1
        return 0
    partial_file.write_text(text, encoding="utf-8")
    print(f"wrote {partial_file} ({len(text)} bytes)")
    return 0
