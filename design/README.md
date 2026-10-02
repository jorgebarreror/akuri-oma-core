---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_DESIGN
summary: The Akuri-OMA Design pack — deterministic design-quality detection plus a
  design→ADL bridge, consumed by any harness via MCP. It never owns the design
  language nor vendors a third-party engine.
---

# Akuri-OMA Design

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the design pack gives builders a deterministic design-quality gate and a
bridge that turns creative candidates into Akuri design elements (ADL + tokens). Its
authority is the project's design system; it consumes the Impeccable engine only as an
optional auxiliary tool.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=design (renderer-agnostic; applies to Angular, HTML, and any UI stack).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=STANDALONE_PACK (rules + tools + MCP, like a technology pack).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DETERMINISTIC_DETECTOR; DESIGN_PATTERN=DESIGN_TO_ADL.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the pack CONSUMES (never owns): the design language is `akuri-adl`, the
design system is the project's DS, the calibration engine is `akuri-pseudocode`. The
Impeccable engine is referenced by environment (`IMPECCABLE_CLI`) and pinged as an
optional passthrough inside the detector; it is never vendored or edited.

| Piece | Path | Role |
|---|---|---|
| Detector (gate) | `rules/design/design-quality/deterministic/check-design-quality.py` | own rules + optional Impeccable passthrough |
| Bridge | `tools/design-to-adl.py` | creative candidate → ADL sketch + data + token deltas |
| MCP | `mcp/server.py` | `design_info · design_rules · design_rulesets · design_select · design_detect · design_to_adl` |
| Rule | `rules/design/design-quality/design-quality.md` | the invariant + gate |
| Ruleset | `rulesets/design-quality.ruleset.md` | selects the gate |

## How to use it

WRITE INFO: audit a path deterministically:
`python3 rules/design/design-quality/deterministic/check-design-quality.py --path <path>`.
Turn a creative candidate into a design element:
`python3 tools/design-to-adl.py --candidate candidate.json --out page.adl --data page.data.yaml`.
Then validate with `akuri-adl` (`adl check`) and build with the page constructor.

## Verified by

WRITE INFO: the fixtures under `tests/fixtures/design/` (`should-flag.html` fails,
`should-pass.html` passes) and the ADL norms on the emitted sketch.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
