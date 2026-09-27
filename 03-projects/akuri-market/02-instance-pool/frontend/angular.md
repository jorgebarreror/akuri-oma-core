# Instance Pool — Angular (frontend, web)

> File: 02-instance-pool/frontend/angular.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket mobile-first web surface (Angular 22 standalone), a single app `akuri-market`.

2. **repo-location** — where it lives
   - `akuri-market-frontend/` in `akuri-market-monorepo/`.

3. **entry-point** — its entry point / main
   - `akuri-market-frontend/src/main.ts`; routes in `src/app/app.routes.ts`.

4. **naming** — how it is named in code, scripts, config
   - `akuri-market` in `pnpm-workspace.yaml`; scripts `dev`/`build`/`start` in its `package.json`; feature pages under `src/app/modules/<name>/`.

5. **version-reality** — declared version matches the real one
   - `@angular/core ^22.x` matches tech-stack `frontend/angular/angular-22.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — a standalone Angular workspace, independent from the Capacitor wrapper and the backend; consumes the backend ONLY through `shared/api-sdk`.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).