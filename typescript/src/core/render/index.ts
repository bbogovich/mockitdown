/**
 * Document assembly: an evaluated screen → the figure HTML placed in the page (port of
 * `mockitdown.render`).
 *
 *     div.mkd-figure.mkd-pack-<id>[role=figure][data-pack][data-device][data-appearance]
 *       div.mkd-stage                        one cell per rendered appearance
 *         div.mkd-cell
 *           div.mkd-frame[data-appearance][data-device][data-chrome][data-window][data-titlebar][data-windowed]
 *                        [data-menubar]  style="--mkd-w;--mkd-h" | data-fit
 *             div.mkd-chrome …                  top chrome (the window's traffic lights when windowed)
 *             div.mkd-screen                    the views, then div.mkd-layer overlays
 *             div.mkd-chrome …                  bottom chrome
 *           with the macOS menu bar (data-menubar), the frame holds div.mkd-menubar (see ./menubar.ts) and
 *           div.mkd-window[data-titlebar], which holds the top chrome, the screen and the bottom chrome
 *           div.mkd-cell__label                 "Light" / "Dark" when appearance=both
 *       div.mkd-caption                         "<id> · <title>"
 *       table.mkd-elements                      optional Elements table
 */

import type { Diagnostics } from "../diagnostics.js";
import { EnumValue, walk, type Screen, type View } from "../model.js";
import { DEVICES, parseBool, type RenderOptions } from "../options.js";
import type { Pack, Platform } from "../packs/registry.js";
import { sha1Hex } from "../sha1.js";
import { intStr, pyBool, pyRepr, pyStr, strRepr, strTitle } from "../values.js";
import * as chromeMod from "./chrome.js";
import * as menubarMod from "./menubar.js";
import { figureParts } from "./period.js";
import { Renderer, RENDER_ROLES } from "./html.js";
import { cssColor } from "./style.js";
import { at, bool, esc, fmt, int, isNum, name, numValue } from "./util.js";

export { Renderer, RENDER_ROLES };

function metaStr(screen: Screen, key: string): string | null {
  return pyBool(screen.meta.get(key, null)) ? pyStr(screen.meta.get(key)) : null;
}

/** The pack's platform the figure names (R-PACK-047.C4); one the pack does not name warns and is ignored. */
function resolvePlatform(pack: Pack, opts: RenderOptions, diags: Diagnostics): Platform | null {
  if (!opts.platform) return null;
  const platform = pack.platform(opts.platform);
  if (platform === null) {
    const known = pack.platforms.length ? `known: ${pack.platforms.map((p) => p.id).join(", ")}`
      : `pack ${strRepr(pack.id)} has no platforms`;
    diags.warning(`unknown platform ${strRepr(opts.platform)}; ignored (${known})`, null, "platform");
  }
  return platform;
}

function resolveDevice(screen: Screen, opts: RenderOptions, diags: Diagnostics,
  platform: Platform | null): [string, readonly [number, number] | null] {
  let device = opts.device || metaStr(screen, "device") || platform?.devices[0] || opts.default_device || screen.pack.device;
  if (device === "fit") return ["fit", null];
  if (opts.width && opts.height) return [device, [opts.width, opts.height]];
  let size = screen.pack.sizes.get(device) ?? DEVICES.get(device) ?? null;
  if (size === null) {
    // The known forms are the pack's (R-DEV-002.C2, R-DEV-011.C11): the default sizes, its own, then fit.
    diags.warning(`unknown device ${strRepr(device)}; using desktop (known: ${[...screen.pack.forms(), "fit"].join(", ")})`, null, "device");
    device = "desktop";
    size = screen.pack.sizes.get(device) ?? DEVICES.get(device)!;
  }
  if (opts.width || opts.height) size = [opts.width || size[0], opts.height || size[1]];
  return [device, size];
}

/**
 * The figure's CSS anchor prefix (R-ANN-003): the first six hex digits of the SHA-1 of the pack id,
 * a line feed and the block source, as UTF-8 — portable, so every variant names anchors alike.
 */
export function anchorPrefix(packId: string, source: string): string {
  return sha1Hex(`${packId}\n${source}`).slice(0, 6);
}

/**
 * How the macOS title bar meets the root view (R-DEV-010.C2): "unified" when the root draws its own toolbar
 * row (a NavigationStack with a title or toolbar, a NavigationSplitView, a sidebar-adaptable TabView),
 * "toolbar" when the root carries `.navigationTitle` or `.toolbar` that the title bar draws, otherwise ""
 * (a centred window title).
 */
