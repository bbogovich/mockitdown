---
id: TC-2
title: The gallery and the designer, automated
verifies: [C7, C8, C9]
---

1. Browser test: the side panel lists each platform's entry in its group; selecting one shows only its elements, drawn in its
   form, and only its examples; every entry of every pack renders without a diagnostic (R-WEB-004.TC-1).
2. The fragment selects pack and platform and survives a reload; `#pack=<id>` alone selects the default platform.
3. Designer: choosing a platform sets the pack and the default device, and the gallery of elements lists that platform's.
