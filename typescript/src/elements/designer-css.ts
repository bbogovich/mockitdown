/**
 * The shadow DOM of `<mockitdown-designer>` (A-WEB-5.K1): its style sheet, for the toolbar, the side
 * panels and their resizers, the centre with the view, the code view and the preview list, the status
 * bar and the diagnostics list, styled through the `--mkd-designer-*` custom properties; and its
 * markup, with the parts and slots designer.ts lists. Specific to the designer; designer.ts puts both in
 * its shadow root. Imports nothing from designer.ts.
 */

import { ZOOM_STEPS } from "../design/canvas.js";
import { CANVAS_TAG } from "./canvas.js";
import { CODE_TAG } from "./code.js";
import { EDGE, PANE_MIN } from "./designer-layout.js";
import { TEMPLATES_CSS, TEMPLATES_HTML } from "./designer-templates.js";
import { zoomLabel } from "./designer-toolbar.js";
import { DIAGNOSTICS_TAG } from "./diagnostics.js";

/** The designer's shadow-root CSS. */
export const DESIGNER_CSS = `:host{display:block;position:relative;height:32rem;font:13px/1.4 system-ui,sans-serif;color:var(--mkd-designer-color,#1d1d22);background:var(--mkd-designer-background,#fff)}
:host([hidden]){display:none}
.mkd-designer{display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:100%;min-height:0}
.mkd-designer__toolbar{display:flex;align-items:center;gap:8px;padding:4px 8px;border-bottom:1px solid var(--mkd-designer-border,#d0d0d7);background:var(--mkd-designer-bar-background,#f6f6f8);min-height:32px;box-sizing:border-box}
.mkd-designer__toolbar button{font:inherit;color:inherit;background:none;border:1px solid transparent;border-radius:5px;padding:2px 8px;cursor:pointer}
.mkd-designer__toolbar button:hover{border-color:var(--mkd-designer-border,#d0d0d7)}
.mkd-designer__toolbar button:disabled{opacity:.4;cursor:default;border-color:transparent}
.mkd-designer__history{display:flex;gap:2px}
.mkd-designer__toolbar button[aria-checked="true"],.mkd-designer__toolbar button[aria-pressed="true"]{background:var(--mkd-designer-pressed-background,#e2e4ea)}
.mkd-designer__modes,.mkd-designer__appearance{display:flex;gap:2px}
.mkd-designer__appearance[hidden]{display:none}
.mkd-designer__spacer{flex:1 1 auto}
.mkd-designer__name{font-weight:600}
.mkd-designer__help{color:inherit;text-decoration:none;border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:5px;padding:2px 8px}
.mkd-designer__help:hover{background:var(--mkd-designer-pressed-background,#e2e4ea)}
.mkd-designer__help:focus-visible{outline:2px solid var(--mkd-selection-color,#ff8a00);outline-offset:1px}
.mkd-designer__pack,.mkd-designer__device{font:11px/18px ui-monospace,monospace;padding:0 6px;border-radius:3px;background:var(--mkd-designer-chip-background,#eceef2)}
.mkd-designer__pack{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;overflow:hidden;min-width:min-content}
.mkd-designer__pack[hidden]{display:none}
.mkd-designer__main{display:grid;min-height:0;min-width:0}
.mkd-designer__left,.mkd-designer__right{display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hidden;box-sizing:border-box}
.mkd-designer__left[hidden],.mkd-designer__right[hidden],.mkd-designer__resizer[hidden]{display:none}
.mkd-designer__outline,.mkd-designer__gallery{min-height:min(${PANE_MIN}px,(100% - ${EDGE}px) / 2)}
.mkd-designer__outline{flex:var(--mkd-designer-split,.5) 1 0px;overflow:hidden;display:flex;flex-direction:column}
.mkd-designer__gallery{flex:calc(1 - var(--mkd-designer-split,.5)) 1 0px;display:flex;flex-direction:column;overflow:hidden}
.mkd-designer__gallery>slot{display:contents}
.mkd-designer__gallery ::slotted(*),.mkd-designer__gallery>slot>mockitdown-gallery{flex:1 1 auto;min-height:0}
.mkd-designer__outline ::slotted(*),.mkd-designer__outline>slot>mockitdown-outline{flex:1 1 auto;min-height:0}
.mkd-designer__outline>slot{display:contents}
.mkd-designer__right{overflow:auto}
.mkd-designer__resizer{background:var(--mkd-designer-border,#d0d0d7);background-clip:content-box;padding:0 2px;cursor:col-resize;touch-action:none;outline:none}
.mkd-designer__resizer--split{flex:0 0 ${EDGE}px;box-sizing:border-box;padding:2px 0;cursor:row-resize}
.mkd-designer__resizer:hover,.mkd-designer__resizer:focus-visible,.mkd-designer__resizer--dragging{background-color:var(--mkd-selection-color,#ff8a00)}
.mkd-designer__center{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;background:var(--mkd-designer-canvas-background,#f0f1f4)}
.mkd-designer__view{flex:1 1 auto;min-height:0;display:flex;overflow:clip}
.mkd-designer__view>slot{display:contents}
.mkd-designer__view[hidden],.mkd-designer__code[hidden],.mkd-designer__preview-list[hidden],.mkd-designer__zoom[hidden]{display:none}
.mkd-designer__view mockitdown-canvas{flex:1 1 auto;min-width:0;min-height:0}
.mkd-designer__view mockitdown-canvas>mockitdown-editor{display:block}
.mkd-designer__zoom{font:inherit;color:inherit;background:var(--mkd-designer-background,#fff);border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:5px;padding:1px 4px}
.mkd-designer__code{display:block;flex:1 1 auto;height:auto;min-height:0;--mkd-code-background:var(--mkd-designer-background,#fff)}
.mkd-designer__code--docked{flex:0 0 40%;border-top:1px solid var(--mkd-designer-border,#d0d0d7)}
.mkd-designer__status-message{color:var(--mkd-designer-error-color,#d12f2f);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.mkd-designer__status-message:empty{display:none}
.mkd-designer__preview-list{flex:0 0 auto;display:flex;flex-direction:column;gap:2px;padding:8px;overflow:auto;border-right:1px solid var(--mkd-designer-border,#d0d0d7);background:var(--mkd-designer-background,#fff)}
.mkd-designer__preview-list button{font:inherit;color:inherit;text-align:left;background:none;border:0;border-radius:5px;padding:3px 10px;cursor:pointer;white-space:nowrap}
.mkd-designer__preview-list button[aria-current="true"]{font-weight:600;background:var(--mkd-outline-selected-background,rgba(255,138,0,.22))}
.mkd-designer__status{display:flex;align-items:center;gap:12px;padding:2px 8px;border-top:1px solid var(--mkd-designer-border,#d0d0d7);background:var(--mkd-designer-bar-background,#f6f6f8);min-height:24px;box-sizing:border-box;font-size:12px}
.mkd-designer__breadcrumb{display:flex;align-items:center;gap:2px;min-width:0;overflow:hidden}
.mkd-designer__crumb{font:inherit;color:inherit;background:none;border:0;border-radius:4px;padding:0 4px;cursor:pointer}
.mkd-designer__crumb:hover{background:var(--mkd-designer-pressed-background,#e2e4ea)}
.mkd-designer__crumb[aria-current="true"]{font-weight:600}
.mkd-designer__sep{opacity:.5}
.mkd-designer__diagnostics{font:inherit;color:inherit;background:none;border:1px solid transparent;border-radius:4px;padding:0 6px;cursor:pointer;white-space:nowrap}
.mkd-designer__diagnostics:hover,.mkd-designer__diagnostics[aria-expanded="true"]{background:var(--mkd-designer-pressed-background,#e2e4ea)}
.mkd-designer__problems{position:absolute;left:8px;bottom:28px;z-index:5;width:min(32rem,calc(100% - 16px));max-height:40%;overflow:auto;box-sizing:border-box;background:var(--mkd-designer-background,#fff);border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:6px;box-shadow:0 6px 24px rgba(0,0,0,.16)}
.mkd-designer__problems[hidden]{display:none}
.mkd-designer__menu,.mkd-designer__prompt{position:absolute;z-index:10;box-sizing:border-box;background:var(--mkd-designer-background,#fff);border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:6px;box-shadow:0 6px 24px rgba(0,0,0,.18)}
.mkd-designer__menu{min-width:13rem;padding:4px 0;overflow:auto;outline:none}
.mkd-designer__menu[hidden],.mkd-designer__toolbar button[hidden],.mkd-designer__prompt-error[hidden]{display:none}
.mkd-designer__menu-item{display:flex;align-items:center;gap:16px;padding:2px 12px;line-height:20px;cursor:default;white-space:nowrap;outline:none}
.mkd-designer__menu-item>[part="command-label"]{flex:1 1 auto}
.mkd-designer__menu-item:focus,.mkd-designer__menu-item:hover:not([aria-disabled="true"]){background:var(--mkd-designer-menu-focus-background,#e2e4ea)}
.mkd-designer__menu-item[aria-disabled="true"]{opacity:.45}
.mkd-designer__menu-shortcut{font-size:11px;opacity:.7}
.mkd-designer__menu-separator{height:1px;margin:4px 0;background:var(--mkd-designer-border,#d0d0d7)}
.mkd-designer__prompt{display:flex;flex-direction:column;gap:4px;padding:8px;width:16rem}
.mkd-designer__prompt label{display:flex;flex-direction:column;gap:2px;font-size:12px}
.mkd-designer__prompt input{font:inherit;font-size:13px;padding:3px 6px;border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:4px}
.mkd-designer__prompt-error{color:var(--mkd-designer-error-color,#d12f2f);font-size:12px}
${TEMPLATES_CSS}`;

