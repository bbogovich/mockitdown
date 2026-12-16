"""Document assembly: an evaluated screen → the figure HTML placed in the page.

Structure (classes are the stable styling contract)::

    div.mkd-figure.mkd-pack-<id>[role=figure][data-pack][data-device][data-appearance]
      div.mkd-stage                        one cell per rendered appearance
        div.mkd-cell
          div.mkd-frame[data-appearance=light|dark|auto][data-device][data-chrome][data-window]
                       [data-titlebar=unified|toolbar][data-windowed=true][data-menubar=true]
                       [data-platform=<id>]   (a fit figure drawn as that platform's form, R-PACK-047.C4)
              style="--mkd-w:<points>;--mkd-h:<points>"   (absent in fit mode: data-fit)
            div.mkd-chrome …                  top chrome (status bar, title bar, browser bar;
                                              the window's traffic lights when windowed)
            div.mkd-screen                    the views, then div.mkd-layer overlays
            div.mkd-chrome …                  bottom chrome (home indicator)
          with the macOS menu bar (data-menubar), the frame holds div.mkd-menubar (see .menubar) and
          div.mkd-window[data-titlebar], which holds the top chrome, the screen and the bottom chrome
          div.mkd-cell__label                 "Light" / "Dark" when appearance=both
      div.mkd-caption                         "<id> · <title>"
      table.mkd-elements                      optional Elements table
"""

from __future__ import annotations

import hashlib

from ..diagnostics import Diagnostics
from ..model import Screen, walk
from ..model import EnumValue, View
from ..packs import Pack, Platform
from ..options import DEVICES, RenderOptions, parse_bool
from . import chrome as chrome_mod
from . import menubar as menubar_mod
from . import period as period_mod
from .html import Renderer, _bool, _name, esc
from ._util import _fmt
from .style import css_color

__all__ = ["render_screen", "Renderer"]


def _resolve_platform(pack: Pack, opts: RenderOptions, diags: Diagnostics) -> Platform | None:
    """The pack's platform the figure names (R-PACK-047.C4); one the pack does not name warns and is ignored."""
    if not opts.platform:
        return None
    platform = pack.platform(opts.platform)
    if platform is None:
        known = f"known: {', '.join(p.id for p in pack.platforms)}" if pack.platforms \
            else f"pack {pack.id!r} has no platforms"
        diags.warning(f"unknown platform {opts.platform!r}; ignored ({known})", None, "platform")
    return platform


def _resolve_device(screen: Screen, opts: RenderOptions, diags: Diagnostics,
                    platform: Platform | None = None) -> tuple[str, tuple[int, int] | None]:
    device = (opts.device or (str(screen.meta["device"]) if screen.meta.get("device") else None)
              or (platform.device if platform else None) or opts.default_device or screen.pack.device)
    if device == "fit":
        return "fit", None
    if opts.width and opts.height:
        return device, (opts.width, opts.height)
    size = screen.pack.sizes.get(device) or DEVICES.get(device)
    if size is None:
        # The known forms are the pack's (R-DEV-002.C2, R-DEV-011.C11): the default sizes, its own, then fit.
        diags.warning(f"unknown device {device!r}; using desktop (known: {', '.join([*screen.pack.forms(), 'fit'])})",
                      None, "device")
        device = "desktop"
        size = screen.pack.sizes.get(device) or DEVICES[device]
    if opts.width or opts.height:
        size = (opts.width or size[0], opts.height or size[1])
    return device, size


def titlebar_mode(views: list[View], renderer: Renderer) -> str:
    """How the macOS title bar meets the root view (R-DEV-010.C2): ``unified`` when the root draws its own
    toolbar row (a NavigationStack with a title or toolbar, a NavigationSplitView, a sidebar-adaptable
    TabView), ``toolbar`` when the root carries ``.navigationTitle`` or ``.toolbar`` that the title bar
    draws, otherwise "" (a centred window title)."""
    if not views:
        return ""
    root = views[0]
    if root.role == "split":
        return "unified"
    if root.role == "tabs":
        return "unified" if _name(root.attr("variant")) == "sidebarAdaptable" else ""
    if root.role == "navstack":
        if _bool(root.attr("hideNavigationBar")):
            return ""
        has = bool(root.attr("title")) or renderer._find_mod(root.children, "navigationTitle") is not None \
            or renderer._find_mod(root.children, "toolbar") is not None
        return "unified" if has else ""
    if renderer._find_mod([root], "navigationTitle") is not None or renderer._find_mod([root], "toolbar") is not None:
        return "toolbar"
    return ""


