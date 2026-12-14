---
id: A-WEB-4.CR-1
target: A-WEB-4
kind: revision
version: 0.25.2
date: 2026-12-14
issue: 164
summary: "as built (#164): the command layer of DesignSession in its own module, typescript/src/design/session-commands.ts"
from: f300710611f1
to: 3c04ce533acd
---

## Clauses

@ P1 edit
~ provides: the module `dist/design.js` (subpath `mockitdown/design`, `typescript/src/design/`): `readDesign`, `writeDesign`, `newDesign`, `mockupOptions` and `DesignSession` with its history and [-commands-]{+commands, the command layer (the command list, a prompt's choices, running a command by name and applying its plan) in `typescript/src/design/session-commands.ts`+}

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -3 +3,6 @@
 process.
+
+`DesignSession` (`session.ts`) holds the state and the public methods and hands the work to modules that
+never import it: each reads and calls the session through a narrow host object. The command layer is one
+of them, `session-commands.ts` with its `CommandHost`, beside the undo history, the mockup operations and
+the section operations.
```
