---
file: skeleton-vs-population.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: SKELETON_VS_POPULATION
summary: Construction of every akuri-front element is ALWAYS two-phase: **Phase A scaffolds the architecture
category: skeleton-vs-population
scope: the skeleton-vs-population specification
---

# Rule — skeleton-vs-population (two-phase construction)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Construction of every akuri-front element is ALWAYS two-phase: **Phase A scaffolds the architecture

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

WRITE INFO: > File: 03-project-specs/frontend/angular/03-app-elements/rules/skeleton-vs-population/skeleton-vs-population.md
> Level: L4 (per-technology) · Gate: architecture+engineering audit (phase separation) · Kind: rule (boundary)

Construction of every akuri-front element is ALWAYS two-phase: **Phase A scaffolds the architecture
(skeleton)** and **Phase B engineers the element (population/adjustment)**. The base how-tos MUST
NOT perform engineering; element-specific how-tos/orchestrators MUST NOT run before their
skeleton exists.

- The BASE how-tos (`how-to-<element>`) MUST scaffold ONLY — canonical folders, placeholder
  files, wiring stubs, `.gitkeep` — and MUST NOT contain real engineering (no real tokens, no
  component logic, no generated SDK body, no page logic). — MUST
- The POPULATE/ADJUST how-tos (`how-to-populate-<element>`, `how-to-adjust-layout`) MUST run only
  when the element SKELETON exists (precondition chain: skeleton → population). — MUST
- Element-specific orchestrators (`orchestrate-create-<element>`) are the Phase-B entry points;they
WRITE INFO:   invoke the populate how-tos in canonical order with bundled rules per step. — MUST
- A skeleton file (placeholder) MUST NOT be hand-completed ad-hoc; the population goes through
  the element-specific how-to/orchestrator (deterministic builder. — MUST
- The Phase-A skeleton MUST compile (empty standalone component, empty barrels are valid;; a
  skeleton that breaks the build is not a skeleton, it is a failure.. — MUST

Exceptions are a methodology decision, not a per-element freedom. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
