# Instance Pool — cifraflow-docs (Documentation — REAL)

> File: 02-instance-pool/documentation/cifraflow-docs.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The CifraFlow documentation instance: product/design/DTA docs plus the backend specification
     documents that govern the platform.

2. **repo-location** — where it lives
   - `cifraflow-docs/` and `cifraflow-backend/docs/` in `cifraflow-monorepo/`.

3. **entry-point** — its entry point / main
   - `cifraflow-backend/docs/specification/README.md` (the specification index: filosofía, modelo
     de datos, contrato api, workflows, UX, análisis, arquitectura objetivo).

4. **naming** — how it is named in code, scripts, config
   - `cifraflow-docs`; product docs grouped in `01-DISEÑO`, `02-ADMINISTRACION`, `03-ENDPOINT-DTO`,
     `04-FRONTEND-ANGULAR`, `05-BACKEND-NEST`; spec docs numbered `0X-*.md`.

5. **version-reality** — declared version matches the real one
   - The docs mirror the current backend structure (supradomains as of the spec) and the A2
     artifacts in this project.

6. **independent-core** — confirms it is an independent core
   - Yes — documentation is an independent core; it describes, never executes.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).