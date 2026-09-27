---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PROJECT_AKURI_MARKET
summary: Akuri-Market project specifications — its manifest, tech-stack, declared
  instances (in A3), project-specific specs/overrides and features. Declared = built.
---

# 03 Projects / akuri-market


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: the specifications of the akuri-market project: what it is, which
technologies and instances it uses, its specific rules/overrides, and its features.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: the project references the technologies it uses (by the `02-technologies`
folders) and their declared versions; it does not re-state them.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PROJECT_FOLDERS.


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.


## CHAPTER 3: STEPS


### SECTION 01-STRUCTURE

WRITE INFO: the project structure is:
  - `00-manifest/` — purpose + scope (source of truth)
  - `01-tech-stack/` — the technologies + versions this project uses
  - `02-instance-pool/` — the concrete instances that exist in A3 (where they live)
  - `03-project-specs/` — project-specific specifications and overrides
  - `04-engineering-tools/` — engineering tools used to build/verify
  - `05-features/` — the features (WHAT is built)


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: declared = built — the declared instances match A3's reality; a mismatch
is fixed in A2, never by bending A3.


### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.

