/**
 * The shadow-root style sheet of `<mockitdown-editor>` (A-WEB-5.K1): its view, the read-only note, the
 * outline layer (selection and hover boxes, tags and badges), the drop target and insertion bar, and
 * the inline text field. Specific to the editor; imports nothing from editor.ts.
 */

export const EDITOR_CSS = `:host{position:relative;outline:none}
:host(:focus-visible){outline:2px solid var(--mkd-selection-color,#ff8a00);outline-offset:2px}
.mkd-editor__view{cursor:default}
.mkd-editor__view[data-readonly]{opacity:.55}
.mkd-editor__readonly{margin:0 0 8px;font:12px/1.4 system-ui,sans-serif;color:var(--mkd-readonly-color,#9a5b00)}
.mkd-editor__overlay{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2147483647}
.mkd-editor__box{position:absolute;box-sizing:border-box;border:calc(2px / var(--mkd-editor-scale,1)) solid var(--mkd-selection-color,#ff8a00);border-radius:2px}
.mkd-editor__box--hover{border:calc(1px / var(--mkd-editor-scale,1)) solid var(--mkd-hover-color,#2f80ed)}
.mkd-editor__tag,.mkd-editor__badge{position:absolute;font:500 calc(11px / var(--mkd-editor-scale,1))/calc(16px / var(--mkd-editor-scale,1)) system-ui,sans-serif;white-space:nowrap;padding:0 calc(5px / var(--mkd-editor-scale,1));border-radius:3px;color:#fff}
.mkd-editor__tag{left:-1px;bottom:100%;margin-bottom:calc(2px / var(--mkd-editor-scale,1));background:var(--mkd-hover-color,#2f80ed)}
.mkd-editor__tag--inside{bottom:auto;top:1px;margin:0}
.mkd-editor__badge{right:-2px;top:-2px;transform:translateY(-100%);background:var(--mkd-selection-color,#ff8a00)}
.mkd-editor__badge--inside{transform:none;top:0;right:0}
.mkd-editor__drop{position:absolute;box-sizing:border-box;border:2px dashed var(--mkd-drop-color,#2f80ed);border-radius:3px}
.mkd-editor__bar{position:absolute;background:var(--mkd-drop-color,#2f80ed);border-radius:2px}
.mkd-editor__drop--refused,.mkd-editor__bar--refused{--mkd-drop-color:var(--mkd-drop-refused-color,#d93025)}
.mkd-editor__field{position:absolute;z-index:2147483647;box-sizing:border-box;min-width:64px;margin:0;padding:0 4px;border:2px solid var(--mkd-selection-color,#ff8a00);border-radius:3px;background:var(--mkd-field-background,#fff);color:var(--mkd-field-color,#1d1d22);outline:none}`;
