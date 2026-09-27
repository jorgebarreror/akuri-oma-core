---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Propose a how-to that fills the page's `business/state/<page>.state.service.ts` shell with the
---

# Proposer — connect-state-service

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a how-to that fills the page's `business/state/<page>.state.service.ts` shell with the

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: Propose a how-to that fills the page's `business/state/<page>.state.service.ts` shell with the
page lifecycle: consume ONLY the page data service, expose data/loading/error/submitting/outcome
signals, trigger the PRIMARY LOAD on init (constructor/effect), reuse the transition for
SECONDARY LOAD + refresh, and expose the WRITE submit paths (create/update/delete).

- State service imports ONLY the data service + models; NEVER the api-sdk, NEVER raw HttpClient. — MUST
- PRIMARY LOAD on init; loading=true → data call → data/error → loading=false. — MUST
- Same transition for secondary loads (api-sdk-load-post-pattern). — MUST
- Each WRITE use case (create/update/delete) has its own submit path: validate → submitting=true → data call → success/error + refresh. — MUST
- Signals readonly; error mapping private helper. — MUST
- Identical logic mock vs real (isMock lives in the data service). — MUST

The how-to MUST carry a `> File:` header, purpose, architecture, engineering MUSTs,
preconditions (root/instance/app-root/page are INPUT), steps, a deterministic gate, and how it
is invoked. Deterministic builder: `deterministic/build.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
