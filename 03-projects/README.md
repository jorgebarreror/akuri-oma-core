---
file: README.md
doc-type: README
level: L2
area: A2
position: 3
title: PROJECTS
summary: Per-project instance specifications — the mechanism to know, for each
  project, which instances exist in A3 and which specific rules/local rules apply, so
  the configuration is declared once and composed by reference, never repeated.
---

# 03 Projects

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: per-project specifications. For each project they answer: which instances
exist in A3, where they live, and which specific rules/local rules apply — without
repeating the configuration every time.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: a project references the technologies it uses (by the `02-technologies`
folders) and their declared versions; it does not re-state them.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PROJECT_FOLDERS (one project per folder).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE (project ruleset = methodologies + technologies + local rules).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-INSTANCES

WRITE INFO: a project declares its instances (which technologies, where they live in
A3, their entry points). "Declared = built": the declaration matches A3's reality.

### SECTION 02-COMPOSITION

WRITE INFO: the project composes its specifications by reference: methodology rulesets
(agnostic) + technology rulesets (specific) + project local rules. Example: in an Angular
implementation it is known once where the api-sdk and the design-system live, and that
location is passed to the gates/templates instead of being repeated.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a project spec is valid when its instances match A3 and its ruleset is
composed by reference, with no repeated configuration.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when declared = built and the ruleset composes by
reference; FAIL otherwise.
