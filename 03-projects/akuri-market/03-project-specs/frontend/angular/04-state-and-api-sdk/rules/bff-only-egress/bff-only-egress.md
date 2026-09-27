# Rule — bff-only-egress (the ONLY external entity is the assigned BFF)

> File: 03-project-specs/frontend/angular/04-state-and-api-sdk/rules/bff-only-egress/bff-only-egress.md
> Level: L4 (per-technology) · Gate: connection-checker (wiring audit) · Kind: rule (boundary)

The sandbox frontend (akuri-front) MUST NOT communicate directly with any external entity other
than its assigned BFF backend (akuri-back). All business data, third-party integration and business
logic live behind the BFF; the frontend is a pure user-experience surface.

- The ONLY network destination for functional data MUST be the assigned BFF backend
  (akuri-back), reached exclusively through the generated api-sdk. — MUST
- The frontend MUST NOT call third-party REST/GraphQL APIs, external databases, or any
  business backend directly from browser code (no `fetch()`, no `XMLHttpRequest`, no
  `HttpClient` to foreign hosts). — MUST
- The single declared exception is Firebase Authentication (client SDK, sign-in only):
  the frontend may talk to Firebase Auth EXCLUSIVELY to obtain the ID token that is then
  sent to the BFF. No Firestore, no Firebase Storage, no other Firebase service from the
  frontend. — MUST
- Any new external integration MUST be added as a backend adapter (akuri-back) and exposed
  through the OpenAPI contract, never consumed from the frontend. — MUST
- Exceptions are a methodology decision, not a per-page freedom. — MUST

Gate: `deterministic/check-bff-only-egress.py <rule.md>` — exit 0 PASS / 1 FAIL.
(L1 rule 9: probabilistic proposes; this guarantees.)
