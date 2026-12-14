/**
 * The side panels of `<mockitdown-designer>` (R-TOOL-003.C2, C3, A-WEB-5) and the split of the left
 * one between the outline and the gallery (C23): the layout's types, its default and limits, the
 * resizers dragged or moved with the arrow keys through a {@link ResizeHost}, and the main grid and
 * the left column drawn from the layout. It changes nothing in the session (A-WEB-5.K2). Imports
 * nothing from designer.ts, which re-exports its public names.
 */

/** The sizes and collapsed states of the side panels (C3), and the outline's share of the left one (C23). */
export interface DesignerLayout {
  left: { size: number; collapsed: boolean; split: number };
  right: { size: number; collapsed: boolean };
}

/** What a host may set as `layout`: any part of a {@link DesignerLayout}. */
export interface DesignerLayoutUpdate {
  left?: Partial<DesignerLayout["left"]>;
  right?: Partial<DesignerLayout["right"]>;
}

/** The default layout (C2): a 240 px left column, split in half, and a 260 px right panel. */
export const DEFAULT_LAYOUT: DesignerLayout = { left: { size: 240, collapsed: false, split: 0.5 }, right: { size: 260, collapsed: false } };
/** The sizes a side panel may be dragged to, in CSS pixels. */
export const PANEL_MIN = 120;
export const PANEL_MAX = 640;
/** The least height of the outline and of the gallery, in CSS pixels (C23). */
export const PANE_MIN = 80;
/** One arrow-key step on a resizer, in CSS pixels. */
const KEY_STEP = 16;
/** A resizer's thickness, in CSS pixels. */
export const EDGE = 5;

/** A panel size within {@link PANEL_MIN} and {@link PANEL_MAX}, in whole pixels. */
export const clampPanel = (n: number): number => Math.min(PANEL_MAX, Math.max(PANEL_MIN, Math.round(n)));

/** The height the outline and the gallery share in the left column: 0 while it is hidden or not laid out. */
const sharedHeight = (column: HTMLElement): number => Math.max(0, column.getBoundingClientRect().height - EDGE);

/**
 * A split kept to what leaves both panes {@link PANE_MIN} of `height`, the height they share (C23). A
 * height without room for both, or not known yet (0), limits nothing but the range 0 to 1, so that a
 * layout restored into a small or hidden designer is not lost.
 */
export function clampSplit(split: number, height: number): number {
  const min = height >= 2 * PANE_MIN ? PANE_MIN / height : 0;
  return Math.min(1 - min, Math.max(min, split));
}

/** The split as it is shown at `height`: {@link clampSplit}, or half where there is no room for both panes. */
export const shownSplit = (split: number, height: number): number =>
  height > 0 && height < 2 * PANE_MIN ? 0.5 : clampSplit(split, height);

/** A copy of a layout, sharing nothing with it. */
export function copyLayout(l: DesignerLayout): DesignerLayout {
  return { left: { ...l.left }, right: { ...l.right } };
}

/**
 * Apply the parts of `value` that are valid to `layout`, a size clamped, and the split clamped to the
 * height of the left `column`; anything else is ignored.
 */
export function updateLayout(layout: DesignerLayout, value: DesignerLayoutUpdate, column: HTMLElement): void {
  for (const side of ["left", "right"] as const) {
    const v = value?.[side];
    if (!v || typeof v !== "object") continue;
    if (typeof v.size === "number" && Number.isFinite(v.size)) layout[side].size = clampPanel(v.size);
    if (typeof v.collapsed === "boolean") layout[side].collapsed = v.collapsed;
  }
  const split = value?.left?.split;
  if (typeof split === "number" && Number.isFinite(split)) layout.left.split = clampSplit(split, sharedHeight(column));
}

/** What a resizer reads from, and asks of, its designer. */
export interface ResizeHost {
  /** The designer's live layout. */
  layout(): DesignerLayout;
  /** Set a part of the layout and draw it, as the designer's `layout` setter does. */
  update(value: DesignerLayoutUpdate): void;
}

/**
 * Drag `edge` with the primary button, the pointer captured: `begin` is called at the press and gives
 * the function that takes the pointer's distance from it.
 */
