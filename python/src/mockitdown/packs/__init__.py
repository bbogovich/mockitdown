"""Design packs: the element vocabulary, tokens, chrome and stylesheet of one UI framework.

A pack is a directory holding ``pack.json`` (data) and ``pack.css`` (styles). Packs inherit:
every built-in pack ``extends`` ``base``, which defines the portable core vocabulary (stacks,
text, images, buttons …) and the structural CSS of every render role. A pack adds its native
element names, maps them onto roles with default attributes, and restyles the roles.

``pack.json`` keys::

    id, name            identifier used in fences (pack="fluent") and its display name
    framework, version  what it imitates, e.g. "Fluent 2 · WinUI 3", "Windows App SDK 1.8"
    extends             parent pack id (default "base"; base itself has none)
    modules             names accepted by `import <Module>` to select the pack
    device              default device form: phone | tablet | desktop
    platforms           the platforms the pack is presented once for, in order, the first the default (R-PACK-047.C1):
                        id → {"name", "group" (the title of the group it is listed in), "devices" (forms of the pack,
                        the platform's default first), "omits" (inherited elements it leaves out),
                        "sharedExamples" (false: the pack gallery does not offer the shared examples there,
                        R-PACK-048.C6), "version" (what is imitated there; absent: the pack's),
                        "samples" (element, own or inherited → its sample there, before the element's own,
                        R-PACK-048.C5)}. A child pack
                        does not inherit them. They decide what is presented, never how or whether an element renders
    chrome              device form → chrome kind (ios, ipados, macos, windows, android, browser, none)
    hidden              true for packs left out of listings (they still work when named)
    tokens              {"light": {name: value}, "dark": {name: value}} → --mkd-<name> CSS properties
    elements            Name → {role, params, defaults, variants, doc, attrs, sample, platforms, variantPlatforms};
                        ``platforms`` lists the platforms the element is available on (absent: all) and
                        ``variantPlatforms`` maps a variant to those it is (R-PACK-047.C2)
    modifiers           modifier name → {"attr": attribute it sets, "value": optional fixed value}
    fonts               font style aliases → canonical font style (e.g. "h4": "title2")
    sizes               device form → [width, height] in CSS points; a form not among the default sizes is
                        one of the pack's own (R-DEV-001.C2), offered only for this pack (R-DEV-011.C11); null
                        drops a form the parent offers as its own
    darkForms           device forms drawn with the dark tokens in either appearance (a watch's display is
                        black, R-DEV-011.C5)
    formVariants        device form → {element name → {variant → variant drawn at that form}}: how an element
                        takes its platform's form there (a SwiftUI Picker is a wheel on the watch, R-DEV-011.C5)
    variantNames        element name → {variant as written → variant drawn}: the framework's own names of styles the
                        parent pack draws under other names (UIKit's .actionSheet is SwiftUI's action-sheet)
    idioms              idiom → the device form it is drawn as, inside the device's frame, size and chrome: a screen
                        is drawn in the idiom its root view names (attribute ``idiom``, set by a pack modifier),
                        else in ``idiom`` (Mac Catalyst: {"mac": "desktop", "pad": "tablet"}, R-PACK-041.C2); null
                        draws the idiom at the device's own form (Ionic's modes: {"ios": null, "md": null}, R-PACK-043.C2)
    idiom               the default idiom, one of ``idioms``
    formIdioms          device form → the idiom a screen at that form is drawn in unless its root view names another
                        (Ionic: {"phone-android": "md", "desktop": "md"}, R-PACK-043.C2); other forms take ``idiom``
    windowToolbar       an element name: with it, the macOS title bar is unified with the root's toolbar row only
                        when the screen's first view is that element, which the title bar consumes; without it the
                        navigation bar stays inside the window (Mac Catalyst's NSToolbar, R-PACK-041.C5)
    icons               icon name → built-in glyph name (pack-specific meaning of a name)
    glyphs              the pack's own icons: name → SVG markup drawn in a 16 × 16 box, filled with the
                        current colour (R-PACK-031.C2)
    period              an operating-system pack's period rules (R-PACK-031.C1, ADR-25): ``palette`` (a list
                        of ``#rrggbb``, {"light": [...], "dark": [...]} or "truecolor"), ``icons`` (core icon
                        name → own glyph name), ``iconFallback`` (an own glyph name or "text") and
                        ``imagery`` ("dither-1bit", "dither-palette", "placeholder" or "photo")
    attrs               argument label → attribute name it stands for (e.g. "placeholderText": "placeholder")
    trademarks          the trademark notice of a pack that draws real logos or icons, naming each mark and its
                        owner (R-PACK-008.C11, ADR-16.D3); the parent's when the pack declares none

Site-defined packs are loaded from extra directories (``pack_paths``) with the same layout.
"""