export function titlebarMode(views: readonly View[], renderer: Renderer): string {
  if (!views.length) return "";
  const root = views[0];
  if (root.role === "split") return "unified";
  if (root.role === "tabs") return name(root.attr(["variant"])) === "sidebarAdaptable" ? "unified" : "";
  if (root.role === "navstack") {
    if (bool(root.attr(["hideNavigationBar"]))) return "";
    const has = pyBool(root.attr(["title"])) || renderer.findMod(root.children, "navigationTitle") !== null
      || renderer.findMod(root.children, "toolbar") !== null;
    return has ? "unified" : "";
  }
  if (renderer.findMod([root], "navigationTitle") !== null || renderer.findMod([root], "toolbar") !== null) return "toolbar";
  return "";
}

/**
 * The navigation title watchOS chrome draws under the time (R-DEV-011.C2): the root NavigationStack's,
 * or that of the first page of a root TabView; "" when there is none.
 */
/**
 * The views drawn in the window, and whether the macOS title bar may unify with the root's toolbar row.
 *
 * A pack naming a `windowToolbar` element (R-PACK-041.C5) unifies the title bar only when the screen's first view
 * is that element, which the title bar consumes; the views after it are the window's. Every other pack draws every
 * view and lets the root decide (R-DEV-010.C2).
 */
export function windowViews(screen: Screen, chrome: string, diags: Diagnostics): [View[], boolean] {
  const views = [...screen.views];
  const toolbarName = screen.pack.window_toolbar;
  if (!toolbarName || chrome !== "macos") return [views, true];
  if (views.length > 1 && views[0].name === toolbarName) {
    if (views[0].children.length) {
      diags.warning(`${toolbarName} takes its items from the navigation bar's .toolbar; its content is ignored`,
        views[0].loc, "chrome");
    }
    return [views.slice(1), true];
  }
  return [views, false];
}

/**
 * The idiom the screen is drawn in (R-PACK-041.C2, R-PACK-043.C2): the root view's `idiom` attribute when the pack
 * draws that idiom, else the device form's (`formIdioms`), else the pack's default; "" for a pack without idioms.
 */
export function screenIdiom(views: readonly View[], pack: Pack, diags: Diagnostics, device = ""): string {
  if (!pack.idioms.size) return "";
  const fallback = pack.form_idioms.get(device) ?? pack.idiom;
  const value = views.length ? views[0].attrs.get("idiom", null) : null;
  if (value === null || value === undefined) return fallback;
  const idiom = name(value);
  if (pack.idioms.has(idiom)) return idiom;
  diags.warning(`unknown idiom ${strRepr(idiom)} (known: ${[...pack.idioms.keys()].join(", ")}); using ${fallback}`,
    views[0].loc, "modifier");
  return fallback;
}

/**
 * The root view of a watch screen and what it shows, outermost first (R-DEV-011.C2, C28): the selected page of a
 * TabView, the sidebar of a NavigationSplitView, which the watch draws alone; the last one is the page itself.
 */
export function watchPage(views: readonly View[]): View[] {
  const path: View[] = [];
  let v: View | undefined = views[0];
  while (v !== undefined) {
    path.push(v);
    const kids: readonly View[] = v.children;
    if (v.role === "tabs" && kids.length) {
      const sel = at(v, "selection", "selected", "value", "active");
      let index = isNum(sel) ? int(numValue(sel)) : 0;
      kids.forEach((c, i) => {
        if ((typeof sel === "string" || sel instanceof EnumValue) && fmt(at(c, "label", "title", "text")) === fmt(sel)) index = i;
      });
      kids.forEach((c, i) => { if (bool(at(c, "selected"))) index = i; });
      v = kids[index];
    } else if (v.role === "tabs" || v.role === "tab" || v.role === "split") v = kids[0];
    else break;
  }
  return path;
}

/** The colour `.containerBackground(_:for:)` gives the page a watch shows (R-DEV-011.C26), as CSS; "" for none. */
export function watchBackground(views: readonly View[]): string {
  const own = (v: View): string => cssColor(v.attrs.get("containerBackground")) ?? "";
  const find = (v: View): string => {
    let c = own(v);
    for (const k of v.children) c = c || find(k);
    return c;
  };
  const path = watchPage(views);
  for (const v of path.slice(0, -1)) if (own(v)) return own(v);
  return path.length ? find(path[path.length - 1]) : "";
}

/**
 * The navigation title watchOS chrome draws under the time (R-DEV-011.C2): the root NavigationStack's, that of the
 * page a root TabView shows or of a NavigationSplitView's sidebar; "" when there is none.
 */
