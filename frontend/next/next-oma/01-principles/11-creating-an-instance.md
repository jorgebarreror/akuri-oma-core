---
file: 11-creating-an-instance.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 12
title: PRINCIPLE_CREATING_AN_INSTANCE
summary: Creating a Next.js instance in Akuri-OMA — start from the reference skeleton, fit
  it to the product, then let the rulesets (instance · naming · page) guarantee it.
---

# 11 — Creating an instance

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the order to create a new Next.js instance and the gates that close it.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=REFERENCED_NOT_COPIED.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=START_FROM_SKELETON.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: 1. scaffold from `99-references/instance-boilerplate` with
`build-instance.py`; 2. configure the design system and the shared data layer; 3. add
each page from its ADL sketch → page-spec → build; 4. close with the rulesets.

WRITE RULE: the instance is valid only when `next-instance`, `next-naming` and (per page)
`next-page` pass. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when the whole-repo rulesets pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
