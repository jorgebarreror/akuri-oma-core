# Instance Pool — Data Connect persistence

> File: 02-instance-pool/persistence/dataconnect.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The Firebase Data Connect operational database instance of the CifraFlow platform.

2. **repo-location** — where it lives
   - `cifraflow-backend/dataconnect/`.

3. **entry-point** — its entry point / main
   - `cifraflow-backend/dataconnect/dataconnect.yaml` (the Data Connect config + schema source).

4. **naming** — how it is named in code, scripts, config
   - identity `serviceId: "cifraflow-service"`, location `us-east4`; schema `./schema/*.gql`;
     connectors `./connectors/<domain>` (communications-hub, templates-hub, gaming-core, …) plus
     `./main` (academic, billing, content, gaming, institution, sponsor, subscriptions, tenant, …).
     Production Cloud SQL: instance `cifraflow-pg-sandbox`, database `cifraflow-database` (only the
     real deployed backend uses it; the local emulator never does).

5. **version-reality** — declared version matches the real one
   - `specVersion: "v1"` matches tech-stack `persistence/dataconnect/dataconnect-v1.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — one operational relational DB instance; the backend is its only consumer.

## Data Connect emulator (local dev)

- **Firebase project**: `cifraflow-development`.
- **Config**: `firebase.json` (`emulators.dataconnect`) — SQL Connect port **9399**,
  `postgresPort` **5432**, `dataDir` `dataconnect/.dataconnect/pgliteData`, hub port **4400**.
- **Postgres mode**: embedded **pglite** (no `FIREBASE_DATACONNECT_POSTGRESQL_STRING`, no
  `cloud-sql-proxy`) — fully isolated from Cloud SQL; schema compiled from `dataconnect/schema/` on
  every start (DDL applied automatically, no pending migration queue).
- **Start**: `firebase emulators:start --only dataconnect --project cifraflow-development` from
  `cifraflow-backend/`. Backend connects via `DATA_CONNECT_EMULATOR_HOST=localhost:9399`.
- Same convention as InvesNetwork (both projects use embedded pglite).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).