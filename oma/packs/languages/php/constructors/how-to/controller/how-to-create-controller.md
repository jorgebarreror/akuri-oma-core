---
file: how-to-create-controller.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: CREATE_PHP_CONTROLLER
summary: Constructs a PHP MVC controller that translates HTTP into a service call and
  renders a view — no SQL, no business rules, no inline HTML.
entry:
  required: [name]
  optional: [area, dir, force]
---

# CREATE_CONTROLLER

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: constructs `src/Controllers/<Name>Controller.php` with the correct
namespace, a typed `index(Request $request): void` method and a `View::render` call.
The controller is an HTTP adapter, not a domain object.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; VERSION=8.2; MVC front controller.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTROLLER_SERVICE_VIEW.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=THIN_CONTROLLER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-PRECONDITIONS

WRITE INFO: the target repository has `src/Controllers/`, `src/Views/` and the
application request/view classes. The builder does not create the framework.

### SECTION 02-COMMAND

WRITE INFO: `python3 constructors/controller/tools/build-controller.py --path <repo>
--name Reporte --area reportes`. Optional `--dir` overrides `src/Controllers`.
Optional `--force` overwrites an existing file.

### SECTION 03-OUTPUT

WRITE INFO: `src/Controllers/ReporteController.php`:
  - `declare(strict_types=1);`
  - `namespace Controllers;`
  - constructor (empty by default);
  - `index(Request $request): void` rendering `reportes/index`.

### SECTION 04-CHECKPOINT

WRITE INFO: the generated file MUST pass `php-psr4-autoload` and
`php-single-class-per-file`; it MUST NOT contain `query(`, `prepare(` or `exec(`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the how-to holds when the builder exits 0 and the class resolves under the
project's PSR-4 autoloader.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
