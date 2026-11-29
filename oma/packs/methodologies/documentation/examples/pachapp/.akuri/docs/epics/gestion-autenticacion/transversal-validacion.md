---
file: transversal-validacion.md
doc-type: TRANSVERSAL
level: L3
area: A2
position: 5
title: Validación de la sesión
summary: Validación de la sesión — JWT RS256 con JWKS, revalidación por refresh,
  identidad para el gasto (readiness) y límites de seguridad de la cuenta.
epic: gestion-autenticacion
transversal: validacion
project: example-app
idioma: es
layers: descripcion reglas persistencia backend frontend-logica frontend-visual experiencias-visuales trazabilidad
flows: validacion-jwt revalidacion-sesion readiness-gasto limites-seguridad
routes: /auth/refresh /auth/keys /auth/me /auth/me/health /auth/me/purchase-readiness /admin/account-security/settings
models: RefreshToken SessionFamily User ApiKey AccountSecuritySetting
---

# Transversal — Validación de la sesión (épica gestion-autenticacion)

## SECTION 01-DESCRIPCION

- **user-story:** Como plataforma y como usuario, quiero que cada petición autenticada sea validada con criptografía real y que el usuario solo pueda gastar cuando su identidad está completa, para proteger la cuenta y cumplir la política de gasto.
- **use-case:** UC-AUT-011 (datos antes del gasto) de `docs/casos-uso/autenticacion/`; decisiones en ADR-025 §7 (tokens), ADR-027 (datos antes del gasto) y el catálogo de permisos admin.
- **ux-ui:** no hay pantalla dedicada: la validación es transversal. El usuario percibe sesión renovada (refresh automático), estados de cuenta bloqueada/sesión limitada y el aviso de "listo para gastar" o qué falta (fecha de nacimiento, declaración de adulto, alergias).

## SECTION 02-REGLAS

- **gestion-autenticacion.validacion.R01:** todo endpoint autenticado valida el JWT RS256 contra el JWKS público (`GET /auth/keys`); sin sesión no se consulta el backend.
- **gestion-autenticacion.validacion.R02:** ante 401 el cliente renueva por `/auth/refresh`; reusar un refresh rotado revoca la familia (`RefreshToken` + `SessionFamily`).
- **gestion-autenticacion.validacion.R03:** la política de dominio exige, antes de toda reserva o pago: mayoría de edad (18+), declaración de adulto y alergias respondidas (`/auth/me/purchase-readiness`).
- **gestion-autenticacion.validacion.R04:** los límites de seguridad de cuenta (`AccountSecuritySetting`) son configurables por admin con historial (`/admin/account-security/settings`).
- **gestion-autenticacion.validacion.R05:** los agentes autentican con API keys (`ApiKey`) y sus escrituras quedan auditadas (`AgentMutationAudit`) con el `submittedById` en null para mutaciones de agente.

## SECTION 03-PERSISTENCIA

Entidades reales en `apps/api/prisma/models/identity.prisma` (y `system.prisma` para ajustes):

| Modelo | Tabla | Rol en validación |
|---|---|---|
| `RefreshToken` | `refresh_tokens` | rotación y detección de reuso |
| `SessionFamily` | `session_families` | familia de sesión; reuso de rotado la revoca |
| `User` | `users` | identidad; alergias separadas del perfil (datos de salud) |
| `ApiKey` | `api_keys` | credencial de agentes |
| `AccountSecuritySetting` | `account_security_settings` | límites configurables con historial |

El JWKS se deriva de las llaves RS256 que viajan como Docker secrets en despliegue (no variables de entorno); el refresh se persiste hasheado, nunca en claro.

## SECTION 04-BACKEND

- **Módulo:** contexto `identity`; JWT en `apps/api/src/adapters/driven/auth/jwt-token.service.ts`; guards de scopes en `apps/api/src/common/auth/`.
- **Endpoints:**
  - `POST /auth/refresh` — rotación de tokens.
  - `GET /auth/keys` — JWKS público para validar RS256.
  - `GET /auth/me` — perfil autenticado; `GET /auth/me/document` — documento bajo demanda.
  - `GET /auth/me/health` y `PUT /auth/me/health` — alergias del titular (ADR-027).
  - `GET /auth/me/purchase-readiness` — qué falta para reservar/pagar.
  - `GET /admin/account-security/settings`, `GET …/changes`, `PUT …/:key` — límites con historial (permiso `account_security.manage`).
- **Permisos:** catálogo de scopes por método; `api_keys.manage`, `account_security.manage`, etc.; los agentes usan scopes de tipo `admin:*`.

## SECTION 05-FRONTEND-LOGICA

- **Interceptores:** cliente con refresh automático ante 401 (`apps/web/lib/api.ts`); en Capacitor los tokens viven en el almacén seguro.
- **Guards:** rutas por rol; la sesión limitada niega rutas de gasto por defecto.
- **Estado:** bandera "listo para gastar" derivada de `/auth/me/purchase-readiness`; avisos de alergias/edad en la hoja de reserva.

## SECTION 06-FRONTEND-VISUAL

- **sketch:** sketches/validacion.adl

No hay pantalla de "validación" propiamente; el sketch cubre el patrón de sesión renovada (spinner/redirect) y el aviso de readiness en las rutas de gasto.

## SECTION 07-EXPERIENCIAS-VISUALES

- Estados: sesión válida (continúa), 401 → refresh silencioso, refresh fallido → login por rol, cuenta desactivada (403), sesión limitada (rutas de gasto bloqueadas), readiness incompleto (aviso con qué falta).
- Responsive: el patrón se aplica en móvil (Capacitor) y desktop; sin artefactos de diseño adicionales.

## SECTION 08-TRAZABILIDAD

Top-down:

| F | Persistencia | Backend | Endpoints | Frontend |
|---|---|---|---|---|
| validación-jwt | `RefreshToken`, `SessionFamily` | jwt-token service + guards | `GET /auth/keys`, `/auth/refresh` | `lib/api.ts` |
| revalidación-sesión | `RefreshToken`, `SessionFamily` | jwt-token service | `/auth/refresh` | refresh automático |
| readiness-gasto | `User` | identity use-cases | `/auth/me/purchase-readiness`, `/auth/me/health` | aviso en rutas de gasto |
| límites-seguridad | `AccountSecuritySetting` | admin use-cases | `/admin/account-security/settings` | panel `/admin/config` |

Bottom-up: cada elemento anterior pertenece únicamente a este transversal de validación; no se comparte con registro, login o recuperación.