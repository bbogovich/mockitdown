---
id: F-5
title: Embedded external assets
status: active
version: 0.25.2
rev: 2
page: FEAT.1
slot: features
order: 5
family: authoring
source: [SRC-2]
requires: [F-2]
hash: 613a9d117f4f
pins: [definition@0.25.0]
---

G1: Mockups need real imagery — photos, logos, avatars, maps — referenced from the site's files or the web.
C1: An element that shows an image accepts a reference to a local file or a remote URL.
C2: Local images are found relative to the page's or library's directory and the site's configured asset directories.
C3: Local images are embedded into the rendered page at build time, so the mockup works at any page URL and offline.
C4: A file larger than the embed limit (2,000,000 bytes by default, set by the site option `max_embed_bytes`) is linked instead of embedded, and a warning names the file, its size and the limit.
C5: References that are not images or that use unsafe schemes are refused.
C6: Framework and SF Symbols-style icon names render as built-in icons without external assets.
AC1: `Image("assets/team.jpg")` with the file under an asset directory shows the photo in the built page without the site copying the image.
AC2: A missing image is reported and drawn as an image placeholder.
AC3: `Image("javascript:…")` is refused with a warning.
AC4: With the default limit, an image of 1,999,999 bytes is embedded in the built page, one of 2,000,001 bytes is linked and produces a warning naming its size and the limit.
