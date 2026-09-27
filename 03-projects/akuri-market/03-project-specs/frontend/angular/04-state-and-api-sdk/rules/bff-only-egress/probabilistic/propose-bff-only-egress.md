# Proposer — bff-only-egress

Propose a rule: the sandbox frontend NEVER communicates directly with any entity other than its
assigned BFF backend (akuri-back):
- The ONLY network destination for functional data is the BFF, reached through the generated api-sdk.
- No third-party REST/GraphQL APIs, external databases, or foreign hosts from browser code
  (no `fetch()`, no `XMLHttpRequest`, no `HttpClient` to foreign hosts).
- Single declared exception: Firebase Authentication client SDK, sign-in only, to obtain the ID
  token sent to the BFF. No Firestore/Storage/other Firebase services from the frontend.
- New external integrations are backend adapters in akuri-back exposed via the OpenAPI contract.

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(bff-only-egress / api-sdk / Firebase), its gate (connection-checker, audit), and NO placeholders.
Gate: `deterministic/check-bff-only-egress.py <rule.md>` exit 0 PASS / 1 FAIL.
