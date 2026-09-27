# Tech-Stack — NestJS 11 (backend)

> File: 01-tech-stack/backend/nestjs/nestjs-11.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

## Fields

1.. **technology** — the implementation actually used
   - `backend.nestjs.api` — NestJS, the API framework of the AkuriMarket backend.

2.. **major-version** — real version read from the repo
   - 11 — `@nestjs/core ^11.x` in `akuri-market-backend/package.json`.



3.. **layer** — persistence | backend | frontend
   - backend.



4.. **scope-role** — what this technology is FOR
   - Exposes the business API consumed by all frontends (web + mobile); modules grouped by supradomain; hexagonal architecture; strict use-cases; DTO/zero-entities in controllers.



5.. **capabilities** — what features may rely on it providing
   - HTTP endpoints (extendable per feature), use-case orchestration, domain errors, cross-module communication via ports/adapters, AI/OCR integration via a declared backend use-case (probabilistic proposer; the deterministic gate is the test suite), Firebase Auth validation, emitters.



6.. **depends-on** — dependency registry
   - `persistence.dataconnect` (Data Connect for data); `persistence.firestore` (cache/logs/telemetry); `persistence.sqlite-prisma` (sandbox only); `library.orval` (SDK generation from OpenAPI).



7.. **canonical-files** —thel technology-native file inventory (whitelist)
   - `package.json`, `nest-cli.json`, `tsconfig*.json`, `src/main.ts`, `dataconnect/dataconnect.yaml`.



8.. **compliance** —thel rule bricks that govern this tech, grouped per layer
   - backend: canonical-files, source-layout, module-structure, controllers-endpoints,, use-cases,, domain-errors,, cross-module-communication,, no-put ((PATCH,, dual-status,, pagination,, audit-fields,, ai-propose-deterministic-gate.



## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes;;this guarantees (L1 rule 9.