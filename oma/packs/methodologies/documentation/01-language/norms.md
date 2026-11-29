---
file: norms.md
doc-type: DEFINITIONS
level: L3
area: A2
position: 2
title: DOC_NORMS
summary: Hard norms N01…N11 that any functional documentation must hold. The gates
  enforce them (check-epic, check-transversal); a project may add requirements locally
  but never remove a base norm.
---

# DOC_NORMS — Normas del pack de documentación

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: purpose = "to fix the hard norms that any functional documentation
(epic + transversal documents) must hold, so the deterministic gates and the project's
local rules can agree on what valid means."

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (frontmatter) · TECH=MARKDOWN (body) · TECH=PYTHON (gates) ·
TECH=ADL (visual sketch) · TECH=PSEUDO (rules/flow mechanism).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=INTEGRAL_DOCUMENT; ARCH_PATTERN=LOCAL_RULES_DRIVE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (doc-types.json resolves checkers).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=NUMBERED_SECTIONS.

## CHAPTER 3: THE NORMS

### SECTION 01-N01-TO-N05

WRITE INFO: the norms N01…N05 hold:
  - N01 Frontmatter contract. Closed `---` YAML with base fields + doc-type extras.
  - N02 Epic membership. Every transversal belongs to exactly one epic and is listed
    in its index.
  - N03 Integral coverage. Sections 01-DESCRIPCION … 08-TRAZABILIDAD in order.
  - N04 Description triad. 01-DESCRIPCION holds user-story, use-case and ux-ui.
  - N05 Rules are machine-checkable. 02-REGLAS holds stable rule-ids; a referenced
    mechanism.pseudo must pass the pseudocode syntax gate.

### SECTION 02-N06-TO-N10

WRITE INFO: the norms N06…N10 hold:
  - N06 Persistence is concrete. 03-PERSISTENCIA names the entities of `models`.
  - N07 Backend is concrete. 04-BACKEND names module, use-cases and the routes of `routes`.
  - N08 Visual layer is an ADL sketch. 06-FRONTEND-VISUAL references a sketch that
    exists and passes `adl check`. A transversal with no visual surface (operations,
    infrastructure, delivery) declares the explicit exemption `sketch: none` and
    omits `frontend-visual` from `layers`; claiming the layer without a sketch fails.
  - N09 Traceability both ways. 08-TRAZABILIDAD maps functionality to layer elements
    and back; `layers` lists exactly the covered layers.
  - N10 Local conformance. The document also passes the project's local rules
    (.akuri/rules/rules.yaml + check-*.py).

### SECTION 03-N11

WRITE INFO: la norma N11 hold:
  - N11 Evaluación de la historia. Toda historia evaluada MUST tener un paquete en
    `<corpus>/evaluation/<ID> · <Título>/` con `01-on-course.md`,
    `02-protocolo-e2e.md`, `03-protocolo-manual.md` y `04-veredicto.md`. El canal
    automático corre primero y su veredicto es el código de salida de `run.mjs`
    (`0` PASS · `1` FAIL · `2` BLOCKED). El manual lo dirige un agente y lo ejecuta
    un humano, con instrucción literal, datos, esperado, qué reportar y decisión por
    paso. `veredicto: PASS` exige `automatizado: PASS` y `manual: PASS`, y la
    evidencia que los sostiene. `pending` no es PASS. Un hallazgo fuera de los
    criterios no bloquea la historia: se registra aparte. Gate:
    `tools/check-evaluation.py` (E01…E09).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the gates `doc-check-transversal` and `doc-check-epic` enforce N01…N10
over base norms + local rules. A local FAIL is a real FAIL.

### SECTION 02-CLOSING

WRITE INFO: local rules may add requirements (N-local extras) but never weaken
N01…N10. A genuine divergence is recorded as an OVERRIDE in the project manifest,
not silently in a document.