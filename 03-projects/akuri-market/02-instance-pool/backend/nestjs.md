# Instance Pool — NestJS backend (integrated)

> File: 02-instance-pool/backend/nestjs.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The integrated AkuriMarket backend (NestJS 11 API), one backend for the product.

2. **repo-location** — where it lives
   - `akuri-market-backend/` in `akuri-market-monorepo/`.

3. **entry-point** — its entry point / main
   - `akuri-market-backend/src/main.ts`.

4. **naming** — how it is named in code, scripts, config
   - `akuri-market-backend` in `pnpm-workspace.yaml`; scripts `dev`/`build`/`start` in its `package.json`; NestJS module per supradomain (`src/` grouped by domain).

5. **version-reality** — declared version matches the real one
   - `@nestjs/core ^11.x` matches tech-stack `backend/nestjs/nestjs-11.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — single independent backend core; all frontends consume it via the API.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).