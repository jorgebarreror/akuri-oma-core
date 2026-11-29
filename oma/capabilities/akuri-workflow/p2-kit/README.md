# P2 Kit — work layer test bed (P2.1)

Self-contained fixtures and checkers for the Akuri work layer. The only work
artifact is the ephemeral ficha `<repo>/.akuri/on-course.md`. It validates the
"on-course ready" and "on-course done" contracts before production tooling is
wired in. No packages beyond the Python standard library and PyYAML are used.

## Run

```bash
cd oma/capabilities/akuri-workflow/p2-kit
python3 run_fixtures.py
python3 run_done_fixtures.py
python3 run_scope_fixtures.py
python3 run_history_fixtures.py
python3 run_backlog_fixtures.py
```

Each runner executes its checker against every fixture as a subprocess,
compares the verdict with each `expected.json`, and prints a matrix. Exit code
is 0 only when every fixture matches.

Single entry point:

```bash
python3 check.py --repo <repo> start
python3 check.py --repo <repo> backlog
python3 check.py --repo <repo> scope
python3 check.py --repo <repo> history
python3 check.py --repo <repo> done
```

Individual checkers:

```bash
python3 check_story_ready.py --repo fixtures/valid
python3 check_story_done.py --repo fixtures-done/valid-done [--no-execute] [--strict]
python3 check_history.py --repo fixtures-history/valid-done [--item US-DEMO-01]
python3 check_backlog.py --repo fixtures-backlog/valid [--root <corpus>]
```

## Production mapping

Copy the checkers and the shared library into the repository tools directory:

```bash
cp work_lib.py history_lib.py check_story_ready.py check_story_done.py check_scope.py check_history.py check_backlog.py check.py <repo>/.akuri/tools/
```

The checkers read one production location directly:

- `<repo>/.akuri/on-course.md`

There is one ephemeral `on-course.md` instead of a plan registry.

## Fixtures

Each ready fixture is a mini repo root with one ficha, a transversal document,
and `expected.json`. Done fixtures carry the closing evidence in the ficha.

| Fixture | Ready | Breaks |
|---|---|---|
| valid | PASS | — |
| valid-manual | PASS | AC-2 is covered by manual verification only |
| no-persistence-audit-none | PASS | — |
| actor-developer | FAIL | S03 — internal actor in `value_test.who` |
| four-ac | FAIL | S04 — four acceptance criteria |
| ac-prose | FAIL | S04 — acceptance is one prose string |
| ac-vacuous | FAIL | S06 — `then` is vacuous |
| ac-without-test | FAIL | S07 — AC has no test or manual verification |
| plan-with-path | FAIL | S09 — a plan step contains a path |
| workflow-unstructured | FAIL | S13 — `workflow_status` is not none/mapping |
| audit-exempt | FAIL | S14 — exempt without a valid `warnings_ref` |

`fixtures/` holds 13 ready ("start") fixtures, `fixtures-done/` holds 10
closing fixtures, `fixtures-scope/` holds 8 scope cases built in temporary git
repos, `fixtures-history/` holds 9 durable-history cases and `fixtures-backlog/`
holds 7 backlog-format cases.

Scope cases:

| Fixture | Verdict | Breaks |
|---|---|---|
| in-scope | PASS | — |
| subdir-in-scope | PASS | work root is a subdirectory of the git root |
| out-of-scope | FAIL | C01 — a file outside `scope.paths` |
| wrong-branch | FAIL | C09 — current branch differs from the ficha |
| untracked-dir-in-scope | PASS | new untracked directory, read file by file (`-uall`) |
| untracked-dir-out-of-scope | FAIL | C01 — an untracked file hides behind a collapsed directory |
| pycache-noise | PASS | `__pycache__`/`.pyc` are ignored, not scope violations |
| manual-artifact | PASS | `.akuri/work/manual/` is an exempt work artifact |
