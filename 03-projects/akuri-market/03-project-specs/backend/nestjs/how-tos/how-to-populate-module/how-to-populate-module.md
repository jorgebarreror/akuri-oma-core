---
file: how-to-populate-module.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_POPULATE_MODULE
summary: - The module is already scaffolded (how-to-create-module done). — MUST
---

# How-To — Populate a Module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - The module is already scaffolded (how-to-create-module done). — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > File: 03-project-specs/backend/nestjs/how-tos/how-to-populate-module/how-to-populate-module.md
> Fills a scaffolded module progressively. Moves the module along its lifecycle (scaffold → populate → mature) WITHOUT placing anything not required by a declared feature.

## preconditions (ALL must hold)
- The module is already scaffolded (how-to-create-module done). — MUST
- A declared feature/functionality requires the element to be added (rule 10: nothing beyond scope). — MUST

## steps
1. Read the governing feature/functionality to know exactly which elements are needed.
2. Add each required element in dependency order (domain → ports → use-cases → adapters → controllers → tests → docs), using its own how-to.
3. Do NOT add speculative elements, placeholder services, or anything a feature does not request. — rather leave it empty than over-add.

## gate
Run the co-located check per added element. A populated module passes each element's gate; a "nothing beyond scope" review confirms no orphan/extra element exists.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
