# How-To — Configure Firebase Admin in the bootstrap (main.ts)

> File: 03-project-specs/backend/nestjs/how-tos/how-to-configure-bootstrap-firebase/how-to-configure-bootstrap-firebase.md
> Constructs: the Firebase Admin SDK initialization in `src/main.ts` (bootstrap), from environment
> variables ONLY (never service-account JSON files — P03-SECURITY). Supports real mode and the Auth emulator.
> This is a CONSTRUCTOR (probabilistic description + deterministic/build.py).

## purpose
Initialize `firebase-admin` in the NestJS bootstrap so that modules (e.g. `iam`) can verify ID tokens,
create users, etc. It MUST read credentials from environment variables (`.env` via `ConfigService`),
cleaning the private key, and MUST NOT fail silently: an init error aborts the boot (like the real
`akuri-market-backend`).

## architecture (what to build)
In `src/main.ts`, after `NestFactory.create`, initialize `firebase-admin`:
```
import * as admin from 'firebase-admin';
const configService = app.get(ConfigService);      // @nestjs/config
const isEmulator = !!(process.env.FIREBASE_AUTH_EMULATOR_HOST || process.env.DATA_CONNECT_EMULATOR_HOST);
try {
  if (isEmulator) {
    hasCreds ? admin.initializeApp({ credential: cert(...), storageBucket })   // emulator + creds
             : admin.initializeApp({ projectId, storageBucket });               // emulator, no creds
  } else {
    admin.initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), storageBucket });
  }
} catch (e) { logger.error('Firebase Admin init failed...'); process.exit(1); }
```
Cleaning of the private key (real pattern): `.trim().replace(/^["']|["']$/g, '').replace(/\\n/g, '\n')`.

## engineering (how it connects)
- `dotenv/config` at the very top of `main.ts` loads `.env` BEFORE `ConfigService` reads it.
- The adapter (`iam.firebase-auth.adapter`) and any consumer call `admin.auth()` — they rely on this
  bootstrap having initialized the singleton. If not configured, `process.exit(1)` (fail fast, like real backend).
- When the Auth emulator is on, `process.env.FIREBASE_AUTH_EMULATOR_HOST` is already set so the Admin SDK connects to it.

## preconditions (ALL must hold — else this does NOT run)
- `firebase-admin` installed, `@nestjs/config` + `dotenv` present. — MUST
- The Firebase env vars (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`,
  `FIREBASE_STORAGE_BUCKET`) or `FIREBASE_AUTH_EMULATOR_HOST` are declared. — MUST
- `bootstrap()` exists in `src/main.ts`. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --instance <name> [--emulator]`
   -> inserts the Firebase init block into `src/main.ts` (idempotent, no-op if already present).
2. Verify: boot the app with env set → log `🔥 Firebase Admin initialized ...`; without env →
   clean abort (exit 1) with the error message.

## gate
Deterministic `deterministic/check.py` (form) + behavior gate: the app boots and `admin.apps.length === 1`
when configured; aborts (exit 1) when not. eslint checks the security rule (no service-account JSON file).