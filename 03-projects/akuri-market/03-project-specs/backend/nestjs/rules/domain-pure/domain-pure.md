---
file: domain-pure.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: DOMAIN_PURE
summary: Domain entities carry **zero external dependencies** (no framework imports, no HTTP, no Data
category: domain-pure
scope: the domain-pure specification
---

# Rule — domain-pure

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Domain entities carry **zero external dependencies** (no framework imports, no HTTP, no Data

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/rules/domain-pure/domain-pure.md
> Level: L4 (per-technology) · Gate: structure-checker + connection-checker · Kind: rule (invariant)

Domain entities carry **zero external dependencies** (no framework imports, no HTTP, no Data
Connect reference). They are pure business data + behavior. Persistence happens through adapters;
issues, events, and errors stay inside the domain. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
