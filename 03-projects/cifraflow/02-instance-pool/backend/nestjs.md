# Instance Pool — cifraflow-backend (NestJS — REAL)

> File: 02-instance-pool/backend/nestjs.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The CifraFlow backend (NestJS 11 API), one backend for the whole platform. The PRODUCTION
     API; persistence via Data Connect (`persistence.dataconnect`).

2. **repo-location** — where it lives
   - `cifraflow-backend/` in `cifraflow-monorepo/`.

3. **entry-point** — its entry point / main
   - `cifraflow-backend/src/main.ts`.

4. **naming** — how it is named in code, scripts, config
   - `cifraflow-backend`; NestJS modules grouped by supradomain (`src/modules/<supradomain>/<name>`);
     Data Connect connectors under `dataconnect/connectors/<domain>`; admin SDK in
     `src/core/dataconnect-admin-generated/`.

5. **version-reality** — declared version matches the real one
   - `@nestjs/core ^11.0.1` matches tech-stack `backend/nestjs/nestjs-11.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — single independent backend core; all platform surfaces consume it via the API.

## Data Connect emulator (local dev)

- **Firebase project**: `cifraflow-development`.
- **Config**: `firebase.json` (`emulators.dataconnect`) — port **9399**, `postgresPort` **5432**,
  `dataDir` `dataconnect/.dataconnect/pgliteData`, hub port **4400**.
- **Postgres mode**: embedded **pglite** (no `FIREBASE_DATACONNECT_POSTGRESQL_STRING` set, no
  `cloud-sql-proxy`), isolated from any Cloud SQL. Schema is compiled from `dataconnect/schema/` on
  every start (DDL applied automatically; no pending migration queue).
- **Start**: `firebase emulators:start --only dataconnect --project cifraflow-development` from
  `cifraflow-backend/`. Backend connects via `DATA_CONNECT_EMULATOR_HOST=localhost:9399`.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).