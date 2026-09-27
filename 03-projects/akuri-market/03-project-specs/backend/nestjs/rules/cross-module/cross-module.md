---
file: cross-module.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CROSS_MODULE
summary: No direct import/coupling between modules. Each module stands alone; a module reaches another
category: cross-module
scope: the cross-module specification
---

# Rule — cross-module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: No direct import/coupling between modules. Each module stands alone; a module reaches another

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/cross-module/cross-module.md
> Level: L4 (per-technology) · Gate: connection-checker (whole-tree) · Kind: rule (invariant)

No direct import/coupling between modules. Each module stands alone; a module reaches another
module ONLY through a **shared port** (Symbol-token) or the **event emitter**. No module imports
another module's internal implementation. Grouping by supradomain does NOT create an import layer. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
