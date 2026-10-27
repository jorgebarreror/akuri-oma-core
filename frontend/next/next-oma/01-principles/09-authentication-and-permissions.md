---
file: 09-authentication-and-permissions.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 10
title: PRINCIPLE_AUTHENTICATION_AND_PERMISSIONS
summary: Authentication and permissions in Next.js — middleware guards, a declared access
  contract per page (roles/guard/entitlement) and an explicit permission-denied state.
---

# 09 — Authentication and permissions

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how a page is guarded and how denied access is presented.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=MIDDLEWARE_GUARD.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_ACCESS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: access is declared per page (`roles`, `guard`, `entitlement`) and enforced by
middleware and the server data layer, never only in the client. A denied access renders a
declared `permission_denied` state.

WRITE RULE: every page declares its `access` block in the page-spec. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when each page-spec declares access (page-spec gate).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
