---
file: content-filename-kebab-case.md
doc-type: RULE
level: L3
area: A2
position: 2
title: CONTENT_FILENAME_KEBAB_CASE
summary: In Starlight, every content page filename is kebab-case. The same concern is
  stated by another rule in another technology; they never mix.
category: naming
scope: Starlight content pages (`content/**/*.md`, `*.mdx`).
gate: deterministic/check-content-filename-kebab-case.py
actions: create, audit, fix
---

# RULE — content-filename-kebab-case (Starlight)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Starlight, every content page filename MUST be kebab-case. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=starlight. This rule applies ONLY within the Starlight docs site.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONVENTIONAL_NAMING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=KEBAB_CASE_FILES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every content page filename is kebab-case, allowing a leading numeric
ordering prefix (e.g. `00-project-manifest.md`). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-content-filename-kebab-case.py`;
`--action=audit` fails listing every content filename that is not kebab-case.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
