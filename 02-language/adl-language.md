---
file: adl-language.md
doc-type: LANGFORM
level: A1
area: adl-engine
position: 2
title: ADL_LANGUAGE
summary: ADL — the Akuri Design Language, the design twin of the akuri-oma
  pseudocode language. Its line form, block families, directives, canonical
  example and hard norms. Read it before writing or reviewing a sketch.
---

# ADL — AKURI DESIGN LANGUAGE

ADL is the design language, twin of the akuri-oma pseudocode language. It
segments a page linguistically and semantically so every block can be authored,
reviewed and converted in isolation. This repository owns it: the grammar and
the vocabulary (`vocab.base.yaml`) are normative here and nowhere else.

## Line form

```text
BLOCK <name> | key=value | key=value …
END
```

Blocks open with a block word and close with `END` (pseudocode-language style).
No significant indentation. Attributes come after `|`, as `key=value`. Comments
use `#` (whole line or trailing).

## Canonical example

```text
PAGE index
  USES | layout=landing
  THEME | ds=akuri | mode=light
  DATA | source=data/index.data.yaml
  AREA body
    SECTION hero
      CONTENT headline | bind=data.hero.title | tag=h1
      COMPONENT cta | use=button-primary | bind=data.hero.cta
    END
  END
END
```

## CHAPTER 1: REFERENCE

### SECTION 01-FAMILIES

WRITE RULE: family A — BLOCKS (structure). One root block per file: `LAYOUT` or
`PAGE`; the rest nest: `AREA · CONTAINER · SECTION · SUBSECTION`.

WRITE RULE: family B — LEAVES: `CONTENT · COMPONENT` (carry `bind=` or `use=`).

WRITE RULE: family C — DIRECTIVES: `USES · THEME · DATA · REPEAT · STATE · IF ·
ELSE · WRITE`.

WRITE RULE: family D — FLOW: `END`.

### SECTION 02-BLOCKS

WRITE INFO: each block, where it lives and its purpose:

| Block | Lives in | Purpose |
|---|---|---|
| `LAYOUT <name>` | root | shell: `display ▸ page ▸ area` |
| `PAGE <name>` | root | fills a layout (`USES`) |
| `AREA <name>` | layout/page/area/container/section | role: header·aside·body·footer·nav·main |
| `CONTAINER <kind>` | area/container/section | grouper: row·stack·grid… |
| `SECTION <name>` | area/container/section | content block |
| `SUBSECTION <name>` | section/subsection | subdivision |
| `CONTENT <name>` | section/subsection | leaf with `bind=` |
| `COMPONENT <name>` | section/subsection | reusable with `use=` |

### SECTION 03-DIRECTIVES

WRITE RULE: `USES | layout=<name>` — the page uses a layout (required on `PAGE`).

WRITE RULE: `THEME | ds=<id> [| mode=light|dark] [| complement=<id>]`.

WRITE RULE: `DATA | schema=<file> | source=<file>`.

WRITE RULE: `REPEAT <var> | over=<dataPath> | as=<itemVar>` — iterate a list;
inside, binds use `<itemVar>.<field>` (without the `data.` prefix).

WRITE RULE: `STATE | name=loading|empty|error|ok`.

WRITE RULE: `IF <cond>` / `ELSE` — the pseudocode engine dialect.

## CHAPTER 2: HARD NORMS (N01…N11)

### SECTION 01-THE-ELEVEN-NORMS

WRITE RULE: a sketch is valid only when it satisfies every norm; the checker
(`adl check`) decides, never the author.

| # | Norm |
|---|---|
| **N01** | A file declares exactly one `LAYOUT` or one `PAGE` (never both). |
| **N02** | A `PAGE` declares `USES | layout=<name>`. |
| **N03** | `CONTENT`/`COMPONENT` live only inside `SECTION`/`SUBSECTION`. |
| **N04** | `SUBSECTION` only inside `SECTION`/`SUBSECTION`. |
| **N05** | `SECTION` only inside `AREA`/`CONTAINER`/`SECTION`. |
| **N06** | Nothing hardcoded: `text`, `color`, `hex`, `style`, `class`, `font` and literal `#hex` / `NNpx` are forbidden. |
| **N07** | Every `CONTENT`/`COMPONENT` carries `bind=` or `use=`. |
| **N08** | `THEME` requires `ds=<id>`. |
| **N09** | `DATA` requires `schema=` or `source=`. |
| **N10** | `AREA` uses canonical names: `header · aside · body · footer · nav · main`. |
| **N11** | Every `bind=data.<path>` resolves in the data layer. |

### SECTION 02-INVARIANTS

WRITE INFO: invariants no gate can fully automate:

- Design **outside → inside**; never a child without its parent.
- **Two layers**: layout and page. A page never reimplements the shell.
- **Inheritance**: the DS defines fundamentals; the complement extends.
- **One node, one unit of work**: every `SECTION` is addressable via its `as=`.

## CHAPTER 3: EVALUATION

INVOKE --tool=check --path=02-language/adl-language.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

WRITE INFO: the language reference closes only when the checker validates the
sketches of this repository.
