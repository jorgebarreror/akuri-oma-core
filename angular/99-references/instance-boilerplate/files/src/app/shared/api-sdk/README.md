# shared/api-sdk — the ONLY backend contact

A page reaches the backend only through these controllers — never raw `HttpClient`
(rule `no-http-client-in-page`). A page's `business/data/<page>.data.service.ts` is the
single caller.

```
src/app/shared/api-sdk/
  api-client.ts                 # ApiClient — the thin typed transport (the ONLY HttpClient user)
  api.types.ts                  # Page<T>, ApiError
  catalog.types.ts              # domain types of the example resource
  catalog.api.ts                # CatalogApi — a controller (list/get/create/update/remove)
  index.ts                      # public surface pages depend on
  simulation/                   # ⚠ TEMPORARY — the api-sdk SIMULATION (delete when real)
    catalog.db.ts               #   in-memory backend + seed (framework-agnostic, testable)
    api-simulation.interceptor.ts  #   transport-level fake: routes the SDK's HTTP calls to the DB
    *.spec.ts                   #   tests of the simulation
```

## The mechanism: real SDK + simulated backend

The controllers are REAL (they call `ApiClient` → `HttpClient` → the app interceptors). The
backend is provided by an **HTTP interceptor** (`apiSimulationInterceptor`) that answers the
`catalog` routes from an in-memory DB. So:

- the whole CRUD runs with **no server** (dev),
- the SDK code path is exercised end-to-end (and testable),
- swapping to a real backend is just **disabling the simulation** — no page/state change.

Enable/disable it with `environment.useApiSimulation` (see `app.config.ts`): `true` in
`environment.ts` / `environment.develop.ts`, `false` in `environment.prod.ts`.

## Defining the REAL api-sdk location (next step)

When the backend contract exists, generate the typed client (e.g. **orval** from OpenAPI) into
`src/app/shared/api-sdk/generated/` and re-export it from `index.ts`. Then:

1. delete `simulation/` and set `environment.useApiSimulation = false`;
2. keep `ApiClient` only if the generator does not provide one;
3. regenerate the SDK when the backend contract changes (freshness).

Nothing in `business/`, `sections/` or the pages changes — they only know the controllers.

## Tests

`ng test` is configured (`@angular/build:unit-test`, runner `vitest`). Install the runner once:

```bash
npm install -D vitest jsdom
```

Specs: `src/app/shared/api-sdk/simulation/*.spec.ts` (the DB CRUD + the interceptor transport).
