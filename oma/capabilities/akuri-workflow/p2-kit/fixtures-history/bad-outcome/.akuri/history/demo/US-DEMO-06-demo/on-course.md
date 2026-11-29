---
epic: demo
id: US-DEMO-06
status: ready
transversal: .akuri/docs/epics/demo/transversal-demo.md
acceptance:
  - id: AC-1
    given: a valid input
    when: the operator submits
    then: the record is persisted
  - id: AC-2
    given: a signed task
    when: the navigator runs it
    then: the label is visible
tests:
  - name: persists a record
    ac: AC-1
    level: unit
manual_verification:
  - ac: AC-2
    protocol: .akuri/work/manual/US-DEMO-06.md
layers:
  manual:
    artifact: .akuri/work/manual/US-DEMO-06.md
    evidence: navigator signature
    justified_by: [verification]
---

# US-DEMO-06