def window_views(screen: Screen, chrome: str, diags: Diagnostics) -> tuple[list[View], bool]:
    """The views drawn in the window, and whether the macOS title bar may unify with the root's toolbar row.

    A pack naming a ``windowToolbar`` element (R-PACK-041.C5) unifies the title bar only when the screen's first
    view is that element, which the title bar consumes; the views after it are the window's. Every other pack
    draws every view and lets the root decide (R-DEV-010.C2)."""
    views = list(screen.views)
    name = screen.pack.window_toolbar
    if not name or chrome != "macos":
        return views, True
    if len(views) > 1 and views[0].name == name:
        if views[0].children:
            diags.warning(f"{name} takes its items from the navigation bar's .toolbar; its content is ignored",
                          views[0].loc, "chrome")
        return views[1:], True
    return views, False


def screen_idiom(views: list[View], pack: Pack, diags: Diagnostics, device: str = "") -> str:
    """The idiom the screen is drawn in (R-PACK-041.C2, R-PACK-043.C2): the root view's ``idiom`` attribute when the
    pack draws that idiom, else the device form's (``formIdioms``), else the pack's default; "" for a pack without
    idioms."""
    if not pack.idioms:
        return ""
    default = pack.form_idioms.get(device, pack.idiom)
    value = views[0].attrs.get("idiom") if views else None
    if value is None:
        return default
    name = _name(value)
    if name in pack.idioms:
        return name
    diags.warning(f"unknown idiom {name!r} (known: {', '.join(pack.idioms)}); using {default}", views[0].loc,
                  "modifier")
    return default


def watch_page(views: list[View]) -> list[View]:
    """The root view of a watch screen and what it shows, outermost first (R-DEV-011.C2, C28): the selected page of
    a TabView, the sidebar of a NavigationSplitView, which the watch draws alone; the last one is the page itself."""
    path: list[View] = []
    v = views[0] if views else None
    while v is not None:
        path.append(v)
        kids = v.children
        if v.role == "tabs" and kids:
            sel = v.attr("selection", "selected", "value", "active")
            index = int(sel) if isinstance(sel, (int, float)) and not isinstance(sel, bool) else 0
            for i, c in enumerate(kids):
                if isinstance(sel, (str, EnumValue)) and _fmt(c.attr("label", "title", "text")) == _fmt(sel):
                    index = i
            for i, c in enumerate(kids):
                if _bool(c.attr("selected")):
                    index = i
            v = kids[index] if 0 <= index < len(kids) else None
        elif v.role in ("tabs", "tab", "split"):
            v = kids[0] if kids else None
        else:
            break
    return path


def watch_background(views: list[View]) -> str:
    """The colour ``.containerBackground(_:for:)`` gives the page a watch shows (R-DEV-011.C26), as CSS; "" for none."""
    def find(v: View) -> str:
        return css_color(v.attrs.get("containerBackground")) or next((c for k in v.children if (c := find(k))), "")

    path = watch_page(views)
    return next((c for v in path[:-1] if (c := css_color(v.attrs.get("containerBackground")))),
                find(path[-1]) if path else "")


def watch_title(views: list[View], renderer: Renderer) -> str:
    """The navigation title watchOS chrome draws under the time (R-DEV-011.C2): the root
    NavigationStack's, that of the page a root TabView shows or of a NavigationSplitView's sidebar; "" when there
    is none."""
    path = watch_page(views)
    if not path or path[-1].role in ("tabs", "tab", "split"):
        return ""
    v = path[-1]
    if v.role == "navstack":
        holder = renderer._find_mod(v.children, "navigationTitle")
        if holder is None:
            return renderer.content(v.attr("title")) if v.attr("title") else ""
    else:
        holder = renderer._find_mod([v], "navigationTitle")
    if holder is None:
        return ""
    m = holder.mod("navigationTitle")
    return renderer.content(m.arg()) if m.args else renderer.views(m.content or [])


