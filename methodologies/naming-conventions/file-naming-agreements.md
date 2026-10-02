---
file: file-naming-agreements.md
doc-type: AGREEMENTS
level: L3
area: A2
position: 2
title: FILE_NAMING_AGREEMENTS
summary: Closed decisions on file naming. The principle is technology-agnostic; the
  concrete value per technology is owned by that technology's pack and enforced by its
  rule's deterministic gate, never mixed across technologies.
---

# AGREEMENTS — file naming

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this document registers the closed decisions on file naming. Method: one
TOPIC at a time — discuss, agree, note, close, move on.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the closed decisions; applied in
USE_MODE=AUDIT to detect a naming choice that contradicts a closed agreement.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: the PRINCIPLE is TECHNOLOGY-AGNOSTIC. The concrete VALUE per technology lives
in that technology's PACK and is enforced by its RULE's gate (see the agreement text).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PER_TECHNOLOGY_CONVENTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_CONCERN_ONE_RULE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-AGREEMENT-01-TECHNOLOGY-DEFINES-NAMING

WRITE AGREEMENT: file naming follows the OFFICIAL (or de-facto community) standard of the
technology; the value is OWNED by that technology's pack, never restated generically here.
  - Each technology states its own rule; the resolver selects the rule by technology.
  - A project on that technology inherits the technology's rule by reference.

### SECTION 02-AGREEMENT-02-ANGULAR-KEBAB-CASE

WRITE AGREEMENT: Angular source filenames are kebab-case (Angular official style guide).
  - Enforced by rule `component-filename-kebab-case` in pack `akuri-oma-angular`.

### SECTION 03-AGREEMENT-03-REACT-NEXT-COMPONENT-PASCAL-CASE

WRITE AGREEMENT: a React/Next component file is PascalCase (React standard, e.g.
`OrderCard.tsx`).
  - Enforced by rule `next-component-filename-pascal-case` in pack `akuri-oma-next`.

### SECTION 04-AGREEMENT-04-REACT-NEXT-MODULE-KEBAB-CASE

WRITE AGREEMENT: a React/Next NON-component module (hook, util, service, types) is
kebab-case (e.g. `use-orders.ts`, `format-date.ts`).
  - Enforced by rule `next-module-filename-kebab-case` in pack `akuri-oma-next`.

### SECTION 05-AGREEMENT-05-NEXT-RESERVED-NAMES-LOWERCASE

WRITE AGREEMENT: Next.js reserved names stay lowercase and fixed (`page.tsx`,
`layout.tsx`, `route.ts`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `template.tsx`,
`default.tsx`, `middleware.ts`, `instrumentation.ts`, ...).
  - They are EXCLUDED from the component/module naming rules.

### SECTION 06-AGREEMENT-06-DART-SNAKE-CASE

WRITE AGREEMENT: Dart/Flutter source filenames are snake_case (Dart official lint
`file_names`).
  - Enforced by rule `dart-filename-snake-case` in pack `akuri-oma-flutter`.

### SECTION 07-AGREEMENT-07-COMPONENT-DETECTION-BY-JSX

WRITE AGREEMENT: within React/Next, a "component file" is detected deterministically by the
presence of JSX in a `.tsx`/`.jsx` file; a `.tsx` without JSX is treated as a module.
  - Consequence: a `.tsx` with only types/constants is named kebab-case (module rule).

### SECTION 08-AGREEMENT-08-CONVENTIONS-NEVER-MIXED

WRITE AGREEMENT: naming conventions are never mixed across technologies. Angular (kebab),
React/Next (PascalCase components / kebab modules / lowercase reserved) and Dart
(snake_case) each state their own rule.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the log is consistent when each agreement is closed, no later decision
contradicts an earlier one, and every agreement is a single topic. Each per-technology
VALUE resolves to a rule that resolves to a gate in its pack's barrel.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every agreement is closed and non-contradictory;
FAIL otherwise, naming the open or contradicting agreement.
