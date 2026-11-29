# angular-classic

Classic Angular: feature folders with standalone components, a routes file and
services; `HttpClient` lives in `*.service.ts`; `core/` for infrastructure and
`shared/` for cross-cutting code. No OMA page anatomy (`business/`, `sections/`,
`integrators/`, `*.page.ts`, `@akuri-page`) and no ADL mandate.

- Includes: `angular-base` (kebab-case, type suffixes, feature-not-type folders,
  optimized/accessible images).
- Drift: rejects `oma` shapes.
- Ruleset: [`rulesets/angular-classic-app.ruleset.md`](rulesets/angular-classic-app.ruleset.md).
- Module constructor: [`module/how-to/cross-cutting/how-to-create-module/how-to-create-module.md`](module/how-to/cross-cutting/how-to-create-module/how-to-create-module.md)
  — scaffolds routes + component + service, verified by `classic-feature-layout`,
  `classic-service-owns-http` and `no-oma-anatomy`.
