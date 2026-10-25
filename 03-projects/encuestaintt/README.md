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
`vision0/.akuri/`. This folder is a thin pointer that declares `repo-location` and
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

WRITE INFO: inside `vision0/.akuri/`:
  `00-manifest/` (manifest and the deviations record), `01-tech-stack/` (`stack.yaml` with
  the composed packs and the declared elements; the technology knowledge lives in
  `akuri-packs/`), `02-instance-pool/` (capture frontend/backend/persistence and the planned
  analytics back-office + Angular console), `rules/`, `rulesets/`, `docs/` (functional corpus
  for `acceso-staff` and `analitica-reporteria`). The extended L2 specs and the retired
  artifacts are archived in `.deprecated/.akuri/`.

WRITE INFO: the `creador-cuestionarios` epic belongs to the `encuesta-platform` project and
lives in `vision0/apps/.akuri/docs/epics/creador-cuestionarios/`; it is not part of this
project's corpus.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify local-first with the documentation pack gates over `vision0/.akuri/docs`
and with the local rule gates (`check-no-console-log.py`, etc.).

### SECTION 02-CLOSING

WRITE INFO: A2 keeps only this pointer for EncuestaINTTT.
