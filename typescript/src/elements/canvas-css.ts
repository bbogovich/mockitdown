/**
 * The shadow-DOM style sheet of `<mockitdown-canvas>` (A-WEB-5.K1): the viewport, the world, the frames
 * and their labels, the rename field, the sections and their handles, and the minimap, styled through
 * the custom properties canvas.ts lists. Specific to the canvas; canvas.ts puts it in its shadow root.
 */

import { MINIMAP_HEIGHT, MINIMAP_WIDTH } from "./canvas-minimap.js";

/** The canvas's shadow-root CSS. */
export const CANVAS_CSS = `:host{display:block;position:relative;overflow:clip;min-width:0;min-height:0;outline:none;background:var(--mkd-canvas-background,#f0f1f4)}
:host([hidden]){display:none}
:host(:focus-visible){box-shadow:inset 0 0 0 2px var(--mkd-selection-color,#ff8a00)}
.mkd-canvas{position:absolute;inset:0;overflow:clip;touch-action:none}
.mkd-canvas--grab{cursor:grab}
.mkd-canvas--panning,.mkd-canvas--panning *{cursor:grabbing !important}
.mkd-canvas__world{position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0}
.mkd-canvas__frame{position:absolute;width:max-content}
.mkd-canvas__frame[data-active]{outline:calc(2px / var(--mkd-canvas-zoom,1)) solid var(--mkd-selection-color,#ff8a00);outline-offset:calc(4px / var(--mkd-canvas-zoom,1))}
.mkd-canvas__frame:not([data-active]) .mkd-canvas__body{cursor:pointer}
.mkd-canvas__body>mockitdown-mockup{display:block}
.mkd-canvas__label{position:absolute;left:0;bottom:100%;white-space:nowrap;font:500 calc(12px / var(--mkd-canvas-zoom,1))/1.3 system-ui,sans-serif;padding-bottom:calc(6px / var(--mkd-canvas-zoom,1));color:var(--mkd-canvas-label-color,#5b5d66);user-select:none;-webkit-user-select:none;touch-action:none}
:host(:not([preview])) .mkd-canvas__label{cursor:grab}
.mkd-canvas__frame--moving .mkd-canvas__label{cursor:grabbing}
.mkd-canvas__rename{font:inherit;color:var(--mkd-canvas-label-color,#1f2024);padding:0 .2em;margin:0;border:1px solid var(--mkd-selection-color,#ff8a00);border-radius:3px;min-width:12em;box-sizing:border-box;user-select:text;-webkit-user-select:text}
.mkd-canvas__rename-error{margin-left:.6em;color:var(--mkd-canvas-error-color,#d93025)}
.mkd-canvas__rename-error[hidden]{display:none}
.mkd-canvas__frame[data-active] .mkd-canvas__label{color:var(--mkd-selection-color,#ff8a00)}
.mkd-canvas__sections{position:absolute;left:0;top:0;width:0;height:0}
.mkd-canvas__section{position:absolute;box-sizing:border-box;pointer-events:none;border:calc(1px / var(--mkd-canvas-zoom,1)) solid var(--mkd-canvas-section-border,rgba(47,128,237,.45));border-radius:calc(8px / var(--mkd-canvas-zoom,1));background:var(--mkd-canvas-section-background,rgba(47,128,237,.06))}
.mkd-canvas__section[data-current]{border-color:var(--mkd-canvas-section-current-border,rgba(47,128,237,.9));box-shadow:0 0 0 calc(1px / var(--mkd-canvas-zoom,1)) var(--mkd-canvas-section-current-border,rgba(47,128,237,.9))}
.mkd-canvas__section-label{position:absolute;left:0;top:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;box-sizing:border-box;pointer-events:auto;font:600 calc(13px / var(--mkd-canvas-zoom,1))/1.3 system-ui,sans-serif;padding:calc(6px / var(--mkd-canvas-zoom,1)) calc(10px / var(--mkd-canvas-zoom,1));color:var(--mkd-canvas-section-label-color,#2f5fa8);user-select:none;-webkit-user-select:none;touch-action:none}
:host(:not([preview])) .mkd-canvas__section-label{cursor:grab}
.mkd-canvas__section-handle{position:absolute;pointer-events:auto;touch-action:none;--t:calc(8px / var(--mkd-canvas-zoom,1))}
:host([preview]) .mkd-canvas__section-handle{display:none}
.mkd-canvas__section-handle[data-edge="n"],.mkd-canvas__section-handle[data-edge="s"]{left:var(--t);right:var(--t);height:var(--t);cursor:ns-resize}
.mkd-canvas__section-handle[data-edge="e"],.mkd-canvas__section-handle[data-edge="w"]{top:var(--t);bottom:var(--t);width:var(--t);cursor:ew-resize}
.mkd-canvas__section-handle[data-edge="n"],.mkd-canvas__section-handle[data-edge="ne"],.mkd-canvas__section-handle[data-edge="nw"]{top:calc(var(--t) / -2)}
.mkd-canvas__section-handle[data-edge="s"],.mkd-canvas__section-handle[data-edge="se"],.mkd-canvas__section-handle[data-edge="sw"]{bottom:calc(var(--t) / -2)}
.mkd-canvas__section-handle[data-edge="w"],.mkd-canvas__section-handle[data-edge="nw"],.mkd-canvas__section-handle[data-edge="sw"]{left:calc(var(--t) / -2)}
.mkd-canvas__section-handle[data-edge="e"],.mkd-canvas__section-handle[data-edge="ne"],.mkd-canvas__section-handle[data-edge="se"]{right:calc(var(--t) / -2)}
.mkd-canvas__section-handle[data-edge="ne"],.mkd-canvas__section-handle[data-edge="nw"],.mkd-canvas__section-handle[data-edge="se"],.mkd-canvas__section-handle[data-edge="sw"]{width:calc(var(--t) * 1.5);height:calc(var(--t) * 1.5)}
.mkd-canvas__section-handle[data-edge="ne"],.mkd-canvas__section-handle[data-edge="sw"]{cursor:nesw-resize}
.mkd-canvas__section-handle[data-edge="nw"],.mkd-canvas__section-handle[data-edge="se"]{cursor:nwse-resize}
.mkd-canvas__minimap{position:absolute;right:8px;bottom:8px;width:${MINIMAP_WIDTH}px;height:${MINIMAP_HEIGHT}px;box-sizing:border-box;overflow:hidden;z-index:2;border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:6px;background:var(--mkd-canvas-minimap-background,rgba(255,255,255,.92));cursor:pointer;touch-action:none}
.mkd-canvas__minimap[hidden]{display:none}
.mkd-canvas__mini-frame{position:absolute;border-radius:1px;background:var(--mkd-canvas-minimap-frame,#c4c7d0)}
.mkd-canvas__mini-frame[data-active]{background:var(--mkd-selection-color,#ff8a00)}
.mkd-canvas__mini-viewport{position:absolute;box-sizing:border-box;border:1.5px solid var(--mkd-canvas-minimap-viewport,#2f80ed);background:rgba(47,128,237,.08);cursor:grab}`;
