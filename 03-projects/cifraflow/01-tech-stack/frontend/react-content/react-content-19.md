---
file: react-content-19.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: REACT_CONTENT_19
summary: Fill this form to produce a conforming tech-stack artifact.
category: react-content
scope: the react-content specification
---

# Tech-Stack — Content apps (external, author-built)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming tech-stack artifact.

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

WRITE INFO: > File: 01-tech-stack/frontend/react-content/react-content-19.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `frontend.react.content` — the reference implementation of external game/lesson apps
     (Vite + React 19). Content apps are author-built in ANY technology; the platform does NOT
     constrain them and NEVER hosts them.

2. **major-version** — real version read from the repo
   - 19 — `react ^19.0.1` and `vite ^6.2.3` in `cifraflow-prototipo-completo-juego-/package.json`.

3. **layer** — persistence | backend | frontend
   - frontend (content).

4. **scope-role** — what this technology is FOR
   - Delivers a game/lesson to the player: owns the game code, dynamics, resources and
     point-earning rules; authenticates the player against the platform (identity token), plays,
     and transmits the obtained score set under the common contract. Deployment is the author's
     own hosting (URLs registered in the catalog).

5. **capabilities** — what features may rely on it providing
   - Player auth against the platform, gameplay, score-set production, transmission (idempotent),
     offline/online play at the author's discretion.

6. **depends-on** — dependency registry
   - `backend.nestjs.api` (authenticate + transmit endpoints); `persistence.dataconnect`
     (indirectly, via the platform — never directly).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - Author-owned. Reference impl: `package.json`, `vite.config.ts`, `firebase.json` (hosting),
     `src/main.tsx`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend: no-host-content (platform never stores/serves content resources), contract-auth,
     contract-transmission (idempotent `transmission_id`), author-owned-points.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
