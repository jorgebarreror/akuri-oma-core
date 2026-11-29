---
epic: demo
id: US-DEMO-07
status: ready
transversal: .akuri/docs/epics/demo/transversal-demo.md
acceptance:
  - id: AC-1
    given: a valid input
    when: the operator submits
    then: the record is persisted

tests:
  - name: persists a record
    ac: AC-1
    level: unit
layers:
  manual:
    artifact: .akuri/work/manual/US-DEMO-07.md
    evidence: navigator signature
    justified_by: [verification]
---

# US-DEMO-07
