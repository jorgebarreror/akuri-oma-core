# PostGIS / Geospatial — Pattern

> Level L4 · Arena A3. Governs the PostGIS extension migration + geo queries in the property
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