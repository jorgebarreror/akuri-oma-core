# Proposer — Audit (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `05-features/<feature>.audit.md` document. Load the how-to form
(`how-to-write-a-audit.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming audit document. Target artifact: `05-features/<feature>.audit.md` (LL2).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `ladder` — the ordered deterministic rules that VERIFY the feature, mirroring the build ladder
- `per-functionality` — report compliance per functionality; a chain failing any brick fails the functionality
- `legacy-audit` — audit an external prototype honestly, element by element
- `refactor` — the refactor strategy: build a NEW correct version from legacy intent
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
