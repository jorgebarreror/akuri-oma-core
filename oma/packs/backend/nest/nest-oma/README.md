---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: NEST_OMA
summary: >-
  Akuri-OMA NestJS variant — hexagonal per module (domain, application,
  infrastructure, interface-http) with module and Swagger constructors, patterns and
  deterministic gates. Used by projects that adopt this variant.
---

# Nest OMA

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the Akuri-OMA variant of NestJS. Every feature module is a vertical slice
with `domain/ → application/ → infrastructure/ → interface-http/`; the domain is pure,
ports are explicit, and the neutral conventions come from `nest-base` by `includes`.

WRITE INFO: never mixed with `nest-classic` or `nest-hexagonal-global`; the project
declares exactly one variant of the family `nest`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest (family `nest`; the technology facet used by projects is
`nestjs`).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=MODULAR_HEXAGONAL. Drift against `classic` and
`hexagonal-global`.

## CHAPTER 3: CONTENT

### SECTION 01-CONSTRUCTORS

WRITE INFO:
  - [`module/`](module/module.md) — the module constructor: domain, application,
    infrastructure, interface-http, docs and its audit pipeline.
  - [`swagger/`](../nest-base/swagger/swagger.md) — the Swagger contract constructor and its audits.

### SECTION 02-PATTERNS

WRITE INFO:
  - [`architecture-patterns/`](architecture-patterns/README.md) — backend patterns
    (hexagonal, saga, outbox, read models, BFF, realtime, storage, media, engine).
  - [`implementation-patterns/`](implementation-patterns/README.md) — implementation
    recipes (use-case standard, pagination, ports, dual state, engines, gates).

### SECTION 03-RULES

WRITE INFO:
  - [`rules/architecture/domain-pure/domain-pure.md`](rules/architecture/domain-pure/domain-pure.md)
  - [`rules/naming/port-file-suffix/port-file-suffix.md`](rules/naming/port-file-suffix/port-file-suffix.md)
  - [`rules/drift/modular-layers-required/modular-layers-required.md`](rules/drift/modular-layers-required/modular-layers-required.md)
  - [`rulesets/module.ruleset.md`](rulesets/module.ruleset.md)
  - Neutral conventions come from [`nest-base`](../nest-base/README.md) by `includes`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pack is valid when `tools/check-packs.py` exits 0 and the module and
Swagger constructors keep their own fixtures green.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
