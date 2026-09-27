---
file: supradomains.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: SUPRADOMAINS
summary: Supradomains are defined **per layer** because each layer answers a different architecture:
category: 00-manifest
scope: the 00-manifest specification
---

# Supradomains — Organization by Layer (L2)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Supradomains are defined **per layer** because each layer answers a different architecture:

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

WRITE INFO: > File: 00-manifest/supradomains.md
> Level: L2 (project) · Area: A2 declares · Governs placement of modules/pages across layers.
> Source of truth for WHY a module/page lives where it lives. Reference from the manifest §2.

Supradomains are defined **per layer** because each layer answers a different architecture:

- **Backend** — hexagonal NestJS slices grouped by *business/technical responsibility* (a module
  in a given group may depend on modules in the same or more central groups, but grouping itself is
  for navigation and does NOT create an import layer).
- **Frontend** — Angular standalone workspace grouped by *product surface* (each `cifraflow-*`
  project is a deployable surface); the frontend does NOT mirror the backend supradomains.

These two organizations are INDEPENDENT. The same business capability (e.g. content) lives in
DIFFERENT supradomains depending on the layer.

## 1. Backend supradomains (hexagonal NestJS)

> Semantics: group = a responsibility tier; a module is a self-contained hexagonal slice
> (entity → use-cases → port → adapter → controller). Grouping is navigational; it does NOT create
> an import layer (cross-module contact only via shared ports — see `03-project-specs/backend/nestjs/rules/cross-module`).

| Supradomain | Place here (WHAT goes) | Do NOT place here |
|-------------|------------------------|-------------------|
| `core-services` | **Platform capabilities any CifraFlow app needs regardless of business domain**: iam (auth+roles), user-profiles, institution (schools/classrooms/students), super-admin (tenants/org), system-registry (addons/feature flags), registry (allowed modules per role), file (storage), workflow (FSM defs/instances). | Domain rules, master data of the catalog. |
| `business-domains` | **The core of the CifraFlow business**: gaming-core (content catalog metadata, conversion rates, scoring events, accumulators, sponsor stimuli, rewards/redemptions), academic (lessons/quiz/progress), gaming (gamification), sponsor (campaigns/stimuli), guardian (parent/family), teacher (classroom rewards). | Platform capabilities, technical services, retired modules. |
| `monetization` | **Billing and subscription lifecycle**: billing, subscriptions (plans, subscribe/cancel). Pending decision: merge into one `subscriptions` module. | Domain rules, platform capabilities. |
| `support-services` | **Catalogs and reusable support services**: catalog (extensible Topics/Levels), geography (Country→State→Municipality→Parish→School), communications-hub (chat/messages/inbox/alerts/notifications), invitation, templates-hub. | Domain rules, platform capabilities. |
| `system` | **Observability and platform telemetry**: system-monitor (audit logs, health). | Business rules. |
| `legacy` | **Retired modules kept as reference only** (NOT wired in `app.module.ts`, NOT in `dataconnect.yaml`): content, gaming-hub, play. Superseded by `gaming-core`. | New development; re-registration requires architecture approval. |

### Decision rule (backend) — ask in order; first matching group wins

1. **Is it a platform capability any CifraFlow app needs regardless of business** (identity,
   profiles, institutions, tenants, registry, files, workflow)? → `core-services`.
2. **Is it a domain rule of the CifraFlow business** (content, scoring, conversion,
   accumulators, rewards, gamification, sponsor, family, teacher)? → `business-domains`.
3. **Is it billing/subscription lifecycle / monetization?** → `monetization`.
4. **Is it an extensible catalog or reusable support service** (topics, levels, geography,
   communications, invitations, templates)? → `support-services`.
5. **Is it observability/telemetry** (audit, health)? → `system`.
6. **Is it retired legacy** (only reference)? → `legacy`.

> **Cross-industry test**: `core-services` groups capabilities ANY application in ANY industry
> would need to exist and run (identity, files, workflows, tenants). Everything else is
> business-specific.

## 2. Frontend supradomains (Angular standalone workspace)

> Semantics: group = deployable product surface. CifraFlow is a multi-project Angular workspace
> (`cifraflow-platform/`): each `cifraflow-*` project is an independent surface; `cifraflow-shared`
> is the shared library (design system + api-sdk). NOT a mirror of the backend.

| Supradomain (project) | Place here | Surface |
|-----------------------|------------|---------|
| `cifraflow-admin` | Admin console: content catalog admin, approvals, sponsors, rewards, system config. | `projects/cifraflow-admin/` |
| `cifraflow-user` | Player portal: profile, accumulators, rewards redemption, catalog browsing. | `projects/cifraflow-user/` |
| `cifraflow-play` | Play surface: game/lesson launch, score transmission UX. | `projects/cifraflow-play/` |
| `cifraflow-marketing` | Marketing/landing surface. | `projects/cifraflow-marketing/` |
| `cifraflow-elearning` | e-learning surface. | `projects/cifraflow-elearning/` |
| `cifraflow-shared` | Shared library: design system (primeng/lucide/tailwind), api-sdk (orval), layouts, core singletons. | `projects/cifraflow-shared/` |

### Rules (frontend)
- A project talks to the backend ONLY through the api-sdk (generated by orval into
  `cifraflow-shared`). — MUST
- Shared code (design, api-sdk, layouts) lives in `cifraflow-shared`; never duplicated per
  project. — MUST

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
