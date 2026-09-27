---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: The Content Catalog feature is the Netflix-style catalog of the CifraFlow platform: external
---

# Feature — Content Catalog (content-catalog)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The Content Catalog feature is the Netflix-style catalog of the CifraFlow platform: external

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

WRITE INFO: > Folder: 05-features/content-catalog/ · Level: L2 · Product owner: `business-domains/gaming-core`
> The WHAT — conceptual, zero technology. The construction guide (persistence → backend →
> frontend trace) lives in `vertical.md`; the build/audit machinery is the per-technology
> orchestrator, not a doc.

## purpose

The Content Catalog feature is the Netflix-style catalog of the CifraFlow platform: external
**games and lessons** (differing only in `tipo`) are **registered as metadata** — never hosted —
versioned, and published through an approval workflow, so players can browse, authenticate, play
and transmit scores. The platform owns the registration lifecycle; the author owns the content.

## capabilities (WHAT the feature is)

- **Content registration** — a game or a lesson (both "contenido") is registered as metadata:
  URLs dev/stage/prod pointing to the author's infrastructure, cover and promo-video URLs
  (author-hosted), version, rate, theme/level, dates, state.
- **Catalog browsing** — list/filter content by theme, level, type, state for players and admins.
- **Approval workflow** — lifecycle `draft → pending_review → stage → production/active` with a
  review queue for admins.
- **Versioning** — each content carries a version; updates follow the same lifecycle.
- **Rate binding** — each content/event references a conversion rate (tasa) at play/transmission time.
- **Theme/level classification** — contents are classified by extensible Topics (catalog) and
  Levels (academic cycle + grade).

## boundaries (what covers / what it does NOT; anti-overlap)

- **Covers**: the registration/approval/versioning vertical of content **metadata only**.
- **Does NOT host content**: no bundle, package, cover, media, asset is stored, encrypted,
  distributed or served by the platform — the hard limit of the CifraFlow philosophy. Only URLs.
- **Does NOT cover (owned elsewhere)**:
  - **Score reception/conversion/AIK accumulators** → feature `score-transmission` /
    `conversion` / `accumulators` (gaming-core).
  - **Auth token issuance to the player (platform↔content)** → feature `game-auth`.
  - **Rewards/redemptions** → feature `rewards`.
  - **Topics/Levels catalogs** → feature `topics-levels` (support-services/catalog).
  - **Author-side game logic and point-earning rules** → owned by the author.

## functionalities (the SAME set used across the folder — never mix)

| # | Functionality | What it delivers (vertical) | Status |
|---|---------------|------------------------------|--------|
| F1 | content-registration | Register a game/lesson as metadata (tema, nivel, tipo, URLs dev/stage/prod, carátulas/videos, versión, tasa, fechas, estado) | **built** (gaming-core + register-prototype-game) |
| F2 | catalog-browsing | List/filter contents by theme/level/type/state (player + admin surfaces) | **partial** (contents listing exists; filters/extended queries pending) |
| F3 | approval-workflow | Lifecycle `draft → pending_review → stage → production/active` with review queue | **partial** (production/active exists; full FSM + review queue pending) |
| F4 | versioning | Version contents; updates follow the same lifecycle | declared |
| F5 | rate-binding | Reference the effective conversion rate at play/transmission time | **partial** (rate stored 1:1; multi-rate history pending) |

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
