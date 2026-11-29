---
file: README.md
doc-type: EPIC
level: L3
area: A2
position: 1
title: Gestión de autenticación
summary: Épica de autenticación e identidad — registro, login, recuperación y validación,
  documentados como transversales integrales que orientan construcción y auditoría.
epic: gestion-autenticacion
project: example-app
corpus-root: .akuri/docs
transversals: registro login recuperacion validacion
---

# Épica — Gestión de autenticación (gestion-autenticacion)

Cada transversal es un documento integral que cubre todas las capas: descripción
(user story / caso de uso / UX-UI), reglas, persistencia, backend, frontend-lógica,
frontend-visual (sketch ADL) y experiencias visuales, más la trazabilidad doc↔código.

Esta épica modela la autenticación real de Example-app (lote 412–431, ADR-025/026/027):
teléfono+OTP con alta diferida, Google con vinculación, passkeys en web, JWT RS256
con refresh rotados y almacén seguro nativo.

## Transversales

| Transversal | Archivo |
|---|---|
| Registro | transversal-registro.md |
| Login | transversal-login.md |
| Recuperación de cuenta | transversal-recuperacion.md |
| Validación de la sesión | transversal-validacion.md |

## Cobertura

Toda funcionalidad de esta épica se documenta en exactamente un transversal (el
índice se mantiene en la pestaña `transversals` del frontmatter). Las reglas locales
del proyecto viven en `.akuri/rules/rules.yaml` y se componen sobre las normas base
del pack (N01…N10).