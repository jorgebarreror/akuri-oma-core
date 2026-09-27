---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: This index declares the engineering elements (element-ids) and points to each L3 technology
---

# Tech-Stack — CifraFlow

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This index declares the engineering elements (element-ids) and points to each L3 technology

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

WRITE INFO: > File: 01-tech-stack/README.md
> Produced by: how-to-write-a-tech-stack.template.md (index; per-tech docs in the folders)
> Level: L2 (declaration of elements + index); each technology folder is L3.

This index declares the engineering elements (element-ids) and points to each L3 technology
file. Declared versions read from the real monorepo (`cifraflow-monorepo/`).

## 1. Structure

The tech-stack decomposes into the **three physical layers**; each layer holds its
technologies, each technology is a **folder**, and inside the folder each version is a
**document** named `<tech>-<major>.md`.

```
tech-stack/
├── README.md          ← declaration of elements (L2) + this index
├── persistence/       ← LAYER: dataconnect/
├── backend/           ← LAYER: nestjs/
└── frontend/          ← LAYER: angular/ react-content/
```

## 2. The Declared Elements (L2)

Each element is declared once, with its `element-id` as the binding key. Every feature
declares dependencies by `element-id`; the `used-by` column is the impact index.

| element-id | layer | role / purpose |
|------------|-------|----------------|
| `persistence.dataconnect` | persistence | Operational DB (Firebase Data Connect / Cloud SQL, spec `cifraflow-service`) |
| `backend.nestjs.api` | backend | NestJS API (integrated backend, modules per supradomain) |
| `frontend.angular.platform` | frontend | Angular platform workspace (multi-project: admin/user/play/marketing/elearning/shared) |
| `frontend.react.content` | frontend | External game/lesson apps (author-built, any tech; reference impl in Vite + React) |
| `library.primeng` | library | Complex UI components (folded into `frontend/angular`) |
| `library.lucide` | library | Icon set (folded into `frontend/angular`) |
| `library.tailwindcss` | library | CSS utility framework v4 (folded into `frontend/angular`) |
| `library.orval` | library | API SDK generation from OpenAPI (folded into `frontend/angular`) |

## 3. Change Rule

Adding or removing ANY element requires re-validating EVERY feature that lists it in its
dependencies. The `used-by` column is the impact index. Reads real versions from the repo
(declared = built): NestJS 11, Angular 21 (platform), Data Connect v1, Orval 8, Tailwind 4,
Primeng 21.

## 4. Client surface (web + content)

- **Platform web**: Angular workspace `cifraflow-platform/` (admin/user/play/marketing/elearning
  surfaces + shared lib).
- **Content (games/lessons)**: external apps built in ANY technology (reference implementation:
  Vite + React, e.g. `cifraflow-prototipo-completo-juego-`), which authenticate against the
  platform and transmit scores — content is NEVER hosted by the platform.
- Each layer's tech is a **folder-right tech** (one folder per technology, one doc per major version).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
