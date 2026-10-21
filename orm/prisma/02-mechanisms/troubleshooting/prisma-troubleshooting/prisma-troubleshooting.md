---
file: prisma-troubleshooting.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: PRISMA_TROUBLESHOOTING
summary: Symptom-cause-remedy runbook for the common Prisma ORM failures (transaction
  pooling and prepared statements, connection timeouts, schema drift, query response
  size, edge runtime and joins), keyed by Prisma error codes and mapped to detectors.
---

# HOW-TO — Prisma troubleshooting

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: to diagnose and resolve the common Prisma ORM failures by symptom and
error code, mapping each to its cause, its remedy, and the deterministic detector that
catches the misconfiguration before runtime.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - USE_MODE=INFORM
    - READ the failure mode matching the observed symptom or error code
  - USE_MODE=CONSTRUCT
    - RUN the detector named for the failure mode against the repository
  - USE_MODE=AUDIT
    - INVOKE the detector with --action=audit and read its REPORT
  - USE_MODE=FIX
    - APPLY the remedy, then re-run the detector with --action=audit

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma. The pooler endpoint, RLS and extensions belong to the
database-product pack (postgres, supabase, neon, mysql, mariadb) and compose here by
reference.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SYMPTOM_CAUSE_REMEDY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DIAGNOSTIC_RUNBOOK; DESIGN_PATTERN=DETECTOR_PER_FAILURE_MODE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-PREPARED-STATEMENTS

WRITE INFO: symptom = prepared statement does not exist, for example prepared
statement s2 does not exist.
WRITE INFO: cause = a transaction pooler (PgBouncer, e.g. port 6543) does not support
prepared statements.
WRITE INFO: remedy = add pgbouncer=true to the connection string and declare a
directUrl so migrations bypass the pooler.
WRITE INFO: detector = pgbouncer-transaction-pooler.

### SECTION 02-CONNECTION-TIMEOUTS

WRITE INFO: symptom = Prisma P6004 or P6008, cannot reach database server, or
connection timeouts.
WRITE INFO: cause = heavy database load, firewall or VPC blockages, or exhausted
connection limits.
WRITE INFO: remedy = raise connect_timeout, size the pool, or route through a
connection pooler.
WRITE INFO: detector = pgbouncer-transaction-pooler; the pool size belongs to the
product pack.

### SECTION 03-SCHEMA-DRIFT

WRITE INFO: symptom = schema drift or migration conflicts, Prisma P3005 (database
schema is not empty) or P3009 (failed migrations found).
WRITE INFO: cause = manual changes applied with db push, or switching branches without
syncing the migration history.
WRITE INFO: remedy = reconcile the history (migrate resolve) then migrate deploy; never
use db push in a deploy; recreate a rebuildable database with migrate reset.
WRITE INFO: detector = migrations-exist; the reconcile procedure is the product pack
deployment how-to.

### SECTION 04-QUERY-RESPONSE-SIZE

WRITE INFO: symptom = Prisma P6009, query response size exceeded.
WRITE INFO: cause = over-fetching large datasets, or storing heavy files in the
database.
WRITE INFO: remedy = apply select, page with take and skip, or move large binaries to
external blob storage.
WRITE INFO: detector = bounded-queries.

### SECTION 05-EDGE-RUNTIME-AND-JOINS

WRITE INFO: symptom = edge runtime incompatibility, or joins that fetch and merge
tables instead of running a native SQL join.
WRITE INFO: cause = the Rust query engine binary is large and not edge-native in every
environment, and some joins are resolved in the client.
WRITE INFO: remedy = use queryRaw as an escape hatch, adopt driver adapters or
Accelerate, or move the edge path to a lighter data layer.
WRITE INFO: detector = bounded-queries for the over-fetch side; the edge engine has no
static detector and is a REVIEW item.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the runbook closes when every failure mode names its cause, its remedy and
its detector, and the named detectors resolve to gates in the pack barrel.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
