# Tech-Stack — Data Connect v1 (persistence)

> File: 01-tech-stack/persistence/dataconnect/dataconnect-v1.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `persistence.dataconnect` — Firebase Data Connect (Cloud SQL PostgreSQL), the operational
     relational DB of the CifraFlow platform.

2. **major-version** — real version read from the repo
   - v1 — `specVersion: "v1"` in `cifraflow-backend/dataconnect/dataconnect.yaml`.

3. **layer** — persistence | backend | frontend
   - persistence.

4. **scope-role** — what this technology is FOR
   - The operational relational store behind the business modules: content catalog metadata,
     conversion rates, scoring events, accumulators, rewards, institutional data, subscriptions.
     Accessed ONLY through the backend's single Data Connect wrapper (`core/dataconnect`) and
     per-connector repositories (`*.dc.repository.ts`).

5. **capabilities** — what features may rely on it providing
   - Relational schema per connector (`./schema/*.gql`), queries/mutations per connector dir
     (`./main`, `./connectors/<domain>`), idempotent writes, transactions, UUID keys.

6. **depends-on** — dependency registry
   - Cloud SQL instance `cifraflow-pg-sandbox` (database `cifraflow-database`); consumed by
     `backend.nestjs.api` (admin SDK via `firebase-admin/data-connect`).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `dataconnect/dataconnect.yaml`, `dataconnect/schema/*.gql`, `dataconnect/main/*.gql`,
     `dataconnect/connectors/<domain>/*.gql`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence: canonical-files, connectors-per-domain, no-host-content (schema stores metadata
     and URLs only — never content resources).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).