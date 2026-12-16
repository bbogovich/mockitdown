---
id: F-14.CR-7
target: F-14
kind: additive
version: 0.26.0
date: 2026-12-16
issue: "#222"
summary: "define and specify (#222): pack group order (Web alphabetical, Desktop by market share), Retro Mobile group, History section with cited pages (SRC-33)"
from: cbea1259dcd0
to: a5193029bd87
---

## Clauses

@ meta.source
- [SRC-2, SRC-6, SRC-24]
+ [SRC-2, SRC-6, SRC-24, SRC-33]
@ C10 insert after AC8
+ The packs of the Web group are listed in alphabetical order of the name shown, wherever the groups are listed (SRC-33#web).
@ C11 insert after C10
+ The packs of the Desktop group are listed by the desktop market share of the system they belong to — Windows, macOS, Linux — followed by the toolkits that run on several systems (SRC-33#market-share).
@ C12 insert after C11
+ A Retro Mobile group follows the Retro group and lists the handheld systems of the past — the Newton, Palm OS, Windows CE and BlackBerry packs — in chronological order, each named with the year of the version it imitates, as the Retro packs are (SRC-33#retro-mobile).
@ AC10 insert after C12
+ In the User guide menu, the Reference menu, the gallery's side panel and the designer's pack choice, the Web packs read in alphabetical order, ignoring case.
@ AC11 insert after AC10
+ In the same places the Desktop packs read Windows first, then the macOS entries, then the Linux desktops, then Qt and Avalonia; the market share figures behind the order and their source are written down with the date checked.
@ AC12 insert after AC11
+ In the same places a Retro Mobile group follows Retro and lists Newton OS 2.1 (1997), Palm OS 3.5 (2000), Pocket PC 2002 (2001) and BlackBerry OS 5 (2009), in that order, each label showing its year, and the Mobile group no longer lists them; links made before to their pages still open them.

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -5 +5,7 @@
 language tour and a custom-components page, all checked by the test suite.
+
+**Order of the groups (SRC-33).** The Web packs are listed alphabetically, so that a reader finds a framework by
+name. The Desktop packs follow the share of the system they belong to — Windows, then macOS, then Linux — and the
+toolkits for several systems come last; the figures behind this (StatCounter, November 2026) are kept with the
+specification. The four handhelds of the past (Newton, Palm OS, Windows CE, BlackBerry) leave Mobile for a Retro
+Mobile group that reads like Retro: in order of time, each with its year.
```
