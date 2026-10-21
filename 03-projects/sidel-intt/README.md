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

WRITE INFO: TECH=PHP · TECH=MARIADB · TECH=APACHE · TECH=YAML · TECH=PYTHON · TECH=MARKDOWN.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_FIRST; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (repo-location + akuri-root).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: WHAT LIVES WHERE

### SECTION 01-LOCAL-CORPUS

WRITE INFO: inside `sidel-intt/.akuri/`:
  `00-manifest/` (manifest, source layout, supradomains),
  `01-tech-stack/` (php-mvc, php-views, mariadb, apache, php-curl),
  `02-instance-pool/` (backend, frontend, persistence, documentation),
  `03-deployment/` (desarrollo, produccion),
  `04-rules/` (PHP, MariaDB, git rules and their deterministic gates),
  `rulesets/`, `rules/`, `05-features/`, `barrel.yaml`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify local-first with `oma_instances(project="sidel-intt")` and the rule
gates under `.akuri/04-rules/**/deterministic/`.

### SECTION 02-CLOSING

WRITE INFO: A2 keeps only this pointer for SIDEL-INTT.
