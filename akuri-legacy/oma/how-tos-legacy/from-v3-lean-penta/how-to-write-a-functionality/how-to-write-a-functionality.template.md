# Functionality — Fillable Form (template)

> File: you fill in the real target path (canonical: `05-features/<feature>/functionalities/<func>.md`)
> Produced by: `how-to-write-a-functionality.template.md`
> Level: L2

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **belongs-to** — exactly one feature-id; never spans features
   - _fill here_

2. **full-cycle** — step-by-step bullets: persisted, backend, frontend, result returns
   - _fill here_

3. **mechanic** — artifact per layer: store/record, module, use-case, endpoint, api-sdk contact
   - _fill here_

4. **frontend** — layout, design system, sections, integrator (universal or per use-case)
   - _fill here_

5. **round-trip** — data from empty to filled + every side effect (storage keys)
   - _fill here_

6. **vertical-chain** — bidirectional element chain: top-down + bottom-up
   - _fill here_

7. **rules** — the RULES that govern it, grouped per layer (ingredients)
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
