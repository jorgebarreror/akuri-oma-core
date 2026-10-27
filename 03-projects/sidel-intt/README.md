---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PROJECT_SIDEL_INTT
summary: SIDEL-INTT project pointer (A2). The ACTIVE project is the NestJS/Angular app
  and its corpus lives colocated at app/.akuri/; the legacy PHP monolith keeps a
  reference corpus at .akuri/.
---

# 03 Projects / sidel-intt (pointer)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the specifications of the ACTIVE SIDEL-INTT project live in the project
itself: `sidel-intt/app/.akuri/` (NestJS 12 + Angular 22). This folder is a thin pointer
that declares `repo-location` and `akuri-root` so the engine and the documentation pack
can discover the active local corpus.

WRITE INFO: the legacy PHP 8.2 monolith is kept at `sidel-intt/php/` with a reference
corpus at `sidel-intt/.akuri/`; it is not the active `akuri-root`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - INFORM: read `00-manifest/00-project-manifest.md` (the pointer).
  - CONSTRUCT/AUDIT/FIX: the engine resolves the local `.akuri/`.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: ACTIVE: TECH=NODE/TYPESCRIPT (NestJS 12, Angular 22, Prisma 7) ·
TECH=POSTGRESQL 16 · TECH=MINIO/S3 · TECH=YAML · TECH=MARKDOWN. LEGACY: TECH=PHP 8.2 ·
TECH=PDO · TECH=APACHE · TECH=NGINX.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_FIRST; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (repo-location + akuri-root).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: WHAT LIVES WHERE

### SECTION 01-LOCAL-CORPUS

WRITE INFO: inside the ACTIVE corpus `sidel-intt/app/.akuri/`:
  `00-manifest/` (manifest with scope, decisions, debt and environment),
  `01-tech-stack/` (`stack.yaml`: NestJS 12, Angular 22, Prisma 7, PostgreSQL 16),
  `02-instance-pool/` (backend, frontend, persistence, shared, documentation),
  `docs/` (epic corpus),
  `handover.md` (compact session starting point).

WRITE INFO: the legacy reference corpus `sidel-intt/.akuri/` keeps the PHP monolith
manifest, its PHP/PDO/PostgreSQL stack, the PHP instances and the legacy handover. It is
not resolved as the active project.

WRITE INFO: the compact corpora do not keep local `rulesets/`, `rules/`, `04-rules/`,
`05-features/`, `03-deployment/` or `barrel.yaml`; those are recreated only when a real
artifact needs them.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify local-first with `oma_instances(project="sidel-intt")` (resolves
`app/.akuri`) and with the instance commands: `npm run test:e2e` and `npm run build` in
`app/api`, and `npm test` and `npm run build` in `app/sidel`. The legacy PHP suites
(`php/tests/verify_*.php`) verify the reference/rollback only.

### SECTION 02-CLOSING

WRITE INFO: A2 keeps only this pointer for SIDEL-INTT.
