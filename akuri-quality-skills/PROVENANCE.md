# Provenance — akuri-quality-skills

- Upstream: `https://github.com/affaan-m/ECC`
- Version: 2.2.3
- Commit examined: `90606c8315ee09cafc303515c5f33024db6b9882`
- License: MIT, © 2026 Affaan Mustafa (see `LICENSE-ecc`)
- Adapted: 2026-10-20

ECC was evaluated as a harness install and **not** adopted: its OpenCode target
installs a second `opencode.json`, a permission change (`mcp_*: ask`), 27 agents,
hundreds of files and a parallel memory system into the global config. What was
valuable is the method content, which is small and portable. These skills are a
rewrite of that content for Akuri-OMA.

## Mapping

| Skill | Upstream reference | Kept | Changed / dropped |
|---|---|---|---|
| `akuri-verify` | `skills/verification-loop/SKILL.md`, `skills/eval-harness/SKILL.md` | the phase idea (build, types, lint, tests), PASS/FAIL report, "stop on failure" | gate-first instead of a fixed six-phase script; Akuri gates (`astudio framework verify`, `oma_check`, `adl_check`, `doc_check`, `pseudocode`); no model-based grader, no fixed 80% coverage, no hooks; `agent builds, human runs` |
| `akuri-security-review` | `skills/security-review/SKILL.md` | checklist categories: secrets, input validation, injection, authn/authz, XSS/CSRF, rate limits, files, errors | trust-boundary map, finding severity, `file:line` evidence, redaction rule, MCP/agent surface, "turn recurring findings into an A2 check"; framework-specific snippets removed |
| `akuri-tdd` | `skills/tdd-workflow/SKILL.md` | red → green → refactor, runner detection, one module at a time, evidence report | no fixed coverage target, no framework scaffolds, no commit checkpoints; the repo runner is mandatory and the declared gate closes the loop |
| `akuri-context-budget` | `skills/strategic-compact/SKILL.md`, `docs/token-optimization.md` | compact at logical boundaries, keep decisions and open issues, measure by symptom, prune duplicated instructions | persistence goes to `akuri-brain` (`handover_generate`, `memory_write`, `skill_extract`); graph-first reads and subagent delegation; the hook/transcript-threshold script was not adopted |

## Not adopted

- The 311-skill catalog, 71 agents and 97 commands.
- The OpenCode installer, `dist/` plugin payload, hooks, auto-approval,
  notifications, formatters and typecheck-on-edit.
- The ECC memory vault, instincts and continuous-learning runtime: `akuri-brain`
  is the memory authority.
- The ECC methodology as a governing process: Akuri-OMA's gates and directives
  govern; these skills only help execute them.

## License handling

The upstream text is MIT. No upstream file is copied verbatim; the content is
rewritten and restructured. The upstream copyright and permission notice are
reproduced in `LICENSE-ecc` for attribution, as MIT requires for substantial
portions.