def _title_toolbar(views: list[View], renderer: Renderer) -> tuple[str, str, str]:
    """The root's navigation title and its leading and trailing toolbar items, rendered for the title bar."""
    title_html = ""
    title_view = renderer._find_mod(views[:1], "navigationTitle")
    if title_view is not None:
        m = title_view.mod("navigationTitle")
        title_html = renderer.content(m.arg()) if m.args else renderer.views(m.content or [])
    tb_views: list[View] = []
    holder = renderer._find_mod(views[:1], "toolbar")
    if holder is not None:
        for m in holder.modifiers:
            if m.name == "toolbar" and m.content:
                tb_views.extend(m.content)
    groups = renderer._toolbar_items(tb_views)
    leading = renderer.views(groups["leading"])
    trailing = renderer.views(groups["principal"] + groups["trailing"])
    return title_html, leading, trailing


def render_screen(screen: Screen, renderer: Renderer, opts: RenderOptions, diags: Diagnostics,
                  source: str = "") -> str:
    pack = screen.pack
    platform = _resolve_platform(pack, opts, diags)
    device, size = _resolve_device(screen, opts, diags, platform)
    appearance = opts.appearance or (str(screen.meta["appearance"]) if screen.meta.get("appearance") else None) \
        or opts.default_appearance
    if appearance not in ("light", "dark", "auto", "both"):
        diags.warning(f"unknown appearance {appearance!r}; using light", None, "appearance")
        appearance = "light"
    chrome = opts.chrome if opts.chrome not in ("", "auto") else str(screen.meta.get("chrome", "auto"))
    if chrome == "auto":
        chrome = pack.chrome_for(device)
    if chrome not in chrome_mod.CHROME_KINDS:
        diags.warning(f"unknown chrome {chrome!r} (known: {', '.join(chrome_mod.CHROME_KINDS)})", None, "chrome")
        chrome = "none"
    title = opts.title or str(screen.meta.get("title") or "")
    sid = opts.id or str(screen.meta.get("id") or "")
    url = opts.url or (str(screen.meta["url"]) if screen.meta.get("url") else None)
    window = opts.window or (str(screen.meta["window"]) if screen.meta.get("window") else None)
    window_attr = f' data-window="{esc(window)}"' if window else ""
    windowed = opts.windowed if opts.windowed is not None else parse_bool(screen.meta.get("windowed", False))
    if windowed and chrome != "ipados":
        diags.warning("windowed needs iPadOS chrome; ignored", None, "chrome")
        windowed = False
    if windowed:
        window_attr += ' data-windowed="true"'
    menubar, menu_title = menubar_mod.option(opts.menubar if opts.menubar is not None
                                             else screen.meta.get("menubar", False))
    if menubar and chrome != "macos":
        diags.warning("menubar needs macOS chrome", None, "chrome")
        menubar = False

    renderer.anchor_prefix = anchor_prefix(pack.id, source)
    views, unified = window_views(screen, chrome, diags)
    # A `fit` figure of a platform is drawn as the platform's default form (R-PACK-047.C4).
    form = (platform.device or device) if platform and device == "fit" else device
    idiom = screen_idiom(views, pack, diags, form)
    # A screen is drawn as its idiom's form inside the device's frame (R-PACK-041.C2); an idiom without a form of its
    # own at the device's form (R-PACK-043.C2).
    drawn = (pack.idioms.get(idiom) or form) if idiom else form
    renderer.device = drawn
    mode = titlebar_mode(views, renderer) if chrome == "macos" and unified else ""
    if idiom:
        window_attr += f' data-idiom="{esc(idiom)}"'
    if mode:
        window_attr += f' data-titlebar="{mode}"'
    if menubar:
        window_attr += ' data-menubar="true"'
    if platform and device == "fit":  # what a stylesheet keys on the chrome, which a fit figure has not
        window_attr += f' data-platform="{esc(platform.id)}"'
    # The menu bar, then the title bar's toolbar are rendered before the body, in document order (anchors
    # number alike).
    bar = ""
    if menubar:
        app = opts.app or (_text(screen.meta.get("app")) if screen.meta.get("app") else "") or title or "App"
        bar = menubar_mod.render(views, renderer, app, menu_title, diags)
    toolbar = _title_toolbar(views, renderer) if mode == "toolbar" else None
    if chrome == "watchos":
        toolbar = (watch_title(views, renderer), "", "")
    body = renderer.views(views)
    overlays = "".join(renderer.overlays)
    screen_html = f'<div class="mkd-screen">{body}{overlays}</div>'
    frame_inner = chrome_mod.top(chrome, title, url, windowed=windowed, toolbar=toolbar) + screen_html \
        + chrome_mod.bottom(chrome)
    if menubar:
        # The macOS menu bar (R-DEV-009.C9) above the window, which keeps its form below it.
        titlebar = f' data-titlebar="{mode}"' if mode else ""
        frame_inner = f'{bar}<div class="mkd-window"{titlebar}>{frame_inner}</div>'

    tint = watch_background(views) if chrome == "watchos" else ""
    if size is None:
        dims = ' data-fit="true"'
    else:
        dims = f' style="--mkd-w:{int(size[0])};--mkd-h:{int(size[1])}{f";--mkd-container-bg:{esc(tint)}" if tint else ""}"'
    modes = ["light", "dark"] if appearance == "both" else [appearance]
    cells = []
    for mode in modes:
        label = f'<div class="mkd-cell__label">{mode.title()}</div>' if appearance == "both" else ""
        cells.append(f'<div class="mkd-cell"><div class="mkd-frame" data-appearance="{mode}" '
                     f'data-device="{esc(drawn)}" data-chrome="{esc(chrome)}"{window_attr}{dims}>{frame_inner}</div>{label}</div>')
    caption = ""
    if opts.caption and (title or sid):
        caption = f'<div class="mkd-caption">{esc(" · ".join(x for x in (sid, title) if x))}</div>'
    table = elements_table(screen) if opts.elements else ""
    aria = f' aria-label="{esc(title or sid or pack.name + " mockup")}"'
    period_attrs, filters = period_mod.figure_parts(pack.id, pack.period, modes)
    # The class of every pack in the lineage below base, root first, so each one's stylesheet applies (R-PACK-003.C7).
    scopes = " ".join(f"mkd-pack-{esc(p.id)}" for p in (pack.lineage()[1:] or [pack]))
    return (f'<div class="mkd-figure {scopes}" role="figure"{aria} data-pack="{esc(pack.id)}" '
            f'data-device="{esc(device)}" data-appearance="{esc(appearance)}"{period_attrs}>{filters}'
            f'<div class="mkd-stage" data-count="{len(cells)}">{"".join(cells)}</div>{caption}{table}</div>')


def _text(value: object) -> str:
    return "true" if value is True else "false" if value is False else str(value)


def anchor_prefix(pack_id: str, source: str) -> str:
    """The figure's CSS anchor prefix (R-ANN-003): the first six hex digits of the SHA-1 of the pack id,
    a line feed and the block source, as UTF-8 — portable, so every variant names anchors alike."""
    return hashlib.sha1(f"{pack_id}\n{source}".encode("utf-8")).hexdigest()[:6]


def elements_table(screen: Screen) -> str:
    """The Elements table: one row per view carrying ``.id()``, with its element, struct and refs."""
    rows = []
    for v in walk(screen.views):
        m = v.mod("id")
        if m is None or m.arg() is None:
            continue
        ref = v.mod("ref")
        refs = " ".join(str(a) for a in ref.args) if ref else ""
        rows.append(f"<tr><td><code>{esc(m.arg())}</code></td><td>{esc(v.name)}</td>"
                    f"<td>{esc(v.component)}</td><td>{esc(refs)}</td></tr>")
    if not rows:
        return ""
    return ('<table class="mkd-elements"><thead><tr><th>ID</th><th>Element</th><th>Component</th><th>Refs</th>'
            f'</tr></thead><tbody>{"".join(rows)}</tbody></table>')
