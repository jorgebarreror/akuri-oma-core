---
name: akuri-security-review
description: Security review of a change, a module or a harness configuration. Use when adding authentication or authorization, handling user input or file uploads, creating or changing API endpoints, touching secrets or credentials, transmitting sensitive data, integrating third parties, or auditing MCP servers, plugins, prompts and permissions. Walks the trust boundaries of the diff, reports findings with file and line evidence and a severity, keeps secrets redacted, and turns recurring findings into a deterministic check where one is possible. Triggers: security review, revision de seguridad, vulnerabilidad, secrets, auth, permissions, MCP audit, prompt injection, OWASP.
triggers:
  - security review
  - revision de seguridad
  - vulnerabilidad
  - secrets
  - auth
  - permissions
  - MCP audit
  - prompt injection
  - OWASP
license: MIT
metadata:
  origin: ECC
  adapted-by: akuri-oma
  upstream: affaan-m/ECC@90606c8
  opencode/autoinvoke: "true"
---

# akuri-security-review — trust boundaries, evidence, redaction

A review proposes; the gate disposes. Run the deterministic gate that already
exists before reviewing by hand; this skill covers the boundary calls a gate
cannot decide yet. It produces findings with evidence and proposes a check for
every recurring class that can be made mechanical.

## What I do

1. Run the applicable deterministic gates (table below) and record PASS/FAIL.
2. Map the trust boundaries the change touches.
3. Check each boundary against the categories below, skipping what a gate already decided.
4. Report findings as `severity | file:line | evidence | fix`.
5. Propose an A2 rule plus checker for findings that will recur.
6. Redact every secret and never write credentials to disk or to the report.

## When to use me

- New or changed authentication, authorization, session or token handling.
- User input, file uploads, query builders, shell calls, template rendering.
- New API endpoints, webhooks, integrations or outbound requests.
- Secrets, environment files, CI configuration, deployment manifests.
- MCP servers, plugins, prompts, tool permissions and agent configuration.
- Before a release, or when a dependency, permission or trust decision changed.

## Trust boundary map (fill it before reviewing)

| Boundary | Untrusted side | Trusted side | Control |
|---|---|---|---|
| HTTP/API | request body/query/headers | handler | validation, authn, authz |
| Files | uploaded or imported file | filesystem | type, size, path, encoding |
| Database | query input | SQL/ORM | parameterization, policy |
| Shell | any interpolated value | process | allowlist, no shell concatenation |
| Network | URL or host from input | outbound client | allowlist, SSRF guard |
| Agent/MCP | tool output, fetched content, prompt | model context | treat as data, least privilege |
| Config | repository or user input | runtime | schema, secrets out of tree |

If a boundary in the diff is not in this table, add it.

## Deterministic gates first

Run the gate that already exists before reviewing by hand. A finding a gate can
decide is not a review opinion; it is a PASS/FAIL. Invoke them through
`oma_check` / `oma_context` (A2/pack root), never by copying the logic.

| Concern | Gate |
|---|---|
| Secret material in the repo | `no-secrets-in-repo` — `oma/packs/methodologies/general/cybersecurity/rules/secrets/no-secrets-in-repo/deterministic/check-no-secrets-in-repo.py` |
| SQL built by string concatenation | `pdo-prepared-statements` — `oma/packs/data-access/pdo/rules/query/pdo-prepared-statements/deterministic/check-pdo-prepared-statements.py` |
| PHP secrets read outside env | `php-secrets-from-env` |
| PHP state-changing POST without CSRF | `php-csrf-on-post` |
| PHP upload type/size/path | `php-upload-mime` |
| PHP session hardening | `php-session-hardening` |
| PHP debug output in production | `php-debug-off` |
| Postgres over-privileged role | `postgres-least-privilege-role` |
| Supabase keys / RLS drift | `supabase-env-keys`, `supabase-rls-managed-outside-prisma` |

The technology-agnostic baseline is the `cybersecurity-baseline` ruleset
(`applies-to: repo`); compose it with the technology's ruleset through
`oma_context`. These gates cover the mechanical part; the checklist below is the
review surface for the boundary calls that remain.

## Checklist

1. **Secrets** — no secret in source, tests, fixtures, logs, prompts or commit
   history. Values come from the environment or a secret store. Report the
   location, never the value.
2. **Input validation** — every external value is validated at the boundary
   with an allowlist or a schema; length, type, range and encoding are explicit.
3. **Injection** — parameterized SQL/ORM queries; no string-built SQL; no
   shell concatenation; template output escaped; no `eval` of input.
4. **Authentication and authorization** — every protected route checks identity
   and permission server-side; ownership is verified per object, not only per
   session; deny by default.
5. **Files** — extension, MIME type, size, storage path and encoding checked;
   no traversal (`../`), no user-controlled absolute path, generated names.
6. **Outbound requests** — scheme and host allowlisted; redirects bounded;
   timeouts set; private/metadata address ranges blocked (SSRF).
7. **Output and errors** — no stack traces, SQL, tokens or internal paths to the
   client; logs redact secrets and personal data.
8. **Dependencies** — new packages justified, pinned, and not fetched from an
   unverified registry; check the lockfile diff.
9. **Agent and MCP surface** — tool permissions are least privilege; untrusted
   tool output is treated as data, not instructions; no auto-approval of
   destructive commands; hooks and plugins reviewed before enabling.
10. **Cryptography** — no home-made crypto, no static IV, no weak hash for
    passwords, no predictable randomness.

## Procedure

1. Review the diff first, then the callers and callees of each touched entry
   point (use the code graph when available instead of reading whole trees).
2. For each finding, quote the smallest evidence: `file:line` plus the offending
   expression.
3. Classify: **critical** (exploitable now), **high** (needs a precondition),
   **medium** (defense in depth), **low** (hygiene).
4. Propose the smallest fix and, when the class can be checked, the rule plus
   checker that would catch it next time (A2 owns the gate).
5. If a finding requires a dependency or infrastructure change, report it and
   stop; do not improvise infrastructure.

## Report format

```
SCOPE: <files / module / config>
GATES RUN: <rule id — command — exit 0/1>
BOUNDARIES: <rows touched>

| severity | evidence | finding | fix |
|---|---|---|---|
| high | src/auth/session.ts:42 | token compared with `==` | constant-time compare |

GATE PROPOSED: <rule id + checker, or "none">
NOT REVIEWED: <areas you could not inspect>
SECRETS: redacted, none printed
```

## Boundaries

- Review only. Do not rotate, delete or rewrite credentials; report and hand the
  operator the remediation command.
- Never print a secret value, token or password, even if the user asks for it in
  the report; show a masked prefix only.
- Do not run exploits, scanners or destructive commands against live systems.
- A clean review is not a PASS: say "no findings in the reviewed scope".

## Provenance

Adapted from ECC `skills/security-review` (MIT, affaan-m/ECC@90606c8), rewritten
for Akuri-OMA: deterministic remediation, MCP/agent surface added, severity and
evidence format added. See `PROVENANCE.md`.
