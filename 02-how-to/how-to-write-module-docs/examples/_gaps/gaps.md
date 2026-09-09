# Gap Examples — Module Documentation (L4)

> These examples demonstrate what the deterministic checker REJECTS.
> Each gap shows the violation and the fix.

---

## Gap 1 — Missing 01-purpose.md Sections

**Violation:** File exists but lacks required sections.

```markdown
# Module Purpose — Business/Commercial

## Problem
Advertisers need campaigns.

## User
Companies.
```

**Checker output:**
```
FAIL: 01-purpose: missing Value Proposition
FAIL: 01-purpose: missing Success Metrics
FAIL: 01-purpose: missing Success Metrics table
```

**Fix:** Add all four required sections with Success Metrics table.

---

## Gap 2 — Missing Capabilities Table in 03-capabilities.md

**Violation:** File has narrative but no structured capabilities table.

```markdown
# Module Capabilities — Business/Commercial

This module manages campaigns and products.

It can create campaigns and sync from Stripe.
```

**Checker output:**
```
FAIL: 03-capabilities: missing Capabilities table with required columns
FAIL: 03-capabilities: no capability rows (C1, C2, ...) found
```

**Fix:** Add table with columns `ID | Capability | Input Contract | Output Contract | Business Rules | Vertical Ref` and at least one `C1` row.

---

## Gap 3 — Capability in 03-capabilities but Missing from README Construction Record

**Violation:** 03-capabilities declares C1, C2, C3 but README only has C1, C2.

**03-capabilities.md:**
```markdown
| C1 | Sync catalog | ... | ... | ... | F1 |
| C2 | Create campaign | ... | ... | ... | F2 |
| C3 | Update campaign | ... | ... | ... | F2 |
```

**README.md:**
```markdown
| Capability | Status | ... |
|------------|--------|-----|
| C1 | Done | ... |
| C2 | Done | ... |
```

**Checker output:**
```
FAIL: README: capability C3 missing from Construction Record
```

**Fix:** Add row for C3 in README Construction Record (even if status=Deferred).

---

## Gap 4 — Port Symbol in 02-strategies Not Found in Code

**Violation:** 02-strategies declares `INVENTORY_PORT` but no port file exists.

**02-strategies.md:**
```markdown
| Port Symbol | Direction | Consumer | Description |
|-------------|-----------|----------|-------------|
| `COMMERCIAL_REPOSITORY` | outbound | this module | ... |
| `INVENTORY_PORT` | inbound | this module | Check stock levels |
```

**Codebase:** No `inventory.port.ts` or `inventory.repository.port.ts` in `domain/ports/`.

**Checker output:**
```
FAIL: Port symbol `INVENTORY_PORT` declared in 02-strategies but no port file found
```

**Fix:** Either create the port file, or remove the port from 02-strategies if it's not actually used.

---

## Gap 5 — Missing Lifecycle Policies Table

**Violation:** 02-strategies has Lifecycle Policies section but no table.

```markdown
## Lifecycle Policies

Products follow standard RecordStatus flow. Campaigns have workflow status.
```

**Checker output:**
```
FAIL: 02-strategies: missing Lifecycle Policies table
```

**Fix:** Add table with columns `Entity | RecordStatus Flow | Soft-Delete | Archive | Purge Rules`.

---

## Gap 6 — Missing Port Contracts Table

**Violation:** 02-strategies has Port Contracts section but no table.

```markdown
## Port Contracts

We use COMMERCIAL_REPOSITORY for persistence.
```

**Checker output:**
```
FAIL: 02-strategies: missing Port Contracts table
```

**Fix:** Add table with columns `Port Symbol | Direction | Consumer | Description`.

---

## Gap 7 — Root README Missing Construction Record

**Violation:** README.md exists but no Construction Record section.

```markdown
# Business/Commercial

This module handles advertising campaigns.
```

**Checker output:**
```
FAIL: README: missing Construction Record
FAIL: README: missing Construction Record table with required columns
```

**Fix:** Add `## Construction Record` section with the required table.

---

## Gap 8 — Empty Module Directory (No docs/info)

**Violation:** Module exists but no documentation at all.

**Checker output:**
```
FAIL: MISSING: .../docs/info/01-purpose.md
FAIL: MISSING: .../docs/info/02-strategies.md
FAIL: MISSING: .../docs/info/03-capabilities.md
FAIL: MISSING: .../README.md
```

**Fix:** Run `python3 check.py --module-dir <path> --action scaffold` then fill templates.

---

## Gap 9 — Success Metrics Without Table

**Violation:** 01-purpose has Success Metrics section but no table.

```markdown
## Success Metrics

We want fast campaigns and reliable sync.
```

**Checker output:**
```
FAIL: 01-purpose: missing Success Metrics table
```

**Fix:** Add markdown table with columns `Metric | Target | Measurement`.

---

## Gap 10 — Non-Goals Missing from 02-strategies

**Violation:** 02-strategies lacks Non-Goals section.

```markdown
## Cross-Module Walls

We delegate pricing to price-intelligence.
```

**Checker output:**
```
FAIL: 02-strategies: missing Non-Goals
```

**Fix:** Add `## Non-Goals` section with explicit out-of-scope items.

---

## How to Run Checks Locally

```bash
# Scaffold templates
python3 <A1>/02-how-to/how-to-write-module-docs/deterministic/check.py \
  --module-dir /path/to/src/modules/business/commercial \
  --action scaffold

# Verify (run after filling templates)
python3 <A1>/02-how-to/how-to-write-module-docs/deterministic/check.py \
  --module-dir /path/to/src/modules/business/commercial \
  --action verify
```

Exit code 0 = PASS, 1 = FAIL (prints details to stderr).