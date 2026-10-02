---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PROJECT_INVESNETWORK
summary: InvesNetwork project pointer (A2). The project's documentation and the data of
  the Akuri-OMA tools live COLOCATED inside the monorepo at `.akuri/`; A2 only declares
  where the repo is and where its local corpus is. Declared = built.
---

# 03 Projects / invesnetwork (puntero)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the specifications of the InvesNetwork project have been RELOCATED into the
project itself: `invesnetwork-monorepo/.akuri/`. This folder is now a thin pointer that
declares `repo-location` and `akuri-root` so the engine and the documentation pack can
discover the local corpus. A2 declares DÓNDE; el proyecto documenta y declara EN LOCAL.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - INFORM: read `00-manifest/00-project-manifest.md` (the pointer).
  - CONSTRUCT/AUDIT/FIX: the engine resolves the local `.akuri/` (instances, rules,
    rulesets, docs) via `tools/_akuri.py` (local-first).

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML · TECH=PYTHON.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_FIRST; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (repo-location + akuri-root).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: WHAT MOVED

### SECTION 01-RELOCATED

WRITE INFO: the following moved to `invesnetwork-monorepo/.akuri/`:
  `00-manifest/` (contenido), `01-tech-stack/`, `02-instance-pool/`, `03-real-value/`,
  `04-testing/`, `rules/`, `rulesets/`, `tools/`, `docs/`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify local-first with
`python3 tools/list-instances.py --project invesnetwork` and with the documentation
pack gates over the monorepo `.akuri/docs`.

### SECTION 02-CLOSING

WRITE INFO: A2 keeps only this pointer for InvesNetwork.