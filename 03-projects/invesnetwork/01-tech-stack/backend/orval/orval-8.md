# Tech-Stack — Orval 8 (library, backend)

> File: 01-tech-stack/backend/orval/orval-8.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `library.orval` — Orval, an API SDK generation library (library; lives in the layer that uses it — backend, generating the client consumed by frontends). Real version `orval ^8.8.1` in `invesnetwork-platform/package.json`.

2. **major-version** — real version read from the repo
   - 8 — `orval ^8.8.1`. File named `orval-8.md`.

3. **layer** — persistence | backend | frontend
   - backend (generates the API SDK consumed by the frontends; it lives where the OpenAPI source is).

4. **scope-role** — what this technology is FOR
   - Generates the type-safe API SDK (the `api-sdk` bridge) from the backend OpenAPI spec, so pages/state never call HTTP directly.

5. **capabilities** — what features may rely on it providing
   - Generated clients, type-safe endpoints, axios/fetch adapters, per-domain generated SDK consumed by `frontend.angular.shared-lib`/`api-sdk`.

6. **depends-on** — dependency registry
   - `backend.nestjs.api` (OpenAPI source); consumed by `frontend.angular.*` via the shared api-sdk.

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `orval.config.*`, generated SDK output, OpenAPI spec source.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - backend/orval: orval-config, sdk-generation, api-sdk-bridge (only backend contact).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).