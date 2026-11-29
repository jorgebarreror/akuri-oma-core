---
file: cloudflare-filestorage.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 2
title: RULESET_CLOUDFLARE_FILESTORAGE
summary: >-
  The named selection of gates a Cloudflare file-storage layer must satisfy to
  be valid. It is NOT a procedure: it only declares which rules (gates) apply.
technology: cloudflare
applies-to: filestorage
rules: [r2-driver]
---

# RULESET — cloudflare-filestorage

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a Cloudflare file-storage layer must
satisfy to be valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=cloudflare; APPLIES-TO=filestorage.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gate:
  - `r2-driver` — object storage uses Cloudflare R2 behind the StorageDriver abstraction.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `cloudflare`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
