---
file: how-to-create-view.md
doc-type: HOW_TO
level: L3
area: A2
position: 3
title: CREATE_PHP_VIEW
summary: Constructs a server-rendered PHP view under src/Views/<area>/ with escaped
  dynamic output and no database or service access.
entry:
  required: [name, area]
  optional: [dir, force]
---

# CREATE_VIEW

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: constructs `src/Views/<area>/<name>.php`, a template that renders the data
passed by the controller and escapes dynamic text. It does not query, call services or
read request globals.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=php; TEMPLATES=plain PHP; CSS/JS assets served by the app.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LAYOUT_PLUS_PARTIALS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ESCAPE_ON_OUTPUT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=INTT_BRAND; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-PRECONDITIONS

WRITE INFO: the target repository has `src/Views/` and an escape helper `e()`.

### SECTION 02-COMMAND

WRITE INFO: `python3 constructors/view/tools/build-view.py --path <repo> --name index
--area reportes`. Optional `--dir` overrides `src/Views`. Optional `--force` overwrites
an existing file.

### SECTION 03-OUTPUT

WRITE INFO: `src/Views/reportes/index.php` with a minimal section, escaped title and
a note that the layout is applied by the caller (`View::render`).

### SECTION 04-CHECKPOINT

WRITE INFO: the generated file MUST NOT contain `query(`, `prepare(`, `exec(`,
service calls or `$_GET`/`$_POST`; it MUST use `e()` for dynamic text.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the how-to holds when the builder exits 0 and the view renders under the
application layout.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
