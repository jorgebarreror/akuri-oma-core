---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: TECH_CLOUDFLARE
summary: How we deploy on Cloudflare — Workers (static-asset frontends), Workers
  Containers (backend) and R2 object storage, with dev/prod environment isolation.
  Technology-scoped; never mixed with another deployment technology.
---

# 02 Technologies / Cloudflare


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: how we deploy and serve on Cloudflare: frontends as Workers with static
assets, the backend as a Workers Container, and file storage on R2. Technology-scoped;
never mixed with another deployment platform.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=cloudflare.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=WORKERS_FIRST (frontends as static-asset Workers; backend as a Workers Container).


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES; DESIGN_PATTERN=ENV_ISOLATION; DESIGN_PATTERN=URLS_OVER_CONTENT.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.


## CHAPTER 3: STEPS


### SECTION 01-SPECS

WRITE INFO: the pack `cloudflare` standardizes:
  - `rules/deploy/` — worker-static-assets, two-environments
  - `rules/storage/` — r2-driver


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: each rule declares its deterministic gate; verification is never assumed.


### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
