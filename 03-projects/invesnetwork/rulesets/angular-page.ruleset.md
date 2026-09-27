---
file: angular-page.ruleset.md
doc-type: RULESET
level: L2
area: A2
position: 1
title: RULESET_INVESNETWORK_ANGULAR_PAGE
summary: InvesNetwork extra gates for Angular pages — added ON TOP of the angular-page
  technology ruleset (composed by the resolver, never repeated). Not a procedure.
technology: angular
applies-to: page
rules: [no-console-log]
---

# RULESET — invesnetwork angular-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the project-specific gates for Angular pages, added by reference to the
technology ruleset `02-technologies/angular/rulesets/angular-page`. The resolver
composes both; this ruleset only declares the project's ADDITIONS.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (within the InvesNetwork project).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset adds, by reference, the gate:
  - `no-console-log` — InvesNetwork application code has no console.log/debug.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
