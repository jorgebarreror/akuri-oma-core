# Instance Pool — akuri-back (backend, sandbox)

> File: 02-instance-pool/backend/akuri-back.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket sandbox backend (NestJS 11), the methodology test-bed mirroring the integrated
     backend against an isolated SQLite/Prisma store.

2. **repo-location** — where it lives
   - `akuri-back/` in `akuri-market-monorepo/`.

3. **entry-point** — its entry point / main
   - `akuri-back/src/main.ts` (sandbox port).

4. **naming** — how it is named in code, scripts, config
   - `akuri-back` in `pnpm-workspace.yaml`; scripts `dev`/`build`/`start` in its `package.json`; modules under `src/modules/<supradomain>/<name>/`.

5. **version-reality** — declared version matches the real one
   - `@nestjs/core ^11.x` matches tech-stack `backend/nestjs/nestjs-11.md` (L3); `@prisma/client ^6.x` matches `persistence/sqlite-prisma`.

6. **independent-core** — confirms it is an independent core
   - Yes — a distinct sandbox core, isolated from production (SQLite/Prisma only; NEVER Data Connect/Firestore).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).