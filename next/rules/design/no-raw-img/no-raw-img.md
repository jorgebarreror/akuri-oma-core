---
file: no-raw-img.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_RAW_IMG
summary: In Next.js, images use next/image, never a raw <img> element.
category: design
scope: Next.js pages and their JSX; it does NOT govern the data layer nor other technologies.
gate: deterministic/check-no-raw-img.py
actions: create, audit, fix
---

# RULE — no-raw-img (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: images go through the framework image component. — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FRAMEWORK_PRIMITIVES.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=OPTIMIZED_IMAGES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no `<img` element; use `next/image` — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-raw-img.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
