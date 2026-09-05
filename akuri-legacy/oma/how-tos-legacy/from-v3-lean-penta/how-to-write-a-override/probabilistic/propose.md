# Proposer — Override (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `<the override doc>` document. Load the how-to form
(`how-to-write-a-override.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming override document. Target artifact: `<the override doc>` (Lany).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `base-rule` — the exact strict rule directed (document + rule line)
- `scope` — which cases it covers and what it does NOT
- `reason` — why the strict rule cannot apply
- `directed-rule` — the replacement behavior, one MUST line
- `metadata` — author, date, review date, level of authority
- `not-global` — explicit: does not rescind the base rule globally
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
