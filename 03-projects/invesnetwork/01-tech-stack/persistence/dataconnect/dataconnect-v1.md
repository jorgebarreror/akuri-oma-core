# Tech-Stack — Firebase Data Connect v1 (persistence)

> File: 01-tech-stack/persistence/dataconnect/dataconnect-v1.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `persistence.dataconnect` — Firebase Data Connect (the implementation actually used; the underlying Cloud SQL / Postgres is HOW it works, not the declared technology).

2. **major-version** — real version read from the repo
   - v1 — `specVersion: "v1"` in `invesnetwork-backend/dataconnect/dataconnect.yaml`.

3. **layer** — persistence | backend | frontend
   - persistence.

4. **scope-role** — what this technology is FOR
   - Operational database of the ecosystem: relational persistence, generated query/mutation API consumed by the backend, DB-structural rules (table/field naming, generated-id, audit columns, queries).

5. **capabilities** — what features may rely on it providing
   - Relational storage, generated queries/mutations, transactionality, identity (generated-id), audit columns, Data Connect GQL clients.

6. **depends-on** — dependency registry
   - `backend.nestjs.api` (consumes the generated client); `persistence.firestore` (cache/logs/telemetry) and `persistence.filestorage` (media) as siblings.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `dataconnect.yaml`, `.schema/`, `.connectors/`, generated clients.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence: canonical-files, db-table-naming, field-naming, generated-id, audit-columns, queries.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).