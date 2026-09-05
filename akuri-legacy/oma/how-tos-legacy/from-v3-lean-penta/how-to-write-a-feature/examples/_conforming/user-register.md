# Feature — User Register

> File: examples/_conforming/user-register.md
> Level: L2

The user is able to self-register into the system on their own, without
intervention from an administrator.

1. **purpose** — the user creates their own account and gains authenticated access.
   - The system provides the capability to register a new user.
2. **capabilities** — the user provides identity data (name, email, password), the
   system validates it, persists the account, and returns an authenticated session.
   - Expressed in plain functional prose; no technology, no pages, no schema.
3. **boundaries** — what this feature does NOT cover:
   - role/authorization management → owning feature: `iam`
   - password recovery → owning feature: `auth-recovery`
   - profile editing after registration → owning feature: `profile`
4. **functionalities** — the vertical decomposition (mandatory table):

   | functionality | full cycle (persistence → backend → frontend → back) |
   |---------------|------------------------------------------------------|
   | register-by-email | persists the account; validates input; shows the registration form; returns the created session |
   | verify-email | persists the verification token; issues it; shows the verification page; returns confirmation |

5. **full-cycle-foreshadow** — register-by-email persists the account record, the
   backend validates and hashes, the frontend shows the form, the result returns
   as an authenticated session back to the user. verify-email persists the token,
   backend issues it, frontend shows the verification page, result returns as a
   confirmed account.
6. **references** — governed by the `user` feature area of the project; see
   `04-rules/` for the bricks that assemble and audit it.