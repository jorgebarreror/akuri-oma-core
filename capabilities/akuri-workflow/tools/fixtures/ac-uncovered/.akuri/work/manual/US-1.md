---
story: US-1
ac: [AC-2]
build: abc1234
environment: local http://localhost:4200
seed: npm run seed:demo
---

# US-1 — manual protocol

## Preconditions
- Signed in as school admin.

## Steps
### Step 1 — open the school profile (AC-1)
- Action: open /app/school/profile
- Expected: the institutional profile is visible
- Evidence to capture: screenshot
- Stop if: the page does not load

## Abort and rollback
- Stop and restore the demo database.

## Cleanup
- Delete the demo account.

## Signature
- Who: <navigator>
- When: <date>
- Environment: local
- Result: <PASS | FAIL>
