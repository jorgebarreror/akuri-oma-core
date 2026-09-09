# Conforming Example — Module Documentation (L4)

> Module: `src/modules/business/commercial/` (reference implementation)
> Project: invesnetwork
> Feature: commercial

---

## 01-purpose.md

```markdown
# Module Purpose — Business/Commercial

> Module: `src/modules/business/commercial/` · Level: L4
> Feature vertical: `akuri-projects/invesnetwork/05-features/commercial/vertical.md` (F1, F2)

## Problem

Advertisers (companies) need to promote their products and services on the InvesNetwork marketplace through self-serve advertising campaigns with budget control, scheduling, and geo-targeting. Currently there is no campaign management system; advertisers cannot create, schedule, or measure campaigns. Additionally, the platform lacks a synchronized commercial product catalog — products and prices exist only in Stripe, not queryable for campaign attachment or marketplace display.

## User

- **Primary:** Advertisers (company accounts) — create, schedule, fund, and monitor campaigns.
- **Secondary:** Platform operators — oversee campaign health, sync status, marketplace listings.
- **Internal:** Other modules (price-intelligence for pricing, ai-assistant for creative generation, business/payments for billing).

## Value Proposition

A self-serve advertising module that lets advertisers create geo-targeted campaigns with budget pacing, attach creatives to specific commercial products, and track delivery — while keeping product catalog synchronized from Stripe as the source of truth.

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Campaign creation latency (p95) | < 500ms | Trace span `commercial.create-campaign` |
| Stripe sync success rate | 99.9% | Webhook ack / dead-letter queue depth |
| Campaign-to-product attachment latency | < 200ms | Trace span `commercial.attach-creatives` |
| Marketplace listing publish time | < 1s | Trace span `commercial.publish-listing` |
| Budget pacing accuracy | ±5% of daily cap | Daily reconciliation job |
```

---

## 02-strategies.md

```markdown
# Module Strategies — Business/Commercial

> Module: `src/modules/business/commercial/` · Level: L4

## Architecture

Clean Architecture (port/adapter). Domain layer contains entities (`CommercialProduct`, `CommercialPrice`, `AdCampaign`, `BusinessListing`), repository port (`COMMERCIAL_REPOSITORY`), domain errors, and workflow status enum. Application layer contains use-cases (CRUD + lifecycle + sync). Infrastructure layer contains DataConnect repository implementation and Stripe webhook sync use-case. Controllers are thin HTTP adapters.

No framework (NestJS/TypeORM/Stripe SDK) types leak into domain. All external dependencies accessed via ports.

## Port Contracts

| Port Symbol | Direction | Consumer | Description |
|-------------|-----------|----------|-------------|
| `COMMERCIAL_REPOSITORY` | outbound | this module | Persistence for CommercialProduct, CommercialPrice, AdCampaign, BusinessListing |
| `PRICE_INTELLIGENCE_QUERY` | inbound | this module | Read-only pricing (rates, store rules) for campaign budget estimation |
| `AI_CREATIVE_PORT` | inbound | this module | Generate ad creatives (banner, copy) from product data |
| `BILLING_PORT` | inbound | this module | Charge campaign budget, handle invoicing |
| `COMPANY_REFERENCE` | inbound | this module | Validate company exists, get company metadata |

## Data Ownership

| Entity | Ownership | Shared With |
|--------|-----------|-------------|
| CommercialProduct | **Exclusive** (this module) | Read by price-intelligence, ai-assistant via ports |
| CommercialPrice | **Exclusive** | Read by price-intelligence |
| AdCampaign | **Exclusive** | Read by reporting (business-intelligence) via port |
| BusinessListing | **Exclusive** | — |

Stripe is the **source of truth** for product/price master data. This module mirrors via `CommercialSyncProductsUseCase` (webhook-driven). Local edits to mirrored fields are rejected.

## Lifecycle Policies

| Entity | RecordStatus Flow | Soft-Delete | Archive | Purge Rules |
|--------|-------------------|-------------|---------|-------------|
| CommercialProduct | ACTIVE → DELETED → ARCHIVED | Yes (mirror of Stripe `active=false`) | Yes | Only after DELETED + 30d |
| CommercialPrice | ACTIVE → DELETED → ARCHIVED | Yes | Yes | Only after DELETED + 30d |
| AdCampaign | ACTIVE (workflow: PAUSED→ACTIVE→COMPLETED) → DELETED → ARCHIVED | Yes | Yes | Only after DELETED + 90d |
| BusinessListing | ACTIVE → DELETED → ARCHIVED | Yes | Yes | Only after DELETED + 90d |

`AdCampaign` has dual status: `RecordStatus` (structural) + `CommercialWorkflowStatus` (business: PAUSED/ACTIVE/COMPLETED). Lifecycle use-cases operate on `RecordStatus`. Business transitions (pause/activate/complete) are separate use-cases.

## Cross-Module Walls

- **Pricing/rates** → `price-intelligence` (port `PRICE_INTELLIGENCE_QUERY`). This module does NOT compute prices.
- **Creative generation** → `ai-assistant` (port `AI_CREATIVE_PORT`). This module does NOT generate banners/copy.
- **Payments/billing** → `business/payments` (port `BILLING_PORT`). This module does NOT handle Stripe charges directly.
- **Company validation** → `core/identity` (port `COMPANY_REFERENCE`). This module does NOT manage company accounts.
- **Reporting/analytics** → `business-intelligence/reporting` (consumes exported repo tokens via narrow read-only port). This module does NOT build dashboards.

## Non-Goals

- Real-time bidding (RTB) / programmatic DSP
- Creative design studio (image editor, video composer)
- Fraud detection / invalid traffic filtering (delegated to infrastructure layer)
- Multi-currency budget management (single currency per campaign, USD default)
- Campaign automation rules (frequency capping, dayparting) — v2
```

