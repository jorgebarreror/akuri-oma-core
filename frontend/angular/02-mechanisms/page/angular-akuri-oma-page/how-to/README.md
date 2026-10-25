---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Local design-time recipes of the `angular-akuri-oma-page` toolset. Each
---

# how-to — angular-akuri-oma-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Local design-time recipes of the `angular-akuri-oma-page` toolset. Each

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

WRITE INFO: en: Local design-time recipes of the `angular-akuri-oma-page` toolset. Each
how-to folder contains a guide (`.md`) and — where a deterministic builder makes
sense — a `tools/build-*.ts`. Every builder is idempotent and three-flavored:

- `--action create` — writes the artifact only if absent (non-destructive).
- `--action audit` — verifies existence and canonical content, no writes.
- `--action fix` — restores the canonical content (remediation).

The shared helpers live in `lib/tsgen.ts` and are imported by every builder.

| es: Recetas locales de diseño del toolset de página. Cada how-to es una guía
+ builder determinista con tres sabores create|audit|fix.

## How-tos

| Folder | Guide | Builder |
|---|---|---|
| cross-cutting/how-to-create-page | scaffolding de una página | build-page.ts |
| cross-cutting/how-to-create-layout | scaffolding de un layout global | build-layout.ts |
| design/how-to-conform-design-system | conformar al ds.contract.json | — |
| docs/how-to-report-audit | resumen de auditoría por áreas | build-audit-summary.ts |

## Relationship with the audit toolchain

en: Builders CREATE (or FIX) the artifacts that the `tools/` checkers AUDIT:

- build-page → check-page-shape / check-universal-integrator / check-routes (slug libre, coherencia path↔pageMetadata.route) / check-layout-match (pageMetadata.layout ↔ cadena de montaje app.routes.ts) / check-section-architecture / check-state-business / check-functional-states / check-spec-drift / check-section-content-origin (ÁREA A) + 6 checks de diseño (ÁREA B).
- build-layout → check-universal-integrator (kind=layout) + ds.contract layout contract.
- ds.contract.json → data-driven input de todos los checks de ÁREA B.
- build-audit-summary → STEP REPORT de cada run (results.json + 00-summary.md).

es: los builders CREAN lo que los checkers AUDITAN.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
