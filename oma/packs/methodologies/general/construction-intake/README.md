---
file: README.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: CONSTRUCT_INTAKE
summary: The Socratic intake that must be answered and scoped BEFORE any construction
  touches A3 — for a page (and, by extension, any artifact kind). Its answers become
  the panorama that heads the context.
category: construction
scope: any construction request (create) before applying code to A3.
---

# Construction Intake — the Socratic questions

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: before building anything in A3, the missing facts MUST be asked and scoped.
The answers are converted into the PANORAMA — the set of NORMS, RULES, PROCEDURES and
PATTERNS that will be used — and that panorama HEADS the context, long before code is
applied to A3.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL. The same intake applies to any technology.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SOCRATIC_INTAKE (ask only what is missing; abort if unanswered).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONTEXT_FIRST (the panorama heads the construction).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-QUESTIONS

### SECTION 01-BRIEF

WRITE INFO: the intake answers the following, and each MUST be scoped:
  | Key | Question |
  |-----|----------|
  | `where` | ¿Dónde va? (proyecto/instancia, p. ej. invesnetwork/frontend/invesnetwork-platform) |
  | `content` | ¿Cuál es su contenido? |
  | `examples` | ¿Hay páginas similares de ejemplo, o es un elemento diferenciado? |
  | `data` | ¿Hay endpoints que suministren la información, o se construye con data de prueba? |
  | `design_plan` | ¿Hay un plan de diseño para la página? |
  | `visual_patterns` | ¿Con qué patrones visuales? |
  | `design_system` | ¿Hay design system? ¿Cuál aplica a esta instancia? |
  | `containers_sections` | ¿Hay un plan para los contenedores y secciones? |
  | `reusable` | ¿Hay elementos reutilizables, o hay que hacer componentes específicos? |
  | `testing` | ¿Cómo se hacen los tests unitarios e integrales? |

WRITE INFO: and the CONSTRUCTION parameters the resolved constructor needs. They are
declared by the constructor's own `entry.required` block (see the pack how-to); the
engine never guesses them. The brief supplies them under the same names, with hyphens
written as underscores:

  | Kind | Key | Question |
  |------|-----|----------|
  | page | `root` | ¿Carpeta padre del artefacto (absoluta o relativa al repo A3)? |
  | page | `page` | ¿Nombre del artefacto (kebab-case)? |
  | module | `module_dir` | ¿En qué carpeta se construye el módulo? |
  | module | `entity` | ¿Nombre de la entidad (kebab-case)? |

WRITE RULE: construction MUST NOT start until every question above is answered and
scoped, and the constructor's `entry.required` inputs are present in the brief. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the intake is complete when every question is answered; the answers become
the head of the resolved context.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the intake is complete; FAIL otherwise.
