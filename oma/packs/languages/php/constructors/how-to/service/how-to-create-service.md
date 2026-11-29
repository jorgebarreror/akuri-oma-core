---
file: how-to-create-service.md
doc-type: HOW_TO
level: L3
area: A2
position: 2
title: CREATE_PHP_SERVICE
summary: Constructs a PHP MVC service that owns a use case and persistence, with PDO
  injected by construction and prepared statements only.
entry:
  required: [name]
  optional: [table, dir, force]
---

# CREATE_SERVICE

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: constructs `src/Services/<Name>Service.php` with a PDO dependency, a
`findById` prepared statement and no output. The service is the place for business
rules and persistence orchestration.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; PERSISTENCE=PDO (the connection is provided by the
data-access pack); no ORM assumed.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTROLLER_SERVICE_VIEW.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DEPENDENCY_INJECTION_BY_CONSTRUCTION;
DESIGN_PATTERN=PREPARED_STATEMENTS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-PRECONDITIONS

WRITE INFO: the target repository has `src/Services/`, a PDO connection provider
(for example `Config\Database`) and the PDO extension enabled.

### SECTION 02-COMMAND

WRITE INFO: `python3 constructors/service/tools/build-service.py --path <repo>
--name Reporte --table reportes`. Optional `--dir` overrides `src/Services`.
Optional `--force` overwrites an existing file.

### SECTION 03-OUTPUT

WRITE INFO: `src/Services/ReporteService.php`:
  - `declare(strict_types=1);`
  - `namespace Services;`
  - `private PDO $db;` initialized in the constructor;
  - `findById(int $id): ?array` with a prepared statement and bound parameter.

### SECTION 04-CHECKPOINT

WRITE INFO: the generated file MUST pass `pdo-prepared-statements` and MUST NOT echo,
set headers or read superglobals.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the how-to holds when the builder exits 0 and the class resolves under the
project's PSR-4 autoloader.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
