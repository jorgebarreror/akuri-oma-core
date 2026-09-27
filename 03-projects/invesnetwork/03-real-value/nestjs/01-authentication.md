# Authentication & Authorization

## What it is

The system that controls **who you are** (authentication) and **what you're allowed to do** (authorization). Every user must prove their identity before accessing any feature, and the system checks their permissions before allowing any action.

## What it does

- **Login**: Users sign in with email/password or Google account via Firebase Authentication
- **Registration**: Multi-step signup process with email/phone verification
- **Password Recovery**: Reset forgotten passwords via email codes
- **KYC Verification**: Identity verification for compliance requirements
- **Role-Based Access Control (RBAC)**: Users are assigned roles (USER, AGENT, ADMIN) that determine which features they can access
- **Organization Context**: Users belong to organizations, and data is scoped to their org
- **Permission Checks**: Fine-grained permissions like `crm.lead.create` control access to specific actions
- **Tier Enforcement**: Subscription tiers (FREE, PROFESSIONAL, INVESTOR, VIP) gate premium features
- **Module/Addons Access**: Certain platform modules require specific addons or capabilities

## How it's implemented

1. **Firebase Auth** handles the actual authentication (token generation, password hashing, session management)
2. **Guards** (`FirebaseAuthGuard`, `RolesGuard`, `PermissionGuard`) protect every endpoint — they run before the controller and reject unauthorized requests
3. **Middleware** (`OrgContextMiddleware`) extracts the organization ID from the request header (`X-Organization-Id`) and makes it available to all downstream code
4. **Decorators** (`@RequirePermission`, `@Roles`, `@CurrentUser`) annotate controllers to declare what access each endpoint requires
5. **Adapters** translate between Firebase's identity system and the application's internal user/role model

## Why it matters

- **Security**: No feature is accessible without proving identity first
- **Compliance**: KYC and audit trails satisfy regulatory requirements
- **Multi-tenancy**: Organization scoping ensures one customer's data never leaks to another
- **Flexibility**: Roles, tiers, and addons let the platform serve different customer segments with different access levels
- **Scalability**: Firebase Auth handles millions of users without custom infrastructure

## Technical reasons

- Firebase Auth is a managed service — no need to maintain password databases, session stores, or OAuth flows
- Guards compose cleanly in NestJS — each guard is independent and testable
- The `@CurrentUser` decorator eliminates manual token parsing in every controller
- Organization context via headers (not JWT claims) allows the same token to access different orgs
