---
file: propose-design-system-consumption.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_DESIGN_SYSTEM_CONSUMPTION
summary: Propose a rule:pages and showcase consume the akuri-front design system (`src/shared/design`);they
category: probabilistic
scope: the probabilistic specification
---

# Proposer — design-system-consumption

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule:pages and showcase consume the akuri-front design system (`src/shared/design`);they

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

WRITE INFO: Propose a rule:pages and showcase consume the akuri-front design system (`src/shared/design`);they
never re-implement its concerns ad-hoc:
- Pages MUST render with design-system components (`shared/design/components`) and design tokens
  (`shared/design/design-system`);they MUST NOT hand-roll UI primitives that the design system already
  provides..
- Fonts MUST come from `shared/design/fonts`; no ad-hoc `@font-face` in pages..
- The showcase (`shared/design/showcase`) is the ONLY static-data surface; functional pages
  MUST show real akuri-back data (no mock;; api-sdk-only-contact..
- Design-system components are standalone + OnPush and reusable;; page-specific pieces live under
  `src/modules/`, composed from design components..
- New UI primitives MUST be added to the design system (via how-to-ds-component),not
  inlined in a single page..

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(design-system-consumption/showcase/tokens/components), its gate ((connection-checker,audit),and
NO placeholders.. Gate: `deterministic/check-design-system-consumption.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
