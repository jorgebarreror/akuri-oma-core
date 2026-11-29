---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: FLUTTER_PACK
summary: Akuri-OMA technology pack (flutter) — its rules, rulesets, constructors and
  patterns with their deterministic gates. Seeded with basic naming and architecture rules.
---

# akuri-oma-flutter — technology pack

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: a self-contained Akuri-OMA technology pack for flutter: rules, rulesets,
constructors (how-to), patterns and design system, with their deterministic gates.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=flutter.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PACK (self-contained; declared by each project in its `.akuri/01-tech-stack/stack.yaml`).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_SPEC_ONE_RULESET_OR_RULE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: this pack declares the manifest (`pack.yaml`), an MCP provider (`mcp/server.py`),
a `rules/` set (`dart-filename-snake-case`, `page-file-suffix`, `no-http-in-page`) with their
deterministic gates, and the ruleset `flutter-page`. More rules are added as concrete,
gate-able invariants are authored for flutter.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pack is conformant when `tools/check-corpus.py` returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
