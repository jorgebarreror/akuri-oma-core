---
file: README.md
doc-type: README
level: L2
area: A2
position: 3
title: PROJECTS_REGISTRY
summary: The simple project registry — name, repo-location and akuri-root. It exists
  so the system knows a project exists; all technical specifications live in the
  project's own .akuri, and its packs are declared there.
---

# 03 Projects — the registry

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: `projects.yaml` is the whole registry: one entry per project with
`repo-location` and `akuri-root`. A2 declares WHERE a project lives and stops there.
Projects come and go; adding or removing an entry is the only maintenance.

WRITE INFO: everything else lives in the project: manifest, tech-stack, instance-pool,
rules, rulesets, docs and tools under `<repo-location>/<akuri-root>/`. The packs a
project uses are declared in `<akuri-root>/01-tech-stack/stack.yaml` as
`packs: [{id, version}]`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: THE ENTRY

```yaml
projects:
  <name>:
    repo-location: /abs/path/to/repo
    akuri-root: .akuri        # or app/.akuri, apps/.akuri
```

## CHAPTER 3: RESOLUTION

WRITE INFO: the engine resolves `<repo-location>/<akuri-root>` and reads the local
corpus (instances, rules, docs). There is no fallback to A2 content because A2 has
none.

## CHAPTER 4: EVALUATION & CLOSING

WRITE INFO: `python3 tools/check-corpus.py` validates the registry: every repo
exists (R02) and every `.akuri` root is present (R03, WARN). A stale entry is
removed, not repaired.

WRITE INFO: REPORT verdict = PASS | FAIL.
