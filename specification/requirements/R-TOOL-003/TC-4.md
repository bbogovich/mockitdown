---
id: TC-4
title: The commands menu
verifies: [C19, C20, C21, C22]
---

Browser test (`typescript/tests/browser/designer-commands-menu.spec.mjs`, "TC-4") on `pages/designer.html`:

1. The toolbar has a `commands` part; activating it opens a `command-menu` with one `menuitem` per entry
   of `session.commands`, in order, each label and shortcut as `session.commands` gives them, and three
   separators; the focus is on the first enabled entry.
2. With nothing selected, Delete, Duplicate, Cut, Copy, Wrap in Stack, Unwrap, Convert To… and Extract
   Component… are `aria-disabled="true"`, and activating one runs nothing; Undo is disabled on a fresh
   document.
3. Down, Up, Home and End move the focus among enabled entries only; Esc closes the menu and returns the
   focus to the Commands button.
4. New Mockup from the menu adds `Mockup <n>` as the active mockup; Duplicate Mockup adds
   `<name>-copy`; Delete Mockup removes it; each is one Undo step.
5. New Section opens the inline name field over the new section's label; Delete Section removes the
   current section.
6. Right-clicking an unselected element on the canvas selects it and opens the menu at the pointer, and
   no browser menu appears; Shift+F10 in the outline opens it at the selected row.
7. Convert To… shows the `command-prompt` with the pack's elements of the selection's role as
   suggestions; an unknown name shows `command-error` and keeps the prompt; a valid one converts the
   element; Esc in the prompt cancels with no change.
8. Extract Component… prefilled with an unused `Component<n>`, Enter: the element is replaced by a call
   and one Undo restores the code (V2).
9. In Preview mode the toolbar shows no Commands button and a right-click opens no menu.
