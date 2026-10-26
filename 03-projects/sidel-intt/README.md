---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PROJECT_SIDEL_INTT
summary: SIDEL-INTT project pointer (A2). The project's declarations and documentation
  live colocated in the repository at .akuri/; A2 only declares where the repo is and
  where its local corpus is.
---

# 03 Projects / sidel-intt (pointer)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the specifications of SIDEL-INTT live in the project itself:
`sidel-intt/.akuri/`. This folder is a thin pointer that declares `repo-location` and
`akuri-root` so the engine and the documentation pack can discover the local corpus.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - INFORM: read `00-manifest/00-project-manifest.md` (the pointer).
  - CONSTRUCT/AUDIT/FIX: the engine resolves the local `.akuri/`.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=PHP 8.2 · TECH=NODE/TYPESCRIPT (NestJS 12, Angular 22, Prisma 7) ·
TECH=POSTGRESQL 16 · TECH=APACHE · TECH=NGINX · TECH=MINIO/S3 · TECH=YAML ·
TECH=MARKDOWN.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_FIRST; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (repo-location + akuri-root).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: WHAT LIVES WHERE

### SECTION 01-LOCAL-CORPUS

WRITE INFO: inside `sidel-intt/.akuri/`:
  `00-manifest/` (manifest with scope, decisions, debt and environment),
  `01-tech-stack/` (`stack.yaml`: packs and elements of the PHP legacy stack and the
  NestJS/Angular migration),
  `02-instance-pool/` (backend, frontend, persistence, documentation),
  `docs/` (epic corpus and test subjects),
  `handover.md` (compact session starting point).

WRITE INFO: the compact corpus does not keep local `rulesets/`, `rules/`, `04-rules/`,
`05-features/`, `03-deployment/` or `barrel.yaml`; those are recreated only when a real
artifact needs them. The essential content was folded into the manifest and `stack.yaml`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify local-first with `oma_instances(project="sidel-intt")` and with the
instance commands: PHP `tests/verify_*.php`, `npm run test:e2e` and `npm run build` in
`app/api`, and `npm test` and `npm run build` in `app/sidel`.

### SECTION 02-CLOSING

WRITE INFO: A2 keeps only this pointer for SIDEL-INTT.
