# akuri-quality-skills

A **skills capability** for Akuri-OMA: four `SKILL.md` documents that make
quality work deterministic and cheap to load. It is a capability, not a pack
and not a harness install.

| Skill | What it enforces |
|---|---|
| `akuri-verify` | the declared gate decides; PASS needs command + exit-code evidence |
| `akuri-security-review` | trust-boundary review with redaction, severity and a proposed check |
| `akuri-tdd` | detect the repo runner, red → green → gate, one module at a time |
| `akuri-context-budget` | lean always-loaded surface, lazy loading, persist to `akuri-brain` |

## Why a capability and not a pack

- A **pack** standardizes one domain and is data for the engine
  (`akuri-packs/README.md`: `pack.yaml`, `barrel.yaml`, rules, constructors,
  gates). "Quality skills" is not a technology or a domain; it is harness-level
  behavior.
- A **capability** is the Akuri-native unit for plugins and skills
  (`akuri-studio/04-plugins/CAPABILITIES.md`, ADR-0004): it is installed,
  enabled and disabled, and it never lives in `AKURI_HOME`.
- The deterministic pieces (rules and checkers) belong in A2 or in a pack when
  they exist; this capability ships behavior and points to those gates instead
  of duplicating them.

## Install

The capability store is declared, not copied. Add the store root to the
environment that runs the studio (MCP `akuri-studio` and the CLI):

```bash
export AKURI_CAPABILITY_DIRS=$AKURI_ROOT/oma/capabilities
```

The studio is a separate tool; point `AKURI_STUDIO` at its checkout.

Then:

```bash
cd "$AKURI_STUDIO"
node bin/astudio.mjs capabilities list          # akuri-quality-skills, enabled
node bin/astudio.mjs skills show akuri-verify   # the catalog reads SKILL.md
```

Enable / disable is reversible and recorded in `~/.akuri/capabilities.json`:

```bash
node bin/astudio.mjs capabilities disable akuri-quality-skills
node bin/astudio.mjs capabilities enable  akuri-quality-skills
```

If you prefer a copy in the default store, `astudio capabilities install` copies
the folder into `~/.akuri/capabilities/`; then declare that directory instead.

## Expose to OpenCode

OpenCode only discovers `SKILL.md` from fixed directories, so the capability is
**projected** into the channel (`~/.config/opencode/skills`). The capability
stays the source of truth:

```bash
python3 tools/sync-opencode-skills.py           # copy
python3 tools/sync-opencode-skills.py --check   # drift gate (exit 1 on drift)
python3 tools/sync-opencode-skills.py --remove  # remove only these skills
```

Run `--check` after editing a skill. The projection writes a small manifest in
the channel so it can remove stale skills without touching anything it does not
own.

## Gate

```bash
python3 tools/check-skills.py        # PASS/FAIL: names, description, capability.json
python3 tools/check-skills.py --json
```

The gate validates the Agent Skills contract OpenCode enforces (name matches the
directory, lowercase-hyphen pattern, description 1–1024 characters), that every
skill declares a non-empty `triggers:` list (so the studio catalog counts them,
like the seed skills), and that `capability.json` lists exactly the shipped
skills.

## Layout

```
akuri-quality-skills/
├── capability.json          # id, label, kind: skills, the skill list
├── plugin.mjs               # registers the skills on ctx.skills (read-only)
├── skills/<id>/SKILL.md     # the source of truth
├── tools/check-skills.py    # deterministic gate
├── tools/sync-opencode-skills.py
├── PROVENANCE.md            # upstream, changes, what was not adopted
└── LICENSE-ecc              # upstream MIT notice
```

## Boundaries

- These skills **guide**; they do not replace the engine gates. A skill can
  never turn a FAIL into a PASS.
- No hooks, no auto-approval, no background process, no runtime execution:
  `agent builds, human runs` (A1 directive).
- English by default (A1 language directive); trigger phrases may include
  Spanish so the skill is selected from Spanish requests.
