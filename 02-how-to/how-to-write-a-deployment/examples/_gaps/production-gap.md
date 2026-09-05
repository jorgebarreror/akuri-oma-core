# Deployment — Production (deliberately NON-conforming)

> File: examples/_gaps/production-gap.md

Deliberately non-conforming deployment. It is rejected: the config field is
left empty and a placeholder remains.

## Fields

1. **environment** — local | development | staging | production
   - production.

2. **state** — what the environment IS at this lifecycle stage
   - Live user-facing instance; immutable release.

3. **purpose** — what it is for
   - Serves authenticated end-users the stable product.

4. **access** — how is it reached
   - `https://notes.example.com`.

5. **config** — the configuration that differs from the base
   - _fill here_

6. **deploy-flow** — how a release reaches it
   - CI builds a tagged image, promotes from staging.

## Deterministic gate
- run `deterministic/check.py <artifact>` — expected FAIL (empty config).