---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Propose a how-to that wires the front→back WRITE path end to end: a dumb section calls the
---

# Proposer — post-to-backend

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a how-to that wires the front→back WRITE path end to end: a dumb section calls the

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

WRITE INFO: Propose a how-to that wires the front→back WRITE path end to end: a dumb section calls the
state submit action, the state sets submitting and calls the data service, the data service calls
the api-sdk write (create/update/delete), and the section renders feedback from signals only.

- The sending section calls a state action (submitCreate/submitUpdate/submitDelete); it never touches the sdk. — MUST
- Payload is a typed model; the section builds it from its own form signals. — MUST
- Each WRITE submit path: submitting=true → data.{create,update,delete} → map response → submitted=true → refresh; error mapped. — MUST
- Feedback (submitting/submitted/submitError) rendered from signals only. — MUST
- Writes use api-sdk write methods, never a load method (api-sdk-load-post-pattern). — MUST

The how-to MUST carry a `> File:` header, purpose, architecture, engineering MUSTs,
preconditions (root/instance/app-root/page are INPUT), steps, a deterministic gate, and how it
is invoked. Deterministic builder: `deterministic/build.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
