---
id: R-WEB-006.CR-3
target: R-WEB-006
kind: correction
version: 0.26.28
date: 2026-12-16
issue: "#221"
summary: "as built (#221): the package version has one source, pyproject.toml (C11, TC-5); the gallery home page installs the TypeScript library from a build, naming a release only where one is listed (C4)"
from: 7ca0d2c51ae5
to: 6b7da7ec631b
---

## Clauses

@ C4 edit
~ The home page MUST give a short note on using the TypeScript library in a project: installing it [-from-]{+as+} the archive [-attached-]{+`npm+} [-to-]{+pack` writes from a build of the repository, with+} a GitHub release [-(R-WEB-007),-]{+(R-WEB-007, a tag `ts-vX.Y.Z`) named as the same archive only where the releases page lists one,+} loading the shared assets with `loadAssetsFromUrl`, and a `<mockitdown-mockup pack="…">` element holding a `<script type="text/mockitdown">` child, shown as a code block of at most fifteen lines.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -14,3 +14,5 @@
 3. A code block contains `loadAssetsFromUrl`, `<mockitdown-mockup pack=` and
-   `<script type="text/mockitdown">`, and has at most fifteen lines; a link's `href` is
+   `<script type="text/mockitdown">`, and has at most fifteen lines; the usage section names
+   `npm run build`, `npm pack`, `npm install` and `ts-vX.Y.Z`, and does not tell the reader to download
+   an archive attached to a release; a link's `href` is
    `https://github.com/bbogovich/mockitdown/releases` and another's ends with `typescript/README.md`
--- a/prose.md
+++ b/prose.md
@@ -11,2 +11,4 @@
 
+Installing (C4) follows `typescript/README.md`: no TypeScript release has been made, so the page sends the reader to the build and names a release only as the same archive, where one is listed (#221).
+
 **Verification.** TC-1.
```