---

## 03-capabilities.md

```markdown
# Module Capabilities — Business/Commercial

> Module: `src/modules/business/commercial/` · Level: L4

## Capabilities

| ID | Capability | Input Contract | Output Contract | Business Rules | Vertical Ref |
|----|------------|----------------|-----------------|----------------|--------------|
| C1 | Sync commercial catalog from Stripe | `StripeWebhookEvent` (product/price created/updated) | `void` (mirrored entities) | Mirror only; no local edits to Stripe-owned fields; idempotent on `stripeProductId`/`stripePriceId` | F1 |
| C2 | Create ad campaign | `CreateAdCampaignInput` (companyId, budget, startDate, endDate, targetState?, targetZipCode?) | `AdCampaign` (id, workflowStatus=PAUSED) | Budget > 0; endDate > startDate; company must exist (via COMPANY_REFERENCE); campaign starts PAUSED | F2 |
| C3 | Update ad campaign | `UpdateAdCampaignInput` (id, budget?, startDate?, endDate?, targetState?, targetZipCode?, workflowStatus?) | `AdCampaign` | Only mutable while workflowStatus=PAUSED; budget cannot decrease below spent; date changes require validation | F2 |
| C4 | List campaigns by company | `companyId`, `orgId?` | `AdCampaign[]` | Returns only campaigns for that company; respects org isolation | F2 |
| C5 | Geo-targeted campaign query | `state?`, `zipCode?` | `AdCampaign[]` (ACTIVE only) | Returns campaigns where target matches; used by ad-serving infrastructure | F2 |
| C6 | Attach creatives to campaign | `AttachCreativesInput` (campaignId, creativeId[]) | `AdCampaign` with creatives | Each creative must reference a `CommercialProduct` owned by the campaign's company; max 10 creatives per campaign | F3 |
| C7 | Upsert business listing | `UpsertBusinessListingInput` (ownerId, businessName, industry, askingPriceCents, ...) | `string` (listingId) | Owner must be verified company; askingPriceCents > 0; confidential listings hidden from public query | F4 |
| C8 | Lifecycle: soft-delete/archive/restore/suspend/purge | `id` (and actorId) | `void` | Follows RecordStatus flow in Lifecycle Policies; purge only after DELETED + retention | F1, F2, F4 |

## Capability Details

### C1 — Sync commercial catalog from Stripe

**Input:** `StripeWebhookEvent` { type: 'product.created'|'product.updated'|'price.created'|'price.updated', data: { object: StripeProductData|StripePriceData } }
**Output:** `void` (side effect: upserts `CommercialProduct`/`CommercialPrice`)
**Rules:**
1. Idempotent: same `stripeProductId`/`stripePriceId` → update existing
2. Stripe `active=false` → local `recordStatus=DELETED`
3. Local edits to Stripe-owned fields (name, description, price amount) are rejected
4. Metadata merged: local metadata preserved, Stripe metadata overwrites
**Errors:** `StripeSyncError` (malformed payload), `ProductNotFoundError` (price references unknown product)
**Port:** `COMMERCIAL_REPOSITORY` (upsertProduct, upsertPrice)
**Use-Case:** `CommercialSyncProductsUseCase`
**Vertical:** F1

### C2 — Create ad campaign

**Input:** `CreateAdCampaignInput` { companyId, budget, startDate, endDate, targetState?, targetZipCode? }
**Output:** `AdCampaign` { id, companyId, budget, startDate, endDate, workflowStatus=PAUSED, targetState, targetZipCode, recordStatus=ACTIVE }
**Rules:**
1. `budget > 0` (cents)
2. `endDate > startDate`
3. `companyId` must exist (validated via `COMPANY_REFERENCE` port)
4. Campaign created in `PAUSED` workflow status; must be explicitly activated
5. Geo-targeting optional: if `targetState` provided, `targetZipCode` optional
**Errors:** `CompanyNotFoundError`, `CampaignValidationError` (budget, dates), `BudgetExceededError` (company daily cap)
**Ports:** `COMMERCIAL_REPOSITORY` (createAdCampaign), `COMPANY_REFERENCE`
**Use-Case:** `CommercialCreateAdCampaignUseCase`
**Vertical:** F2

### C3 — Update ad campaign

**Input:** `UpdateAdCampaignInput` { id, budget?, startDate?, endDate?, targetState?, targetZipCode?, workflowStatus? }
**Output:** `AdCampaign` (updated)
**Rules:**
1. Only mutable while `workflowStatus = PAUSED`
2. Budget cannot decrease below `spentAmount` (tracked via billing port)
4. Date changes: new `startDate` cannot be in past; new `endDate` > `startDate`
5. `workflowStatus` transitions: PAUSED → ACTIVE → COMPLETED (no backward)
**Errors:** `CampaignNotFoundError`, `CampaignValidationError`, `InvalidWorkflowTransitionError`
**Ports:** `COMMERCIAL_REPOSITORY`, `BILLING_PORT` (for spent check)
**Use-Case:** `CommercialUpdateAdCampaignUseCase`
**Vertical:** F2

### C4 — List campaigns by company

**Input:** `companyId: string`, `orgId?: string`
**Output:** `AdCampaign[]`
**Rules:**
1. Returns all campaigns for `companyId` (any workflowStatus)
2. If `orgId` provided, filters by organization (multi-tenant isolation)
**Errors:** `CompanyNotFoundError`
**Port:** `COMMERCIAL_REPOSITORY` (getAdCampaignsByCompany)
**Use-Case:** `CommercialGetCampaignsByCompanyUseCase`
**Vertical:** F2

### C5 — Geo-targeted campaign query

**Input:** `state?: string`, `zipCode?: string`
**Output:** `AdCampaign[]` (only `workflowStatus=ACTIVE`, `recordStatus=ACTIVE`)
**Rules:**
1. Matches campaigns where `targetState` matches OR `targetZipCode` prefix matches
2. Used by ad-serving infrastructure (low latency required)
**Errors:** None (empty array if no match)
**Port:** `COMMERCIAL_REPOSITORY` (getGeoTargetedCampaigns)
**Use-Case:** `CommercialGetGeoTargetedCampaignsUseCase`
**Vertical:** F2

### C6 — Attach creatives to campaign

**Input:** `AttachCreativesInput` { campaignId, creativeIds: string[] }
**Output:** `AdCampaign` with attached `AdCreative[]`
**Rules:**
1. Each `creativeId` must exist and reference a `CommercialProduct` owned by the campaign's company
2. Max 10 creatives per campaign
3. Creative must have `placement` enum (BANNER_TOP, IN_LISTING, OFFER_HIGHLIGHT)
**Errors:** `CampaignNotFoundError`, `CreativeNotFoundError`, `CreativeOwnershipError`, `CreativeLimitExceededError`
**Ports:** `COMMERCIAL_REPOSITORY`, `CREATIVE_REPOSITORY` (new port)
**Use-Case:** `CommercialAttachCreativesUseCase`
**Vertical:** F3

### C7 — Upsert business listing

**Input:** `UpsertBusinessListingInput` { ownerId, businessName, industry, askingPriceCents, status?, businessType?, yearsInOperation?, numberOfEmployees?, stateOfIncorporation?, city?, state?, annualRevenueCents?, annualProfitCents?, inventoryIncluded?, realEstateIncluded?, isConfidential?, description?, highlights?, tags?, imageUrls? }
**Output:** `string` (listingId)
**Rules:**
1. `ownerId` must be verified company (via `COMPANY_REFERENCE`)
2. `askingPriceCents > 0`
3. `status` defaults to `DRAFT`; `PUBLISHED` requires verified financials
4. `isConfidential=true` → listing excluded from public marketplace query
**Errors:** `CompanyNotFoundError`, `ListingValidationError`
**Port:** DataConnect connector (operations)
**Use-Case:** `CommercialUpsertBusinessListingUseCase`
**Vertical:** F4

### C8 — Lifecycle operations

**Input:** `id: string`, `actorId?: string`
**Output:** `void`
**Rules:** Per Lifecycle Policies table in 02-strategies. `purge` only allowed when `recordStatus=DELETED` and retention period elapsed.
**Errors:** `EntityNotFoundError`, `InvalidRecordStatusTransitionError`
**Port:** `COMMERCIAL_REPOSITORY` (softDelete, archive, restore, suspend, purge)
**Use-Cases:** `CommercialSoftDeleteUseCase`, `CommercialArchiveUseCase`, `CommercialRestoreUseCase`, `CommercialSuspendUseCase`, `CommercialPurgeUseCase`
**Vertical:** F1, F2, F4
```

