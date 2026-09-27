# Instance Pool — invesfront (frontend, Angular web — RETIRED)

> File: 02-instance-pool/frontend/angular.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Status: RETIRED (2026-09-12).** This instance-pool was the sandbox frontend `invesfront` —
> the Angular WEB DESIGN-SYSTEM + SHOWCASE sandbox. The sandbox is no longer used.
> The only frontend is `invesnetwork-platform` (PRODUCTION) — see `frontend/invesnetwork-platform.md`.

## Superseded by

- **frontend/invesnetwork-platform.md** — the multi-app Angular workspace `invesnetwork-platform`,
  repo-location `invesnetwork-monorepo/invesnetwork-platform/`, apps under `projects/`.
  The design system lives under `projects/invesnetwork/src/app/shared/design` (components `ds-*`,
  tokens, fonts, showcase) and `projects/invesnetwork/src/app/shared/ux` (page components `ux-*`).

## Historical record (pre-retirement)

The retired sandbox was a single standalone Angular app at `invesnetwork-monorepo/invesfront/`
with canonical layout `src/app/{core,modules,shared}` — `shared/design/` the design system,
`shared/layouts/` page shells, `shared/api-sdk/` the generated invesback client. It hosted the
functional IMS pages (`modules/inventory`). Content of this doc before 2026-09-12 is kept in git
history.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).