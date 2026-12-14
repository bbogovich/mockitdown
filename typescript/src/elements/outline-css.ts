/**
 * The shadow-root style sheet of `<mockitdown-outline>` (A-WEB-5.K1): its tabs, the tree and its rows
 * (hover, selection, the current row, derived rows, chips), the read-only note, the drop marks, and the
 * Mockups list with its default-name warning; and the link icon of a derived row. Specific to the
 * outline; imports nothing from outline.ts.
 */

/** The link icon a derived row shows before its name (C3). */
export const LINK_SVG = '<svg class="mkd-outline__link" part="link" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">'
  + '<path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" '
  + 'd="M6.5 9.5l3-3M7 4.5l1.2-1.2a2.6 2.6 0 0 1 3.7 3.7L10.7 8.2M9 11.5l-1.2 1.2a2.6 2.6 0 0 1-3.7-3.7L5.3 7.8"/></svg>';

export const OUTLINE_CSS = `:host([hidden]){display:none}
:host{display:flex;flex-direction:column;min-height:0;font:13px/1.4 system-ui,sans-serif;color:var(--mkd-outline-color,inherit);overflow:hidden}
.mkd-outline__tabs{display:flex;gap:2px;padding:4px 6px 0;border-bottom:1px solid var(--mkd-outline-border,#d0d0d7);flex:none}
.mkd-outline__tab{font:inherit;border:0;background:none;color:inherit;padding:4px 8px;border-bottom:2px solid transparent;cursor:pointer;opacity:.7}
.mkd-outline__tab[aria-selected="true"]{opacity:1;border-bottom-color:var(--mkd-selection-color,#ff8a00)}
.mkd-outline__panel{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.mkd-outline__panel[hidden]{display:none}
.mkd-outline__tree{flex:1 1 auto;min-height:0;overflow:auto;padding:4px;outline:none}
.mkd-outline__tree[data-readonly] .mkd-outline__row{opacity:.55}
.mkd-outline__readonly{margin:4px 8px 0;font-size:12px;color:var(--mkd-readonly-color,#9a5b00)}
.mkd-outline__readonly[hidden]{display:none}
.mkd-outline__tree:focus-visible{box-shadow:inset 0 0 0 2px var(--mkd-selection-color,#ff8a00)}
.mkd-outline__row{display:flex;align-items:center;gap:4px;white-space:nowrap;padding:1px 6px 1px 0;border-radius:5px;cursor:default;user-select:none;-webkit-user-select:none}
.mkd-outline__row--hover{background:var(--mkd-outline-hover-background,rgba(47,128,237,.12))}
.mkd-outline__row[aria-selected="true"]{background:var(--mkd-outline-selected-background,rgba(255,138,0,.22))}
.mkd-outline__tree:focus .mkd-outline__row--current{box-shadow:inset 0 0 0 1px var(--mkd-selection-color,#ff8a00)}
.mkd-outline__twisty{flex:none;width:12px;text-align:center;font-size:8px;opacity:.6;cursor:pointer}
.mkd-outline__twisty--open::before{content:"\\25BC"}
.mkd-outline__twisty--closed::before{content:"\\25B6"}
.mkd-outline__link{flex:none;opacity:.7}
.mkd-outline__name{font-weight:500}
.mkd-outline__row--derived .mkd-outline__name,.mkd-outline__row--derived .mkd-outline__label{font-style:italic}
.mkd-outline__label{opacity:.75;overflow:hidden;text-overflow:ellipsis}
.mkd-outline__label::before{content:"\\201C"}
.mkd-outline__label::after{content:"\\201D"}
.mkd-outline__chip{flex:none;font:11px/16px ui-monospace,monospace;padding:0 4px;border-radius:3px;background:var(--mkd-outline-chip-background,#eceef2)}
.mkd-outline__row--drop-before{box-shadow:inset 0 2px 0 var(--mkd-drop-color,#2f80ed)}
.mkd-outline__row--drop-after{box-shadow:inset 0 -2px 0 var(--mkd-drop-color,#2f80ed)}
.mkd-outline__row--drop-inside{box-shadow:inset 0 0 0 2px var(--mkd-drop-color,#2f80ed)}
.mkd-outline__row--drop-refused{--mkd-drop-color:var(--mkd-drop-refused-color,#d93025)}
.mkd-outline__tree--drop-end{box-shadow:inset 0 -2px 0 var(--mkd-drop-color,#2f80ed)}
.mkd-outline__tree--drop-end.mkd-outline__tree--drop-refused{--mkd-drop-color:var(--mkd-drop-refused-color,#d93025)}
.mkd-outline__add{flex:none;align-self:flex-start;margin:4px 4px 0;font:inherit;color:inherit;background:none;border:1px solid var(--mkd-outline-border,#d0d0d7);border-radius:5px;padding:1px 10px;cursor:pointer}
.mkd-outline__add:hover{background:var(--mkd-outline-hover-background,rgba(47,128,237,.12))}
.mkd-outline__add:focus-visible{outline:2px solid var(--mkd-selection-color,#ff8a00);outline-offset:1px}
.mkd-outline__mockups{flex:1 1 auto;min-height:0;list-style:none;margin:0;padding:4px;overflow:auto}
.mkd-outline__mockup{padding:2px 8px;border-radius:5px;cursor:pointer}
.mkd-outline__mockup:focus-visible{outline:2px solid var(--mkd-selection-color,#ff8a00);outline-offset:-2px}
.mkd-outline__mockup[data-default-name]{display:flex;align-items:center;gap:6px}
.mkd-outline__name-warning{display:inline-block;width:14px;height:14px;flex:none;border-radius:50%;background:var(--mkd-outline-warning-color,#e8a200);cursor:help}
.mkd-outline__name-warning::before{content:"!";display:block;font:700 10px/14px system-ui,sans-serif;text-align:center;color:#fff}
.mkd-outline__mockup[aria-current="true"]{font-weight:600;background:var(--mkd-outline-selected-background,rgba(255,138,0,.22))}
.mkd-outline__empty{padding:6px 8px;opacity:.6}`;
