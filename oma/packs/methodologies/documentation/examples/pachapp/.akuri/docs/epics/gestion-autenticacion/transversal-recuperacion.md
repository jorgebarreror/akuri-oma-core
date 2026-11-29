---
file: transversal-recuperacion.md
doc-type: TRANSVERSAL
level: L3
area: A2
position: 4
title: Recuperación de cuenta
summary: Recuperación de cuenta por niveles (ADR-026) — correo verificado, teléfono y
  sesión limitada con acceso inmediato, cambio de teléfono a las 24h con alertas.
epic: gestion-autenticacion
transversal: recuperacion
project: example-app
idioma: es
layers: descripcion reglas persistencia backend frontend-logica frontend-visual experiencias-visuales trazabilidad
flows: recuperacion-correo recuperacion-telefono sesion-limitada cambio-telefono
routes: /auth/recovery/options /auth/recovery/start /auth/recovery/resend /auth/recovery/verify-email /auth/recovery/new-phone/send-otp /auth/recovery/new-phone/verify /auth/recovery/cancel-link /auth/email/change
models: AccountRecoveryRequest AccountRecoveryCancelToken SessionFamily User EmailChangeRequest
---

# Transversal — Recuperación de cuenta (épica gestion-autenticacion)

## SECTION 01-DESCRIPCION

- **user-story:** Como usuario que perdió el acceso a mi cuenta, quiero recuperarla con el correo verificado o con mi teléfono, y poder operar de forma limitada de inmediato, para no quedarme fuera aunque la verificación completa tarde.
- **use-case:** UC-AUT-005 (recuperar cuenta) y UC-AUT-006 (cambiar correo) de `docs/casos-uso/autenticacion/`; decisión en ADR-026 (recuperación por niveles con acceso limitado inmediato).
- **ux-ui:** flujo de recuperación con sesión limitada (denegación por defecto), cambio de teléfono a las 24 horas con alertas y kill-switch; revisión del cambio de correo desde el enlace enviado al correo anterior.

## SECTION 02-REGLAS

- **gestion-autenticacion.recuperacion.R01:** sin espera cuando la verificación se logra con Google, passkey o teléfono; con correo verificado se entra con sesión limitada.
- **gestion-autenticacion.recuperacion.R02:** la sesión limitada niega por defecto: sin gasto, sin cancelaciones; el cambio de teléfono espera 24h con alertas y kill-switch.
- **gestion-autenticacion.recuperacion.R03:** el correo nuevo del cambio se verifica por código; el enlace al correo anterior permite revisar, revertir o mantener el cambio (`/auth/email/change/review/*`).
- **gestion-autenticacion.recuperacion.R04:** el cambio de teléfono exige reautenticación `factor_change/complete_phone`; las cancelaciones del flujo expiran los tickets de recuperación.
- **gestion-autenticacion.recuperacion.R05:** KYC y soporte quedan detrás de variables de entorno (pendiente el proveedor KYC real).

## SECTION 03-PERSISTENCIA

Entidades reales en `apps/api/prisma/models/identity.prisma`:

| Modelo | Tabla | Rol en recuperación |
|---|---|---|
| `AccountRecoveryRequest` | `account_recovery_requests` | estado del flujo de recuperación por niveles |
| `AccountRecoveryCancelToken` | `account_recovery_cancel_tokens` | token de cancelación de la recuperación |
| `SessionFamily` | `session_families` | la sesión limitada comparte familia pero con permisos restringidos |
| `EmailChangeRequest` | `email_change_requests` | solicitud de cambio de correo verificada |
| `User` | `users` | identidad recuperada |

La sesión limitada se modela en el mismo grafo de familias; su gate de permisos es por defecto denegador (ADR-026). El PowerSync no emite credenciales para sesión limitada (gate abierto, ADR-014).

## SECTION 04-BACKEND

- **Módulo:** contexto `identity`; controller dedicado `apps/api/src/adapters/driving/rest/account-recovery.controller.ts` (prefijo `auth/recovery`).
- **Endpoints:**
  - `POST /auth/recovery/options` y `POST /auth/recovery/start` — qué vías tiene el usuario y arranque del flujo.
  - `POST /auth/recovery/resend` y `POST /auth/recovery/verify-email` — reenvío y verificación por correo.
  - `POST /auth/recovery/new-phone/send-otp` y `POST /auth/recovery/new-phone/verify` — cambio de teléfono con espera de 24h.
  - `POST /auth/recovery/cancel-link` — cancelación del flujo.
  - `POST /auth/email/change` y `POST /auth/email/change/confirm` — cambio de correo (código al nuevo tras reautenticación `change_email`).
- **Permisos:** recuperación pública con límites anti-abuso; operaciones de cambio exigen reautenticación por factor.

## SECTION 05-FRONTEND-LOGICA

- **Rutas:** `apps/web/app/[locale]/(auth)/` recuperación y revisión del cambio de correo (`/auth/email/change/review/*`).
- **Estado:** sesión limitada con bandera de permisos reducidos; contador de 24h para el cambio de teléfono; revisión del cambio de correo con preview idempotente.
- **Guard:** el GuestGuard y los guards de ruta respetan la sesión limitada (denegación por defecto en rutas de gasto).

## SECTION 06-FRONTEND-VISUAL

- **sketch:** sketches/recuperacion.adl

Componentes: formulario de recuperación, estados de verificación por correo/teléfono, aviso de sesión limitada y de espera de 24h, revisión de cambio de correo; ambos idiomas `/es` `/en`.

## SECTION 07-EXPERIENCIAS-VISUALES

- Flujo feliz: olvidé acceso → opciones → verificación (correo/teléfono) → sesión limitada → operar → cambio de teléfono a las 24h.
- Estados: correo sin verificar, teléfono en espera, enlace de cancelación, kill-switch activado, revisión del cambio de correo desde el correo anterior.
- Responsive: móvil y desktop; feedback local con foco y teclado.

## SECTION 08-TRAZABILIDAD

Top-down:

| F | Persistencia | Backend | Endpoints | Frontend |
|---|---|---|---|---|
| recuperación-correo | `AccountRecoveryRequest` | account-recovery controller | `/auth/recovery/start`, `…/resend`, `…/verify-email` | `(auth)/recovery` |
| recuperación-teléfono | `AccountRecoveryRequest` | account-recovery controller | `/auth/recovery/new-phone/*` | `(auth)/recovery` |
| sesión-limitada | `SessionFamily`, `User` | identity guards | (ruta de gasto denegada) | `lib/auth-guard.tsx` |
| cambio-teléfono/correo | `EmailChangeRequest`, `AccountRecoveryCancelToken` | identity use-cases | `/auth/email/change/*`, `/auth/recovery/cancel-link` | revisión `/auth/email/change/review/*` |

Bottom-up: cada elemento anterior pertenece únicamente a este transversal de recuperación; no se comparte con registro, login o validación.