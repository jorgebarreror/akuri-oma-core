# Tech-Stack — PrimeNG 21 (library, frontend)

> File: 01-tech-stack/frontend/primeng/primeng-21.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `library.primeng` — PrimeNG, a library (not a layer; it lives in the layer that uses it — frontend). Real version `primeng ^21.1.1` in `invesnetwork-platform/package.json`.

2. **major-version** — real version read from the repo
   - 21 — `primeng ^21.1.1`. File named `primeng-21.md`.

3. **layer** — persistence | backend | frontend
   - frontend (library consumed by the Angular surfaces).

4. **scope-role** — what this technology is FOR
   - Premium UI components (data tables, overlays, charts) beyond the design-system primitives.

5. **capabilities** — what features may rely on it providing
   - Complex components (table, tree, calendar, file-upload, chart), theming, accessibility baked in.

6. **depends-on** — dependency registry
   - `frontend.angular.shared-lib` (design-system; PrimeNG composes with it).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `primeng` entries in `package.json`, theme imports in the design-system/mockup files.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend: primeng-consumption (via the design-system, never page-direct unless allowed).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).