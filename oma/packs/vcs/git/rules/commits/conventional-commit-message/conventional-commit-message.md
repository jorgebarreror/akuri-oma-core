---
file: conventional-commit-message.md
doc-type: RULE
level: L3
area: A2
position: 1
title: GIT_CONVENTIONAL_COMMIT_MESSAGE
summary: >-
  A commit header is `type(scope): summary` with a type from the closed list, a
  lowercase summary of at most 72 characters, and an explicit breaking change.
category: commits
scope: Any git repository that adopts the pack.
gate: deterministic/check-commit-msg.py
actions: create, audit, fix
---

# RULE — conventional-commit-message

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every commit message MUST start with `type(scope): summary` (scope
optional), using a type from `feat`, `fix`, `refactor`, `docs`, `test`, `perf`,
`style`, `build`, `ci`, `chore`. The summary MUST be lowercase, MUST NOT end with a
period and MUST be at most 72 characters. A breaking change MUST be marked with `!`
after the type/scope or with a `BREAKING CHANGE:` footer in uppercase. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX. In CONSTRUCT the
gate validates the message before committing; in AUDIT it reads the last commit of a
repository; in FIX it reports the offending line. It never rewrites history.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=git. Commit conventions are technology-scoped and never mix
with another pack.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=GATE_ON_MESSAGE; the gate is a pure function of the text.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-commit-msg.py` accepts `--message`, `--file` or
`--path` (last commit of a repository). Codes: G01 unknown type, G02 malformed
header, G03 summary not lowercase, G04 trailing period, G05 summary too long, G06
lowercase breaking-change token, G07 body not separated by a blank line.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule is satisfied when the gate exits 0 for the message.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