from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

from ..diagnostics import MockitdownError

BUILTIN_DIR = Path(__file__).resolve().parent


@dataclass(frozen=True)
class ElementDef:
    name: str
    role: str
    #: Names given, in order, to positional arguments.
    params: tuple[str, ...] = ()
    #: Attribute values applied before the call's own arguments.
    defaults: tuple[tuple[str, object], ...] = ()
    #: Documented values of the ``variant`` attribute (empty: not validated).
    variants: tuple[str, ...] = ()
    doc: str = ""
    #: Argument label → attribute name for this element only (e.g. SAP `type:` → `variant`).
    attrs: tuple[tuple[str, str], ...] = ()
    #: mockitdown source of one call showing the element doing its job, for the reference gallery (R-PACK-013).
    sample: str = ""
    #: Names its ``types`` (R-PACK-017.C3, M-PACK-2.F8) gives a type: labels it understands besides its role's.
    typed: frozenset[str] = frozenset()
    #: The platforms of the pack that declares it the element is available on (R-PACK-047.C2); empty: all.
    platforms: tuple[str, ...] = ()
    #: Variant → the platforms it is available on, for the variants that are not on all the element is.
    variant_platforms: tuple[tuple[str, tuple[str, ...]], ...] = ()

    @property
    def default_attrs(self) -> dict[str, object]:
        return dict(self.defaults)


@dataclass(frozen=True)
class Platform:
    """One platform a pack is presented for (R-PACK-047.C1)."""

    id: str
    name: str
    #: The title of the group it is listed in.
    group: str = ""
    #: Device forms of the pack, the platform's default first.
    devices: tuple[str, ...] = ()
    #: Inherited elements it leaves out (R-PACK-047.C2).
    omits: tuple[str, ...] = ()
    #: Whether the pack gallery offers the shared examples on it (R-PACK-048.C6).
    shared_examples: bool = True
    #: What the pack imitates on it, e.g. "macOS 26 SDK"; empty: the pack's own version.
    version: str = ""
    #: The samples of the elements, own and inherited, that need one of this platform's own (R-PACK-048.C5).
    samples: dict[str, str] = field(default_factory=dict)

    @property
    def device(self) -> str | None:
        return self.devices[0] if self.devices else None


@dataclass
class Pack:
    id: str
    name: str
    framework: str = ""
    version: str = ""
    parent: Pack | None = None
    modules: tuple[str, ...] = ()
    device: str = "desktop"
    chrome: dict[str, str] = field(default_factory=dict)
    tokens: dict[str, dict[str, str]] = field(default_factory=lambda: {"light": {}, "dark": {}})
    elements: dict[str, ElementDef] = field(default_factory=dict)
    modifiers: dict[str, dict] = field(default_factory=dict)
    fonts: dict[str, str] = field(default_factory=dict)
    #: Device form → (width, height) overriding the default sizes.
    sizes: dict[str, tuple[int, int]] = field(default_factory=dict)
    #: Device forms drawn with the dark tokens in either appearance (R-DEV-011.C5).
    dark_forms: tuple[str, ...] = ()
    #: Device form → element name → variant → the variant drawn at that form (R-DEV-011.C5).
    form_variants: dict[str, dict[str, dict[str, str]]] = field(default_factory=dict)
    #: Element name → variant as written → variant drawn (R-PACK-041.C4).
    variant_names: dict[str, dict[str, str]] = field(default_factory=dict)
    #: Idiom → the device form a screen in that idiom is drawn as (R-PACK-041.C2).
    idioms: dict[str, str] = field(default_factory=dict)
    #: The idiom a screen is drawn in unless its root view names another; "" for a pack without idioms.
    idiom: str = ""
    #: Device form → the idiom drawn at that form unless the root view names another (R-PACK-043.C2).
    form_idioms: dict[str, str] = field(default_factory=dict)
    #: The element that, first in a screen, gives the window a unified toolbar (R-PACK-041.C5); "" for none.
    window_toolbar: str = ""
    #: Icon name → built-in glyph name, consulted before the global aliases.
    icons: dict[str, str] = field(default_factory=dict)
    #: Argument label → canonical attribute name, applied to every element's labelled arguments.
    attrs: dict[str, str] = field(default_factory=dict)
    #: The pack's own icons (name → SVG markup in a 16 × 16 box), its ancestors' included.
    glyphs: dict[str, str] = field(default_factory=dict)
    #: The period rules (R-PACK-031.C1), the pack's own or its parent's; None for a pack without them.
    period: dict | None = None
    #: The trademark notice (R-PACK-008.C11), the pack's own or its parent's; "" for a pack without one.
    trademarks: str = ""
    directory: Path | None = None
    #: Hidden packs (easter eggs) work everywhere but are left out of listings.
    hidden: bool = False
    #: Element names defined by this pack itself (not inherited), for documentation.
    own_elements: tuple[str, ...] = ()
    #: The platforms the pack is presented for, the default first (R-PACK-047.C1); never its parent's.
    platforms: tuple[Platform, ...] = ()

    def platform(self, platform_id: str) -> Platform | None:
        return next((p for p in self.platforms if p.id == platform_id), None)

    def availability(self, element: str, variant: str | None = None) -> tuple[str, ...]:
        """The platforms an element, or a variant of it, is presented on, in the pack's order (R-PACK-047.C2); ()
        for a pack without platforms. Nothing in rendering reads it (C3)."""
        e = self.elements.get(element)
        if e is None:
            return ()
        own = element in self.own_elements
        named = e.platforms if own else ()
        styles = dict(e.variant_platforms).get(variant or "", ()) if own else ()
        return tuple(p.id for p in self.platforms if (not named or p.id in named) and element not in p.omits
                     and (not styles or p.id in styles))

    def element(self, name: str) -> ElementDef | None:
        return self.elements.get(name)

    def lineage(self) -> list[Pack]:
        """This pack and its ancestors, root first."""
        chain: list[Pack] = []
        p: Pack | None = self
        while p is not None:
            chain.append(p)
            p = p.parent
        return list(reversed(chain))

    def css_text(self) -> str:
        """This pack's own stylesheet (not its ancestors')."""
        if self.directory is None:
            return ""
        f = self.directory / "pack.css"
        return f.read_text(encoding="utf-8") if f.exists() else ""

    def chrome_for(self, device: str) -> str:
        return self.chrome.get(device, "none")

    def forms(self) -> list[str]:
        """The device forms this pack offers, ``fit`` aside: the default sizes, then the pack's own forms in
        the order its ``sizes`` names them (R-DEV-011.C11)."""
        from ..options import DEVICES
        return [*DEVICES, *(k for k in self.sizes if k not in DEVICES)]

    def form_variant(self, device: str, element: str, variant: str) -> str:
        """The variant an element is drawn in at a device form: its own, unless the pack's ``formVariants``
        maps it for that form (R-DEV-011.C5)."""
        return self.form_variants.get(device, {}).get(element, {}).get(variant, variant)

    def font(self, name: str) -> str:
        for p in reversed(self.lineage()):
            if name in p.fonts:
                return p.fonts[name]
        return name


