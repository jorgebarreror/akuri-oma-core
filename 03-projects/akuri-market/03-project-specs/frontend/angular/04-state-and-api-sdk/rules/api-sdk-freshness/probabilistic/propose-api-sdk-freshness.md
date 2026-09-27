# Proposer — api-sdk-freshness

Propose a rule: the generated api-sdk MUST always be in sync with the BFF OpenAPI contract:
- The BFF publishes its OpenAPI contract (Swagger at `/explorer-json`).
- `sdk:generate` pipeline: wait-for-backend → download contract baseline → orval regenerate →
  compute contract hash.
- A deterministic checker compares the committed contract hash vs a fresh hash from the running
  BFF; mismatch = build/audit FAIL (stale api-sdk is a defect, not a warning).
- After ANY endpoint change, run `sdk:generate` and commit regenerated api-sdk + new hash.
- The generated api-sdk and contract hash are never hand-edited.

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(api-sdk-freshness / contract-hash / orval), its gate (contract-hash check), and NO placeholders.
Gate: `deterministic/check-api-sdk-freshness.py <rule.md>` exit 0 PASS / 1 FAIL.
