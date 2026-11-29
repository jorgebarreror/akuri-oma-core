---
file: mariadb-version-pinned.md
doc-type: RULE
level: L3
area: A2
position: 4
title: MARIADB_VERSION_PINNED
summary: A `mariadb:` image in a Dockerfile or compose file MUST pin a major version
  and MUST NOT use the `latest` tag.
category: engine
scope: Dockerfiles and compose files referencing a `mariadb` image.
gate: deterministic/check-mariadb-version-pinned.py
actions: create, audit, fix
---

# RULE — mariadb-version-pinned (MariaDB)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a `mariadb:` image in a Dockerfile or compose file MUST pin a major version and MUST NEVER use the `latest` tag. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mariadb. This rule applies to container images, not to the schema.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTAINERIZED_ENGINE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REPRODUCIBLE_ENGINE_VERSION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `mariadb` base image reference pins a major version tag (or a digest); the `latest` tag and a bare untagged reference MUST NEVER appear. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-mariadb-version-pinned.py`; `--action=audit` fails when a `mariadb` image uses `latest` or an unpinned tag, and passes when no `mariadb` image is referenced.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
