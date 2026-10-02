---
file: folder-feature-not-type.md
doc-type: RULE
level: L3
area: A2
position: 1
title: FOLDER_FEATURE_NOT_TYPE
summary: In Next.js, feature folders are named after the feature, never after the type of
  the files they hold (a role suffix like -page · -layout · -section · -service).
category: naming
scope: Next.js project folders; it does NOT govern file naming nor other technologies.
gate: deterministic/check-folder-feature-not-type.py
actions: create, audit, fix
---

# RULE — folder-feature-not-type (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: folders group by feature, not by file type. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FEATURE_FOLDERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NAME_STATES_WHAT_IT_IS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no folder ending in a role suffix
`-page · -layout · -section · -component · -service · -hook · -util · -model · -data ·
-contract` — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-folder-feature-not-type.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the project root.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
