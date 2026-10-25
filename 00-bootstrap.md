---
file: 00-bootstrap.md
doc-type: PRINCIPLES
level: L1
area: A1
position: 0
title: AKURI_OMA_BOOTSTRAP
summary: The only document loaded at session start — what Akuri-OMA is, the two axes, the eleven rules, the three citizens, the task process, where everything lives, and the agent's limits.
---

# Bootstrap — load this first

Akuri-OMA generates software from rules applied hierarchically by level. Intent rules at the
top; reality rules at the bottom.

## 0. Delivery paradigm

Pair programming: the agent drives (writes, runs), the human navigates (decides, approves, runs the
app). One user story at a time, specified **just in time**. Ambiguity is asked, never invented: an
agent with a bounded context fills silence with over-engineering.

Three paradigms, complementary, not competing:

- **Spec-driven** — the general vision: manifest (intent), technology packs, guidelines, each feature's
  boundaries, and the **foundation**.
- **Vertical slice** — each functionality: a thin cut through every layer the user can exercise.
- **Pair programming** — the interaction: the agent drives, the human navigates.

The **foundation** is one empty skeleton per declared technology plus an empty database. Everything
added after it must be justified by the story in hand; nothing "just in case".

## 1. Two axes

- **Levels** (decision scope): L1 principles · L2 project · L3 technology · L4 instance ·
  L5 inner folder. A lower level refines, never contradicts, a higher one.
- **Areas** (physical home): A1 method (this repo) · A2 index (`akuri-oma-specifications/`) ·
  A3 real code (`.akuri/` inside the project).

## 2. Eleven rules

1. Rules, applied hierarchically by level.
2. A name is a contract.
3. One term, one sense.
4. One topic per file.
5. Technology-native files are never renamed.
6. Document always.
7. Everything in English; bilingual only where explicitly asked.
8. Consistency only by deterministic means.
9. Probabilistic proposes; deterministic guarantees. Every rule declares its gate: structure,
   wiring, tests, or level.
10. Gather only the documents that govern the task; prune the rest.
11. One language between the AI and the programmer.

## 3. Three citizens

- **Rule** — guarantees; never constructs.
- **How-To** — constructs one artifact; never assembles.
- **Orchestrator** — verifies preconditions and assembles; never constructs, never audits.

Flow is one-way and acyclic: `orchestrator → how-to → runs within → rule`.

## 4. One task

1. **Backlog** — ask what you do not know (one question at a time, with a proposed answer,
   only what is expensive to change), then split the base statement into one-line vertical
   stories; no criteria, no technical stories. 2. **Story** — refine ONE: 2–3 acceptance
   criteria as data, a ≤5-step plan, the out-of-scope fence; wait for approval. 3. **Pair** —
   the agent drives: one test → red → minimum → green, then stops; the human navigates and runs
   the app. 4. **Close** — re-execute the gates, record the evidence, merge.

Select only the documents that govern each step (rule 10); prune the rest. Ambiguity is asked,
never filled. The agent never commits; it proposes the message.

## 5. Delegation

| Question | Go to |
|---|---|
| Where does something live? | **A2** `akuri-oma-specifications/` |
| How is a technology used? patterns, tricks, gates? | the **pack** bound in `.akuri/01-tech-stack` |
| How is one item worked end to end? | the **work-layer methodology** (A2): backlog → story → pair, one item per branch |
| What is this project? | `.akuri/` (manifest, tech-stack, instances, corpus, work) |
| Process and design grammars | engines `akuri-pseudocode` and `akuri-adl` |

A1 says **what** and **why**. If a paragraph needs to describe a tool, it does not belong here.

## 6. Load policy

Start with this file. Before building: the A2 pointer plus the pack bound in
`.akuri/01-tech-stack`. Before auditing: that pack's rulesets. Never load a whole pack.

## 7. Agent limits

Build and verify at compile/build level and with the isolated automated test suites; never
start or probe the operator's app. The operator runs the final e2e and approves. One module or
work item at a time. Never commit. A red gate stops the step.
