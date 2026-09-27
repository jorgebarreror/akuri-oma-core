# How-to: create module shared elements

en: Canonical recipe for `shared/` inside a module. Module-scoped shared
elements (presentational components, utils) live in `shared/ui` and
`shared/utils`, re-exported by a barrel `shared/index.ts`. Sharing ACROSS
modules is forbidden module-to-module; cross-cutting elements move to the app
GLOBAL shared (`src/app/shared/`, e.g. layouts, design system).

| es: Receta canónica de `shared/` del módulo. Elementos compartidos del módulo
en shared/ui y shared/utils, re-exportados por shared/index.ts. El código
compartido entre módulos vive en shared/ global, nunca módulo-a-módulo.

## Context

en: Rules:
- `shared/index.ts` re-exports both subfolders; every shared element is
  exported through it.
- No cross-module imports: an element of module A cannot import `modules/B/...`;
  move it to app-global shared instead (`check-no-cross-module-imports`).
- Global layouts live at `src/app/shared/layouts/`.

es: shared/index.ts barrel; prohibido importar otro módulo; layouts globales en
shared/layouts.

## How

en: Objective: create/share module elements correctly.

| es: Objetivo: crear compartir elementos del módulo correctamente.

### CHAPTER / STEPS

#### STEP S1 — Scaffold

```
INVOKE --tool ts-node how-to/shared/how-to-create-shared/tools/build-shared.ts
  --module-dir <module-root> --action create

COLLECT --severity PASS: shared/{ui,utils}/ + shared/index.ts barrier.
```

#### STEP S2 — Add elements

en: Each added element:
- `shared/ui/<name>/<name>.component.ts` (standalone, dumb/presentational,
  styled per design system),
- `shared/utils/<name>.ts` (pure functions),
and each is re-exported from `shared/index.ts`.

es: Cada elemento se coloca en su subcarpeta y se re-exporta del barrel.

#### STEP S3 — Verify

```
INVOKE --tool ts-node tools/04-audit-shared/check-shared-barrel.ts <module-root>/shared
INVOKE --tool ts-node tools/04-audit-shared/check-no-cross-module-imports.ts <module-root>
COLLECT --severity FAIL si alguna falla.
```

## Definition of done

- CHECK `check-shared-barrel` PASS + `check-no-cross-module-imports` PASS.
- CHECK global-shared usage when a "shared" element is needed by 2+ modules.

## Finished

| es: finished — shared del módulo creado y verificado.