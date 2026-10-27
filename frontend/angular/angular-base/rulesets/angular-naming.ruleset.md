---
file: angular-naming.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_ANGULAR_NAMING
summary: >-
  The named selection of gates the naming of files and folders must satisfy in an
  Angular repo. It is NOT a procedure: it only declares which rules (gates) apply.
technology: angular
applies-to: repo
rules: [component-filename-kebab-case, component-file-suffix, folder-feature-not-type]
---

# RULESET — angular-naming

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that the naming of an Angular artifact must
satisfy to be valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `component-filename-kebab-case` — every *.ts basename is kebab-case.
  - `component-file-suffix` — every `@Component` file carries its TYPE suffix (.component | .container | .page | .layout | .section | .integrator).
  - `folder-feature-not-type` — a feature folder is named by its feature, never by the file type.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `angular`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
