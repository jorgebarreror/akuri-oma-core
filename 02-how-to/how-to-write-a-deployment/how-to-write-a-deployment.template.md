# Deployment — Fillable Form (template)

> File: you fill in the real target path (canonical: `03-deployment/<env>/<env>.md`)
> Produced by: `how-to-write-a-deployment.template.md`
> Level: L2

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **environment** — local | development | staging | production (one folder per env)
   - _fill here_

2. **state** — what the environment IS at this lifecycle stage
   - _fill here_

3. **purpose** — what it is for
   - _fill here_

4. **access** — how is it reached (url / entry)
   - _fill here_

5. **config** — the configuration that differs from the base
   - _fill here_

6. **deploy-flow** — how a release reaches it
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
