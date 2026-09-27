---
file: 00-project-manifest.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 00_PROJECT_MANIFEST
summary: Fill this form to produce a conforming artifact. A filled manifest is the source of truth for everything built.
category: 00-manifest
scope: the 00-manifest specification
---

# Project Manifest — CifraFlow

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming artifact. A filled manifest is the source of truth for everything built.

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

WRITE INFO: > File: 00-manifest/00-project-manifest.md
> Produced by: how-to-write-a-manifest.template.md
> Level: L2

Fill this form to produce a conforming artifact. A filled manifest is the source of truth for everything built.

## 1. Purpose

CifraFlow is an educational-gaming platform where external **games and lessons are registered
as a Netflix-style catalog** (metadata + author-hosted URLs only — the platform hosts NO content),
players authenticate, play, and transmit scores that are converted to **AIK tokens** and credited
to **accumulators**, with multi-role incentives (sponsor, parent, teacher, principal) redeemable
as rewards.

## 2. Scope-Includes (what it covers)

- **Catalog of content** (`gaming-core`): registration, approval workflow, versioning and
  publication of games/lessons as metadata — a game and a lesson differ only in `tipo`
  (both flow through the same table/mechanics).
- **Identity & auth** (`core-services/iam`, `user-profiles`, `institution`): registration,
  login, Google auth, roles (STUDENT, PARENT, TEACHER, DIRECTOR, SPONSOR, DEVELOPER),
  player profiles, schools/classrooms/students mapping.
- **Authentication platform↔content**: issuing the identity token that redirects the player to
  the external content (any technology), valid until transmission.
- **Score transmission & conversion** (`gaming-core`): idempotent `transmission_id` reception,
  effective rate frozen per scoring event, **points → AIK tokens** conversion, anti-fraud
  (duration/density validations).
- **Accumulators & rewards**: AIK-token accumulators; player is the source of truth; geographic
  context stored as player attributes at play time; multi-role prizes (sponsor, parent, teacher,
  principal) redeemable within their scope; rate stimuli remain sponsor-exclusive.
- **Conversion rates** (`gaming-core`): adjustable over time (stock-market analogy), effective
  rate frozen per event.
- **Master data & catalogs** (`support-services`): `geography` (Country → State → Municipality →
  Parish → School), `catalog` (extensible Topics and Levels = academic cycle + grade), templates,
  communications-hub, invitations.
- **Monetization** (`monetization`): billing and subscriptions (pending merge decision).
- **Persistence → backend → frontend vertical chain** for each feature (each feature is a
  vertical slice).
- **Client surfaces**: admin console (`cifraflow-admin`), user portal (`cifraflow-user`),
  play surface (`cifraflow-play`), marketing/elearning surfaces, and external game/lesson
  apps (author-built, any technology) that authenticate against the platform.

> **Organization**: modules and pages are grouped into **per-layer supradomains** — see
> `00-manifest/supradomains.md` (definition, decision rule, current placements). Backend and
> frontend use DIFFERENT supradomain sets because each obeys its own architecture.
> **Source layout**: every layer has three canonical roots `core` / `modules` / `shared` — see
> `00-manifest/source-layout.md` for what goes in each, per layer.

## 3. Scope-Excludes (explicitly out of scope)

- **Hosting, storing, encrypting, distributing or serving ANY content resource** (bundles,
  packages, covers, media, assets, downloadable files) — the platform registers only URLs that
  live in the author's own infrastructure. This is the hard limit of the CifraFlow philosophy.
- Legacy game/lesson hosting (`legacy/content`, `legacy/gaming-hub`, `legacy/play`) — retired
  to `gaming-core` (metadata only), kept only as reference.
- Author-side game logic and point-earning rules — owned by the content author (they define how
  points are earned inside the game).
- Identity/authorization concerns other than the platform's own.
- Historical data, backups, or infrastructure operations not tied to a feature's vertical slice.

## 4. Features (derived from purpose within scope)

- `FE-CONTENT-CATALOG` — content registration/approval/versioning (metadata only, `gaming-core`).
- `FE-GAME-AUTH` — platform↔content authentication (identity token issuance and redirect).
- `FE-SCORE-TRANSMISSION` — idempotent score reception + anti-fraud.
- `FE-CONVERSION` — points → AIK tokens conversion with frozen effective rate.
- `FE-ACCUMULATORS` — AIK-token accumulators and derived projections.
- `FE-REWARDS` — multi-role prizes and redemptions (sponsor/parent/teacher/principal).
- `FE-TOPICS-LEVELS` — extensible Topics and Levels catalogs.
- `FE-GEOGRAPHY` — Country/State/Municipality/Parish/School hierarchy.
- `FE-AUTH-USERS` — identity, roles, profiles, schools/classrooms/students.
- `FE-SUBSCRIPTIONS` — billing and subscription lifecycle.
- `FE-SYSTEM-MONITOR` — audit logs and observability.

## 5. References

- Client expectation / product docs: `cifraflow-backend/docs/specification/` in
  `cifraflow-monorepo/` (01-filosofia, 02-modelo-de-datos, 03-contrato-api, 04-workflows,
  05-experiencia-de-usuario, 06-analisis-y-plan-ajustes, 07-arquitectura-objetivo).
- Authoring: `how-to-write-a-manifest` (this form), `01-principles/01-metamodel.md`,
  `01-principles/02-methodology.md`.
- Reference project: `invesnetwork/` (this manifest follows its structure and principles).
- Lexicon: `03-definitions/` (`feature`, `functionality`, `architecture`, `engineering`, `test`, `override`).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
