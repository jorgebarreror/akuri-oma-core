# Instance Pool — Firestore (persistence, cache/logs/telemetry)

> File: 02-instance-pool/persistence/firestore.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Status: DEPRECATED — NOT ACTIVE.** This instance is NOT part of the active pool. Active
> persistence is only `sqlite-prisma` (sandbox) and `dataconnect` (real). Kept for reference only.

## Fields

1. **instance** — the Firebase Firestore NoSQL document store of the ecosystem, used as
   cache/logs/telemetry and non-relational reads ALONGSIDE (never instead of) the operational Data
   Connect DB (`persistence.firestore` in the L3 stack). Real consumers inside the integrated
   backend: audit logs (`src/core/utility`) and the invitation domain
   (`src/modules/core/substrate/invitation` Firestore repositories).

2. **repo-location** — `invesnetwork-monorepo/invesnetwork-backend/` (config `firebase.json` +
   `firestore.indexes.json` at repo root); persistence modules under
   `src/modules/<supradomain>/<module>/infrastructure/persistence/firestore/` and
   `.../infrastructure/repositories/*.firestore.repository.ts`.

3. **entry-point** — `invesnetwork-backend/firebase.json` (the `firestore` service block pointing to
   `firestore.indexes.json`); runtime access via the Firebase Admin SDK in NestJS services.

4. **naming** — consumed through the Firebase Admin SDK (`firebase-admin`); utility audit-log via
   `utility.firestore.module/service`; invitation via repositories named `*.firestore.repository.ts`.

5. **version-reality** — `firebase-admin ^13.6.0` / `firebase ^12.13.0` (managed doc store, no
   file-named major band) matches tech-stack `persistence/firestore/firestore.md` (L3).

6. **independent-core** — yes: Firestore is an independent persistence core, separate from the Data
   Connect relational instance; it is never the source of truth for relational business records
   (rule no-primary-relational-use).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).