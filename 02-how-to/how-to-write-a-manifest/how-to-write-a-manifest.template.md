# Manifest — Fillable Form (template)

> File: you fill in the real target path (canonical: `00-project-manifest.md`)
> Produced by: `how-to-write-a-manifest.template.md`
> Level: L2

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **purpose** — one sentence: what the project IS; the capability it provides
   - _fill here_

2. **scope-includes** — bullet list: what it covers
   - _fill here_

3. **scope-excludes** — bullet list: what it explicitly does NOT cover (boundaries with owner)
   - _fill here_

4. **features** — the features derived from purpose within scope (top-down)
   - _fill here_

5. **references** — the docs/groups that govern this manifest
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
