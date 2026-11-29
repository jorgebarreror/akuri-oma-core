# Provenance — akuri-workflow

## Upstream

- `https://github.com/nschurmann/hola-ai`
- Commit examined: `8601ef5` (`To english`); earlier: `34a0ad6` (skills),
  `bff73ec` (MIT license).
- License: MIT, © 2026 Nicolas Schurmann (see `LICENSE-hola-ai`).
- Adapted: 2026-10-27.
- Prior analysis: `work/_fuentes/aprovechamiento-hola-ai.md` (12 mechanisms,
  7 patches, 5 things not to copy).

## What was adopted

| Mechanism | How it appears here |
|---|---|
| `backlog → story → pair` flow, output = input | `akuri-backlog → akuri-ficha → akuri-story-verify/manual-protocol` |
| `disable-model-invocation` | `opencode/autoinvoke: "false"` and "start only when the navigator invokes" |
| One question at a time, with a suggested answer | `akuri-backlog` conversation |
| Only the stack on greenfield | `akuri-backlog` conversation |
| Four expensive-to-change decisions | `akuri-backlog` conversation |
| Do not invent; ask | both backlog and ficha |
| Vertical stories through every layer | `akuri-backlog`, `akuri-ficha` layers |
| No technical stories; infrastructure inside the first story that needs it | story vs `task` in `akuri-backlog` |
| 10-15 stories maximum | `akuri-backlog` |
| One line per item; no priority or estimate | `akuri-backlog` output |
| Walking skeleton | `akuri-backlog` |
| `Requires: #N` | `depends_on` / `Requiere: #N` |
| 2-3 Given/When/Then AC | `akuri-ficha` frontmatter |
| More than 3 AC ⇒ split | `akuri-ficha` step 5 |
| Plan ≤ 5 bullets, no paths | `akuri-ficha` hard limits |
| Suggestions only with a concrete signal | not restated; the work layer's R-W10 covers it |
| Test list with name and level, approved before code | `akuri-ficha` `tests[]` + approval |
| Manual verification declared ex ante | `manual_verification[]` + `akuri-manual-protocol` |
| Red → green, one test per step | `akuri-story-verify` test integrity |
| Expected value from the AC, never from the code | `akuri-story-verify` anti-tautology |
| Five stop conditions | work layer R-W8/R-W9/R-W13; `check.py scope` |
| ≤50 lines, ≤3 files, 2 attempts | `budget` + `check.py` |
| Never commit | every skill; the human commits |
| Clean-context review | `akuri-story-verify` §5 |
| Decision ⇒ persistent norm | `.akuri/rules/` with level and gate |
| Manual verification together at the end | `akuri-manual-protocol` administration |

## What was not adopted

- **Guarantee by prompt.** A skill cannot guarantee; the deterministic gate does.
  The prompts are kept as guidance, and the gates are the authority.
- **Stories only in the tracker.** Akuri requires a colocalized, versioned corpus.
- **`CLAUDE.md` as flat memory.** Decisions become `.akuri/rules/` with level
  and gate.
- **Skills without frontmatter or level.** These follow the Agent Skills contract
  and the capability manifest.
- **Unresolved context.** The backlog and ficha read the resolved `.akuri/`
  context (manifest, tech-stack, instance-pool, rules, feature contract); use
  `oma_context`/`oma_select`/`oma_instances` when the engine is available.
- **Single-agent assumptions.** Akuri names the driver and the navigator, one
  model per role, and a clean-context reviewer.
- **No traceability to the transversal.** The ficha declares `advances` into the
  feature contract cells.

## Akuri-OMA side

The work method is owned by `work/metodo/` (P2.1 implemented: `p2-kit/` +
`<repo>/.akuri/tools/`). This capability is the planned P5 "capability de
skills" over that method. It re-derives the hola-ai content as Akuri guidance and
does not modify A1 or the packs.

## License handling

The upstream text is MIT. No upstream file is copied verbatim; the content is
rewritten and restructured. The upstream copyright and permission notice are
reproduced in `LICENSE-hola-ai` for attribution.
