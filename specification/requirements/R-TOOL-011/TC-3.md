---
id: TC-3
title: Both appearances in a frame's width
verifies: [C1, C14]
---

Browser test (`canvas.spec.mjs`, IT-69) on `pages/designer.html` at 1280 × 800 with a document of two
phone mockups 480 units apart ("Sign in" at 40, 160 and "Trails" at 520, 160 in the section "Phones",
0, 0, 960 × 1120) and a fit mockup ("Note" at 40, 1240 in "Notes", 0, 1200, 960 × 600), in Preview
mode: with Light every rendering has one cell and the phone frames are 393 wide; with Both every
rendering has two cells, every frame keeps its x, y and Light width (393, 393 and Note's own), no two
frames intersect, each lies inside its section, and a phone frame is no taller than in Light; Light
again gives back the Light widths, and Both after Dark the same Both widths.
