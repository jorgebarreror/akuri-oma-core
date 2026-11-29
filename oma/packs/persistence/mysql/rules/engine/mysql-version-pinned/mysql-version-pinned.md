---
file: mysql-version-pinned.md
doc-type: RULE
level: L3
area: A2
position: 4
title: MYSQL_VERSION_PINNED
summary: A `mysql:` image referenced from a Dockerfile or compose file pins a
  major version and is never `latest`.
category: engine
scope: Dockerfiles and compose files of a repo that runs a MySQL image.
gate: deterministic/check-mysql-version-pinned.py
actions: create, audit, fix
---

# RULE — mysql-version-pinned (MySQL)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a `mysql` container image MUST pin a major version and MUST NOT use the
`latest` tag, so the engine is reproducible. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mysql. Applies to Dockerfiles and compose files.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTAINERIZED_ENGINE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REPRODUCIBLE_ENGINE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `mysql:` image reference carries an explicit major version tag and
the tag is not `latest`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-mysql-version-pinned.py`;
`--action=audit` fails when a `mysql` image is untagged or tagged `latest`. When no
`mysql` image is referenced the gate PASSES.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
