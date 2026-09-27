# Instance Pool — invesnetwork-documentation (documentation — REAL)

> File: 02-instance-pool/documentation/invesnetwork-documentation.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Role: PRODUCTION documentation.** The docs site of the ecosystem (product/DTA docs + project docs).

## Fields

1. **instance** — the documentation site of the ecosystem: an Astro-based docs site hosting the
   product/DTA documentation and project documentation. It is a real, active instance (not a
   sandbox), distinct from the code instances.

2. **repo-location** — `invesnetwork-monorepo/invesnetwork-documentation/`.

3. **entry-point** — `invesnetwork-documentation/astro.config.mjs` (Astro config); content under
   `src/`; static output under `public/` / `dist/`.

4. **naming** — package `invesnetwork-documentation` (name in `package.json`); Astro site.

5. **version-reality** — package version `1.0.107` matches the workspace; Astro config present in
   the real repo.

6. **independent-core** — yes: the documentation site is an independent core, separate from the
   backend/frontend instances; it is consumed by readers, not by the product runtime.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).