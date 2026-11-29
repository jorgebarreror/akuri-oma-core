---
file: r2-driver.md
doc-type: RULE
level: L3
area: A2
position: 4
title: CLOUDFLARE_R2_DRIVER
summary: File storage uses Cloudflare R2 behind the platform's StorageDriver
  abstraction; keys are entity-scoped and the platform only persists URLs.
category: storage
scope: Backend projects with a storage layer.
gate: deterministic/check-r2-driver.py
actions: create, audit, fix
---

# RULE — r2-driver (Cloudflare)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: object storage MUST use Cloudflare R2 behind the StorageDriver
abstraction; object keys are entity-scoped; the platform persists object URLs, never
the content itself. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=cloudflare. Applies to the backend storage layer.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=STORAGE_DRIVER_ABSTRACTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=URLS_OVER_CONTENT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: storage goes through a StorageDriver interface whose R2 implementation
namespaces object keys by entity (e.g. `schools/<id>/files/<name>`); data models store
the object URL, not binary content. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-r2-driver.py`; `--action=audit` fails when
no R2/StorageDriver adapter is present.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
