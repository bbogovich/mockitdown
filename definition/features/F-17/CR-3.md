---
id: F-17.CR-3
target: F-17
kind: revision
version: 0.28.0
date: 2026-12-17
issue: "#238"
summary: TypeScript releases also published to the npm registry through trusted publishing (#238, SRC-35)
from: 656547104525
to: 48baef4030c8
---

## Clauses

@ meta.source
- [SRC-8, SRC-18]
+ [SRC-8, SRC-18, SRC-35]
@ C8 insert after AC6
+ Each release of the TypeScript variant is published to the npm registry under the name `mockitdown`, from the project's release workflow without a stored password or token, so that `npm install mockitdown` installs it.
@ AC7 insert after C8
+ After a release, `npm install mockitdown@X.Y.Z` in an empty project installs the same files as the GitHub release archive of that version, and the npm package page shows that it was published from the project's GitHub workflow.

## Files

(none)