function dragEdge(edge: HTMLElement, begin: () => (dx: number, dy: number) => void): void {
  let drag: { x: number; y: number; move: (dx: number, dy: number) => void } | null = null;
  edge.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    edge.setPointerCapture?.(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, move: begin() };
    edge.classList.add("mkd-designer__resizer--dragging");
  });
  edge.addEventListener("pointermove", (e) => drag?.move(e.clientX - drag.x, e.clientY - drag.y));
  const end = (e: PointerEvent): void => {
    if (!drag) return;
    drag = null;
    edge.releasePointerCapture?.(e.pointerId);
    edge.classList.remove("mkd-designer__resizer--dragging");
  };
  edge.addEventListener("pointerup", end);
  edge.addEventListener("pointercancel", end);
}

/** Make a panel edge (its `data-panel` naming the side) resizable by dragging and with the arrow keys. */
export function makeResizable(edge: HTMLElement, host: ResizeHost): void {
  const side = edge.dataset.panel as "left" | "right";
  dragEdge(edge, () => {
    const size = host.layout()[side].size;
    return (dx) => host.update({ [side]: { size: size + (side === "left" ? dx : -dx) } });
  });
  edge.addEventListener("keydown", (e) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    host.update({ [side]: { size: host.layout()[side].size + (side === "left" ? dir : -dir) * KEY_STEP } });
  });
}

/**
 * Make the boundary between the outline and the gallery in the left `column` movable by dragging and
 * with Up and Down (C23), from where it is shown; without room for both panes it does not move.
 */
export function makeSplitResizable(edge: HTMLElement, column: HTMLElement, host: ResizeHost): void {
  const from = (): ((dy: number) => void) => {
    const height = sharedHeight(column);
    if (height < 2 * PANE_MIN) return () => undefined;
    const outline = shownSplit(host.layout().left.split, height) * height;
    return (dy) => host.update({ left: { split: (outline + dy) / height } });
  };
  dragEdge(edge, () => {
    const move = from();
    return (_dx, dy) => move(dy);
  });
  edge.addEventListener("keydown", (e) => {
    const dir = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    from()(dir * KEY_STEP);
  });
}

/** The parts {@link drawLayout} writes. */
export interface LayoutParts {
  main: HTMLElement;
  left: HTMLElement;
  right: HTMLElement;
  leftEdge: HTMLElement;
  rightEdge: HTMLElement;
  splitEdge: HTMLElement;
}

/**
 * The main grid's columns from the layout, the side panels and their edges shown unless collapsed or
 * in Preview mode, the edges' values and the toolbar's toggles (in `root`) pressed by the layout.
 */
export function drawLayout(el: LayoutParts, root: ParentNode, layout: DesignerLayout, preview: boolean): void {
  const shown = (side: "left" | "right"): boolean => !preview && !layout[side].collapsed;
  const l = shown("left") ? `${layout.left.size}px ${EDGE}px ` : "";
  const r = shown("right") ? ` ${EDGE}px ${layout.right.size}px` : "";
  el.main.style.gridTemplateColumns = `${l}minmax(0,1fr)${r}`;
  el.left.hidden = !shown("left");
  el.leftEdge.hidden = !shown("left");
  el.right.hidden = !shown("right");
  el.rightEdge.hidden = !shown("right");
  for (const side of ["left", "right"] as const) {
    const edge = side === "left" ? el.leftEdge : el.rightEdge;
    edge.setAttribute("aria-valuenow", String(layout[side].size));
    edge.setAttribute("aria-valuemin", String(PANEL_MIN));
    edge.setAttribute("aria-valuemax", String(PANEL_MAX));
    const toggle = root.querySelector(`.mkd-designer__toggle[data-panel="${side}"]`);
    toggle?.setAttribute("aria-pressed", String(!layout[side].collapsed));
  }
  el.left.style.setProperty("--mkd-designer-split", String(layout.left.split));
  drawSplitValue(el.splitEdge, el.left, layout.left.split);
}

/**
 * The split resizer's values in percent: the outline's share as it is shown, and the least and the most
 * the column's height allows. Drawn again when that height changes, the style sheet keeping the panes'
 * least heights by itself.
 */
export function drawSplitValue(edge: HTMLElement, column: HTMLElement, split: number): void {
  const height = sharedHeight(column);
  const percent = (n: number): string => String(Math.round(shownSplit(n, height) * 100));
  edge.setAttribute("aria-valuenow", percent(split));
  edge.setAttribute("aria-valuemin", percent(0));
  edge.setAttribute("aria-valuemax", percent(1));
}
