---
file: propose-api-sdk-only-contact.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_API_SDK_ONLY_CONTACT
summary: Propose a rule:the akuri-front surfaces talk to akuri-back EXCLUSIVELY through the generated api-sdk
category: probabilistic
scope: the probabilistic specification
---

# Proposer — api-sdk-only-contact

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule:the akuri-front surfaces talk to akuri-back EXCLUSIVELY through the generated api-sdk

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: Propose a rule:the akuri-front surfaces talk to akuri-back EXCLUSIVELY through the generated api-sdk
(`src/shared/api-sdk`):
- Pages, components, showcase AND core singletons MUST import the api-sdk to reach akuri-back;
  they MUST NOT instantiate raw `HttpClient` for backend calls NOR hardcode backend URLs..
- NO mock/sample data in functional pages (`src/modules/`); the only static-data surface is
  `shared/design/showcase/`..
- The api-sdk is the ONLY module that knows the backend base URL (via orval.config.ts and the
  generated client;; it never leaks URLs to pages..
- The generated client MUST NOT be hand-edited (regenerate on contract change;; canonical-files whitelist..
- A new backend operation MUST first appear in the OpenAPI contract and be regenerated before
  a page can use it..

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(api-sdk-only-contact/HttpClient/mock/OpenAPI), its gate (connection-checker,audit),and NO
placeholders.. Gate: `deterministic/check-api-sdk-only-contact.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
