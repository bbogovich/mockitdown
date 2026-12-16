---
id: R-DEV-002.CR-3
target: R-DEV-002
kind: correction
version: 0.26.13
date: 2026-12-15
issue: "#193"
summary: "as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform"
from: f00f0e303821
to: bbd1a8e4096c
---

## Clauses

@ C1 edit
~ The figure assembler MUST take the device form from the `device` fence attribute or render option, else from `@Screen(device:)`, else from the {+figure's `platform` (its default device, R-PACK-047.C4), else from the +}configured default device (`default_device`), else from the pack's default `device`.

## Files

(none)
