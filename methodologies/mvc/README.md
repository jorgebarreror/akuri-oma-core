---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PACK_MVC
summary: The Akuri-OMA MVC methodology pack — front controller, thin controllers,
  service layer, view-only rendering and layer boundaries, with deterministic gates
  and rulesets. It is composed with a language pack (for example PHP) and a
  persistence/access pack (for example MariaDB + PDO).
---

# Pack — MVC

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this pack standardizes the MVC methodology independently of the language
and the database. It defines where HTTP translation, business rules, rendering and
persistence live, and it ships the rules that keep those boundaries from collapsing.

WRITE INFO: the pack is composed by reference. A PHP MVC application selects this
pack's `mvc-repository` (or `mvc-strict`) ruleset, the `php` pack's `php-repository`
ruleset, and the persistence/access rulesets. No rule from another technology is
copied into this pack.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mvc (methodology). The gates default to a PHP MVC layout
(`public/index.php`, `src/Controllers`, `src/Services`, `src/Views`, `src/Core`) and
accept `--controllers`, `--services`, `--views`, `--core` and `--ext` overrides.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FRONT_CONTROLLER; ARCH_PATTERN=CONTROLLER_SERVICE_VIEW;
ARCH_PATTERN=LAYERED_BOUNDARIES.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=THIN_CONTROLLER; DESIGN_PATTERN=SERVICE_LAYER;
DESIGN_PATTERN=VIEW_RENDERS_DATA_ONLY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-RULES

WRITE INFO: baseline rules:
  - `mvc-front-controller-single`
  - `mvc-service-layer`
  - `mvc-layer-boundaries`

WRITE INFO: strict rules (debt indicators, adopted as the target):
  - `mvc-thin-controller` (fails while controllers still own SQL)
  - `mvc-view-no-logic` (fails while views still call services or persistence)

### SECTION 02-RULESETS

WRITE INFO: select by reference:
  - `mvc-repository.ruleset.md` — baseline.
  - `mvc-strict.ruleset.md` — baseline + thin controller.

### SECTION 03-PATTERNS

WRITE INFO: `03-patterns/front-controller.md` and
`03-patterns/controller-service-view.md` describe the request flow and the boundary
contract.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pack is valid when every rule resolves to a deterministic gate in
`barrel.yaml` and the gates run against a target repository with `--path`. The
baseline should pass on a healthy MVC codebase; the strict ruleset may fail while
architecture debt remains, and that failure is the debt report.

### SECTION 02-CLOSING

WRITE INFO: the MVC pack owns the architecture; the language pack owns the syntax and
security primitives; the persistence/access packs own SQL and transactions.
