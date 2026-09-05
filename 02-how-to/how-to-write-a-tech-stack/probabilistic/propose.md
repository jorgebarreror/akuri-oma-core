# Proposer — Tech Stack (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `01-tech-stack/<layer>/<tech>/<tech>-<major>.md` document. Load the how-to form
(`how-to-write-a-tech-stack.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming tech-stack document. Target artifact: `01-tech-stack/<layer>/<tech>/<tech>-<major>.md` (LL3).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `technology` — the implementation actually used (element-id), never the generic engine
- `major-version` — real version read from the repo
- `layer` — persistence | backend | frontend
- `scope-role` — what this technology is FOR
- `capabilities` — what features may rely on it providing
- `depends-on` — dependency registry
- `canonical-files` — the technology-native file inventory (whitelist)
- `compliance` — the rule bricks that govern this tech, grouped per layer
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
