---
file: no-raw-img.md
doc-type: RULE
level: L3
area: A2
position: 2
title: NO_RAW_IMG
summary: Element group "images" — every <img> uses ngSrc (optimized, lazy, sized) and
  carries alt; a raw src on a component image is forbidden.
category: design
scope: Angular components and templates (image group).
gate: deterministic/check-no-raw-img.py
actions: create, audit, fix
---

# RULE — no-raw-img (Angular, image group)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every image MUST use `ngSrc` (NgOptimizedImage) and carry `alt`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ELEMENT_GROUPS (image group).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a `<img>` in a component/template uses `ngSrc` and has `alt`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-raw-img.py`. `--action=audit` fails on any
`<img>` missing `ngSrc` or `alt`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
