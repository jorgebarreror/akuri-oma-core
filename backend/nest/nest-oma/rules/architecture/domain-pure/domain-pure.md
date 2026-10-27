---
file: domain-pure.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DOMAIN_PURE
summary: In NestJS, files under a domain/ folder import no framework or
  infrastructure package; the domain is pure.
category: architecture
scope: NestJS domain-layer files (paths containing domain/).
gate: deterministic/check-domain-pure.py
actions: create, audit, fix
basis: methodologies/general/architecture-patterns/structural/hexagonal.md
---

# RULE — domain-pure (NestJS)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in NestJS, files under a `domain/` folder MUST NOT import any framework or
infrastructure package (`@nestjs`, `typeorm`, `prisma`, `express`, `firebase`…). — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nestjs. This rule applies ONLY within NestJS.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=HEXAGONAL (the domain core depends on ports, not infrastructure).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no framework/infrastructure import inside a `domain/` file. — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-domain-pure.py`; `--action=audit` fails on
any framework import found under a `domain/` path.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the module.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
