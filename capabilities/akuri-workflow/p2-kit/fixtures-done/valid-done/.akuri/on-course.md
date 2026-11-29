---
epic: demo
id: W-0001
doc-type: STORY
status: done
acceptance:
- id: AC-1
  given: a valid school payload
  when: the operator creates the school
  then: the school is persisted and 201 is returned
- id: AC-2
  given: a duplicate deaCode or rif
  when: the operator creates the school
  then: 409 is returned and no second school is created
tests:
- name: creates a valid school
  ac: AC-1
  level: endpoint
  green:
    cmd: 'true'
    exit: 0
- name: rejects a duplicate school
  ac: AC-2
  level: endpoint
  green:
    cmd: 'true'
    exit: 0
evidence:
  gates:
  - id: build
    cmd: 'true'
    exit: 0
  builder:
    provider: provider-a
  reviewer:
    provider: provider-b
  approval:
    by: jorge
    at: '2026-10-25T12:00:00Z'
    did:
    - ran_app
    - reviewed_diff
  decided:
  - rule: schools.R1
  - 'no-rule: no aplica'
  manual: []
layers:
  persistence:
    artifact: db/migrations/001_schools.sql
    evidence: uniqueness test on deaCode and rif is green
    justified_by: [AC-1]
  backend:
    artifact: src/modules/schools/schools.controller.ts
    evidence: endpoint spec is green
    justified_by: [AC-1]
  frontend:
    artifact: src/app/schools/schools.page.ts
    evidence: component spec is green
    justified_by: [AC-1]
  ux:
    artifact: src/app/schools/schools.page.ts
    evidence: manual checklist covers loading, empty, error and success
    justified_by: [AC-1]
  seed:
    artifact: prisma/seed-demo.ts
    evidence: seed command leaves 3 school rows
    justified_by: [verification]
  tests-unit:
    artifact: src/modules/schools/schools.controller.spec.ts
    evidence: unit suite is green
    justified_by: [verification]
  tests-integral:
    artifact: test-e2e/schools.e2e-spec.ts
    evidence: e2e suite is green
    justified_by: [verification]
  manual:
    artifact: docs/manual-alta.md
    evidence: signed manual run
    justified_by: [verification]
---

# Fixture valid-done