def _element(name: str, raw: dict, where: str) -> ElementDef:
    if "role" not in raw:
        raise MockitdownError(f"{where}: element {name!r} has no 'role'")
    return ElementDef(
        name=name,
        role=raw["role"],
        params=tuple(raw.get("params", ())),
        defaults=tuple(sorted(raw.get("defaults", {}).items())),
        variants=tuple(raw.get("variants", ())),
        doc=raw.get("doc", ""),
        attrs=tuple(sorted(raw.get("attrs", {}).items())),
        sample=raw.get("sample", ""),
        typed=frozenset(raw["types"]) if isinstance(raw.get("types"), dict) else frozenset(),
        platforms=tuple(str(p) for p in raw.get("platforms", ())),
        variant_platforms=tuple((str(v), tuple(str(p) for p in ps)) for v, ps in raw.get("variantPlatforms", {}).items()),
    )


def _platform(pid: str, raw: dict) -> Platform:
    return Platform(id=pid, name=str(raw.get("name", pid)), group=str(raw.get("group", "")),
                    devices=tuple(str(d) for d in raw.get("devices", ())),
                    omits=tuple(str(n) for n in raw.get("omits", ())),
                    shared_examples=raw.get("sharedExamples", True) is not False,
                    version=str(raw.get("version", "")),
                    samples={str(n): str(s) for n, s in raw.get("samples", {}).items()})


def _refuse_import(pack_id: str, css_file: Path) -> None:
    """A site pack's stylesheet may not include partials: the built-in packs' `@import` lines are
    resolved when the package is built, a site pack's never are (R-PACK-018.C8)."""
    if css_file.is_file() and "@import" in re.sub(r"/\*.*?(\*/|$)", "", css_file.read_text(encoding="utf-8"), flags=re.S):
        raise MockitdownError(f"pack {pack_id!r}: @import is resolved only in built-in packs")


