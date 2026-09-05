# Instance Spec — Fillable Form (template)

> File: you fill in the real target path (canonical: `02-instance-pool/<layer>/<tech>.md`)
> Produced by: `how-to-write-a-instance-pool.template.md`
> Level: L4

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - _fill here_

2. **repo-location** — where it lives (path)
   - _fill here_

3. **entry-point** — its entry point / main
   - _fill here_

4. **naming** — how it is named in code, scripts, config
   - _fill here_

5. **version-reality** — declared version matches the real one
   - _fill here_

6. **independent-core** — confirms it is an independent core (two instances = two cores)
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
