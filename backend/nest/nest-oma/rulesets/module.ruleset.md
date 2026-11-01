---
file: module.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_NEST_OMA_MODULE
summary: >-
  The named selection of gates an Akuri-OMA NestJS module must satisfy: the neutral
  base, the domain purity, the port naming and the layer drift gate.
technology: nestjs
applies-to: module
rules: [one-class-per-file, domain-pure, controller-file-suffix, module-file-suffix, service-file-suffix, port-file-suffix, modular-layers-required, use-case-organization]
---

# RULESET — nest-oma module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a NestJS module must satisfy to be valid.
It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nestjs.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `one-class-per-file` — at most one class per source file.
  - `domain-pure` — the domain layer imports no framework/infrastructure.
  - `controller-file-suffix` — a file declaring `@Controller(` is `*.controller.ts`.
  - `module-file-suffix` — a file declaring `@Module(` is `*.module.ts`.
  - `service-file-suffix` — a `*Service` class lives in `*.service.ts`.
  - `port-file-suffix` — a `*Port` declaration lives in `*.port.ts`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `nestjs`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
