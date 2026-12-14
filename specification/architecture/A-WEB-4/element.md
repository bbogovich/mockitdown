---
id: A-WEB-4
title: Design document and session module
status: active
version: 0.25.2
rev: 1
page: ARCH.3
slot: elements
order: 5
hash: 3c04ce533acd
level: module
refs: [A-WEB-1]
---

P1: provides: the module `dist/design.js` (subpath `mockitdown/design`, `typescript/src/design/`): `readDesign`, `writeDesign`, `newDesign`, `mockupOptions` and `DesignSession` with its history and commands, the command layer (the command list, a prompt's choices, running a command by name and applying its plan) in `typescript/src/design/session-commands.ts`
U1: uses A-WEB-1 — parse, re-parse, edit and render the mockups' code, and the role rules
K1: The module MUST NOT access the DOM, the network or the file system, so that a desktop shell's main process can use it in Node.
K2: The session MUST change a mockup's code only through edit operations, commands and code changes it records in its history.
