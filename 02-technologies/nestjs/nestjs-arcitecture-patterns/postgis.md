---
file: postgis.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: POSTGIS
summary: Client-side geo computation (fetch-all + in-memory distance/polygon math) is O(n) on the whole
category: nestjs-arcitecture-patterns
---

# PostGIS / Geospatial — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Client-side geo computation (fetch-all + in-memory distance/polygon math) is O(n) on the whole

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

WRITE INFO: > Level L4 · Arena A3. Governs the PostGIS extension migration + geo queries in the property
> connector. Phase 3 of `00-other/implementation-plan.md`.

## Problem

Client-side geo computation (fetch-all + in-memory distance/polygon math) is O(n) on the whole
dataset. It does not scale for radius searches, polygons or clustering.

## When to use it

- Any module with geospatial queries: radius search, polygon containment, geo clustering.
- Current usage: property search/listing near a point, within a polygon, or clustered on a map.

## Solution / implementation in this stack (2026-09-18)

- `migrate-module-28-postgis.sql` enables the `postgis` extension on the Cloud SQL instance.
- 3 raw SQL geo queries via `_select(sql, params)`:
  `PropertiesWithinRadius`, `PropertiesWithinPolygon`, `GeoClusterCounts`.
- Repo methods `findInRadius` / `findInPolygon` / `findClusters` are **PostGIS-first** with a
  client-side fallback.
- Validated on the SQL Connect emulator (pglite ships PostGIS).

## Out of scope / limits

- The client-side fallback remains for environments without the extension — it does not remove
  the PostGIS-first path.
- Not a general geocoding service: it queries stored geometries, it does not geocode addresses.

## Deterministic gate and status

`check-postgis.ts` (PASS): postgis migration exists (`CREATE EXTENSION postgis`); the property
connector declares the 3 PostGIS queries; repo methods are PostGIS-first with fallback.
**Status: ✅ IMPLEMENTED.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
