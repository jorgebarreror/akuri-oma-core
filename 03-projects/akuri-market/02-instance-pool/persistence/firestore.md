# Instance Pool — Firestore (persistence)

> File: 02-instance-pool/persistence/firestore.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket NoSQL store for cache/logs/telemetry (NOT the primary relational store).

2. **repo-location** — `akuri-market-backend/` (config `firebase.json`; `firestore.rules`, `firestore.indexes.json`).

3. **entry-point** — Firebase Admin SDK consumed inside the integrated backend.

4. **naming** — cache/log/telemetry collections per the field-naming rules; no primary relational use.

5. **version-reality** — managed cloud doc store (no file major); SDK versions recorded in the stack manifest.

6. **independent-core** — yes: a NoSQL sibling of Data Connect, used for cache/logs/telemetry only.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).