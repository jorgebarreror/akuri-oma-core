---
file: documentation-evaluation.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_DOCUMENTATION_EVALUATION
summary: >-
  La selección de gates que debe satisfacer el paquete de evaluación de una
  historia. No es un procedimiento: sólo declara qué reglas aplican.
technology: documentation
applies-to: story-evaluation
rules: [doc-evaluation-package]
---

# RULESET — documentation-evaluation

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: nombra el gate que valida el paquete de evaluación de una historia.
Se compone POR REFERENCIA; el gate vive en `tools/check-evaluation.py` y asume que
el runner y la evidencia los produce el proyecto.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=MARKDOWN · TECH=YAML (frontmatter) · TECH=JAVASCRIPT (runner) ·
  TECH=JSON (evidencia).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DOUBLE_CHANNEL; ARCH_PATTERN=EVIDENCE_FIRST.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXIT_CODE_AS_VERDICT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE RULES

### SECTION 01-GATES

WRITE INFO: aplican:

- `doc-evaluation-package` — estructura, orden de canales, coherencia del veredicto
  y existencia de la evidencia.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: `python3 tools/check-evaluation.py --path "<carpeta>"` → `0` PASS,
`1` FAIL, `2` BLOCKED.

### SECTION 02-CLOSING

WRITE INFO: un paquete en `pending` no falla el gate, pero tampoco cierra: la
historia sigue abierta hasta que los dos canales digan `PASS`.