export function watchTitle(views: readonly View[], renderer: Renderer): string {
  const path = watchPage(views);
  const v = path[path.length - 1];
  if (v === undefined || ["tabs", "tab", "split"].includes(v.role)) return "";
  let holder: View | null;
  if (v.role === "navstack") {
    holder = renderer.findMod(v.children, "navigationTitle");
    if (holder === null) return pyBool(v.attr(["title"])) ? renderer.content(v.attr(["title"])) : "";
  } else holder = renderer.findMod([v], "navigationTitle");
  if (holder === null) return "";
  const m = holder.mod("navigationTitle")!;
  return m.args.length ? renderer.content(m.arg()) : renderer.views(m.content ?? []);
}

/** The root's navigation title and its leading and trailing toolbar items, rendered for the title bar. */
function titleToolbar(views: readonly View[], renderer: Renderer): [string, string, string] {
  let titleHtml = "";
  const titleView = renderer.findMod(views.slice(0, 1), "navigationTitle");
  if (titleView !== null) {
    const m = titleView.mod("navigationTitle")!;
    titleHtml = m.args.length ? renderer.content(m.arg()) : renderer.views(m.content ?? []);
  }
  const tbViews: View[] = [];
  const holder = renderer.findMod(views.slice(0, 1), "toolbar");
  if (holder !== null) {
    for (const m of holder.modifiers) if (m.name === "toolbar" && m.content && m.content.length) tbViews.push(...m.content);
  }
  const groups = renderer.toolbarItems(tbViews);
  return [titleHtml, renderer.views(groups.leading), renderer.views([...groups.principal, ...groups.trailing])];
}

