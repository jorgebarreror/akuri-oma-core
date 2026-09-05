# Deployment — Production environment

> File: examples/_conforming/production.md
> Produced by: `how-to-write-a-deployment.template.md`
> Level: L2

Fill this form to produce a conforming deployment artifact.

## Fields

1. **environment** — local | development | staging | production
   - production.

2. **state** — what the environment IS at this lifecycle stage
   - Live user-facing instance behind the public host; immutable release, no direct schema writes.

3. **purpose** — what it is for
   - Serves authenticated end-users the stable product with predictable performance.

4. **access** — how is it reached
   - `https://notes.example.com`; backend and API behind the same host, TLS enforced.

5. **config** — the configuration that differs from the base
   - Secrets from the deployment vault; strict CORS allow-list; telemetry sampling enabled.

6. **deploy-flow** — how a release reaches it
   - CI builds a tagged image, runs the test suite gate, promotes from staging, then blue-green swap on success.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).