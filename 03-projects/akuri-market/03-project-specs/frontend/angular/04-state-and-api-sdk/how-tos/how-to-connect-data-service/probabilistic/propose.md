---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Propose a how-to that fills the page's `business/data/<page>.data.service.ts` shell with the
---

# Proposer — connect-data-service

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a how-to that fills the page's `business/data/<page>.data.service.ts` shell with the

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

WRITE INFO: Propose a how-to that fills the page's `business/data/<page>.data.service.ts` shell with the
REAL backend contact: inject the generated api-sdk controller service, expose the CRUD use-case set as SEPARATE methods —
list (read-all, PRIMARY LOAD), getById (read-one, SECONDARY LOAD), create, update, delete — and keep an isMock switch
(showcase static vs real akuri-back) with identical signatures.

- Data service imports ONLY the api-sdk (api-sdk-only-contact). — MUST
- Inject `<Controller>Service` from the generated client; call `controllerList/GetById/Create`. — MUST
- Full CRUD set as separate methods — list/getById (loads) + create/update/delete (writes); never fold a write into a load (api-sdk-load-post-pattern). — MUST
- isMock in the data service; same signatures mock vs real. — MUST
- Typed returns; no signals (state owns lifecycle). — MUST

The how-to MUST carry a `> File:` header, purpose, architecture, engineering MUSTs,
preconditions (root/instance/app-root/page are INPUT), steps, a deterministic gate, and how it
is invoked. Deterministic builder: `deterministic/build.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