export function renderScreen(screen: Screen, renderer: Renderer, opts: RenderOptions, diags: Diagnostics, source = ""): string {
  const pack = screen.pack;
  const platform = resolvePlatform(pack, opts, diags);
  const [device, size] = resolveDevice(screen, opts, diags, platform);
  let appearance = opts.appearance || metaStr(screen, "appearance") || opts.default_appearance;
  if (!["light", "dark", "auto", "both"].includes(appearance)) {
    diags.warning(`unknown appearance ${strRepr(appearance)}; using light`, null, "appearance");
    appearance = "light";
  }
  let chrome: unknown = opts.chrome !== "" && opts.chrome !== "auto" ? opts.chrome : pyStr(screen.meta.get("chrome", "auto"));
  if (chrome === "auto") chrome = pack.chromeFor(device);
  if (!(chromeMod.CHROME_KINDS as readonly unknown[]).includes(chrome)) {
    diags.warning(`unknown chrome ${pyRepr(chrome)} (known: ${chromeMod.CHROME_KINDS.join(", ")})`, null, "chrome");
    chrome = "none";
  }
  const chromeKind = chrome as string;
  const metaOr = (key: string): string => {
    const x = screen.meta.get(key, null);
    return pyStr(pyBool(x) ? x : "");
  };
  const title = opts.title || metaOr("title");
  const sid = opts.id || metaOr("id");
  const url = opts.url || metaStr(screen, "url");
  const windowKind = opts.window || metaStr(screen, "window");
  let windowAttr = windowKind ? ` data-window="${esc(windowKind)}"` : "";
  let windowed = opts.windowed !== null && opts.windowed !== undefined ? opts.windowed : parseBool(screen.meta.get("windowed", false));
  if (windowed && chromeKind !== "ipados") {
    diags.warning("windowed needs iPadOS chrome; ignored", null, "chrome");
    windowed = false;
  }
  if (windowed) windowAttr += ' data-windowed="true"';
  let [menubar, menuTitle] = menubarMod.option(opts.menubar !== null && opts.menubar !== undefined
    ? opts.menubar : screen.meta.get("menubar", false));
  if (menubar && chromeKind !== "macos") {
    diags.warning("menubar needs macOS chrome", null, "chrome");
    menubar = false;
  }

  renderer.anchorPrefix = anchorPrefix(pack.id, source);
  const [views, unified] = windowViews(screen, chromeKind, diags);
  // A `fit` figure of a platform is drawn as the platform's default form (R-PACK-047.C4).
  const form = (device === "fit" && platform?.devices[0]) || device;
  const idiom = screenIdiom(views, pack, diags, form);
  // A screen is drawn as its idiom's form inside the device's frame (R-PACK-041.C2); an idiom without a form of its
  // own at the device's form (R-PACK-043.C2).
  const drawn = idiom ? pack.idioms.get(idiom) || form : form;
  renderer.device = drawn;
  const mode = chromeKind === "macos" && unified ? titlebarMode(views, renderer) : "";
  if (idiom) windowAttr += ` data-idiom="${esc(idiom)}"`;
  if (mode) windowAttr += ` data-titlebar="${mode}"`;
  if (menubar) windowAttr += ' data-menubar="true"';
  // What a stylesheet keys on the chrome, which a fit figure has not.
  if (platform && device === "fit") windowAttr += ` data-platform="${esc(platform.id)}"`;
  // The menu bar, then the title bar's toolbar are rendered before the body, in document order (anchors
  // number alike).
  let bar = "";
  if (menubar) {
    const appMeta = screen.meta.get("app", null);
    const app = opts.app || (pyBool(appMeta) ? metaText(appMeta) : "") || title || "App";
    bar = menubarMod.render(views, renderer, app, menuTitle, diags);
  }
  let toolbar: readonly [string, string, string] | null = mode === "toolbar" ? titleToolbar(views, renderer) : null;
  if (chromeKind === "watchos") toolbar = [watchTitle(views, renderer), "", ""];
  const body = renderer.views(views);
  const overlays = renderer.overlays.join("");
  const screenHtml = `<div class="mkd-screen">${body}${overlays}</div>`;
  let frameInner = chromeMod.top(chromeKind, title, url, { windowed, toolbar }) + screenHtml + chromeMod.bottom(chromeKind);
  if (menubar) {
    // The macOS menu bar (R-DEV-009.C9) above the window, which keeps its form below it.
    const titlebar = mode ? ` data-titlebar="${mode}"` : "";
    frameInner = `${bar}<div class="mkd-window"${titlebar}>${frameInner}</div>`;
  }

  const tint = chromeKind === "watchos" ? watchBackground(views) : "";
  const dims = size === null ? ' data-fit="true"' : ` style="--mkd-w:${intStr(Math.trunc(size[0]))};--mkd-h:${intStr(Math.trunc(size[1]))}`
    + `${tint ? `;--mkd-container-bg:${esc(tint)}` : ""}"`;
  const modes = appearance === "both" ? ["light", "dark"] : [appearance];
  const cells = modes.map((mode) => {
    const label = appearance === "both" ? `<div class="mkd-cell__label">${strTitle(mode)}</div>` : "";
    return `<div class="mkd-cell"><div class="mkd-frame" data-appearance="${mode}" `
      + `data-device="${esc(drawn)}" data-chrome="${esc(chromeKind)}"${windowAttr}${dims}>${frameInner}</div>${label}</div>`;
  });
  let caption = "";
  if (opts.caption && (title || sid)) caption = `<div class="mkd-caption">${esc([sid, title].filter((x) => x).join(" · "))}</div>`;
  const table = opts.elements ? elementsTable(screen) : "";
  const aria = ` aria-label="${esc(title || sid || pack.name + " mockup")}"`;
  const [periodAttrs, filters] = figureParts(pack.id, pack.period, modes);
  // The class of every pack in the lineage below base, root first, so each one's stylesheet applies (R-PACK-003.C7).
  const lineage = pack.lineage();
  const scopes = (lineage.length > 1 ? lineage.slice(1) : [pack]).map((p) => `mkd-pack-${esc(p.id)}`).join(" ");
  return `<div class="mkd-figure ${scopes}" role="figure"${aria} data-pack="${esc(pack.id)}" `
    + `data-device="${esc(device)}" data-appearance="${esc(appearance)}"${periodAttrs}>${filters}`
    + `<div class="mkd-stage" data-count="${cells.length}">${cells.join("")}</div>${caption}${table}</div>`;
}

function metaText(value: unknown): string {
  return value === true ? "true" : value === false ? "false" : pyStr(value);
}

/** The Elements table: one row per view carrying `.id()`, with its element, struct and refs. */
export function elementsTable(screen: Screen): string {
  const rows: string[] = [];
  for (const v of walk(screen.views)) {
    const m = v.mod("id");
    if (m === null || m.arg() === null) continue;
    const ref = v.mod("ref");
    const refs = ref ? ref.args.map((a) => pyStr(a)).join(" ") : "";
    rows.push(`<tr><td><code>${esc(m.arg())}</code></td><td>${esc(v.name)}</td>`
      + `<td>${esc(v.component)}</td><td>${esc(refs)}</td></tr>`);
  }
  if (!rows.length) return "";
  return '<table class="mkd-elements"><thead><tr><th>ID</th><th>Element</th><th>Component</th><th>Refs</th>'
    + `</tr></thead><tbody>${rows.join("")}</tbody></table>`;
}
