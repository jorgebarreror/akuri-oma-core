# how-to — angular-akuri-ux-ui-page

en: Recipes of the UX/UI-evaluation (Stage 2) toolset. Each how-to folder
contains a guide (`.md`) and, where a deterministic builder makes sense, a
`tools/build-*.ts`.

| es: recetas de evaluación de UX/UI (etapa 2).

## How-tos

| Folder | Guide | Builder |
|---|---|---|
| docs/how-to-report | snapshot + summary de un run de UX/UI (Stage 2) | build-uxui-summary.ts |

## Relationship with the audit toolchain

en: the builders REPORT the artifacts that the `tools/` checkers AUDIT:
`build-uxui-summary` → `00-summary.md` from stages.json (Stage-1 + Stage-2
verdict). Stage-2 is never PASS without the Stage-1 gate.

es: los builders REPORTAN lo que los checkers AUDITAN.