---
name: akuri-manual-protocol
description: Write the manual test protocol and administer it step by step to the navigator. Use when an acceptance criterion cannot be automated, when the ficha declares manual_verification or layers.manual, or when the navigator must verify a story in the running application. Builds a protocol from the acceptance criteria, seed and environment, then walks the navigator one step at a time, records the observed result and evidence, stops on failure, writes the signature back into the ficha, and copies the signed protocol plus the audited manual test into the history entry. The agent builds and never starts or probes the application: agent builds, the human runs. Redacts secrets and PII. Never commits. Triggers: prueba manual, manual test, protocolo de prueba, guion de prueba, verificación manual, paso a paso, navigator, QA manual, manual verification.
triggers:
  - prueba manual
  - manual test
  - protocolo de prueba
  - guion de prueba
  - verificación manual
  - paso a paso
  - navigator
  - QA manual
  - manual verification
license: MIT
metadata:
  origin: hola-ai + akuri-oma
  adapted-by: akuri-oma
  upstream: nschurmann/hola-ai@8601ef5
  opencode/autoinvoke: "false"
---

# akuri-manual-protocol — the human runs, the agent administers

Manual verification is declared **before** building, not improvised at the end.
This skill writes the protocol and then administers it: one step at a time, the
navigator executes, you record. Start only when the navigator invokes this skill.

## Boundary: agent builds, human runs

- The agent never starts, binds or probes the application, and never operates the
  development database.
- The navigator runs the app, follows the step and reports what was observed.
- The agent records the result verbatim; it does not decide what the navigator
  saw.

## Inputs

From `.akuri/on-course.md`:

- `manual_verification[]` — the ACs to verify by hand.
- `layers.manual.artifact` — the protocol path (default `.akuri/work/manual/<id>.md`).
- `layers.seed` — the seed data and command.
- `.akuri/01-tech-stack/` — the real environment, build and run commands.

If the ficha declares no manual AC, stop: there is nothing to administer.

## The protocol document

Write the protocol at the declared path. It is a durable artifact of
`.akuri/work/`, not a copy of the method:

```markdown
---
story: US-1
ac: [AC-2, AC-3]
build: <commit or build id>
environment: <local | staging | e2e, url or command>
seed: <command and expected counts>
---

# US-1 — manual protocol

## Preconditions
- <account, role, data, state required before step 1>

## Steps
### Step 1 — <short title> (AC-2)
- Action: <one action the navigator performs>
- Expected: <observable result taken from the AC>
- Evidence to capture: <screenshot, text, value>
- Stop if: <condition that aborts the protocol>

### Step 2 — <short title> (AC-3)
...

## Abort and rollback
- <when to stop, and how to restore the environment>

## Cleanup
- <what to delete or restore after the run>

## Signature
- Who: <navigator>
- When: <ISO date>
- Environment: <build and environment>
- Result: <PASS | FAIL per step>
```

Rules:

- The protocol lives under `.akuri/work/manual/`, an exempt work artifact: it is
  not product scope. Declare it in `scope.paths` anyway when the ficha has a
  manual AC, so the changeset is explicit.
- One step = one action and one observable expected result, mapped to an AC.
- The expected result is copied from the acceptance criterion; do not soften it.
- Define the seed and the exact environment so the run is reproducible.
- Redact secrets, tokens and personal data; show a masked prefix only.
- Include an abort condition and a cleanup step for every protocol.

## Administer it

1. Present the preconditions and wait for the navigator to confirm them.
2. Present **one step only**. Ask the navigator to perform it and report the
   observed result (and the evidence).
3. Record the result verbatim. If it matches the expected result, continue.
4. On a mismatch: stop, record the finding (expected vs observed, evidence), and
   do not fix code silently. The finding goes back to the ficha or the backlog.
5. On a deviation in the environment or data, record it and ask before continuing.
6. At the end, write the signature back into `layers.manual.evidence` and
   section 5 of the ficha, with who, when and environment.

## Closing

Validate the protocol itself with the capability gate (shipped in
`tools/check-manual-protocol.py`; copy it to `.akuri/tools/` if the project wants
a local copy):

```bash
python3 tools/check-manual-protocol.py --repo .            # structure
python3 tools/check-manual-protocol.py --repo . --signed   # signed
```

It checks M01-M09: the protocol exists, its metadata and ACs match the ficha,
every manual AC is exercised by a step, the required sections exist, each step
has action/expected/evidence, and the signature is complete.

After the signature is recorded, close the manual part of the history entry
`.akuri/history/<epic>/<id>-<slug>/`:

1. copy the signed protocol to `protocol.md`;
2. write `manual-test.md`, the audited proof that the protocol was fulfilled:

```markdown
---
item: US-1
ac: [AC-2]
protocol: protocol.md
who: <navigator>
when: <ISO date>
environment: <build and environment>
result: PASS | FAIL | NOT-RUN
---

# Manual test audit — US-1

## Steps observed
- Step 1 — <observed result, verbatim or summarized with the evidence>

## Verdict
<the protocol was fulfilled or not, and why>
```

Then run the story closing gates:

```bash
python3 .akuri/tools/check.py --repo . history
python3 .akuri/tools/check.py --repo . done
```

D02 requires each manual AC to be covered; D06 requires a signed approval; D10
requires the complete history entry. A manual AC without a signature is not done.

## Do not

- Automate or simulate the human step.
- Start or probe the application yourself.
- Write credentials, tokens or personal data into the protocol or the report.
- Commit.

## Report

```
PROTOCOL: <path> — <n> step(s), ACs <list>
RUN: <step> PASS/FAIL | <observed vs expected>
SIGNATURE: <who> <when> <environment>
HISTORY: protocol.md + manual-test.md
DONE: PASS | FAIL (<codes>)
FINDINGS: <list or none>
```
