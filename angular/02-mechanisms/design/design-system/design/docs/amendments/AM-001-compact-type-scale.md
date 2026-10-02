---
file: AM-001-compact-type-scale.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: AM_001_COMPACT_TYPE_SCALE
summary: La **escala compacta** declarada por la directiva de cliente del 2026-09-05 es el estándar
category: amendments
scope: the amendments specification
---

# AM-001 — Escala tipográfica compacta canónica

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: La **escala compacta** declarada por la directiva de cliente del 2026-09-05 es el estándar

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

WRITE INFO: > Amendment: AM-001 · Date: 2026-09-08 · Status: APPROVED · File: design/docs/amendments/
> Targets: spec `frontend-lient-specification-ui.md` §12 · Registered divergence — never silent.

## Decisión

La **escala compacta** declarada por la directiva de cliente del 2026-09-05 es el estándar
canónico del sistema de diseño:

| Rol | Desktop | Mobile (≤640px) |
|---|---|---|
| body | 12px (`--ds-text-body: 0.75rem`) | 10px (`0.625rem`) |
| caption / small / label / button | 10px (`0.625rem`) | 9px (`0.5625rem`) |
| large | 12px (`0.75rem`, alineado a la escala) | 10px (`0.625rem`) |

## Justificación

- `frontend-lient-specification-ui.md:303` pedía "body ≥16px / captions ≥14px".
- `tokens/primitives/typography.css:21-23` documentaba la directiva compacta del cliente
  (2026-09-05): "standard text 12px, secondary 10px (desktop); 10/9px on mobile".
- Ambas convivían en silencio. Regla OMA: el DS construye la directiva operativa más reciente
  del cliente (compacta) y registra la divergencia como amendment — nunca en silencio.

## Efecto

- `--ds-text-large` alineado de 13px → 12px (sin consumidores tras verificación 2026-09-08).
- La escala display (32→20px) y headings (18→12px) **no cambian**: jerarquía de contenido
  deliberada que convive con la escala de cuerpo compacta.
- Cualquier componente que hardcodee 13px+ inherita del token y se corrige solo.

## Alcance / no-alcance

- Aplica a tokens de texto en `primitives/typography.css`.
- NO altera la spec §12 en su redacción original; este documento es su registro de divergencia.
- Revisar en la siguiente renovación del spec si el cliente revierte la directiva compacta.

<!-- end -->

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
