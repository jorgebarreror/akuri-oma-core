---
file: react-content.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: REACT_CONTENT
summary: The reference external game app (Vite + React 19): the deployed content prototype that
layer: frontend
technology: react-content
instance: The reference external game app (Vite + React 19): the deployed content prototype that
repo-location: GAMES/cifraflow-prototipo-completo-juego-/ (under cifraflow-monorepo/'s sibling tree).
path: GAMES/cifraflow-prototipo-completo-juego-/
entry-point: src/main.tsx (Vite entry); firebase.json declares the hosting site cifraflow-prototype-dev.
status: production
ruleset: []
---

# Instance Pool — cifraflow-prototipo-completo-juego- (Content — REAL)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — ONE concrete deployment of the technology in the repo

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

WRITE INFO: > File: 02-instance-pool/frontend/react-content.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The reference external game app (Vite + React 19): the deployed content prototype that
     authenticates against the platform and transmits scores. Author-hosted; the platform
     registers only its metadata/URLs.

2. **repo-location** — where it lives
   - `GAMES/cifraflow-prototipo-completo-juego-/` (under `cifraflow-monorepo/`'s sibling tree).

3. **entry-point** — its entry point / main
   - `src/main.tsx` (Vite entry); `firebase.json` declares the hosting site `cifraflow-prototype-dev`.

4. **naming** — how it is named in code, scripts, config
   - `cifraflow-prototipo-completo-juego-`; deployed hosting site `cifraflow-prototype-dev`
     (project `cifraflow-development`); content ID `08193fe4-ffa5-41b8-af3b-c8c63cf03f70`
     registered in the platform catalog (theme `ciberseguridad`).

5. **version-reality** — declared version matches the real one
   - `react ^19.0.1` / `vite ^6.2.3` match tech-stack `frontend/react-content/react-content-19.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — independent author-owned app; depends on the platform only via the auth/transmit contract.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
