# Instance Pool — the project's platform Angular core

> File: examples/_conforming/project-platform-angular.md
> Produced by: `how-to-write-a-instance-pool.template.md`
> Level: L4

Fill this form to produce a conforming instance-pool artifact.

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The admin Angular 22 core, deployed as the project's `platform` app.

2. **repo-location** — where it lives
   - `projects/platform/`, entry routed by `src/app/app.routes.ts`.

3. **entry-point** — its entry point / main
   - `projects/platform/src/main.ts`.

4. **naming** — how it is named in code, scripts, config
   - `platform` in `angular.json` targets, npm scripts `build:platform` and `start:platform`, standalone page module prefix `pf_`.

5. **version-reality** — declared version matches the real one
   - `@angular/core` in `projects/platform/package.json` is `22.x`, matching `frontend.angular.admin` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — this core is independent of the public and legal cores; each has its own `tsconfig` and routes.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).