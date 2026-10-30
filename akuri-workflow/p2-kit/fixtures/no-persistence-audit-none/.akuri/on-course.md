---
doc-type: STORY
status: ready
open_questions: []
type: build
feature: gestion-autenticacion
functionality: registro
transversal: plan/epics/gestion-autenticacion/transversal-registro.md
advances:
- 03-PERSISTENCIA
- 04-BACKEND
value_test:
  who: visitante sin cuenta
  can: empezar a usar la app
  before: no podía registrarse
acceptance:
- id: AC-1
  given: el visitante no tiene cuenta
  when: completa el formulario de registro
  then: se crea la cuenta y accede al inicio
- id: AC-2
  given: el visitante ya tiene una cuenta
  when: intenta registrarse de nuevo
  then: el sistema muestra un error de duplicado
tests:
- name: registro exitoso
  ac: AC-1
  level: endpoint
- name: registro duplicado
  ac: AC-2
  level: endpoint
manual_verification: []
out_of_scope:
- login
- recuperación
plan:
- definir modelo de usuario
- crear endpoint de registro
- validar duplicados
- documentar respuesta
scope:
  paths:
  - apps/api/src/modules/auth
budget:
  max_files: 3
  max_changed_lines: 50
  max_attempts: 2
dual_state:
  record_status: mandatory
  workflow_status: none
audit_fields: none
layers:
  persistence:
    status: na
    reason: sin persistencia en este fixture
---

# Historia W-0007

Registro de visitantes.
