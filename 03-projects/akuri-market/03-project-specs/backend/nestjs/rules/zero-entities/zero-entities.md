---
file: zero-entities.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ZERO_ENTITIES
summary: At the HTTP boundary, controllers trade ONLY **DTOs**. Domain entities never cross the controller
category: zero-entities
scope: the zero-entities specification
---

# Rule — zero-entities

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: At the HTTP boundary, controllers trade ONLY **DTOs**. Domain entities never cross the controller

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/zero-entities/zero-entities.md
> Level: L4 (per-technology) · Gate: structure-checker (controller) · Kind: rule (invariant)

At the HTTP boundary, controllers trade ONLY **DTOs**. Domain entities never cross the controller
boundary (no entity in a request/response DTO). Use-cases map entity ↔ DTO. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
