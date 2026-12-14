The pure half of the design tools: the `.mkdesign` format and the session every component shares. It is
the part a host uses without a browser, for example to validate and save a document in an Electron main
process.

`DesignSession` (`session.ts`) holds the state and the public methods and hands the work to modules that
never import it: each reads and calls the session through a narrow host object. The command layer is one
of them, `session-commands.ts` with its `CommandHost`, beside the undo history, the mockup operations and
the section operations.
