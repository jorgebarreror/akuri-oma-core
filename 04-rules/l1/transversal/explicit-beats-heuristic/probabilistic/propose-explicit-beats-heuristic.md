# Propose — Explicit declaration beats context/heuristics (L1 transversal)

> File: 04-rules/l1/transversal/explicit-beats-heuristic/probabilistic/propose-explicit-beats-heuristic.md
> Produced by: `how-to-write-a-rule.template.md` (probabilistic proposer companion)

## What this rule wants

A semantic classification that a deterministic gate enforces MUST be written
explicitly onto the artifact — never derived by the gate from context, naming,
or structure. Heuristics are the PROPOSER's tool, not the AUTHORITY.

## How to propose (fill the declaration)

1. **Classify each artifact** using whatever evidence is available (naming,
   relations, structure, comments). This is a PROPOSAL, always.
2. **Write the marker into the artifact**, e.g. for Data Connect:
```gql
   # @akuri-class: detalle
   type InvoiceItem @table(name: "invoice_items") { ... }
   ```
3. **Run the deterministic gate** (`check-explicit-beats-heuristic.py`). The
   proposal only counts once the artifact carries the marker and the gate passes.

## Known heuristics (proposal-only)

| Evidence | Proposal |
|----------|----------|
| entity name ends in Log/History/Stat/Metric/Audit/Event/Version/… | `secundaria` (likely auxiliary) |
| entity has a typed parent reference to another @table | `detalle` |
| entity is referenced as parent by >=1 @table | `maestro` (or `maestro-detalle` if it also has a parent) |
| entity has neither parents nor children, business-shaped | `principal` |

These NEVER authorize: a human reviews and writes the marker, then the gate
decides. Absent marker => gate FAILs (the artifact is reported undeclared, not
silently classified).

## The three normative lines (copy into the rule artifact)

- Classification enforced by a gate MUST be declared ON the artifact. — MUST
- Gates MUST NOT use inference as the source of truth for a classification. — MUST NOT
- Missing declaration => gate FAILs and reports the artifact as undeclared. — MUST
- Proposers MAY use heuristics to fill the declaration, but the marker must be
  written and gated before it counts. — MAY