---
id: TC-3
title: A drag selects no text
verifies: [C13]
---

Browser test on `pages/designer.html`: the pointer is pressed on a gallery card in the lower left panel
and moved, in steps, across the outline, the toolbar's labels and the canvas onto a container of the
active mockup, then released. During the move and after the drop `document.getSelection()` is collapsed
(its `toString()` is empty) and the root element's computed `user-select` is `none` while the drag runs
and back to its former value after it; the element is inserted as C5 says. The same holds for an outline
row dragged onto another row, and for a drag cancelled with Esc. A press on a card released without
moving still selects the card's add behaviour of R-TOOL-004 (a click), and after the drag a double-click
in the inspector's text field selects its word.

As built (#136): three tests "TC-3: …" in `typescript/tests/browser/drag-drop.spec.mjs`, in Chromium. As
Chromium starts no selection on an element with the unprefixed `user-select: none`, the first two take
that rule away from the cards and rows, which gives Chromium Safari's behaviour, and select the page's
paragraph before the drag; without the fix both drags leave text selected. (1) The `Divider` card and the
`Second` outline row are pressed, moved 1 px at a time over the threshold and across the outline, the
toolbar and the paragraph, and dropped: nothing is selected at any step, the root's `user-select` is
`none` from the press and its style attribute as before after the drop, the code is the hand-written one,
and then the paragraph selects by the pointer, a double-click selects the word in the inspector's field
and in the code view. (`Divider`, because a dropped `Text` opens its inline field with its text selected.)
(2) Esc, a cancelled pointer, the window's `blur` and a move with no button pressed each end a drag of
both sources, and all but Esc a press, with the style restored, nothing selected while the button is still
down and nothing changed. (3) A press without moving focuses the card and the outline's tree, a click
selects the row, and a double-click on the card inserts it.

In WebKit it was checked by hand, not by the suite: the same page in a `WKWebView` of macOS 27 with
synthesised mouse events selected 165 characters when a card was dragged before the fix, and nothing
after it, for cards and rows, also after Esc. Firefox is untested.
