---
file: one-module-at-a-time.md
doc-type: DIRECTIVE
level: L1
area: A1
position: 4
title: DIRECTIVE_ONE_MODULE_AT_A_TIME
summary: Module operations run serially, never interleaved. One module's operation
  runs to completion and reports PASS/FAIL before another module's operation starts.
category: transversal
scope: every module operation (audit, create, fix) of any instance.
---

# Directive — One Module at a Time

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this directive states that module operations are sequential: one module's
operation runs to completion and reports (PASS/FAIL) before another module's operation
starts. Interleaving modules is forbidden.

WRITE INFO: this is a DIRECTIVE (conceptual): its enforcement — the RULE with its
gate (create/audit/fix) — is implemented in A2, where the directive is applied.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the serial discipline; applied in
USE_MODE=AUDIT to detect interleaved module operations.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: CATEGORY=transversal; SCOPE=every module operation (audit, create, fix) of
any instance.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERIAL_MODULE_OPERATIONS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPLETE_THEN_REPORT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-DIRECTIVE

WRITE RULE: a second module's operation MUST NOT start while a first module's
operation is in flight. — MUST NOT

WRITE RULE: a module MUST NOT be reported done until its own operation has fully
completed. — MUST NOT

WRITE RULE: several modules in a plan MUST be executed serially, in declared order,
each waiting for the previous one's completion. — MUST

WRITE RULE: steps within ONE module MAY run in the order the module's own pipeline
declares. — MAY

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the directive holds when module operations never overlap and each module
reports only after its own completion.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when operations are serial and reported per module;
FAIL otherwise, naming the interleaved modules.
