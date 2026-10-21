---
file: no-http-in-page.md
doc-type: RULE
level: L3
area: A2
position: 3
title: NO_HTTP_IN_PAGE
summary: A Flutter page reaches the backend ONLY through a repository/service; it must
  not import http or dio directly.
category: architecture
scope: Flutter page/screen files.
gate: deterministic/check-no-http-in-page.py
actions: create, audit, fix
---

# RULE — no-http-in-page (Flutter)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a Flutter page/screen MUST NOT reach the backend through http/dio directly. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=flutter. This rule applies ONLY within Flutter/Dart.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=REPOSITORY_PORT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=LAYER_ISOLATION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a `*_page.dart`/`*_screen.dart` file imports neither `package:http/` nor
`package:dio/`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-http-in-page.py`; `--action=audit` fails
listing every page/screen that imports http or dio directly.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
