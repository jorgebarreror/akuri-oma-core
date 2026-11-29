---
file: vocabulary.md
doc-type: DEFINITIONS
level: L3
area: A2
position: 3
title: DOC_VOCABULARY
summary: >-
  The official words of the functional-documentation language: layers, section
  ids, frontmatter contract, slugs and the ADL/pseudocode integration points.
---

# DOC_VOCABULARY — Vocabulario del pack de documentación

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: purpose = "to fix the official words of the functional-documentation
language — the layer names, section ids, frontmatter fields and slugs — so a
transversal document uses only these words, and a project may extend the vocabulary
locally without redefining the base."

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (frontmatter) · TECH=MARKDOWN (body) · TECH=ADL (visual sketch)
· TECH=PSEUDO (rules/flow mechanism).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EPIC_TRANSVERSAL; ARCH_PATTERN=INTEGRAL_DOCUMENT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (doc-types.json).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE WORDS

### SECTION 01-LAYERS

WRITE INFO: the transversal coverage layers are: descripcion, reglas, persistencia,
backend, frontend-logica, frontend-visual, experiencias-visuales, trazabilidad.

### SECTION 02-SECTIONS

WRITE INFO: the sections of a transversal document, in order: 01-DESCRIPCION,
02-REGLAS, 03-PERSISTENCIA, 04-BACKEND, 05-FRONTEND-LOGICA, 06-FRONTEND-VISUAL,
07-EXPERIENCIAS-VISUALES, 08-TRAZABILIDAD.

### SECTION 03-FRONTMATTER

WRITE INFO: base fields are file, doc-type, level, area, position, title, summary.
TRANSVERSAL adds epic, transversal, project, layers, flows, routes, models. EPIC adds
epic, project, corpus-root, transversals. Slugs are snake_case.

### SECTION 04-ENGINES

WRITE INFO: 06-FRONTEND-VISUAL references a `sketch:` (ADL, validated by akuri-adl);
a transversal with no visual surface declares `sketch: none` and omits
`frontend-visual` from `layers`.
02-REGLAS may reference a `mechanism:` (pseudo, validated by akuri-pseudocode).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a project may extend the vocabulary via its local rules.yaml
(extra sections/fields); the base vocabulary is never redefined.

### SECTION 02-CLOSING

WRITE INFO: rule-ids use the format `<epic>.<transversal>.R<NN>`, e.g.
`gestion-autenticacion.login.R01`.