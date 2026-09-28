---
file: README.md
doc-type: README
level: L1
area: A1
position: 1
title: ADL_CONSUMER
summary: A1 consumes the Akuri Design Language (ADL) from akuri-adl. This folder
  declares the contract and resolves the checker through the barrel; it defines
  neither the grammar nor the vocabulary nor the Design Plan.
---

# ADL CONSUMER

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the Akuri Design Language (ADL) is OWNED by `akuri-adl`. Its grammar
(`02-language/adl-language.md`), its vocabulary (`02-language/vocab.base.yaml`)
and its renderer-agnostic Design Plan are normative there and nowhere else.

WRITE RULE: A1 CONSUMES ADL. It does not restate the grammar, does not keep a
copy of the vocabulary, and does not ship a checker. To validate a sketch, A1
INVOKEs the engine through the barrel.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=NODE, TECH=YAML. See catalog.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=BARREL_RESOLUTION, ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: STEPS

### SECTION 01-EVALUATION

INVOKE --tool=adl-check --path=06-adl/README.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the engine owns ADL; this folder only declares the consumption and
resolves the checker through the barrel.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the engine validates the sketches.
