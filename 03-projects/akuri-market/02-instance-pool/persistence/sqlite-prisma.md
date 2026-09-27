# Instance Pool — SQLite + Prisma (persistence, sandbox)

> File: 02-instance-pool/persistence/sqlite-prisma.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket sandbox relational store (SQLite via Prisma ORM) for `akuri-back`.

2. **repo-location** — `akuri-back/prisma/` (`schema.prisma`, `dev.db`).

3. **entry-point** — Prisma client generated from `schema.prisma`, consumed inside `akuri-back` adapters.

4. **naming** — sandbox store; mirrors the operational DB shape but isolated.

5. **version-reality** — `@prisma/client ^6.x` matches tech-stack `persistence/sqlite-prisma/sqlite-prisma-6.md` (L3).

6. **independent-core** — yes: sandbox-only, never connects to Data Connect/Firestore (isolation policy — MUST).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).