---
file: angular.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: ANGULAR
summary: angular
layer: frontend
technology: angular
instance: angular
repo-location: unknown
path: projects/invesnetwork/src/app/shared/design
entry-point: unknown
status: retired
ruleset: [angular-page, invesnetwork-angular-page]
---

# Instance Pool — invesfront (frontend, Angular web — RETIRED)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - **frontend/invesnetwork-platform.md** — the multi-app Angular workspace `invesnetwork-platform`,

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

WRITE INFO: > File: 02-instance-pool/frontend/angular.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Status: RETIRED (2026-09-12).** This instance-pool was the sandbox frontend `invesfront` —
> the Angular WEB DESIGN-SYSTEM + SHOWCASE sandbox. The sandbox is no longer used.
> The only frontend is `invesnetwork-platform` (PRODUCTION) — see `frontend/invesnetwork-platform.md`.

## Superseded by

- **frontend/invesnetwork-platform.md** — the multi-app Angular workspace `invesnetwork-platform`,
  repo-location `invesnetwork-monorepo/invesnetwork-platform/`, apps under `projects/`.
  The design system lives under `projects/invesnetwork/src/app/shared/design` (components `ds-*`,
  tokens, fonts, showcase) and `projects/invesnetwork/src/app/shared/ux` (page components `ux-*`).

## Historical record (pre-retirement)

The retired sandbox was a single standalone Angular app at `invesnetwork-monorepo/invesfront/`
with canonical layout `src/app/{core,modules,shared}` — `shared/design/` the design system,
`shared/layouts/` page shells, `shared/api-sdk/` the generated invesback client. It hosted the
functional IMS pages (`modules/inventory`). Content of this doc before 2026-09-12 is kept in git
history.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
