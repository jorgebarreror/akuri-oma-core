---
file: construction-detail.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CONSTRUCTION_DETAIL
summary: - **No relational table.** Auth identity is delegated to **Firebase Auth** (external IAM): a
category: identity-auth
scope: the identity-auth specification
---

# Feature — Identity & Authentication: Construction Detail (persistence → backend → frontend)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - **No relational table.** Auth identity is delegated to **Firebase Auth** (external IAM): a

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Folder: 05-features/identity-auth/ · Level: L2 · Companion of `README.md` + `vertical.md` (trace).
> This file describes, function-by-function, HOW each functionality travels the three layers.

---

## F1 — authentication (sign-in / sign-up / sign-out / token)

### Persistence
- **No relational table.** Auth identity is delegated to **Firebase Auth** (external IAM): a
  Google/anonymous sign-in yields an `idToken`. The backend verifies it and maps `uid → household`.
- Sandbox (`akuri-back`): an in-memory verifier stub returns a synthetic `uid` (no Firebase) so
  slices boot without a credential; production wires Firebase Admin.

### Backend (`src/modules/core-services/iam/`)
- **Module**: `core-services/iam` (hexagonal).
- **Use-cases**: `signIn` (firebase token → resolve uid), `signOut` (invalidate server session),
  `verifyToken` (idToken → uid).
- **Ports**: `AUTH_TOKEN_VERIFIER` (outbound; adapter = Firebase Admin / in-memory stub).
- **Endpoints**: `POST /auth/sign-in` (body: idToken; → `{uid, householdId}`),
  `POST /auth/sign-out`. Sync return (no long server session; stateless JWT-style verification).
- **DTOs**: `SignInDto`, `AuthResultDto`. Zero-entities at the HTTP boundary.

### Frontend (`src/app/modules/identity*` + `core/`)
- **Page**: `login` page (Google / anonymous buttons).
- **State**: `AuthState` (signal store: `user`, `isAuthenticated`, `isSubmitting`).
- **api-sdk**: `authApi.signIn(idToken)`, `authApi.signOut()` (generated from OpenAPI).
- **flow**: user taps Google → Firebase client SDK → `idToken` → `authApi.signIn(idToken)` → store
  `uid` + household → route guard unlocks. On 401 → redirect to `login`.

---

## F2 — household-profile (identity + onboarding)

### Persistence
- **Table**: `akuri_identity.hh_user` (Data Connect / mirrored in sandbox SQLite `HhUser`).
- **Fields**: `id` (uid, pk), `householdName`, `displayName`, `createdAt/updatedAt/createdBy/
  updatedBy/deletedAt/deletedBy/recordStatus/workflowStatus` (audit-fields rule).
- **Relation**: `hh_user.id` ↔ Firebase `uid` (F1); every other feature scopes by `householdId`.

### Backend (`src/modules/core-services/household/`)
- **Module**: `core-services/household`.
- **Use-cases**: `getProfile` (by uid), `updateProfile` (householdName/displayName), `onboard`
  (first-run create).
- **Ports**: `HH_USER_REPOSITORY`.
- **Endpoints**: `GET /household/profile`, `PATCH /household/profile`.
- **Rules**: audit-fields, PATCH (no PUT), pagination envelope where listing.

### Frontend
- **Page**: `profile`/`onboarding` section (first-run household name form; profile view).
- **State**: `ProfileState` (householdName, displayName).
- **api-sdk**: `householdApi.getProfile()`, `householdApi.updateProfile(patch)`.
- **flow**: first-run → onboarding form → `createProfile` → shell shows household name; edits via
  profile page.

---

## F3 — secure-session (guards + backend uid enforcement)

### Persistence
- None (derived from F1/F2). No table.

### Backend (`src/modules/core-services/iam/` middleware + guards)
- **Guard**: NestJS guard resolves the `Authorization: Bearer <idToken>` → verified uid → injects
  `@CurrentUser uid + householdId` into the request context.
- **Use-case**: `resolveAuthenticatedUser`.
- **Enforcement**: every authenticated route requires a resolved uid + household scope (F2) BEFORE
  domain data is returned.

### Frontend (`src/app/core/`)
- **Guard**: Angular `AuthGuard` on lazy routes (checks `AuthState.isAuthenticated`; redirects to
  `login` if not). `HTTP_INTERCEPTOR` attaches the `Authorization` header with the idToken.
- **Flow**: navigation to a gated page → guard passes (or redirect) → interceptor injects token →
  api-sdk call reaches backend authorized.

---

## Cross-layer ordering (build)
1. Scaffold `iam` module + `household` module via orchestrator (check.py → build.py → verify).
2. Persistence `hh_user` (sandbox: prisma migrate; prod: dataconnect connector).
3. Backend use-cases + endpoints; deterministic test suite.
4. Frontend auth + profile + guard consuming api-sdk.
5. `--verify` per slice + `nest build`/`ng build` exit 0.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
