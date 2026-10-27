---
file: angular-classic-app.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_ANGULAR_CLASSIC_APP
summary: >-
  The named selection of gates a classic Angular app must satisfy: the neutral
  naming from angular-base, the classic feature layout, services that own HTTP, and
  the drift gate that rejects the OMA page anatomy.
technology: angular
applies-to: repo
rules: [component-filename-kebab-case, component-file-suffix, folder-feature-not-type, no-raw-img, classic-feature-layout, classic-service-owns-http, no-oma-anatomy]
---

# RULESET — angular-classic app

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: classic Angular keeps the traditional shape: feature folders with
standalone components, a routes file and services; services own HTTP; there is no
OMA page anatomy. It includes the neutral naming from `angular-base`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular; variant=classic.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_FEATURE_FOLDER (routes + components + services).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: neutral from `angular-base`:
  - `component-filename-kebab-case` — every *.ts basename is kebab-case.
  - `component-file-suffix` — every `@Component` file carries its TYPE suffix.
  - `folder-feature-not-type` — a feature folder is named by its feature.
  - `no-raw-img` — images use `ngSrc` + `alt`.

WRITE INFO: classic:
  - `classic-feature-layout` — a feature has a routes/module file and a component.
  - `classic-service-owns-http` — `HttpClient` only in `*.service.ts`.
  - `no-oma-anatomy` — drift: no OMA folders, role files or `@akuri-page` marker.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in its
pack or in `angular-base`, and all belong to technology `angular`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
