---
file: 00-project-manifest.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROJECT_SIDEL_INTT_POINTER
summary: Pointer (A2) for the SIDEL-INTT project. A2 only declares WHERE the project
  lives and WHERE its local corpus is; the declarations and documentation live
  colocated in the repository under .akuri/.
category: 00-manifest
scope: the A2 pointer for SIDEL-INTT
repo-location: /mnt/PROJECTS/GOINTERACTION/REGISTRO-DELIVERY/03-REPOS/sidel-intt
akuri-root: .akuri
---

# Project Pointer — SIDEL-INTT (A2 → local)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A2 keeps ONLY this pointer. Everything else — manifest content, tech-stack,
instance pool and the functional documentation — lives inside the project at
`sidel-intt/.akuri/` and is versioned with the code.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=PHP 8.2 · TECH=NODE/TYPESCRIPT (NestJS 12, Angular 22, Prisma 7) ·
TECH=POSTGRESQL 16 · TECH=APACHE · TECH=NGINX · TECH=MINIO/S3 · TECH=YAML ·
TECH=MARKDOWN.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_FIRST; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (A2 resolves repo-location + akuri-root).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE POINTER

### SECTION 01-RESOLUTION

WRITE INFO: the engine resolves the local corpus as `<repo-location>/<akuri-root>`:
  - manifest: `.akuri/00-manifest/`
  - tech-stack: `.akuri/01-tech-stack/stack.yaml`
  - instances: `.akuri/02-instance-pool/`
  - documentation: `.akuri/docs/`
  - handover: `.akuri/handover.md`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with `oma_instances(project="sidel-intt")` (reads local first) and
with the instance commands: PHP `tests/verify_*.php`, `npm run test:e2e` and `npm run
build` in `app/api`, and `npm test` and `npm run build` in `app/sidel`.

### SECTION 02-CLOSING

WRITE INFO: nothing else lives in A2 for SIDEL-INTT; the project is the source of
truth of its own declarations and documentation.
