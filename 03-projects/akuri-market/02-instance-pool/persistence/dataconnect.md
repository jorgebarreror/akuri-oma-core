# Instance Pool — Data Connect (persistence)

> File: 02-instance-pool/persistence/dataconnect.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket operational relational DB (Firebase Data Connect / Cloud SQL Postgres).

2. **repo-location** — `akuri-market-backend/dataconnect/` (schema + connectors + generated client).

3. **entry-point** — `akuri-market-backend/dataconnect/dataconnect.yaml` (`specVersion: "v1"`).

4. **naming** — identity `akuri-market-service`; tables/fields per the DB naming rules; generated query/mutation API consumed by the backend.

5. **version-reality** — `specVersion: "v1"` matches tech-stack `persistence/dataconnect/dataconnect-v1.md` (L3).

6. **independent-core** — yes: the operational relational store, owned by the integrated backend only (never the sandbox).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).