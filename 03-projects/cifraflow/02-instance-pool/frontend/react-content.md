# Instance Pool — cifraflow-prototipo-completo-juego- (Content — REAL)

> File: 02-instance-pool/frontend/react-content.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The reference external game app (Vite + React 19): the deployed content prototype that
     authenticates against the platform and transmits scores. Author-hosted; the platform
     registers only its metadata/URLs.

2. **repo-location** — where it lives
   - `GAMES/cifraflow-prototipo-completo-juego-/` (under `cifraflow-monorepo/`'s sibling tree).

3. **entry-point** — its entry point / main
   - `src/main.tsx` (Vite entry); `firebase.json` declares the hosting site `cifraflow-prototype-dev`.

4. **naming** — how it is named in code, scripts, config
   - `cifraflow-prototipo-completo-juego-`; deployed hosting site `cifraflow-prototype-dev`
     (project `cifraflow-development`); content ID `08193fe4-ffa5-41b8-af3b-c8c63cf03f70`
     registered in the platform catalog (theme `ciberseguridad`).

5. **version-reality** — declared version matches the real one
   - `react ^19.0.1` / `vite ^6.2.3` match tech-stack `frontend/react-content/react-content-19.md` (L3).

6. **independent-core** — confirms it is an independent core
   - Yes — independent author-owned app; depends on the platform only via the auth/transmit contract.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).