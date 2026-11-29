# nest-classic

Classic NestJS: feature modules with `*.module.ts`, `*.controller.ts` and
`*.service.ts`; services own data access and logic; `core/` for infrastructure and
`shared/` (or `common/`) for cross-cutting code. No `domain/application/infrastructure`
folders. An optional `*.port.ts` + `*.adapter.ts` seam is allowed as files.

- Includes: `nest-base` (file suffixes, one class per file).
- Drift: rejects `oma` and `hexagonal-global` shapes.

Ruleset: [`rulesets/classic-api.ruleset.md`](rulesets/classic-api.ruleset.md).

- Module constructor: [`module/how-to/cross-cutting/how-to-create-module/how-to-create-module.md`](module/how-to/cross-cutting/how-to-create-module/how-to-create-module.md)
  — scaffolds `module` + `controller` + `service` in one folder, verified by
  `classic-module-layout` and `classic-service-owns-data`.
- Shared Swagger constructor: [`swagger/`](swagger/README.md) (lives in `nest-base`).
