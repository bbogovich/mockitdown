---
id: TC-4
title: The commands menu
verifies: [C19, C20, C21, C22]
---

Browser test (`typescript/tests/browser/designer-commands-menu.spec.mjs`, "TC-4", IT-80) on `pages/designer.html`:

1. The toolbar has a `commands` part (`aria-haspopup="menu"`); activating it opens a `command-menu` with one
   `menuitem` per entry of `session.commands`, in order, each label and shortcut as `session.commands` gives
   them (`Mod` as ⌘ on macOS, else Ctrl; arrows as ↑ and ↓), and three separators (after Extract
   Component…, Delete Mockup and Delete Section); the focus is on the first enabled entry.
2. With nothing selected, Delete, Duplicate, Cut, Copy, Wrap in Stack, Unwrap, Convert To… and Extract
   Component… are `aria-disabled="true"`, and activating one runs nothing and keeps the menu open; Undo is
   disabled on a fresh document, and Delete Section while no section is current.
3. Down, Up, Home and End move the focus among enabled entries only, wrapping; Esc closes the menu and
   returns the focus to the Commands button; Enter on the button opens it again, a click outside closes it.
4. New Mockup from the menu adds `Mockup <n>` as the active mockup; Duplicate Mockup adds
   `<name>-copy`; Delete Mockup removes it; each is one Undo step (Undo from the menu).
5. New Section opens the inline name field over the new section's label; Delete Section removes the
   current section.
6. In a 1280 × 1000 window, right-clicking an unselected element on the canvas selects it and opens the
   menu with a corner at the pointer, and the `contextmenu` event's default is prevented; a right-click
   on an element of a two-node selection keeps the selection; Shift+F10 in the outline opens it at the
   selected row, Esc returns the focus to the tree, and the ContextMenu key opens it too.
7. Convert To… shows the `command-prompt` with the pack's elements of the selection's role as
   suggestions (`IconButton` for the sample's `Button`); an unknown name shows `command-error` and keeps
   the prompt; a valid one converts the element (hand-written code); Esc in the prompt cancels with no
   change; Wrap in Stack is prefilled `VStack` and suggests `HStack`, not `Text`.
8. Extract Component… prefilled with an unused `Component<n>`, Enter: the element is replaced by a call
   and the struct declared before the first view statement (hand-written code), and one Undo restores
   the code (V2).
9. A mode change closes the menu; Code mode keeps the Commands button; in Preview mode the toolbar shows
   no Commands button and a right-click opens no menu.
