---
file: property-model.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPERTY_MODEL
summary: Searchability is the driver: the elements covering >90% of searches are **hard, indexed columns**;
category: 00-manifest
scope: the 00-manifest specification
---

# Property & Listing Model (L2)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Searchability is the driver: the elements covering >90% of searches are **hard, indexed columns**;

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

WRITE INFO: > File: 00-manifest/property-model.md
> Level: L2 (project) · Area: A2 declares · Governs how a property is described (asset) and how a
> listing offers it commercially. Reference from the manifest §2 and `supradomains.md`.
>
> Rule: **a property describes the asset; a listing is the commercial offer.** Neither duplicates
> the other's fields. The catalog (`PropertyGroup` = category) drives which attributes apply.

## 1. Two entities, one rule

| Entity | Answers | Owns |
|--------|---------|------|
| `Property` (`industry/property`) | *What is it?* | Physical/structural description — universal + category-driven attributes. Durable, reusable, no price/offer/publication. |
| `Listing` (`industry/listing`) | *What is being offered, how, for how much?* | Commercial offer + publication lifecycle. Time-bound; one property may have many listings over time (one active). |

## 2. Property attributes — three tiers

Searchability is the driver: the elements covering >90% of searches are **hard, indexed columns**;
the long tail is **flexible JSON**.

### Tier 1 — Universal columns (every property, every category)
`id, externalId, ownerId, organizationId, typeId, configId,`
`location (LocationMaster: address, city, county, state, zipCode, country, latitude, longitude),`
`workflowStatus, recordStatus,`
`description, mainImage, media[], metadata, slug, seoTitle, seoDescription,`
`addressPrivacy, lockboxCode, alarmCode, accessInstructions, attorneyContact, audit (createdBy/updatedBy/deletedAt/deletedBy/createdAt/updatedAt)`.

> No price, no listingType, no commercial/offer status — those are Listing's (§4).

### Tier 2 — Standard hard columns (indexed, searchable)

Declared per category via `PropertyGroup.standardFields[]`. Columns exist once; the category says
which are relevant (non-applicable stay NULL).

| Group | Columns | Applies to |
|-------|---------|-----------|
| `STANDARD_SHARED` | `squareFeet` (Int), `lotSize` (Float), `yearBuilt` (Int), `floorCount` (Int), `parkingSpaces` (Int) | Residential + Commercial |
| `STANDARD_RESIDENTIAL` | `bedrooms` (Int), `bathrooms` (Float), `garageSpaces` (Int) | Residential |
| `STANDARD_COMMERCIAL` | `unitsOrSuites` (Int), `zoningType` (String), `ceilingHeightFt` (Float), `loadingDocks` (Int) | Commercial |
| `INVESTMENT` (cross-category) | `roi` (Float), `capRate` (Float), `arv` (Float), `rehabCost` (Float), `monthlyRent` (Float), `annualTax` (Float), `annualInsurance` (Float), `financingOption` (String) | any category (investment analysis) |

> `INVESTMENT` is kept as hard columns because it is filtered/sorted (capRate, roi) and used by
> seller/investment summaries. It is a **usage dimension**, not a category.

### Tier 3 — Flexible `attributes` (JSON)
Any category **without** a standard schema (e.g. `INDUSTRIAL` and future categories) stores its
values in `Property.attributes` (keyed by feature id), validated against the category's
`PropertyGroup` schema. Not indexed (optional GIN). Promotable to Tier 2 later (§6).

## 3. The catalog drives the schema (single source of truth)

| Catalog object | Role |
|----------------|------|
| `PropertyGroup` = **category** | `tier: STANDARD \| FLEXIBLE`; `standardFields[]` (Tier-2 columns that apply); `allowedListingTypes[]` (offer types allowed, §4); `numericFeatures/stringFeatures/amenities/availableSearchFilters` (Tier-3 schema + UI filters). Seeded: `RESIDENTIAL`, `COMMERCIAL` (STANDARD). |
| `PropertyType` | A type inside a category (Apartment, Office, Warehouse…); carries `groupId`. |
| `PropertyConfig` (per type) | `mandatory/suggested` features + amenities — the create/update validation contract. |

## 4. Listing — commercial offer (what it owns)

`id, propertyId (FK), ownerId, organizationId, workflowStatus (DRAFT|ACTIVE|PENDING|SOLD),`
`recordStatus, visibility (PUBLIC|INTERNAL|PRIVATE), listingType, subType,`
`askingPriceCents, currency, pricePerSqFt?, estimatedARV,`
`publishedAt, archivedAt, expiresAt, allowPhoneReveal, allowChat, isFeatured, featuredUntil, audit`.

- **Moves here** (currently on `PropertyMaster`): `basePriceCents→askingPriceCents`, `currency`, `listingType`, `commercialStatus`, `advertisementStatus`, `isFeatured`, `featuredUntil`.
- **Never here**: `bedrooms/bathrooms/squareFeet/lotSize/yearBuilt/floorCount/parkingSpaces` and any physical/asset attribute — read through the property relation (`Listing.property`).
- `listingType` is validated against the property category's `allowedListingTypes`:
  `RESIDENTIAL → FOR_SALE | RENTAL_MONTHLY | RENTAL_DAILY`; `COMMERCIAL/INDUSTRIAL → SALE | LEASE`.

## 5. Search contract

Asset filters → **Property** columns (Tier 1/2 + Tier-3 jsonb for FLEXIBLE categories).
Offer filters → **Listing** columns.
One indexed join: `Listing JOIN Property ON listing.propertyId = property.id`.

- Filter vocabulary = `PropertyGroup.availableSearchFilters` (asset side) + `allowedListingTypes` (offer side). So an `INDUSTRIAL` search never offers "Bedrooms" and never offers "RENTAL_DAILY".
- Indexes: `property.id` (PK), `listing.propertyId`, and the tier-2/listing predicate columns.

## 6. Rules

- **R1 — No duplication.** A field lives in exactly one of the two entities. — MUST
- **R2 — Searchability decides tier.** An attribute that is searched/sorted by high volume → Tier 2 hard column; else Tier 3 JSON. — MUST
- **R3 — Category declares relevance.** A property only exposes the Tier-2 columns its category's `standardFields` lists; others are NULL/rejected. — MUST
- **R4 — Catalog is the SSOT.** Categories/types/mandatory features are catalog data; adding a new category (e.g. INDUSTRIAL) needs no schema migration. — MUST
- **R5 — Promotion.** When a FLEXIBLE category crosses the standard threshold, promote its features to Tier-2 columns + migrate JSON values; flip `PropertyGroup.tier` to STANDARD. — MUST

## 7. Migration impact (A3)

1. `property_masters`: add Tier-2 columns (`floorCount, parkingSpaces, garageSpaces, unitsOrSuites, zoningType, ceilingHeightFt, loadingDocks`); keep `squareFeet/lotSize/yearBuilt/bedrooms/bathrooms/roi/capRate/arv/rehabCost/monthlyRent/annualTax/annualInsurance/financingOption`; **remove** commercial-offer columns.
2. `listings`: **remove** `city/state/zipCode/bedrooms/bathrooms/squareFeet/yearBuilt/latitude/longitude/amenities/attributes`; ensure offer columns present (`isFeatured/featuredUntil/expiresAt/commercialStatus/advertisementStatus`).
3. `property_groups`: add `tier`, `standardFields`, `allowedListingTypes`.
4. Repositories/DTOs/search: read asset fields from Property, offer fields from Listing; compile the join.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
