---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PROJECT_ENCUESTAINTTT
summary: EncuestaINTTT project pointer (A2). The project's declarations and documentation
  live COLOCATED inside the repo at `.akuri/`; A2 only declares where the repo is and
  where its local corpus is. Declared = built.
---

# 03 Projects / encuestaintt (puntero)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the specifications of the EncuestaINTTT project live in the project itself:
`EncuestaINTTT/.akuri/`. This folder is a thin pointer that declares `repo-location` and
`akuri-root` so the engine and the documentation pack can discover the local corpus. A2 declara
DÓNDE; el proyecto documenta y declara EN LOCAL.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - INFORM: read `00-manifest/00-project-manifest.md` (the pointer).
  - CONSTRUCT/AUDIT/FIX: the engine resolves the local `.akuri/` (tech-stack, instances,
    rules, rulesets, docs) local-first.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML · TECH=PYTHON · TECH=MARKDOWN.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_FIRST; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (repo-location + akuri-root).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: WHAT LIVES WHERE

### SECTION 01-LOCAL-CORPUS

WRITE INFO: inside `EncuestaINTTT/.akuri/`:
  `00-manifest/` (manifest, source-layout, supradomains, data-model and the analytics-platform
  decoupling strategy), `01-tech-stack/` (nextjs, react, tailwind-shadcn, zustand, nextjs-api,
  nestjs, angular, orval, prisma, postgresql, redis, nginx, pm2, docker, docker-compose,
  turnstile), `02-instance-pool/` (capture frontend/backend/persistence, documentation, and the
  planned analytics back-office + Angular console), `03-real-value/` (backend capabilities),
  `04-testing/` (load and resilience), `rules/`, `rulesets/`, `tools/`, `docs/` (functional corpus).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify local-first with the documentation pack gates over `EncuestaINTTT/.akuri/docs`
and with the project's own deterministic tools (`check-no-console-log.py`,
`04-testing/load-and-resilience/deterministic/check.py`).

### SECTION 02-CLOSING

WRITE INFO: A2 keeps only this pointer for EncuestaINTTT.
