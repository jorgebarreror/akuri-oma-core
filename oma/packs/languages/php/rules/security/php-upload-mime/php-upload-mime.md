---
file: php-upload-mime.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PHP_UPLOAD_MIME
summary: Uploads validate real MIME with finfo, an allow-list and a maximum size.
category: security
scope: PHP services that handle uploaded files.
gate: deterministic/check-php-upload-mime.py
actions: create, audit, fix
---

# RULE — php-upload-mime

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: an extension check is bypassable; real MIME validation and size limits are the minimum.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=UPLOAD_VALIDATION_PIPELINE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ALLOW_LIST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: upload services MUST validate real MIME with `finfo`, enforce an allow-list and a maximum size. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-php-upload-mime.py` verifies the presence of finfo MIME validation, a MIME allow-list and a size limit in `src/Services/`; it is a presence gate, not a proof of correctness.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
