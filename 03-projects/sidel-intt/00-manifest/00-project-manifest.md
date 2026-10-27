---
file: 00-project-manifest.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROJECT_SIDEL_INTT_POINTER
summary: Pointer (A2) for the SIDEL-INTT project. A2 declares WHERE the active project
  lives (the NestJS/Angular app) and WHERE its local corpus is (app/.akuri); the PHP
  monolith is legacy and keeps a reference corpus at .akuri/.
category: 00-manifest
scope: the A2 pointer for SIDEL-INTT
repo-location: /mnt/PROJECTS/GOINTERACTION/REGISTRO-DELIVERY/03-REPOS/sidel-intt
akuri-root: app/.akuri
---

# Project Pointer — SIDEL-INTT (A2 → local)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A2 keeps ONLY this pointer. Everything else — manifest content, tech-stack,
instance pool and the functional documentation of the ACTIVE project — lives inside the
project at `sidel-intt/app/.akuri/` and is versioned with the code.

WRITE INFO: the legacy PHP monolith keeps a reference corpus at `sidel-intt/.akuri/`.
It is not the active `akuri-root`; it documents the operational reference and rollback.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: ACTIVE: TECH=NODE/TYPESCRIPT (NestJS 12, Angular 22, Prisma 7) ·
TECH=POSTGRESQL 16 · TECH=MINIO/S3 · TECH=YAML · TECH=MARKDOWN. LEGACY: TECH=PHP 8.2 ·
TECH=PDO · TECH=APACHE · TECH=NGINX.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_FIRST; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (A2 resolves repo-location + akuri-root).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE POINTER

### SECTION 01-RESOLUTION

WRITE INFO: the engine resolves the ACTIVE local corpus as
`<repo-location>/<akuri-root>` = `sidel-intt/app/.akuri/`:
  - manifest: `app/.akuri/00-manifest/`
  - tech-stack: `app/.akuri/01-tech-stack/stack.yaml`
  - instances: `app/.akuri/02-instance-pool/`
  - documentation: `app/.akuri/docs/`
  - handover: `app/.akuri/handover.md`

WRITE INFO: the legacy PHP reference corpus is at `sidel-intt/.akuri/`; it declares the
monolith, its PDO/PostgreSQL access and its documentation, and is not resolved as the
active project.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with `oma_instances(project="sidel-intt")` (reads local first and
resolves `app/.akuri`) and with the active instance commands: `npm run test:e2e` and
`npm run build` in `app/api`, and `npm test` and `npm run build` in `app/sidel`. The
legacy PHP suites (`php/tests/verify_*.php`) verify the reference/rollback only.

### SECTION 02-CLOSING

WRITE INFO: nothing else lives in A2 for SIDEL-INTT; the project is the source of
truth of its own declarations and documentation.
