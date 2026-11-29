---
file: 09-authentication-and-permissions.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 10
title: PRINCIPLE_AUTHENTICATION_AND_PERMISSIONS
summary: How an Akuri-OMA instance authenticates and authorizes — ONE session owner with a
  single-flight token refresh driven by an interceptor, a guard for the shell, and RBAC through
  a permission guard + the `*appCan` directive.
---

# 09 — Authentication & permissions

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how the app knows WHO the user is (session + tokens) and WHAT they may do (RBAC),
and where each decision lives.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PORTS_AND_ADAPTERS; ARCH_PATTERN=DECLARATION_DRIVEN_OPERATIONS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > One session owner; the interceptor drives re-auth; the guard/RBAC declare access

## 1. The session has ONE owner

`AuthStateService` (`core/auth`) owns the session (user + access/refresh tokens). It is the ONLY
writer (`setSession`/`clear`) and the single reader for the UI, the guard and the interceptor. It
persists through the STORAGE PORT (see 08-offline-and-pwa), never a bare `localStorage`.

## 2. Re-auth is the interceptor's job (single-flight)

`auth.interceptor` attaches the bearer token; on a **401** it calls `AuthService.refresh()` and
**retries once**. `refresh()` is **SINGLE-FLIGHT**: a burst of 401s triggers ONE refresh, not N.
If the refresh fails: log out, notify («sesión expirada») and redirect to the login page carrying
`returnUrl`. `AuthService` (login/refresh/logout) uses the api-sdk `AuthApi`; the login page is a
PUBLIC route (VL1) and the shell (`main`) is guarded by `authGuard` (`environment.requireAuth`).

## 3. Access is declared: guard + directive

- **Route level**: `authGuard` (are you signed in) and `permissionGuard('catalog:write')` (RBAC)
  — `CanActivateFn` factories; a denial notifies and redirects.
- **View level**: the structural `*appCan="'catalog:write'"` directive renders its content ONLY
  when the user holds the permission — and re-evaluates reactively on login/logout.

Permissions travel IN the session (`AuthUser.permissions`); the sim/back-end issues them. The
guard and the directive read the SAME `AuthStateService` — one source of truth for "may I".

## 4. What NOT to do

- No second session/token store; no token in a component.
- No `AuthService.refresh()` calls scattered in pages — the interceptor owns re-auth.
- No permission checks with `if (user.role === ...)` in templates — use `permissionGuard`/`*appCan`.

## Where each idea is enforced

`core/auth/{auth-state.service, auth.service}`, `core/interceptors/auth.interceptor.ts`,
`core/guards/{auth.guard, permission.guard}`, `shared/security/can.directive.ts`, the api-sdk
`auth.api.ts`, and the `instance-conformance` gate (their presence).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when there is one session owner, the interceptor performs the
single-flight refresh + retry, the shell is guarded, and RBAC is expressed only through the
guard and the `*appCan` directive.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
