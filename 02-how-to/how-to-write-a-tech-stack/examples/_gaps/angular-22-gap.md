# Tech Stack — Angular 22 (deliberately NON-conforming)

> File: examples/_gaps/angular-22-gap.md

Deliberately non-conforming tech-stack. It is rejected: the declared version
is left empty and a placeholder remains.

## Fields

1. **technology** — the implementation actually used
   - `frontend.angular.admin`.

2. **major-version** — real version read from the repo
   - _fill here_

3. **layer** — persistence | backend | frontend
   - frontend.

4. **scope-role** — what this technology is FOR
   - Renders admin surfaces.

5. **capabilities** — what features may rely on it providing
   - Lazy routes, standalone pages, OnPush.

6. **depends-on** — dependency registry
   - `library.design-system`; `frontend.api-sdk`.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `angular.json`, `tsconfig*.json`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend: hierarchical-routes, page-standalone.

## Deterministic gate
- run `deterministic/check.py <artifact>` — expected FAIL (empty major-version).