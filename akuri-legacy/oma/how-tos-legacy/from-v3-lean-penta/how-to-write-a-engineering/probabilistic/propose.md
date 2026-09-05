# Proposer — Engineering (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `05-features/<feature>.engineering.md` document. Load the how-to form
(`how-to-write-a-engineering.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming engineering document. Target artifact: `05-features/<feature>.engineering.md` (LL2).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `realizes-architecture` — realizes, never contradicts, the architecture doc
- `how-it-works` — per functionality: full cycle, concrete logic, exact validation, glue/decoupling
- `tests` — per functionality: unit tests + e2e; none without a test row
- `bottom-up` — verifies every placed element exists, is wired, traces back
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
