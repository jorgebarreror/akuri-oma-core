# Proposer — Manifest (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `00-project-manifest.md` document. Load the how-to form
(`how-to-write-a-manifest.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming manifest document. Target artifact: `00-project-manifest.md` (LL2).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `purpose` — one sentence: what the project IS; the capability it provides
- `scope-includes` — bullet list: what it covers
- `scope-excludes` — bullet list: what it explicitly does NOT cover (boundaries with owner)
- `features` — the features derived from purpose within scope (top-down)
- `references` — the docs/groups that govern this manifest
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
