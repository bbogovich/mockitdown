---
id: F-22
title: Designer demo and help on the published site
status: active
version: 0.17.0
rev: 0
page: FEAT.3
slot: features
order: 7
hash: 27e844c635c1
family: design-tools
source: [SRC-24]
requires: [F-14, F-19, F-20]
---

G1: People deciding whether to use the design tools need to try them without installing anything, and need to learn how to use them.
C1: The published site has a Designer header tab, directly after the first tab and before Gallery, in both the documentation site and the example site; it opens the designer demo at its own address beside the gallery.
C2: The designer demo runs the complete design tools — canvas, outline, inspector, element gallery, code view and commands — in the browser on a sample design document, filling the window below a slim header, from static files only.
C3: The sample design document shows what the tools can do: several mockups arranged in at least two sections, in at least two packs, with a reusable component, a list built from data and a form.
C4: A visitor's edits are kept only in that visitor's browser and restored when they come back; Reset brings back the sample, Open loads a design document from disk, and Save downloads the current one.
C5: A help screen explains how to use the design tools: moving around the canvas, mockups and frames, sections, selecting and editing, adding elements from the gallery, the inspector, the code view, every command with its keyboard shortcut, undo and redo, Preview, diagnostics, and saving work.
C6: The designer opens the help screen from a Help button in its toolbar; the help screen leads back to the designer, and a visitor's work is intact after visiting it.
C7: The designer element shows a Help button only when its host names a help address, so any application embedding the designer can link to its own help.
AC1: In both published sites the header tabs read, in order, the first tab, Designer, Gallery, Definition, Specification, Implementation, Reference, and the Designer tab opens the designer demo.
AC2: On the published site the designer demo renders the sample with no failed request and no error diagnostic; selecting an element on the canvas selects it in the outline and shows it in the inspector, dragging a gallery card inserts an element, and Undo removes it again.
AC3: An edit survives a reload of the page; Reset restores the sample; a document saved with Save and loaded with Open is the same document.
AC4: The help screen has a section for each topic of C5 and names every command the designer offers with its shortcut; a test fails when a command is missing from it.
AC5: Opening the help screen from the designer and returning keeps the visitor's edits.
AC6: A designer element with no help address shows no Help button; with one, its Help button opens that address.
