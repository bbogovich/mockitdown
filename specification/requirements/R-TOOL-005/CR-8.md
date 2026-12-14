---
id: R-TOOL-005.CR-8
target: R-TOOL-005
kind: correction
version: 0.23.9
date: 2026-12-14
issue: 136
summary: "as built (#136): C7 ends a drag on a lost focus or release; C13 names the prefixed property, the shadow roots and what stays after Esc; TC-3's tests"
from: ca58d2f48fae
to: 4a8c6c772c99
---

## Clauses

@ C7 edit
~ A drag MUST be a pointer drag that starts once the pointer has moved 4 CSS pixels from where it was pressed and shows, next to the pointer, the name of what is dragged; releasing the pointer where no component shows a position, [-or -]a cancelled pointer,{+ the window losing the focus, or a move with no button pressed after a press that had one (a release that went elsewhere)+} MUST end the drag with nothing changed.
@ C13 edit
~ While a drag of C7 is armed (pressed, not yet moved 4 CSS pixels) or running, no text of the document MUST become selected: the drag module MUST cancel `selectstart` in the [-document,-]{+document and in the shadow roots around the source,+} MUST clear the document's selection when the drag begins, and MUST set `user-select: none` {+and `-webkit-user-select: none` +}on the document's root element until the drag {+or the press +}ends, restoring [-its-]{+their+} previous [-value;-]{+values; after Esc, with the button still down, `selectstart` MUST stay cancelled until the button is released; gallery cards and outline rows MUST carry both properties themselves;+} pressing a drag source MUST still focus it, a press released without moving MUST still act as a click, and outside a drag text fields and the code view MUST select text as before.

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -14 +14,19 @@
 in the inspector's text field selects its word.
+
+As built (#136): three tests "TC-3: …" in `typescript/tests/browser/drag-drop.spec.mjs`, in Chromium. As
+Chromium starts no selection on an element with the unprefixed `user-select: none`, the first two take
+that rule away from the cards and rows, which gives Chromium Safari's behaviour, and select the page's
+paragraph before the drag; without the fix both drags leave text selected. (1) The `Divider` card and the
+`Second` outline row are pressed, moved 1 px at a time over the threshold and across the outline, the
+toolbar and the paragraph, and dropped: nothing is selected at any step, the root's `user-select` is
+`none` from the press and its style attribute as before after the drop, the code is the hand-written one,
+and then the paragraph selects by the pointer, a double-click selects the word in the inspector's field
+and in the code view. (`Divider`, because a dropped `Text` opens its inline field with its text selected.)
+(2) Esc, a cancelled pointer, the window's `blur` and a move with no button pressed each end a drag of
+both sources, and all but Esc a press, with the style restored, nothing selected while the button is still
+down and nothing changed. (3) A press without moving focuses the card and the outline's tree, a click
+selects the row, and a double-click on the card inserts it.
+
+In WebKit it was checked by hand, not by the suite: the same page in a `WKWebView` of macOS 27 with
+synthesised mouse events selected 165 characters when a card was dragged before the fix, and nothing
+after it, for cards and rows, also after Esc. Firefox is untested.
--- a/prose.md
+++ b/prose.md
@@ -23 +23,10 @@
 **Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
+
+**No text is selected by a drag (C13, #136).** As built, the reported selection came from Safari's engine:
+WebKit knows only `-webkit-user-select`, so the cards' and rows' `user-select: none` had no effect there,
+and the browser's own text selection, which starts with the press, ran along with the drag. Chromium
+honours the unprefixed property and started no selection on a card or a row, but it left text that was
+already selected highlighted during the drag. The `pointerdown` itself is not prevented, as its default
+gives the source the focus. After Esc the root element gets its style back at once, while the button is
+still down; WebKit would then start a selection from the row, which is why `selectstart` stays cancelled
+until the release.
```
