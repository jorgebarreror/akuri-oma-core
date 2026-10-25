---
file: page-spec-declared.md
doc-type: RULE
level: L3
area: A2
position: 1
title: PAGE_SPEC_DECLARED
summary: >-
  In Angular, every page MUST be specified BEFORE it is built by a single
  COMPLETE page-spec (identity · classification VL/FL · structure · logic · lifecycle ·
  requests · models · errors · descriptor · @akuri-page · acceptance), validated by a
  deterministic gate. Declared = built: nothing is inferred.
category: architecture
scope: Angular pages and their page-spec documents (`<page>.spec.yaml` / `*.spec.md`); it does NOT govern the built page anatomy (see angular-page) nor other technologies.
gate: deterministic/check-page-spec-declared.py
actions: create, audit, fix
---

# RULE — page-spec-declared (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every Angular page MUST declare a COMPLETE page-spec before construction, so
the page constructor and the audit consume a single declared source and never infer. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_PAGE_DESCRIPTOR; ARCH_PATTERN=LOGIC_UI_DECOUPLING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a page-spec declares, at minimum: identity · classification (viewLevel,
functionLevel) · access (roles, guard, entitlement) · structure (`ui`) · logic
(`business/`) · lifecycle (M1–M4) · requests and endpoints · data models · error
scenarios · the `pageMetadata` descriptor · the `@akuri-page` architecture block · and
acceptance criteria. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-spec-declared.py`. `--action=audit`
fails on every page-spec missing a required block.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page-spec directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
