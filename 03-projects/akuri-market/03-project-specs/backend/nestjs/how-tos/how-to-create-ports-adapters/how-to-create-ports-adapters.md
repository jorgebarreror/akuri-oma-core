---
file: how-to-create-ports-adapters.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CREATE_PORTS_ADAPTERS
summary: - A use-case that depends on the port exists (or is being created). — MUST
---

# How-To — Create Ports & Adapters

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - A use-case that depends on the port exists (or is being created). — MUST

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-create-ports-adapters/how-to-create-ports-adapters.md
> Constructs: `domain/ports/{entity}.port.ts` (Symbol-token) + `infrastructure/<adapter>` to Data Connect.

## preconditions (ALL must hold — else this does NOT run)
- A use-case that depends on the port exists (or is being created). — MUST
- The Data Connect (persistence.dataconnect) instance exists in A3. — MUST

## steps
1. Declare the **port** in `domain/ports/` with a Symbol token — the contract the domain depends on.
2. Implement the **adapter** in `infrastructure/` using Data Connect (queries/mutations), mapping to/from DTOs.
3. Neither a domain entity nor a use-case ever touches Data Connect directly (rule domain-pure).

## gate — engineering (connection-checker)
The port is wired to exactly one adapter; the use-case depends ONLY on the port (no dependency on the adapter); no dangling reference. PASS exit 0 / FAIL 1.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
