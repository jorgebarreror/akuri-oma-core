---
file: invesnetwork-documentation.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: INVESNETWORK_DOCUMENTATION
summary: the documentation site of the ecosystem: an Astro-based docs site hosting the
layer: documentation
technology: astro
instance: the documentation site of the ecosystem: an Astro-based docs site hosting the
repo-location: invesnetwork-monorepo/invesnetwork-documentation/.
path: invesnetwork-documentation/astro.config.mjs
entry-point: invesnetwork-documentation/astro.config.mjs (Astro config); content under
status: production
ruleset: [invesnetwork-angular-page]
---

# Instance Pool — invesnetwork-documentation (documentation — REAL)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — the documentation site of the ecosystem: an Astro-based docs site hosting the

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

WRITE INFO: > File: 02-instance-pool/documentation/invesnetwork-documentation.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Role: PRODUCTION documentation.** The docs site of the ecosystem (product/DTA docs + project docs).

## Fields

1. **instance** — the documentation site of the ecosystem: an Astro-based docs site hosting the
   product/DTA documentation and project documentation. It is a real, active instance (not a
   sandbox), distinct from the code instances.

2. **repo-location** — `invesnetwork-monorepo/invesnetwork-documentation/`.

3. **entry-point** — `invesnetwork-documentation/astro.config.mjs` (Astro config); content under
   `src/`; static output under `public/` / `dist/`.

4. **naming** — package `invesnetwork-documentation` (name in `package.json`); Astro site.

5. **version-reality** — package version `1.0.107` matches the workspace; Astro config present in
   the real repo.

6. **independent-core** — yes: the documentation site is an independent core, separate from the
   backend/frontend instances; it is consumed by readers, not by the product runtime.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
