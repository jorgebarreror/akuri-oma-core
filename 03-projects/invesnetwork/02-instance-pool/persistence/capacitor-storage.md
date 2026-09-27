# Instance Pool — Capacitor Storage (persistence, device-local)

> File: 02-instance-pool/persistence/capacitor-storage.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4
> **Status: DEPRECATED — NOT ACTIVE.** This instance is NOT part of the active pool. Active
> persistence is only `sqlite-prisma` (sandbox) and `dataconnect` (real). Kept for reference only.

## Fields

1. **instance** — the device/browser local storage of the Angular-in-Capacitor surfaces
   (`persistence.capacitor-storage` in the L3 stack), a platform-specific persistence technology,
   distinct from Data Connect / Firestore. Holds tokens, profile, cookie consent, legal-bundle
   cache, and in-session working drafts — all offline of the server DB.

2. **repo-location** — lives inside the Capacitor/Angular surfaces (no standalone folder): key
   namespaces are owned by the shared storage services in `invesnetwork-platform/projects/invesnetwork-shared/`
   (e.g. `WorkingMemoryService`, `SharedAuthStateService`).

3. **entry-point** — device APIs `localStorage`/`sessionStorage` invoked by the shared services at
   runtime on the Capacitor (Android/iOS/web) surfaces; no dedicated config file.

4. **naming** — canonical key prefixes are the contract: localStorage `inv_` / `invesnetwork_`
   (`inv_auth_*` dual token, `inv_user_profile`, `inv_cookie_consent`, `invesnetwork_legal_bundle`);
   in-session working drafts under `oma_wm_` (`oma_wm_<module>_<draftKey>`, payload `{data,ts,v}` + TTL).

5. **version-reality** — no explicit version (platform web/browser storage API, case 1): matches
   tech-stack `persistence/capacitor-storage/capacitor-storage.md` (L3). The contract is the key
   namespaces, not a version band.

6. **independent-core** — yes: device-local storage is an independent, offline-only core, separate
   from the server persistence instances; it is never the source of truth for relational records.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).