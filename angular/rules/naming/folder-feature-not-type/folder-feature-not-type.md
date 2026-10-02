---
file: folder-feature-not-type.md
doc-type: RULE
level: L3
area: A2
position: 1
title: FOLDER_FEATURE_NOT_TYPE
summary: A feature folder is named by its FEATURE, never by the file TYPE. Under the slots
  pages | layouts | modules | components, the immediate child folder MUST NOT end with a
  role suffix (-page | -layout | -section | -integrator | -component).
category: naming
scope: Feature folders inside the slots `pages/ | layouts/ | modules/ | components/`.
gate: deterministic/check-folder-feature-not-type.py
actions: create, audit, fix
---

# RULE — folder-feature-not-type (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a folder is named by its FEATURE, never by the file TYPE. Inside a slot folder
(`pages/`, `layouts/`, `modules/`, `components/`) the immediate child folder MUST NOT end
with a role suffix (`-page` | `-layout` | `-section` | `-integrator` | `-component`): it is
`layouts/main/`, not `layouts/main-layout/`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_IDEA_PER_FILE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the immediate child folder of a slot (`pages/ | layouts/ | modules/ | components/`)
does NOT end with a role suffix (`-page | -layout | -section | -integrator | -component`). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-folder-feature-not-type.py`; `--action=audit`
fails on any child folder of a slot whose name ends with a role suffix.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
