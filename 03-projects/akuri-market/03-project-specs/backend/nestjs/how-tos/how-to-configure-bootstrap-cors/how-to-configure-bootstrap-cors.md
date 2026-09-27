# How-To — Configure CORS in the bootstrap (main.ts)

> File: 03-project-specs/backend/nestjs/how-tos/how-to-configure-bootstrap-cors/how-to-configure-bootstrap-cors.md
> Constructs: the CORS allow-list in `src/main.ts` (bootstrap), mirroring the real
> `akuri-market-backend` origin allow-list + credentials + allowed headers.
> This is a CONSTRUCTOR (probabilistic description + deterministic/build.py).

## purpose
Enable cross-origin requests for the approved frontends (Firebase Hosting, custom `*.AkuriMarket.com`,
local dev) while BLOCKING unapproved origins. Reflects the real backend's `app.enableCors({...})`
allow-list so web/mobile/clients behave identically.

## architecture (what to build)
In `src/main.ts`, replace `app.enableCors()` with an allow-list version:
```
app.enableCors({
  origin: (origin, cb) => {
    const allowList = new Set([/* approved origins */]);
    const isLocalhost = origin && (origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:') || ...capacitor://);
    const isCloudRun = origin && origin.endsWith('.run.app');
    const isAkuriMarketSub = origin && /^https:\/\/[\w-]+\.AkuriMarket\.com$/.test(origin);
    if (!origin || allowList.has(origin) || isLocalhost || isCloudRun || isAkuriMarketSub) cb(null, true);
    else cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With', 'Accept-Language', 'X-App-Language', 'X-Organization-Id'],
});
```

## engineering (how it connects)
- `credentials: true` enables cookies (SSO auth across subdomains) together with `cookieParser`.
- The allow-list is enumerable and matches the real backend so sandbox dev behaves like prod.

## preconditions (ALL must hold — else this does NOT run)
- `bootstrap()` exists. — MUST
- The set of approved origins is declared (per instance — sandbox dev vs production). — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --instance <name> [--allow <origin> ...]`
   -> idempotently writes the CORS block (no-op if already present).
2. Verify: `curl -H 'Origin: http://localhost:4200'` → `Access-Control-Allow-Origin` echo; a blocked
   origin yields the CORS error on the response.

## gate
Deterministic `deterministic/check.py` (form). Behavior: an OPTIONS preflight from an approved origin
succeeds; from a disallowed one it fails with the "Not allowed by CORS" error.