---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Local design-time recipes of the `angular-akuri-oma-module` toolset. Each
---

# how-to — angular-akuri-oma-module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Local design-time recipes of the `angular-akuri-oma-module` toolset. Each

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: en: Local design-time recipes of the `angular-akuri-oma-module` toolset. Each
how-to folder contains a guide (`.md`) and — where a deterministic builder makes
sense — a `tools/build-*.ts`. Every builder is idempotent and three-flavored:

- `--action create` — writes the artifact only if absent (non-destructive).
- `--action audit` — verifies existence and canonical content, no writes.
- `--action fix` — restores the canonical content (remediation).

The shared helpers live in `lib/tsgen.ts` and are imported by every builder.

| es: Recetas locales de diseño del toolset. Cada how-to es una guía + builder
determinista con tres sabores `create|audit|fix`. Helpers en lib/tsgen.ts.

## How-tos

| Folder | Guide | Builder |
|---|---|---|
| cross-cutting/how-to-create-module | crear el módulo completo | build-module.ts |
| routing/how-to-create-routes | generar `<module>.routes.ts` | build-routes.ts |
| pages/how-to-create-page | scaffolding de una página | build-page.ts |
| pages/how-to-create-layout | scaffolding de un layout | build-layout.ts |
| shared/how-to-create-shared | compartir elementos del módulo | build-shared.ts |
| docs/how-to-document-module | documenación canónica | build-docs.ts |
| docs/how-to-report-audit | reporte de auditoría | build-audit-summary.ts |

## Relationship with the audit toolchain

en: Builders CREATE (or FIX) the artifacts that the `tools/` checkers AUDIT:

- build-routes → check-routes-export / check-routes-redirect / check-app-routes-wired / check-page-wired-in-routes
- build-page/build-layout → check-page-canonic / check-page-no-router-outlet / check-layout-{embedding,router-outlet}
- build-shared → check-shared-barrel / check-no-cross-module-imports
- build-docs → check-info-canonical / check-readme / check-no-filler / check-references-exist / check-built-declared / check-readme-substance
- build-audit-summary → STEP 10 REPORT de cada run (results.json).

es: los builders CREAN lo que los checkers AUDITAN.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
