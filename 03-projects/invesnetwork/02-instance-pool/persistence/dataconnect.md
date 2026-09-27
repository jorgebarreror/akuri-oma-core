# Instance Pool — Data Connect persistence

> File: 02-instance-pool/persistence/dataconnect.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

Fill this form to produce a conforming instance-pool artifact.

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The Firebase Data Connect operational database instance of the ecosystem.

2. **repo-location** — where it lives
   - `invesnetwork-backend/dataconnect/`.

3. **entry-point** — its entry point / main
   - `invesnetwork-backend/dataconnect/dataconnect.yaml` (the Data Connect config + schema source).

4. **naming** — how it is named in code, scripts, config
   - identity `serviceId: "invesnetwork-service"`, location `us-east4`; connectors `./connectors/<domain>` (iam, user, property, financial, …).

5. **version-reality** — declared version matches the real one
   - `specVersion: "v1"` matches tech-stack `persistence/dataconnect/dataconnect-v1.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — one operational relational DB instance; the backend is its only consumer.

## Data Connect emulator (local dev)

- **Firebase project**: `invesnetwork-development`.
- **Config**: `firebase.json` (`emulators.dataconnect`) — SQL Connect port **10400**,
  `postgresPort` **5434**, `dataDir` `dataconnect/.dataconnect/pgliteData`, hub port **4401**.
- **Postgres mode**: embedded **pglite** (no `FIREBASE_DATACONNECT_POSTGRESQL_STRING`, no
  `cloud-sql-proxy`) — fully isolated from Cloud SQL; schema compiled from `dataconnect/schema/` on
  every start (DDL applied automatically, no pending migration queue).
- **Start**: `firebase emulators:start --only dataconnect --project invesnetwork-development` from
  `invesnetwork-backend/`. Backend connects via `DATA_CONNECT_EMULATOR_HOST=localhost:10400`
  (`.env.local`).
- Same convention as CifraFlow (both projects use embedded pglite).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).