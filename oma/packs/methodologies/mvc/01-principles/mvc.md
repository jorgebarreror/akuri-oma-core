---
file: mvc.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: MVC_PRINCIPLES
summary: The MVC methodology as adopted by Akuri-OMA — one front controller, HTTP
  translation in controllers, business rules in services, rendering in views and
  one-way layer dependencies.
category: 01-principles
scope: the MVC methodology in this pack
technology: mvc
---

# 01 Principles / MVC

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: MVC separates three responsibilities: translate HTTP, decide business
behavior, render a response. The separation is not cosmetic; it determines what can
be tested, reused and secured independently.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mvc; the pack is language-neutral and defaults its gates to a
PHP MVC layout.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FRONT_CONTROLLER; ARCH_PATTERN=CONTROLLER_SERVICE_VIEW;
ARCH_PATTERN=LAYERED_BOUNDARIES.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=THIN_CONTROLLER; DESIGN_PATTERN=SERVICE_LAYER;
DESIGN_PATTERN=VIEW_RENDERS_DATA_ONLY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-FRONT-CONTROLLER

WRITE INFO: every HTTP request enters through one public entry point. The entry point
bootstraps configuration, session, autoloading, routing and the middleware chain. No
controller is executed directly by URL.

### SECTION 02-CONTROLLER

WRITE INFO: controllers translate HTTP into service calls: read validated input,
call services, choose a response or view. They do not contain SQL, business rules or
HTML layout.

### SECTION 03-SERVICE

WRITE INFO: services own use cases, transactions and persistence orchestration. They
do not echo, set headers or read request globals.

### SECTION 04-VIEW

WRITE INFO: views receive data and render it with output escaping. They do not query
the database, call services or mutate state.

### SECTION 05-DEPENDENCIES

WRITE INFO: dependencies point inward: Core ← Controllers → Services ← persistence;
Views depend on data only. Core never depends on Controllers, Services, Middlewares or
Views.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principles hold when `languages/php/rulesets/php-mvc.ruleset.md` passes;
enforcement moved to the PHP pack. The strict
`mvc-thin-controller` rule is the architecture debt indicator.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