---

## README.md (Construction Record)

```markdown
# Business/Commercial — Construction Record

> Module: `src/modules/business/commercial/` · Level: L4
> Intent: `docs/info/01-purpose.md`, `02-strategies.md`, `03-capabilities.md`
> Audit: `python3 <A1>/02-how-to/how-to-write-module-docs/deterministic/check.py --module-dir <this> --action verify`

## Construction Record

| Capability | Status | Use-Case(s) | Port(s) | Controller(s) | Tests | Gaps / Deferred |
|------------|--------|-------------|---------|---------------|-------|-----------------|
| C1 — Sync catalog from Stripe | Done | `CommercialSyncProductsUseCase` | `COMMERCIAL_REPOSITORY` | `CommercialController` (POST /webhooks/stripe) | 3 unit + 1 e2e | — |
| C2 — Create ad campaign | Done | `CommercialCreateAdCampaignUseCase` | `COMMERCIAL_REPOSITORY`, `COMPANY_REFERENCE` | `CommercialController` (POST /campaigns) | 2 unit + 1 e2e | — |
| C3 — Update ad campaign | Partial | `CommercialUpdateAdCampaignUseCase` | `COMMERCIAL_REPOSITORY`, `BILLING_PORT` | `CommercialController` (PATCH /campaigns/:id) | 2 unit | Missing: workflowStatus transition tests |
| C4 — List campaigns by company | Done | `CommercialGetCampaignsByCompanyUseCase` | `COMMERCIAL_REPOSITORY` | `CommercialController` (GET /campaigns) | 2 unit | — |
| C5 — Geo-targeted query | Done | `CommercialGetGeoTargetedCampaignsUseCase` | `COMMERCIAL_REPOSITORY` | — (internal port) | 2 unit | Controller not exposed (internal) |
| C6 — Attach creatives | Deferred | — | `COMMERCIAL_REPOSITORY`, `CREATIVE_REPOSITORY` | — | — | Requires `AdCreative` entity + port (F3 not in current vertical) |
| C7 — Upsert business listing | Done | `CommercialUpsertBusinessListingUseCase` | DataConnect (operations) | `CommercialController` (POST /listings) | 1 unit | — |
| C8 — Lifecycle ops | Done | 5 lifecycle use-cases | `COMMERCIAL_REPOSITORY` | `CommercialController` (lifecycle subroutes) | 5 unit + 2 e2e | — |

## Deviations from Intent

- C3 (Update campaign): workflowStatus transition logic not fully tested; `BILLING_PORT` integration pending.
- C6 (Attach creatives): Deferred — `AdCreative` entity and `CREATIVE_REPOSITORY` port not yet defined. Vertical F3 (creative-attachment) not in current feature scope; will be added in next iteration.
- Geo-targeted query (C5): Not exposed via HTTP controller; consumed internally by ad-serving infrastructure via port.

## Test Coverage Summary

| Type | Count | Pass Rate |
|------|-------|-----------|
| Unit | 15 | 100% |
| E2E | 4 | 100% |

## Open Items

- [ ] Implement `AdCreative` entity + `CREATIVE_REPOSITORY` port for C6
- [ ] Add `BILLING_PORT` integration for budget pacing in C3
- [ ] Expose geo-targeted query via internal gRPC for ad-serving
- [ ] Add e2e tests for lifecycle transitions (C8)
```