---
file: how-to-evaluate-a-story.md
doc-type: HOW-TO
level: L3
area: A2
position: 1
title: HOW_TO_EVALUATE_A_STORY
summary: Cómo montar y ejecutar el paquete de evaluación de una historia —dos
  canales, automatizado primero— y cómo cerrarla sin creerle al backlog.
---

# HOW-TO — evaluar una historia

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: que «Hecho» signifique «verificado», no «lo creemos». El mecanismo son
dos canales independientes y un veredicto que sólo pasa si ambos pasan.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=MARKDOWN · TECH=YAML · TECH=JAVASCRIPT (runner) · TECH=PYTHON (gate).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DOUBLE_CHANNEL; ARCH_PATTERN=AGENT_DRIVEN_HUMAN_EXECUTED.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXIT_CODE_AS_VERDICT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE PROCEDURE

### SECTION 01-SCAFFOLD

WRITE INFO: una carpeta por historia, con el encabezado del backlog como nombre:

```bash
python3 tools/new-evaluation.py \
  --backlog .akuri/docs/epics/<epic>/backlog-<epic>.md \
  --out .akuri/docs/epics/<epic>/evaluation \
  --history .akuri/history/<epic>
```

Genera `01-on-course.md`, `02-protocolo-e2e.md`, `03-protocolo-manual.md` y
`04-veredicto.md`. Los pasos quedan derivados de los criterios: hay que completarlos
con datos reales antes de ejecutar.

### SECTION 02-AUTOMATED-CHANNEL

WRITE INFO: se escribe `run.mjs` junto al `02-protocolo-e2e.md`, con una aserción
por AC y `exit 0/1/2`. Corre **primero**. Deja `evidence/01/result.json`.

Reglas del runner:
- `0` sólo si todas las aserciones pasan.
- `2` si faltan precondiciones (instancia, datos, credenciales). No se degrada a `0`.
- Crea sus fixtures con ids reconocibles y las borra incluso al fallar.

### SECTION 03-MANUAL-CHANNEL

WRITE INFO: sólo si el runner salió `0`. El agente dirige, el humano ejecuta.

Cada paso lleva cinco campos: instrucción literal, datos exactos, resultado
esperado, qué reportar y la decisión del agente (`PASS`/`FAIL`/`BLOCKED`). Se lee
un paso por vez y no se avanza sin la respuesta.

Al terminar, la evidencia va a `evidence/NN/manual-<fecha>.md`: reportes literales,
decisiones, incidentes, estado final de los datos y firma.

### SECTION 04-VERDICT

WRITE INFO: `04-veredicto.md` resume. `PASS` exige los dos canales en `PASS`. Un
`pending` no cierra la historia; un `BLOCKED` tampoco.

### SECTION 05-FINDINGS

WRITE INFO: un hallazgo fuera de los criterios **no** bloquea la historia evaluada:
se anota en la bitácora de observaciones del proyecto (`OBSERVACIONES.md`), con su
origen, y sigue su propio ciclo como historia nueva.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO:

```bash
python3 tools/check-evaluation.py --path ".akuri/docs/epics/<epic>/evaluation/<ID> · <Título>"
python3 tools/check-evaluation.py --root .akuri/docs/epics/<epic>/evaluation --all
```

### SECTION 02-CLOSING

WRITE INFO: la historia pasa a Hecho cuando el paquete da `PASS` y el gate sale `0`.
El veredicto enlaza a la evidencia; la evidencia no se edita: se agrega la siguiente.
