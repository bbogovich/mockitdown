---
id: A-WEB-2.CR-3
target: A-WEB-2
kind: revision
version: 0.30.1
date: 2026-12-17
issue: "#239"
summary: "As built (#239): loadAssetsFromUrl keeps at most 16 requests in flight (K2); 131 parallel requests overran a listen queue of 128"
from: ce2de008569c
to: 9fb65b1cb9fc
---

## Clauses

@ K2 edit
~ `loadAssetsFromUrl` MUST share one load among calls with the same base, MUST forget a failed load so it can be retried, [-and -]MUST reject naming the URL and HTTP status of a file it cannot [-fetch.-]{+fetch, and MUST keep at most 16 of its requests in flight at once (as built, #239: with 63 packs a load asks for 131 files, and a server's listen queue of 128 on macOS reset the connections beyond it).+}

## Files

(none)
