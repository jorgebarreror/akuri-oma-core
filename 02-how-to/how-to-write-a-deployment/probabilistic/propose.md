# Proposer — Deployment (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `03-deployment/<env>/<env>.md` document. Load the how-to form
(`how-to-write-a-deployment.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming deployment document. Target artifact: `03-deployment/<env>/<env>.md` (LL2).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `environment` — local | development | staging | production (one folder per env)
- `state` — what the environment IS at this lifecycle stage
- `purpose` — what it is for
- `access` — how is it reached (url / entry)
- `config` — the configuration that differs from the base
- `deploy-flow` — how a release reaches it
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
