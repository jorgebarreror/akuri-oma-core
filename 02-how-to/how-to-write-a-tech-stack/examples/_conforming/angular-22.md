# Tech Stack — Angular 22 (frontend)

> File: examples/_conforming/angular-22.md
> Produced by: `how-to-write-a-tech-stack.template.md`
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `frontend.angular.admin` (element-id), Angular the framework as implemented in this project's platform workspace.

2. **major-version** — real version read from the repo
   - 22, read from `projects/<app>/package.json` dependency `@angular/core`.

3. **layer** — persistence | backend | frontend
   - frontend.

4. **scope-role** — what this technology is FOR
   - Renders the admin surfaces: hierarchical routes, lazy pages, design-system consumption.

5. **capabilities** — what features may rely on it providing
   - Lazy route modules, standalone pages, OnPush change detection, i18n via Translate service.

6. **depends-on** — dependency registry
   - `library.design-system` for OMA tokens and components; `frontend.api-sdk` as the only backend bridge.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `angular.json`, `projects/*/package.json`, `tsconfig*.json`, `src/app/app.routes.ts`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend: hierarchical-routes, page-standalone, design-system-consumption, no-mock-data.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).