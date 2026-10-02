---
file: 07-modules.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 8
title: PRINCIPLE_MODULES
summary: The Next.js feature module — a route segment that groups a feature's pages, its
  reserved App Router files and its shared exports; no cross-module imports.
---

# 07 — Modules

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how a feature is isolated as one route segment and kept free of cross-module
imports.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FEATURE_FOLDERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=BOUNDED_FEATURE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: a module is a folder under `src/app/modules/`: an optional `layout.tsx` (the
shell) and a `pages/` folder with one folder per page (`pages/<page>/`). The module audits
its SHAPE; the page mechanism audits the deep anatomy.

WRITE RULE: a module never imports from another module directly; shared code lives in a
shared library. — MUST NOT

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when `next-akuri-oma-module` reports PASS.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
