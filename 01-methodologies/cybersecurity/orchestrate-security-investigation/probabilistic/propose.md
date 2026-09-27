# PROPOSE.md — orchestrator: security investigation

> deterministic gate: `../deterministic/check.py` (form gate + runtime driver)
> snapshot output: `.security-investigations/security-investigation-<ts>/`
> this module's contract is set by `../orchestrate-security-investigation.md`

## Purpose of the proposal
This file exists to keep the AI agent honest: it records **what was proposed**, by which
**evidence**, and at which **residual uncertainty**, every time the orchestrator is invoked.
A proposal here ships with the snapshot; a proposal that hides its evidence is a failed gate.

## Proposal layout
When investigating a target repo (Firebase / Google Cloud stack), fill and persist
`security-investigation-<ts>/00-propose.md`:

1. **Scope**
   - repo path and commit/branch checked out
   - declared stack (which A2 tech-stack cards apply)
   - what was CONFIRMED to exist vs ASSUMED to exist
2. **Model proposed** — which threats T1–T8 were kept, which were downgraded, and why.
3. **Evidence**
   - per STEP: the deterministic tool + exit code + finding lines replayed verbatim
   - inventories (assets/deps/secrets) that the deterministic pass produced
   - gaps marked `UNVERIFIED:` explicitly (network state, deployed config, GCP console)
   - every human/AI judgement that is NOT a deterministic tool output must be tagged `PROPOSAL:`
4. **Residual uncertainty** — a short list of what would change the verdict if it were true.
5. **Existing risks** — rows already in the risk register that this investigation confirmed.
6. **Potential risks** — rows the threat map produced (T1–T8 scored L×I, band).
7. **Open questions / next actions** — mitigation tickets or new deterministic checks proposed.

## Rules
- A proposal must not contradict a deterministic tool output. If one does, the proposal is
  wrong, not the tool.
- `PROPOSAL:` tags are reviewable by humans; they carry no gate weight.
- When evidence is missing (e.g., can't reach google.firebase.com), say `UNVERIFIED:` and
  lower the confidence tiers accordingly — never silent-claim.
- Risk scoring follows `risk/README.md` L×I (1–25) bands Low/Medium/High/Critical.