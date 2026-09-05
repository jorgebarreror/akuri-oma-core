# Proposer — Instance Spec (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `02-instance-pool/<layer>/<tech>.md` document. Load the how-to form
(`how-to-write-a-instance-pool.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming instance-pool document. Target artifact: `02-instance-pool/<layer>/<tech>.md` (LL4).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `instance` — ONE concrete deployment of the technology in the repo
- `repo-location` — where it lives (path)
- `entry-point` — its entry point / main
- `naming` — how it is named in code, scripts, config
- `version-reality` — declared version matches the real one
- `independent-core` — confirms it is an independent core (two instances = two cores)
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
