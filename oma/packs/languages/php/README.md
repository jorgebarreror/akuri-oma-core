---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PACK_PHP_8_2
summary: The Akuri-OMA PHP 8.2 language pack — PSR-4, security rules, server-rendered
  MVC constructors, patterns and rulesets for vanilla PHP applications without a
  framework or Composer dependency.
---

# Pack — PHP 8.2

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this pack standardizes **PHP 8.2** as the application language. It owns
the language-level invariants (PSR-4 autoloading, one class per file, request
abstraction, secrets, debug display, CSRF, session hardening, upload validation) and
the **PHP constructors** that materialize MVC artifacts (controller, service, view).

WRITE INFO: the MVC concept is reference, not a pack
(`methodologies/general/architecture-patterns/structural/mvc.md`). This pack ships its
PHP enforcement as the `php-mvc` ruleset; other methodologies (hexagonal, etc.) remain
conceptual and are not composed.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php · VERSION=8.2 · RUNTIME=Apache/mod_php or PHP-FPM ·
AUTOLOAD=PSR-4 (hand-written or Composer; no framework assumed).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PSR4_NAMESPACES; ARCH_PATTERN=ONE_CLASS_PER_FILE;
ARCH_PATTERN=REQUEST_RESPONSE_ABSTRACTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_NAMESPACES; DESIGN_PATTERN=SECURE_DEFAULTS;
DESIGN_PATTERN=SERVER_RENDERED_TEMPLATES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-RULES

WRITE INFO: baseline rules:
  - `php-psr4-autoload`
  - `php-single-class-per-file`
  - `php-request-abstraction`

WRITE INFO: security rules:
  - `php-secrets-from-env`
  - `php-debug-off`
  - `php-csrf-on-post`
  - `php-session-hardening`
  - `php-upload-mime`

WRITE INFO: MVC architecture rules:
  - `mvc-front-controller-single`
  - `mvc-thin-controller`
  - `mvc-service-layer`
  - `mvc-view-no-logic`
  - `mvc-layer-boundaries`

### SECTION 02-RULESETS

WRITE INFO: select by reference:
  - `php-core.ruleset.md` — structure + request abstraction.
  - `php-security.ruleset.md` — secrets, debug, CSRF, session, uploads.
  - `php-repository.ruleset.md` — all baseline + security rules.
  - `php-mvc.ruleset.md` — MVC architecture boundaries.

### SECTION 03-CONSTRUCTORS

WRITE INFO: `constructors/how-to/barrel.yaml` exposes:
  - `create-controller` → `constructors/controller/tools/build-controller.py`
  - `create-service` → `constructors/service/tools/build-service.py`
  - `create-view` → `constructors/view/tools/build-view.py`

WRITE INFO: builders are Python 3, idempotent, and never overwrite unless `--force`.
They generate PHP source with the correct namespace, `declare(strict_types=1)` and the
project's folder convention.

### SECTION 04-PATTERNS

WRITE INFO: `03-patterns/php-service-boundaries.md` describes the service boundary
used by the constructors: services own persistence and business rules; controllers
translate HTTP; views render data only.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pack is valid when every rule doc has a deterministic gate in
`barrel.yaml`, the gates run against a target repository with `--path`, and the
constructors build into an existing `src/Controllers`, `src/Services` and `src/Views`.

### SECTION 02-CLOSING

WRITE INFO: the PHP pack is the language layer; compose it with the MVC methodology
pack and the data-access/persistence packs. Never put SQL or MariaDB rules here.
