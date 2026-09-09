# Probabilistic Proposer — Module Documentation (L4)

> File: 02-how-to/how-to-write-module-docs/probabilistic/propose.md
> Generates draft content for 01-purpose, 02-strategies, 03-capabilities from:
> - Manifest (products, users)
> - Feature vertical trace (F# functionalities)
> - Existing code artifacts (entities, ports, use-cases)

## Input Context (provided by caller)

```json
{
  "module_dir": "absolute/path/to/src/modules/<layer>/<domain>",
  "project": "invesnetwork",
  "feature": "commercial",
  "manifest_products": [...],
  "vertical_functionalities": [
    {"id": "F1", "name": "catalog-management", "description": "..."},
    {"id": "F2", "name": "ad-campaigns", "description": "..."}
  ],
  "existing_entities": ["CommercialProduct", "CommercialPrice", "AdCampaign", "BusinessListing"],
  "existing_ports": ["COMMERCIAL_REPOSITORY"],
  "existing_use_cases": [
    "CommercialCreateAdCampaignUseCase",
    "CommercialSyncProductsUseCase",
    "CommercialUpsertBusinessListingUseCase"
  ]
}
```

## Output

Draft markdown for each of the four files, with `[PLACEHOLDERS]` for human refinement.

---

## 01-purpose.md Draft Strategy

1. **Problem** → Derive from feature vertical: "Advertisers need to promote products/services on the platform but lack a self-serve campaign system with budget control and targeting."
2. **User** → From manifest: "Advertisers (companies), Platform operators"
3. **Value Proposition** → "Self-serve ad campaign management with geo-targeting, budget pacing, and product-level creative attachment."
4. **Success Metrics** → Template with domain-relevant metrics (campaign creation latency, sync success rate, impression delivery rate).

---

## 02-strategies.md Draft Strategy

1. **Architecture** → "Clean Architecture (port/adapter). Domain = entities + repository ports + use-cases. Infrastructure = DataConnect/Stripe adapters. No framework leakage."
2. **Port Contracts** → Generate from existing ports (`COMMERCIAL_REPOSITORY`) + infer inbound ports from cross-module dependencies.
3. **Data Ownership** → Module owns `CommercialProduct`, `CommercialPrice`, `AdCampaign`, `BusinessListing`. Reads `Company` from identity module via port.
4. **Lifecycle Policies** → From entity `RecordStatus` + `CommercialWorkflowStatus`: ACTIVE→PAUSED→COMPLETED for campaigns; ACTIVE→DELETED→ARCHIVED for products.
5. **Cross-Module Walls** → Pricing engine = `price-intelligence` (port). AI creative generation = `ai-assistant` (port). Payments = `business/payments` (port).
6. **Non-Goals** → Full DSP/RTB, creative design tools, fraud detection (delegated).

---

## 03-capabilities.md Draft Strategy

Map each vertical functionality (F#) → Capability (C#):

| F# | Functionality | → | C# | Capability |
|----|---------------|---|----|------------|
| F1 | catalog-management | → | C1 | Manage commercial product catalog (CRUD + sync from Stripe) |
| F2 | ad-campaigns | → | C2 | Create/manage ad campaigns with budget, schedule, geo-targeting |
| F3 | (new) creative-attachment | → | C3 | Attach creatives (banners, copy) to campaigns per product |
| F4 | (new) business-listings | → | C4 | Marketplace business listings (buy/sell businesses) |

For each capability, generate:
- **Input Contract** → from use-case input types
- **Output Contract** → from use-case return types
- **Business Rules** → from domain errors + entity invariants
- **Vertical Ref** → F#

---

## README.md Draft Strategy

Generate Construction Record table with current status:

| Capability | Status | Use-Case(s) | Port(s) | Controller(s) | Tests | Gaps |
|------------|--------|-------------|---------|---------------|-------|------|
| C1 | Done | `CommercialSyncProductsUseCase`, `CommercialUpsertProductUseCase` | `COMMERCIAL_REPOSITORY` | `CommercialController` (sync endpoint) | 3 unit | — |
| C2 | Partial | `CommercialCreateAdCampaignUseCase` | `COMMERCIAL_REPOSITORY` | `CommercialController` (campaign endpoints) | 2 unit | Missing: update, list, geo-targeted query |
| C3 | Deferred | — | — | — | — | Requires `AdCreative` entity + port |
| C4 | Done | `CommercialUpsertBusinessListingUseCase` | DataConnect connector | `CommercialController` (listing endpoint) | 1 unit | — |

---

## Usage

```bash
# From module directory
python3 <A1>/02-how-to/how-to-write-module-docs/probabilistic/propose.py \
  --module-dir $(pwd) \
  --project invesnetwork \
  --feature commercial \
  --output-dir docs/info
```

The proposer reads the vertical trace, existing code, and manifest to pre-fill ~70% of content. Human then refines placeholders.