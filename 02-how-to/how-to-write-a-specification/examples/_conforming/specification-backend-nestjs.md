# Specification — Backend NestJS (construction)

> File: 02-how-to/how-to-write-a-specification/examples/_conforming/specification-backend-nestjs.md
> Element-id: `backend.nestjs.api` · Version: 11
> Level: L4 (per-technology) · Area: A2 (declares)

1. **layer** — backend
2. **tech** — nestjs
3. **element-id** — `backend.nestjs.api`
4. **spec-kind** — full
5. **rules** — ONLY the strict invariants (few, MUST, no exception):
   - `rules/canonical-files/` (whitelist boundary: package.json, nest-cli.json, tsconfig*.json, dist/, node_modules/)
   - `rules/dual-status/` (recordStatus + workflowStatus orthogonal, never conflated)
   - `rules/no-put/` (only PATCH, never PUT)
   - `rules/cross-module/` (no direct import between modules; only shared ports or event emitter)
   - `rules/zero-entities/` (DTO-only in controllers; entities never cross the controller boundary)
   - `rules/domain-pure/` (entities with zero external dependencies)
6. **how-tos** — the construction conventions are SPECIFICATIONS, so they live here, NOT in rules:
   - `how-tos/how-to-structure-a-module/` (module-structure: domain/application/infrastructure, supradomain grouping)
   - `how-tos/how-to-name/` (naming: kebab files / Pascal classes / UPPER consts)
   - `how-tos/how-to-build-endpoints/` (controllers-endpoints: thin controller, typed DTOs, swagger, pagination)
   - `how-tos/how-to-write-a-use-case/` (logic 100% in use-cases, one action per file, execute())
   - `how-tos/how-to-write-tests/` (test-files: __tests__/unit|e2e, *.spec.ts)
   - `how-tos/how-to-create-entity/`, `how-tos/how-to-create-ports-adapters/`, `how-tos/how-to-create-controller/`, `how-tos/how-to-document-module/`
7. **orchestrators** — `orchestrators/orchestrate-create-principal-entity/` (preconditions → how-tos in canonical order → bundled rules per step), `orchestrators/orchestrate-create-standard-crud/`
8. **coherence** — declares `@nestjs/core ^11.0.1` MUST match `invesnetwork-backend/package.json` (A3); instance location `invesnetwork-backend/`, entry `src/main.ts` MUST match `02-instance-pool/backend/nestjs.md`.