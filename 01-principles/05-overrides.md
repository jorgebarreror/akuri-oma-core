# Overrides — The Escape Hatch

> File: 01-principles/05-overrides.md
> Position: the sixth document. How to direct a strict rule when a genuine exception exists.

## 1. What an Override Is

An override directs a strict rule: it names the base rule, declares its scope, cites its reason, and never rescinds the rule globally. Strict-by-default needs a defined, audited override.

- Never a silent change to a base rule. — MUST
- Always scoped; a global override is a contradiction, a model bug. — MUST
- Stays auditable: who granted it, when, why, its review date. — MUST

## 2. Authoring Rules (each MUST)

- Name the **base rule** (document + rule line).
- Declare the **scope**: exactly which cases it covers, and what it does NOT.
- Cite the **reason**: why the strict rule cannot apply here.
- State the **directed rule** in one `MUST` line.
- Record **metadata**: author, date, review date, level of authority.
- Keep it **short**: one topic per file.

## 3. Governance

- Granted at the level that owns the base rule; a lower level cannot override a higher one (an L1 override needs L1 authority).
- Within its scope the override wins; outside it, the base rule stands.
- When the reason no longer holds, revoke it and the base rule resumes.

## 4. Skeleton

```md
# Override — <short name>
> Level: <L1..L5> · Status: ACTIVE · Author: <who> · Date: <yyyy-mm-dd> · Review: <date>

## Base rule
<document path> — <rule line it directs>
## Scope
Covers <exact cases>. Does NOT cover <cases>.
## Reason
<why the strict rule cannot apply here>
## Directed rule
- <replacement behavior> — MUST
## References
- <related overrides / docs>
```

## References

- Heart: `00-akuri-oma-system.md` · Metamodel: `01-metamodel.md`
- Authoring: an override is granted at the level that owns its base rule; it is authored from the skeleton in §4 above (there is no global override how-to — overrides go by level).
- Glossary: `../03-definitions/override.md`, `../03-definitions/strict-by-default.md`