/** The designer's shadow-root markup: the style sheet, a radio per mode and a toggle per preview appearance. */
export function designerHtml(modes: readonly string[], appearances: readonly string[]): string {
  return `<style>${DESIGNER_CSS}</style><div class="mkd-designer" part="designer">`
    + `<div class="mkd-designer__toolbar" part="toolbar"><slot name="toolbar">`
    + `<div class="mkd-designer__modes" role="radiogroup" aria-label="Mode">`
    + modes.map((m) => `<button type="button" role="radio" part="mode" data-mode="${m}" aria-checked="false">${m[0]!.toUpperCase()}${m.slice(1)}</button>`).join("")
    + `</div>`
    + `<div class="mkd-designer__history" role="group" aria-label="History">`
    + `<button type="button" class="mkd-designer__undo" part="undo" title="Undo (Cmd/Ctrl+Z)" disabled>Undo</button>`
    + `<button type="button" class="mkd-designer__redo" part="redo" title="Redo (Shift+Cmd/Ctrl+Z)" disabled>Redo</button>`
    + `</div>`
    + `<button type="button" class="mkd-designer__commands" part="commands" aria-haspopup="menu" aria-expanded="false" aria-controls="mkd-designer-commands" title="Every command, also on a right-click in the canvas and the outline (Shift+F10)">Commands</button>`
    + `<button type="button" class="mkd-designer__toggle" part="toggle" data-panel="left" aria-pressed="true" title="Show or hide the outline and the gallery">Outline</button>`
    + `<button type="button" class="mkd-designer__toggle" part="toggle" data-panel="right" aria-pressed="true" title="Show or hide the properties">Properties</button>`
    + `<button type="button" class="mkd-designer__dock" part="dock" aria-pressed="false" title="Show or hide the code below the view">Dock code</button>`
    + `<select class="mkd-designer__zoom" part="zoom" aria-label="Zoom" title="Zoom (Cmd/Ctrl+plus and minus; Cmd/Ctrl+0 fits, Cmd/Ctrl+1 is 100 %, Shift+2 fits the selection)">`
    + `<option value="current" hidden></option>`
    + ZOOM_STEPS.map((z) => `<option value="${z}">${zoomLabel(z)}</option>`).join("")
    + `<option value="fit">Fit</option></select>`
    + `<div class="mkd-designer__appearance" role="group" aria-label="Appearance" hidden>`
    + appearances.map((a) => `<button type="button" part="appearance" data-appearance="${a}" aria-pressed="false">${a[0]!.toUpperCase()}${a.slice(1)}</button>`).join("")
    + `</div><span class="mkd-designer__spacer"></span>`
    + `<span class="mkd-designer__name" part="name"></span>`
    + `<span class="mkd-designer__pack" part="pack" title="Pack"></span><span class="mkd-designer__device" part="device" title="Device"></span>`
    + `</slot></div>`
    + `<div class="mkd-designer__main" part="main">`
    + `<div class="mkd-designer__left" part="left">`
    + `<div class="mkd-designer__outline"><slot name="outline"><mockitdown-outline part="outline"></mockitdown-outline></slot></div>`
    + `<div class="mkd-designer__resizer mkd-designer__resizer--split" part="split-resizer" role="separator" aria-orientation="horizontal" aria-label="Resize the outline and the gallery" tabindex="0"></div>`
    + `<div class="mkd-designer__gallery" part="gallery"><slot name="gallery"><mockitdown-gallery></mockitdown-gallery></slot></div>`
    + `</div>`
    + `<div class="mkd-designer__resizer mkd-designer__resizer--left" part="resizer" role="separator" aria-orientation="vertical" aria-label="Resize the outline" tabindex="0" data-panel="left"></div>`
    + `<div class="mkd-designer__center" part="center">`
    + `<div class="mkd-designer__view" part="view"><nav class="mkd-designer__preview-list" part="mockups" aria-label="Mockups" hidden></nav>`
    + `<slot name="view"><${CANVAS_TAG} part="canvas"><mockitdown-editor part="editor"></mockitdown-editor></${CANVAS_TAG}></slot></div>`
    + `<${CODE_TAG} class="mkd-designer__code" part="code" hidden></${CODE_TAG}>`
    + `</div>`
    + `<div class="mkd-designer__resizer mkd-designer__resizer--right" part="resizer" role="separator" aria-orientation="vertical" aria-label="Resize the properties" tabindex="0" data-panel="right"></div>`
    + `<div class="mkd-designer__right" part="right"><slot name="inspector"><mockitdown-inspector part="inspector"></mockitdown-inspector></slot></div>`
    + `</div>`
    + `<div class="mkd-designer__status" part="status"><slot name="status">`
    + `<button type="button" class="mkd-designer__diagnostics" part="diagnostics" aria-expanded="false" aria-controls="mkd-designer-problems" title="Show the diagnostics (Esc closes them)"></button>`
    + `<span class="mkd-designer__status-message" part="status-message" role="status"></span>`
    + `<nav class="mkd-designer__breadcrumb" part="breadcrumb" aria-label="Path"></nav>`
    + `</slot></div>`
    + `<div class="mkd-designer__menu" id="mkd-designer-commands" part="command-menu" role="menu" aria-label="Commands" tabindex="-1" hidden></div>`
    + `<div class="mkd-designer__problems" id="mkd-designer-problems" part="problems" role="dialog" aria-label="Diagnostics" hidden><${DIAGNOSTICS_TAG}></${DIAGNOSTICS_TAG}></div>`
    + TEMPLATES_HTML
    + `</div>`;
}
