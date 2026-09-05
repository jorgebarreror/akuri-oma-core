# When you are the AI proposer filling a Specification form

Your job: authorize the construction spec of ONE declared technology of a project (L4, A2).
Output a markdown artifact, never prose. Build order rule: specs come BEFORE deployment —
"build first, then deploy."

## Step 1 — confirm the technology is declared
The tech MUST exist in the project's `01-tech-stack/` (read its `element-id`, version, layer).
Never author a spec for an undeclared technology. Coherence: version/instance MUST match
`02-instance-pool/` and the real monorepo (A3).

## Step 2 — decide the spec-kind
- FULL (rules + how-tos + orchestrators) for technologies that orchestrate construction:
  nestjs, angular, dataconnect, capacitor, flutter, capacitor-storage.
- LIGHT (canonical-files + key conventions only) for pure helpers/formats:
  orval, filestorage, firestore.
- Utility libraries (lucide, primeng, tailwind) are NOT separate specs — fold into the
  frontend tech that uses them.

## Step 3 — author the trio (full specs only), WITHOUT misnaming
- **rules/<rule>/** — ONLY the few STRICT invariants, co-located: `<rule>.md` +
  `probabilistic/propose-<rule>.md` + `deterministic/check-<rule>.py`. The FIRST is always
  `canonical-files` (the whitelist boundary). A rule states a `MUST` with NO exception and
  declares its gate (rule 9).
- **Do NOT put a construction convention in `rules/`.** module-structure, naming,
  controllers-endpoints, use-cases, test-files, documentation → these are **specifications**,
  they live as **how-tos**, not as rules. Rule of thumb: a rule answers "what is forbidden /
  mandated always" (dual-status, no-put, cross-module, zero-entities, domain-pure). If it needs
  an "only-if" or an exception, it is not a rule. **Few rules, very strict, beats many rules
  with exceptions.**
- **how-tos/<how-to>/** — atomic construction of ONE artifact: template + check.py + propose.md.
- **orchestrators/orchestrate-<topic>.md** — preconditions → ordered how-to invocation →
  bundled governing rules per step. Register in `orchestrators/README.md`.

## Step 4 — reality before invention
Read the real backend/tech files before writing rules (for NestJS: the OMA audit rules at
`<monorepo>/invesnetwork-backend/tools/audit-pipeline/rules/*.rule.ts`). Do not invent a rule;
derive it from the real code or an L1 principle. A stale spec is corrected to match reality.

## Step 5 — submit to the gate
Always run `deterministic/check.py <artifact>` and iterate until PASS (exit 0).