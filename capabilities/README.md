# akuri-capabilities — declared capability stores for Akuri-OMA

Capabilities are **plugins, not data**: technology adapters, plugins and skills
that are installed, enabled and disabled, and that never live in `AKURI_HOME`
(`akuri-studio/04-plugins/CAPABILITIES.md`, ADR-0004). This repository is a
**declared capability store**: each top-level folder is one capability, its
folder name is its id, and it is importable through its `plugin.mjs`.

It is not a pack registry. Packs standardize a domain and are data for the
engine; capabilities change what the system can do.

## Declare the store

```bash
export AKURI_CAPABILITY_DIRS=/mnt/PROJECTS/00-AKURI-OMA/capabilities
```

The studio discovers each `<id>/plugin.mjs`, toggles it through
`~/.akuri/capabilities.json`, and reads any `SKILL.md` shipped under the store
for the `astudio skills` catalog.

## Capabilities

| Id | Kind | What it adds |
|---|---|---|
| `akuri-quality-skills` | skills | `akuri-verify`, `akuri-security-review`, `akuri-tdd`, `akuri-context-budget` |
| `akuri-workflow` | skills | `akuri-backlog`, `akuri-ficha`, `akuri-story-verify`, `akuri-manual-protocol` |
| `akuri-browser-audit` | skills | `akuri-browser-audit` (spec + runner determinista de auditoría de persona) |
| `akuri-beta-tester` | skills | `akuri-beta-tester` (protocolo BETA-TESTING + arnés de beta testing en sandbox local) |
| `akuri-docs` | skills | `akuri-docs` (contrato + gate D01–D14 + PDF/portal para documentación uniforme) |

## Add a capability

1. Create `<id>/` with `plugin.mjs` (`export const manifest`, `export async
   function define(ctx)`) and, optionally, `capability.json` for a label.
2. Register on the seam it extends (`ctx.technologies`, `ctx.skills`,
   `ctx.strategies`, ...). Registration must be reversible: return a disposer.
3. Ship a deterministic gate for the capability's own artifacts when it has any.
4. Document provenance when the content is adapted from another project.

## Rules

- Folder name = capability id = the id used by `enable`/`disable`.
- No capability runs its own MCP server; the engine is the single access point.
- No secrets, no network calls and no writes outside the capability's own
  declared effects.
- Adapted third-party content keeps its license and a `PROVENANCE.md`.
- A `SKILL.md` frontmatter must be **valid YAML**, not merely look like it: a
  plain `description` containing `: ` (e.g. an inline `Triggers: a, b`) cuts the
  mapping and dsh's provider silently drops the skill. Use `description: >-`
  and the `triggers:` list. `tools/check-skills.py` parses YAML for real.
