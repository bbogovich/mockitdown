---
id: TC-3
title: The maintainer's npm steps
verifies: [C9]
---

Inspection of the implementation site's Build and publish page (`implementation/narrative/build-publish.md`,
section TypeScript releases), at each audit and whenever the npm procedure changes. It gives, in order:
creating the npm account with two-factor authentication; the first publish from the maintainer's machine
(`npm login`, then `npm publish --access public` in `typescript/` after `npm ci`, `npm run build` and
`npm test`, or `npm stage publish` and `npm stage approve`); adding the trusted publisher on npmjs.com
(user `bbogovich`, repository `mockitdown`, workflow `release-ts.yml`, environment `npm`) no more than
2 days before the next tag; then "Require two-factor authentication and disallow tokens"; the steps of a
release (`git tag -a ts-vX.Y.Z`, push the tag, watch the run); and, when the npm publish fails after the
GitHub release exists, the next patch version (ADR-23.C1). It cites
<https://docs.npmjs.com/trusted-publishers/> and <https://docs.npmjs.com/staged-publishing/>.
