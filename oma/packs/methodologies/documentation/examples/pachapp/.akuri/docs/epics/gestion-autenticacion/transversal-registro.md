---
file: transversal-registro.md
doc-type: TRANSVERSAL
level: L3
area: A2
position: 2
title: Registro
summary: Registro de cuenta turista — teléfono+OTP con alta diferida, Google con
  vinculación y finalización de perfil inicial. Cobertura integral por capas.
epic: gestion-autenticacion
transversal: registro
project: example-app
idioma: es
layers: descripcion reglas persistencia backend frontend-logica frontend-visual experiencias-visuales trazabilidad
flows: registro-telefono alta-diferida registro-google completar-perfil
routes: /auth/phone/register /auth/phone/send-otp /auth/phone/verify-otp /auth/phone/signup/:id/complete /auth/google /auth/initial-profile/:id/complete
models: User OtpRegistrationIntent GoogleSignupIntent PhoneSignupTicket OtpAdmissionRequest EmailVerification
---

# Transversal — Registro (épica gestion-autenticacion)

## SECTION 01-DESCRIPCION

- **user-story:** Como visitante sin cuenta, quiero registrarme con mi teléfono (o con Google) y completar mi perfil inicial, para poder reservar y pagar sin volver a dar mis datos.
- **use-case:** UC-AUT-002 (registro phone OTP) y UC-AUT-004 (registro Google) de `docs/casos-uso/autenticacion/`. El registro por teléfono exige nombre, apellido, correo, teléfono y documento; la cuenta se crea al confirmar el OTP (alta diferida, ADR-025).
- **ux-ui:** pantallas de registro con formulario telefónico, verificación OTP dentro de completar-perfil, elección de método (teléfono o Google) y vinculación opcional de Google (artboards de `docs/diseno/acceso-web/`).

## SECTION 02-REGLAS

- **gestion-autenticacion.registro.R01:** el registro por teléfono exige nombre, apellido, correo, teléfono y documento (intent `tourist`); el intent `merchant_registration` no exige documento.
- **gestion-autenticacion.registro.R02:** los duplicados responden 409 sin datos: `PHONE_ALREADY_REGISTERED`, `DOCUMENT_ALREADY_REGISTERED` o `EMAIL_ALREADY_REGISTERED`.
- **gestion-autenticacion.registro.R03:** la cuenta se crea en un único commit al confirmar el OTP (alta diferida); un teléfono sin cuenta con código correcto devuelve `{ registrationRequired, phoneSignup }` con ticket de 15 min.
- **gestion-autenticacion.registro.R04:** un Google desconocido con correo libre responde 200 `{ registrationRequired, googleSignup, prefill }` con intención de alta de 30 min.
- **gestion-autenticacion.registro.R05:** las capas anti-abuso aplican antes que la cuota: `@Throttle` por IP, limitador por dispositivo/IP y admisión OTP por teléfono (3 emisiones / 5 verificaciones por minuto).

## SECTION 03-PERSISTENCIA

Entidades reales en `apps/api/prisma/models/identity.prisma` (tablas `@@map`):

| Modelo | Tabla | Rol en registro |
|---|---|---|
| `User` | `users` | la cuenta turista; se crea al confirmar el OTP |
| `OtpRegistrationIntent` | `otp_registration_intents` | intención de alta por teléfono (commit final) |
| `PhoneSignupTicket` | `phone_signup_tickets` | ticket de alta diferida desde login (15 min) |
| `GoogleSignupIntent` | `google_signup_intents` | intención de alta Google (30 min) |
| `OtpAdmissionRequest` | `otp_admission_requests` | admisión OTP con cuotas y estado |
| `EmailVerification` | `email_verifications` | verificación opcional del correo |

Campos relevantes: documento único con catálogo (`IdentityDocumentType`), estado del intento, expiración de ticket, y auditoría de actor (`AgentMutationAudit`) con `submittedById` en null para escrituras de agente.

## SECTION 04-BACKEND

- **Módulo:** contexto `identity` en `apps/api/src/application/identity/` (hexagonal, CQRS).
- **Controllers:** `apps/api/src/adapters/driving/rest/auth.controller.ts` (prefijo `/auth`) y `dev-auth.controller.ts` (OTP fijo para tests).
- **Endpoints:**
  - `POST /auth/phone/register` — validación y detección de duplicados (409 sin datos).
  - `POST /auth/phone/send-otp` — emisión OTP con límites.
  - `POST /auth/phone/verify-otp` — verificación; propósito `registration` crea la cuenta; en login devuelve `phoneSignup`.
  - `POST /auth/phone/signup/:id/complete` — alta desde login con teléfono verificado.
  - `POST /auth/google` — login/registro Google (409 `EMAIL_ACCOUNT_EXISTS`).
  - `POST /auth/google/signup/:id/complete` — alta Google diferida.
  - `POST /auth/initial-profile/:id/complete` — finalización del perfil en un commit (público).
- **Permisos:** público con límites de rate; `documento` solo se expone enmascarado salvo `GET /auth/me/document` bajo demanda (JWT).

## SECTION 05-FRONTEND-LOGICA

- **Rutas:** route groups por rol en `apps/web/app/[locale]/(auth)/` (registro, login, verify-otp, wizard).
- **Guard:** `GuestGuard` de `apps/web/lib/auth-guard.tsx` redirige POR ROL si ya hay sesión activa (usa `lib/home-by-role.ts`).
- **Estado:** formularios con validación local (documento según catálogo), OTP en `verify-otp`, y flujo `complete-profile` tras Google; errores 409 mapeados a mensajes sin exponer datos.
- **Tokens:** tras crear la cuenta se obtienen access/refresh; en web van a `localStorage`, en Capacitor al almacén seguro (Keychain/Keystore) desde el plan 412.

## SECTION 06-FRONTEND-VISUAL

- **sketch:** sketches/registro.adl

Componentes (shadcn/Tailwind v4): `FormField`, `Input`, `Button`, pantalla de elección de método, formulario telefónico, pantalla de verificación OTP y completar-perfil; ambos idiomas `/es` y `/en` (next-intl, obligatorio).

## SECTION 07-EXPERIENCIAS-VISUALES

- Flujo feliz: elegir método → formulario → OTP → perfil inicial → home por rol.
- Estados: intentos agotados (anti-abuso), OTP incorrecto, correo ya registrado, documento ya registrado, permiso de Google vencido, validación de formulario (artboards desktop y móvil en `docs/diseno/acceso-web/`).
- Responsive: registro a 1440px y 390px; feedback local con foco y teclado (reglas del proyecto en `.agents/skills/example-app-design/`).

## SECTION 08-TRAZABILIDAD

Top-down (funcionalidad → elementos por capa):

| F | Persistencia | Backend | Endpoints | Frontend |
|---|---|---|---|---|
| registro-teléfono | `User`, `OtpRegistrationIntent`, `OtpAdmissionRequest` | identity use-cases | `/auth/phone/register`, `…/send-otp`, `…/verify-otp` | `(auth)/register`, `verify-otp` |
| alta-diferida | `PhoneSignupTicket` | identity use-cases | `/auth/phone/signup/:id/complete` | `(auth)/register?mode=verified-phone` |
| registro-google | `GoogleSignupIntent` | identity use-cases | `/auth/google`, `…/google/signup/:id/complete` | `(auth)/register/google` |
| completar-perfil | `User`, `EmailVerification` | identity use-cases | `/auth/initial-profile/:id/complete` | wizard `/complete-profile` |

Bottom-up (inverso): cada endpoint/modelo/página anterior pertenece únicamente a este transversal de registro; ninguno se comparte con login, recuperación o validación.