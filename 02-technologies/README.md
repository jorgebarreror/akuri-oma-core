---
file: README.md
doc-type: README
level: L2
area: A2
position: 2
title: TECHNOLOGIES
summary: How we use a specific technology — its specific lineamientos and rules
  (naming, structure, design-system, api-sdk). Technology-scoped; technologies never
  mix.
---

# 02 Technologies

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the specific lineamientos of HOW we use a particular technology. Each
technology owns its rules and gates; two technologies never share a ruleset.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: each technology is a **PACK** — a self-contained artifact
(`akuri-oma-angular`, `akuri-oma-nest`, `akuri-oma-dataconnect`, …) holding the
technology's rules, rulesets, constructors (how-to), patterns and design system, with
their deterministic gates. This section DECLARES which pack + version a technology
uses (`<tech>/pack.yaml`), it does not contain the rules.

WRITE INFO: the packs are located via their declared `path` (see `<tech>/pack.yaml`).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TECH_FOLDERS (one technology per folder).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-SCOPED-RULES

WRITE INFO: a technology's rules live under its folder; they are RULEs with gates and
RULESETs scoped to that technology. Example: an Angular file name is `kebab-case`;
another technology would state its own rule — they never mix.

### SECTION 02-WHAT-A-SPEC-IS

WRITE INFO: a technology spec is a RULESET (the gates for an artifact kind in that
technology) or a single RULE; both with a gate.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a technology spec is valid when it is scoped to exactly one technology and
carries a gate.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every spec is scoped and validatable; FAIL otherwise.
