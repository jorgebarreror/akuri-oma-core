# how-to — angular-akuri-endpoints-page

en: Recipes of the endpoint-evaluation (Stage 1) toolset. Each how-to folder
contains a guide (`.md`) and, where a deterministic builder makes sense, a
`tools/build-*.ts`.

| es: Recetas de evaluación de endpoints (Etapa 1).

## How-tos

| Folder | Guide | Builder |
|---|---|---|
| docs/how-to-report | snapshot + summary de un run de endpoints (Stage 1) | build-endpoint-summary.ts |

## Relationship with the audit toolchain

en: The builders CREATE/FIX/REPORT the artifacts that the `tools/` checkers
AUDIT:

- build-endpoint-summary → 00-summary.md of a run from stages.json (ÁREA A +
  ÁREA B verdict); gate-stage1.json consumed by Stage 2 (`angular-akuri-ux-ui-page`).

es: los builders REPORTAN lo que los checkers AUDITAN.