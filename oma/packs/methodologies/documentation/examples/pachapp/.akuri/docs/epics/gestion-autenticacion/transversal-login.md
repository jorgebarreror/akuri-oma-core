---
file: transversal-login.md
doc-type: TRANSVERSAL
level: L3
area: A2
position: 3
title: Login
summary: Inicio de sesión — teléfono+OTP, Google con vinculación y passkeys web;
  ciclo de tokens JWT RS256 con refresh rotados en familias de sesión.
epic: gestion-autenticacion
transversal: login
project: example-app
idioma: es
layers: descripcion reglas persistencia backend frontend-logica frontend-visual experiencias-visuales trazabilidad
flows: login-telefono login-google login-passkey ciclo-sesion
routes: /auth/phone/send-otp /auth/phone/verify-otp /auth/google /auth/link/google /auth/passkeys/login/options /auth/passkeys/login/verify /auth/refresh /auth/logout
models: User RefreshToken SessionFamily PasskeyCredential OtpAdmissionRequest
---

# Transversal — Login (épica gestion-autenticacion)

## SECTION 01-DESCRIPCION

- **user-story:** Como usuario con cuenta, quiero iniciar sesión con mi teléfono, con Google o con una passkey, y mantener mi sesión renovada, para usar la app sin repetir mis credenciales.
- **use-case:** UC-AUT-001 (login phone OTP), UC-AUT-003 (login Google), UC-AUT-007 (login passkey) y UC-AUT-010 (acceso rápido) de `docs/casos-uso/autenticacion/`.
- **ux-ui:** pantallas de login con envío OTP, estados de OTP agotado/incorrecto, vinculación con Google y passkey opcional en registro; el redirect post-login es POR ROL (admin → `/admin`, merchant → `/merchant`, tourist → `/`).

## SECTION 02-REGLAS

- **gestion-autenticacion.login.R01:** en login, un número sin cuenta con código correcto responde `{ registrationRequired, phoneSignup }` sin tokens (ticket de 15 min).
- **gestion-autenticacion.login.R02:** el OTP admite 3 emisiones y 5 verificaciones por minuto por teléfono; el limitador cuenta códigos incorrectos (10/dispositivo, 60/IP por hora).
- **gestion-autenticacion.login.R03:** los access tokens son JWT RS256 de vida corta; los refresh tokens se persisten hasheados, se rotan en familias de sesión y reusar uno rotado revoca la familia completa.
- **gestion-autenticacion.login.R04:** Google en login verifica ID tokens web válidos; una cuenta con correo ocupado responde 409 `EMAIL_ACCOUNT_EXISTS` sin datos.
- **gestion-autenticacion.login.R05:** passkeys (WebAuthn) con credenciales discoverable solo web; la biometría nativa requiere prueba en dispositivo real (pendiente).
- mechanism: rules/login.pseudo

## SECTION 03-PERSISTENCIA

Entidades reales en `apps/api/prisma/models/identity.prisma`:

| Modelo | Tabla | Rol en login |
|---|---|---|
| `User` | `users` | identidad autenticada |
| `RefreshToken` | `refresh_tokens` | refresh persistido hasheado, rotado por familia |
| `SessionFamily` | `session_families` | familia de sesión; reuso de rotado la revoca |
| `PasskeyCredential` | `passkey_credentials` | credenciales WebAuthn discoverable |
| `OtpAdmissionRequest` | `otp_admission_requests` | admisión OTP con cuotas |

Tokens: access JWT RS256 (JWKS en `GET /auth/keys`); en web `localStorage`; en Capacitor almacén seguro (Keychain/Keystore) excluido de backups.

## SECTION 04-BACKEND

- **Módulo:** contexto `identity` (hexagonal); JWT en `apps/api/src/adapters/driven/auth/jwt-token.service.ts`; passkeys en `passkeys.controller.ts` + `simplewebauthn-passkey.service.ts`.
- **Endpoints:**
  - `POST /auth/phone/send-otp` y `POST /auth/phone/verify-otp` — login por teléfono.
  - `POST /auth/google` — login/registro Google; `POST /auth/link/google` — vincular Google a la sesión con reautenticación `factor_change/link_google`.
  - `POST /auth/passkeys/login/options` y `POST /auth/passkeys/login/verify` — login passkey (usernameless).
  - `POST /auth/refresh` — rotar access/refresh; `POST /auth/logout` — revocar refresh.
- **Permisos:** login público con límites; reautenticación por factores (`/auth/reauthentication/factors`, `/auth/factor-change/*`).

## SECTION 05-FRONTEND-LOGICA

- **Rutas:** `apps/web/app/[locale]/(auth)/` (login, verify-otp); `GuestGuard` redirige por rol.
- **Estado:** manejo del OTP (envío, verificación, agotado), flujo Google Identity Services (`NEXT_PUBLIC_GOOGLE_CLIENT_ID_WEB`), y servicio de passkeys en `apps/web/lib/passkey-service.ts`.
- **Sesión:** cliente con refresh automático ante 401 (`lib/api.ts`); en Capacitor los dos tokens van al almacén seguro.
- **Errores:** 403/429 crudos de passkey pendientes de traducir en web (deuda documentada).

## SECTION 06-FRONTEND-VISUAL

- **sketch:** sketches/login.adl

Componentes: `FormField`, `Input`, `Button`, selector de método, pantalla OTP (estados ok/incorrecto/agotado), botón de Google y passkey opcional; ambos idiomas `/es` `/en`.

## SECTION 07-EXPERIENCIAS-VISUALES

- Flujo feliz: elegir método → OTP → home por rol (o Google/passkey directo).
- Estados visuales: OTP incorrecto, OTP agotado, vincular Google (desde registro), sesión expirada → refresh → redirect.
- Responsive: desktop y móvil (`docs/diseno/acceso-web/desktop/login-*.jpg`, `movil/login-*.png`).

## SECTION 08-TRAZABILIDAD

Top-down:

| F | Persistencia | Backend | Endpoints | Frontend |
|---|---|---|---|---|
| login-teléfono | `User`, `OtpAdmissionRequest` | identity use-cases | `/auth/phone/send-otp`, `…/verify-otp` | `(auth)/login`, `verify-otp` |
| login-google | `User` | identity use-cases | `/auth/google`, `/auth/link/google` | `(auth)/login` |
| login-passkey | `PasskeyCredential` | passkeys controller/service | `/auth/passkeys/login/*` | `lib/passkey-service.ts` |
| ciclo-sesión | `RefreshToken`, `SessionFamily` | jwt-token service | `/auth/refresh`, `/auth/logout` | `lib/api.ts` (refresh automático) |

Bottom-up: cada elemento anterior pertenece únicamente a este transversal de login; no se comparte con registro, recuperación o validación.