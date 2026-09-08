# How-To — Engineering Tool (fillable form)

> File: you fill in the real target path (canonical: `04-engineering-tools/<tool-id>.md`)
> Produced by: `how-to-write-a-engineering-tool.template.md`
> Level: L2 (declaration per project) — the tool itself is cross-project infrastructure

Fill this form to produce a conforming engineering-tool declaration. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic checker passes.

## Fields

1. **tool-id** — the unique element-id of the tool, stated as `engineering-tool.<name>`
   - _fill here_

2. **purpose** — what this tool is FOR (one line: the capability it gives the system)
   - _fill here_

3. **kind** — the tool class: `mcp-server` | `memory` | `code-intelligence` | `cli` | `agent`
   - _fill here_

4. **interface** — how the system reaches it: the exact command/binary (absolute path or
   resolved command), as configured in the agent environment
   - _fill here_

5. **config-location** — where the tool is declared in the agent environment
   (e.g. `~/.config/opencode/opencode.json`, `~/.hermes/config.yaml`); list every
   environment that declares it, comma-separated
   - _fill here_

6. **depends-on** — dependency registry (what must exist for the tool to work)
   - _fill here_

7. **compliance** — the rule bricks that govern this tool (L1 rule 9: declared = built;
   the deterministic gate verifies interface + config-location against the real environment)
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
- The gate verifies FORM (fields present, header, no placeholders) AND REALITY (declared = built):
  the interface binary exists and the config-location file declares the tool-id.