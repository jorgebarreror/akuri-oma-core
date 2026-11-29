---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: PRISMA_TROUBLESHOOTING_MECHANISM
summary: The troubleshooting mechanism of the prisma pack — a symptom-cause-remedy
  runbook plus the deterministic detectors it names.
---

# prisma-troubleshooting

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the troubleshooting mechanism of the prisma pack. It pairs a runbook
(prisma-troubleshooting.md) with the deterministic detectors named in barrel.yaml, so
a symptom maps to a cause, a remedy and a gate.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SYMPTOM_CAUSE_REMEDY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DIAGNOSTIC_RUNBOOK.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-CONTENTS

WRITE INFO: prisma-troubleshooting.md is the runbook; barrel.yaml maps each symptom or
error code to the detector that catches it; the detectors live in the pack under
rules/ and are resolved through the pack barrel.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the mechanism is valid when every detector it names resolves to a gate in
the pack barrel.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
