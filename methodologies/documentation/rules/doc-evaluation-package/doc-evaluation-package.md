---
file: doc-evaluation-package.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DOC_EVALUATION_PACKAGE
summary: Toda historia evaluada MUST tener un paquete con ficha, protocolo automático,
  protocolo manual y veredicto; PASS exige runner en verde y firma humana. La
  carpeta lleva el encabezado del backlog como nombre.
category: documentation
scope: any project corpus (colocated with the project, e.g. `.akuri/`).
gate: ../../tools/check-evaluation.py
actions: create, audit, fix
---

# RULE — doc-evaluation-package

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: una historia declarada Hecho sin haber sido ejecutada es una creencia,
no un hecho. Este paquete obliga a que cada historia evaluada deje **dos canales
independientes** y un veredicto que sólo puede ser `PASS` cuando ambos pasan. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - CONSTRUCT: `tools/new-evaluation.py --backlog <backlog.md> --out <evaluation>`.
  - AUDIT: `tools/check-evaluation.py --path <carpeta>`.
  - FIX: completar los documentos que el gate señale, sin relajar la regla.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=MARKDOWN (cuatro documentos) · TECH=YAML (frontmatter) ·
TECH=JAVASCRIPT (runner, exit code) · TECH=JSON (evidencia).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DOUBLE_CHANNEL; ARCH_PATTERN=AGENT_DRIVEN_HUMAN_EXECUTED.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXIT_CODE_AS_VERDICT (el runner decide, no el modelo);
DESIGN_PATTERN=EVIDENCE_FIRST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE RULE

### SECTION 01-STRUCTURE

WRITE INFO: cada carpeta se llama igual que el encabezado del backlog,
`<ID> · <Título>`, y contiene:

- `01-on-course.md` — la ficha de origen. Si no existe, se marca
  `reconstruida: true` y no sustituye a una ficha.
- `02-protocolo-e2e.md` — aserciones, fixtures, runner, limpieza. Declara
  `orden: 1 de 2`.
- `03-protocolo-manual.md` — pasos con instrucción literal, datos, esperado, qué
  reportar y la decisión del agente. Declara `driver: agente`, `executor: humano`
  y `orden: 2 de 2`.
- `04-veredicto.md` — `automatizado`, `manual` y `veredicto`.
- `run.mjs` y `evidence/NN/` — cuando hay ejecución.

### SECTION 02-ORDER

WRITE INFO: **primero el automático, después el humano**. Si el runner no sale `0`,
el protocolo manual no se ejecuta: se arregla el fallo y se vuelve a empezar.

### SECTION 03-VERDICT

WRITE INFO: `PASS` exige `automatizado = PASS` y `manual = PASS`. `pending` no es
PASS. Un `FAIL` en cualquiera deja el veredicto en `FAIL`. Un `BLOCKED` en un paso
deja el canal en `BLOCKED`.

### SECTION 04-SCOPE-OF-FINDINGS

WRITE INFO: un hallazgo **fuera** de los criterios de la historia no la bloquea: se
registra en la bitácora de observaciones del proyecto y sigue su propia vida. Sólo
bloquea lo que impide cumplir un criterio.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: el gate `check-evaluation.py` hace cumplir E01…E09: nombre, documentos,
orden, frontmatter del veredicto, coherencia del PASS y existencia de la evidencia.

### SECTION 02-CLOSING

WRITE INFO: una historia sólo pasa a Hecho cuando su paquete da `PASS` y el gate
sale `0`. La evidencia manual es un documento propio, con las respuestas literales
del humano y la firma; el veredicto enlaza a ella.
