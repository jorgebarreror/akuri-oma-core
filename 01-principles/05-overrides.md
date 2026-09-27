---
file: 05-overrides.md
doc-type: OVERRIDES
level: L1
area: A1
position: 5
title: AKURI_OMA_OVERRIDES
summary: How to direct a strict rule when a genuine exception exists — what an
  override is, its authoring rules, its governance by level, and its canonical
  skeleton.
---

# Overrides — The Escape Hatch

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This document states how to direct a strict rule when a genuine exception
exists. It refines the heart (`00-akuri-oma-system.md`) and the metamodel
(`01-metamodel.md`).

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the shape of an override; applied in
USE_MODE=CONSTRUCT to author one and in USE_MODE=AUDIT to verify its scope and audit
trail.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SCOPED_DIRECTION (an override directs, it does not rescind).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=STRICT_BY_DEFAULT (an override is the only way to relax a
rule, and only within its scope).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-WHAT-AN-OVERRIDE-IS

WRITE INFO: an override directs a strict rule: it names the base rule, declares its
scope, cites its reason, and never rescinds the rule globally. Strict-by-default needs
a defined, audited override.

WRITE RULE: never a silent change to a base rule. — MUST

WRITE RULE: always scoped; a global override is a contradiction, a model bug. — MUST

WRITE RULE: stays auditable — who granted it, when, why, its review date. — MUST

### SECTION 02-AUTHORING-RULES

WRITE RULE: name the base rule (document + rule line). — MUST

WRITE RULE: declare the scope — exactly which cases it covers, and what it does NOT. — MUST

WRITE RULE: cite the reason — why the strict rule cannot apply here. — MUST

WRITE RULE: state the directed rule in one MUST line. — MUST

WRITE RULE: record metadata — author, date, review date, level of authority. — MUST

WRITE RULE: keep it short — one topic per file. — MUST

### SECTION 03-GOVERNANCE

WRITE INFO: governance of an override:
  - Granted at the level that owns the base rule; a lower level cannot override a
    higher one (an L1 override needs L1 authority).
  - Within its scope the override wins; outside it, the base rule stands.
  - When the reason no longer holds, revoke it and the base rule resumes.

### SECTION 04-SKELETON

WRITE INFO: canonical skeleton of an override:
  ```md
  # Override — <short name>
  > Level: <L1..L5> · Status: ACTIVE · Author: <who> · Date: <yyyy-mm-dd> · Review: <date>

  ## Base rule
  <document path> — <rule line it directs>
  ## Scope
  Covers <exact cases>. Does NOT cover <cases>.
  ## Reason
  <why the strict rule cannot apply here>
  ## Directed rule
  - <replacement behavior> — MUST
  ## References
  - <related overrides / docs>
  ```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: an override is valid when it names its base rule, is scoped and not
global, cites a reason, states one directed MUST line, records its audit metadata,
and is granted at the level that owns the base rule.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the override meets the above; FAIL otherwise,
naming the missing element.

### SECTION 03-REFERENCES

WRITE INFO: Heart `00-akuri-oma-system.md` · Metamodel `01-metamodel.md` · Authoring —
an override is granted at the level that owns its base rule; it is authored from the
skeleton in SECTION 04 (there is no global override how-to — overrides go by level) ·
Glossary `../03-definitions/override.md`, `../03-definitions/strict-by-default.md`.