class PackRegistry:
    """Finds and loads packs from the built-in directory and any extra directories."""

    def __init__(self, extra_dirs: tuple[str | Path, ...] = ()) -> None:
        self.dirs = [Path(d) for d in extra_dirs] + [BUILTIN_DIR]
        self._cache: dict[str, Pack] = {}
        self._module_index: dict[str, str] | None = None

    def _find_dir(self, pack_id: str) -> Path | None:
        for d in self.dirs:
            cand = d / pack_id
            if (cand / "pack.json").is_file():
                return cand
        return None

    def ids(self) -> list[str]:
        seen: list[str] = []
        for d in self.dirs:
            if d.is_dir():
                for sub in sorted(d.iterdir()):
                    if (sub / "pack.json").is_file() and sub.name not in seen:
                        seen.append(sub.name)
        return seen

    def get(self, pack_id: str) -> Pack:
        if pack_id in self._cache:
            return self._cache[pack_id]
        d = self._find_dir(pack_id)
        if d is None:
            raise MockitdownError(f"unknown pack {pack_id!r}; known packs: {', '.join(self.ids())}")
        where = str(d / "pack.json")
        if d.parent.resolve() != BUILTIN_DIR:
            _refuse_import(pack_id, d / "pack.css")
        try:
            raw = json.loads((d / "pack.json").read_text(encoding="utf-8"))
        except ValueError as e:
            raise MockitdownError(f"{where}: invalid JSON: {e}") from None
        parent_id = raw.get("extends", None if pack_id == "base" else "base")
        if parent_id == pack_id:
            raise MockitdownError(f"{where}: a pack cannot extend itself")
        parent = self.get(parent_id) if parent_id else None
        own = {n: _element(n, e, where) for n, e in raw.get("elements", {}).items()}
        tokens = {"light": {}, "dark": {}}
        if parent:
            tokens = {k: dict(v) for k, v in parent.tokens.items()}
        for mode in ("light", "dark"):
            tokens[mode].update(raw.get("tokens", {}).get(mode, {}))
        pack = Pack(
            id=raw.get("id", pack_id),
            name=raw.get("name", pack_id),
            framework=raw.get("framework", ""),
            version=raw.get("version", ""),
            parent=parent,
            modules=tuple(raw.get("modules", ())),
            device=raw.get("device", parent.device if parent else "desktop"),
            chrome={**(parent.chrome if parent else {}), **raw.get("chrome", {})},
            tokens=tokens,
            elements={**(parent.elements if parent else {}), **own},
            modifiers={**(parent.modifiers if parent else {}), **raw.get("modifiers", {})},
            fonts=raw.get("fonts", {}),
            sizes={k: v for k, v in {**(parent.sizes if parent else {}),
                   **{k: (int(v[0]), int(v[1])) if v is not None else None
                      for k, v in raw.get("sizes", {}).items()}}.items() if v is not None},
            dark_forms=tuple(str(f) for f in raw["darkForms"]) if isinstance(raw.get("darkForms"), list)
            else (parent.dark_forms if parent else ()),
            form_variants={**(parent.form_variants if parent else {}),
                           **{str(f): {str(e): {str(a): str(b) for a, b in m.items()} for e, m in els.items()}
                              for f, els in raw.get("formVariants", {}).items()}},
            variant_names={**(parent.variant_names if parent else {}),
                           **{str(e): {str(a): str(b) for a, b in m.items()}
                              for e, m in raw.get("variantNames", {}).items()}},
            idioms={**(parent.idioms if parent else {}),
                    **{str(k): "" if v is None else str(v) for k, v in raw.get("idioms", {}).items()}},
            idiom=str(raw.get("idiom") or (parent.idiom if parent else "")),
            form_idioms={**(parent.form_idioms if parent else {}),
                         **{str(k): str(v) for k, v in raw.get("formIdioms", {}).items()}},
            window_toolbar=str(raw.get("windowToolbar") or (parent.window_toolbar if parent else "")),
            icons={**(parent.icons if parent else {}), **raw.get("icons", {})},
            attrs={**(parent.attrs if parent else {}), **raw.get("attrs", {})},
            glyphs={**(parent.glyphs if parent else {}), **raw.get("glyphs", {})},
            period=raw["period"] if isinstance(raw.get("period"), dict) else (parent.period if parent else None),
            trademarks=str(raw.get("trademarks") or (parent.trademarks if parent else "")),
            directory=d,
            hidden=bool(raw.get("hidden", False)),
            own_elements=tuple(own),
            platforms=tuple(_platform(str(k), v) for k, v in raw.get("platforms", {}).items()),
        )
        self._cache[pack_id] = pack
        return pack

    def for_module(self, module: str) -> str | None:
        """The pack id that ``import <module>`` selects, if any (case-insensitive)."""
        if self._module_index is None:
            idx: dict[str, str] = {}
            for pid in self.ids():
                try:
                    pack = self.get(pid)
                except (MockitdownError, ValueError, OSError):
                    continue  # a broken pack must not break blocks that use other packs
                for m in pack.modules:
                    idx.setdefault(m.lower(), pid)
            self._module_index = idx
        return self._module_index.get(module.lower())


@lru_cache(maxsize=16)
def registry(extra_dirs: tuple[str, ...] = ()) -> PackRegistry:
    return PackRegistry(extra_dirs)
