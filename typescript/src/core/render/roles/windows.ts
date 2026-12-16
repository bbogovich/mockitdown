/**
 * The macOS windows the `card` role draws by name: the open and the save panel, and a Settings window's title
 * (port of `mockitdown.render.roles.windows`, R-PACK-048.C3, C10). Functions over the {@link Renderer}, called by
 * the `card` role.
 */

import type { View } from "../../model.js";
import { at, bool, esc, fmt, int, isNum, numValue } from "../util.js";
import type { Renderer } from "../html.js";

/** The elements drawn as a panel that chooses files: NSOpenPanel and NSSavePanel, what `fileImporter` and `fileExporter` show. */
export const FILE_PANELS: readonly string[] = ["OpenPanel", "SavePanel"];

/** The sidebar of a file panel: the folders every Mac has. */
const PLACES = [["Applications", "square.grid.2x2"], ["Desktop", "desktopSymbol"], ["Documents", "doc"],
  ["Downloads", "arrow.down.to.line"]] as const;

/** The title of a `Settings` window without one: its visible pane's, as in a Mac app. */
export function settingsTitle(r: Renderer, v: View): string {
  const tabs = v.children.find((c) => c.role === "tabs");
  const panes = tabs ? tabs.children.filter((c) => c.role === "tab") : [];
  if (!tabs || !panes.length) return "";
  const chosen = at(tabs, "selection", "selected", "value", "active");
  let pane = panes[0];
  if (isNum(chosen)) pane = panes[int(numValue(chosen))] ?? pane;
  else if (chosen !== null) pane = panes.find((c) => fmt(at(c, "label", "title", "text")) === fmt(chosen)) ?? pane;
  pane = panes.find((c) => bool(at(c, "selected"))) ?? pane;
  const label = at(pane, "label", "title", "text");
  return label !== null ? r.content(label) : "";
}

const text = (value: unknown): string => (value === null || value === undefined ? "" : fmt(value));

/** A push button the window itself draws. */
export const button = (label: string, variant: string): string =>
  `<span class="mkd-button" data-el="Button" data-variant="${variant}" role="button">`
  + `<span class="mkd-button__label">${esc(label)}</span></span>`;

const locationButton = (r: Renderer, location: string): string =>
  `<span class="mkd-card__location" role="button">${r.icon("folder")}<span>${esc(location)}</span>`
  + `${r.icon("chevron.up.down")}</span>`;

function browserHtml(r: Renderer, v: View, location: string): string {
  const places = PLACES.map(([name, icon]) => `<span class="mkd-card__place" data-selected="${name === location ? "true" : "false"}">`
    + `${r.icon(icon)}<span>${name}</span></span>`).join("");
  const bar = `<span class="mkd-card__history">${r.icon("chevron.left")}${r.icon("chevron.right")}</span>`
    + locationButton(r, location)
    + `<span class="mkd-card__search">${r.icon("magnifyingglass")}<span>Search</span></span>`;
  return '<div class="mkd-card__browser"><div class="mkd-card__sidebar">'
    + `<span class="mkd-card__group">Favorites</span>${places}</div>`
    + `<div class="mkd-card__files"><div class="mkd-card__toolbar">${bar}</div>`
    + `<div class="mkd-card__body">${r.views(v.children)}</div></div></div>`;
}

/**
 * `OpenPanel` and `SavePanel`: the message, the name field (save), the browser, the accessory view, the buttons. A
 * save panel without contents is the compact one: no browser, its folder in a pop-up button.
 */
export function filePanel(r: Renderer, v: View): string {
  const save = v.name === "SavePanel";
  const location = text(save ? at(v, "subtitle") : at(v, "title", "subtitle")) || "Documents";
  const message = r.textOrSlot(v, "description");
  const accessory = r.slot(v, "footer");
  const browser = v.children.length > 0 || !save;
  const parts = message ? [`<div class="mkd-card__message">${message}</div>`] : [];
  if (save) {
    const name = r.textOrSlot(v, "title") || "Untitled";
    const rows = [["Save As:", `<span class="mkd-card__input" data-selected="true"><span>${name}</span></span>`],
      ["Tags:", '<span class="mkd-card__input"></span>']];
    if (!browser) rows.push(["Where:", locationButton(r, location)]);
    parts.push('<div class="mkd-card__fields">'
      + rows.map(([label, control]) => `<span class="mkd-card__label">${label}</span>${control}`).join("") + "</div>");
  }
  if (browser) parts.push(browserHtml(r, v, location));
  if (accessory) parts.push(`<div class="mkd-card__accessory">${accessory}</div>`);
  const buttons = r.slot(v, "actions")
    || button("Cancel", "bordered") + button(text(at(v, "action")) || (save ? "Save" : "Open"), "borderedProminent");
  const folder = save && browser ? button("New Folder", "bordered") : "";
  parts.push(`<div class="mkd-card__actions">${folder}<span class="mkd-card__gap"></span>${buttons}</div>`);
  return r.open(v, "card", "div", { data: { panel: save ? "save" : "open" } }) + parts.join("") + "</div>";
}
