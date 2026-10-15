---
file: postgres-version-pinned.md
doc-type: RULE
level: L3
area: A2
position: 4
title: POSTGRES_VERSION_PINNED
summary: A `postgres:` image referenced from a Dockerfile or compose file pins a
  major version and is never `latest`.
category: engine
scope: Dockerfiles and compose files of a repo that runs a PostgreSQL image.
gate: deterministic/check-postgres-version-pinned.py
actions: create, audit, fix
---

# RULE — postgres-version-pinned (Postgres)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a `postgres` container image MUST pin a major version and MUST NOT use
the `latest` tag, so the engine is reproducible. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres. Applies to Dockerfiles and compose files.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTAINERIZED_ENGINE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REPRODUCIBLE_ENGINE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `postgres:` image reference carries an explicit major version tag
and the tag is not `latest`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-postgres-version-pinned.py`;
`--action=audit` fails when a `postgres` image is untagged or tagged `latest`. When
no `postgres` image is referenced the gate PASSES.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
