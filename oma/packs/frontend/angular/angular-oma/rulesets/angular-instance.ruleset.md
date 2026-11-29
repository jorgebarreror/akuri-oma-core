---
file: angular-instance.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_ANGULAR_INSTANCE
summary: >-
  The named selection of gates a whole Angular instance must satisfy to be valid — the
  mechanisms the Akuri-OMA boilerplate contemplates. It is NOT a procedure: it only declares
  which rules (gates) apply.
technology: angular
applies-to: repo
rules: [instance-conformance, single-notification-channel, no-direct-browser-apis, no-classic-feature-shell]
---

# RULESET — angular-instance

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a whole Angular INSTANCE must satisfy to be valid.
It is composed BY REFERENCE and never mixes technologies.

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

WRITE INFO: this ruleset selects, by reference, the gate:
  - `instance-conformance` — the instance carries every mechanism Akuri-OMA requires (per `instance-manifest.json`).
  - `single-notification-channel` — one notification service + host, no second channel.
  - `no-direct-browser-apis` — `localStorage`/`sessionStorage`/`navigator.onLine` only through their ports.
  - `no-classic-feature-shell` — drift: an OMA feature folder is not a classic routes+component shell.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `angular`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
