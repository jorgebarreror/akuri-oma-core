---
file: CAPABILITIES.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CAPABILITIES
summary: **Coverage: ~70%** — Core filter operators done; missing deep nesting, relation subqueries, geometry, GROUP BY.
category: nestjs
scope: the nestjs specification
---

# InvesNetwork — Capabilities Inventory

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: **Coverage: ~70%** — Core filter operators done; missing deep nesting, relation subqueries, geometry, GROUP BY.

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

WRITE INFO: > Current state of NestJS backend + Angular frontend capabilities,
> mapped against Directus research findings.

---

## 1. Executive Summary

| Metric | Value |
|--------|-------|
| NestJS feature modules | ~55 |
| HTTP controllers | ~140+ |
| Domain entities | 150+ |
| Port interfaces (hexagonal) | 51 |
| Infrastructure adapters | ~95 |
| AI agents | 10 specialized |
| Angular sub-projects | 7 |
| Angular feature modules | 25+ |
| Directus capabilities covered | ~65% |
| Directus capabilities gap | ~35% (mostly advanced query/permissions) |

---

## 2. Directus → NestJS Capability Matrix

### 2.1 Query Engine & Filter DSL

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| Unified query format (REST/GraphQL/WS) | ✅ | `QueryEngineService` — generic query processing |
| Request sanitization at boundary | ✅ | `QueryDslDto` with class-validator |
| `limit` cap | ✅ | Configurable via `QueryDslDto` |
| `filter` parsing (structured expressions) | ⚠️ Partial | `QueryDslDto` supports basic operators |
| `sort` validation | ✅ | `QueryDslDto.sort` |
| `fields` validation | ✅ | `QueryDslDto.fields` |
| `deep` nesting (nested relations) | ❌ | Not implemented |
| `aggregate` support (count/sum/avg) | ⚠️ Partial | `QueryDslDto.aggregations` (basic) |
| `group` (GROUP BY) | ❌ | Not implemented |
| Unknown key rejection (400) | ✅ | DTO validation rejects unknown props |
| AST compilation | ❌ | Not implemented (Directus-specific) |
| Composable pipeline (limit/offset/sort/filter/search) | ✅ | `QueryEngineService` applies each |
| `_eq`, `_neq`, `_lt`, `_lte`, `_gt`, `_gte` | ✅ | `FilterOperator` enum |
| `_in`, `_nin` | ✅ | `FilterOperator` enum |
| `_null`, `_nnull` | ✅ | `FilterOperator` enum |
| `_contains`, `_ncontains`, `_icontains` | ✅ | `FilterOperator` enum |
| `_starts_with`, `_ends_with` | ✅ | `FilterOperator` enum |
| `_between`, `_nbetween` | ✅ | `FilterOperator` enum |
| `_empty`, `_nempty` | ✅ | `FilterOperator` enum |
| `_intersects` (geometry) | ❌ | Not implemented |
| `_json` (JSON-specific) | ❌ | Not implemented |
| `_and`, `_or` (logical groups) | ✅ | `FilterConjunction` enum |
| `_some`, `_none` (relation subqueries) | ❌ | Not implemented |
| Dynamic variables (`$CURRENT_USER`, etc.) | ⚠️ Partial | `$currentUser` via `OrgContextMiddleware` |
| Full-text search (`_search`) | ✅ | `QueryDslDto.search` |

**Coverage: ~70%** — Core filter operators done; missing deep nesting, relation subqueries, geometry, GROUP BY.

### 2.2 Permissions & Row/Field-Level Security

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| Policy-based access control | ✅ | `RolesGuard`, `PermissionGuard`, `@RequirePermission` |
| Row conditions (JSON filter per policy) | ✅ | `DataScopeInterceptor` — row-level scoping via `X-Organization-Id` |
| Field allow-lists | ✅ | `DataScopeInterceptor` — field-level projection |
| Presets (default values on writes) | ❌ | Not implemented |
| Compilation INTO the SQL | ⚠️ Partial | DataConnect filters, not compiled into SQL |
| Policy caching by hash | ❌ | Not implemented |
| Dynamic variables (`$currentUser`, `$currentOrg`) | ✅ | `OrgContextMiddleware` resolves both |
| `CASE WHEN` injection for columns | ❌ | Not applicable (Firestore/DataConnect) |
| "Prove access by reading" pattern | ❌ | Not implemented |
| Permission merge strategies (and/or/intersection) | ❌ | Not implemented |
| Field-map validation on writes | ⚠️ Partial | DTO validation, not policy-driven |

**Coverage: ~40%** — Basic RBAC + row scoping done; missing advanced policy compilation, caching, merge strategies.

### 2.3 Automation / Flows Engine

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| Trigger: `manual` | ✅ | `AutomationOperationController` |
| Trigger: `webhook` | ✅ | `AutomationWebhookController` — SHA-256 token hash |
| Trigger: `schedule` (cron) | ✅ | `@SynchronizedCron` decorator + `DistributedLockService` |
| Trigger: `event` (emitter) | ✅ | EventEmitter2 + `DomainEvents` |
| DAG execution (tree-walking) | ✅ | `AutomationExecutorService.executeBranching()` |
| Branching: `resolve` / `reject` | ✅ | `onSuccess` / `onFailure` on `AutomationAction` |
| Flow run audit | ✅ | `AutomationRunLogService` — Firestore run-logs |
| Redacted per-step data | ✅ | `getRedactedString()` utility |
| Operation: `condition` | ❌ | Not implemented |
| Operation: `request` (HTTP) | ❌ | Not implemented |
| Operation: `trigger` (sub-flows) | ❌ | Not implemented |
| Operation: item CRUD | ❌ | Not implemented |
| Operation: `log` | ✅ | `AutomationRunLogService` |
| Operation: `mail` | ❌ | Not implemented (email module exists separately) |
| Operation: `notification` | ❌ | Not implemented (notification module exists separately) |
| Operation: `sleep` | ❌ | Not implemented |
| Operation: `throw-error` | ❌ | Not implemented |
| Operation: `transform` | ❌ | Not implemented |
| Operation: `exec` (arbitrary code) | ❌ | Not implemented (security risk) |
| Templating (`applyOptionsData`) | ❌ | Not implemented |
| Retention schedule (distributed lock) | ✅ | `DistributedLockService` |
| Cron validation | ✅ | `validateCron()` utility |

**Coverage: ~45%** — Core triggers + branching + audit done; missing operation types (condition, HTTP, sub-flows, item CRUD, mail, notification).

### 2.4 Real-Time / WebSocket

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| Socket.IO integration | ✅ | `ChatGatewayAdapter` — chat namespace |
| Zod-validated message contracts | ✅ | `shared/realtime/contracts.ts` — zod schemas |
| `WebSocketResponse` (discriminated union) | ✅ | `WsResponse` type with `status: 'ok' | 'error'` |
| Subscribe messages | ✅ | Chat subscription via gateway |
| Auth handshake (token check) | ✅ | Firebase token in handshake |
| Bus decoupling (Redis pub/sub) | ❌ | In-process only (EventEmitter2) |
| Emitter action hooks on items | ⚠️ Partial | Domain events, not per-collection hooks |
| Per-event query re-sanitization | ❌ | Not implemented |
| Collaborative editing | ❌ | Not implemented |
| Origin allow-list | ❌ | Not implemented |
| Message throttling | ⚠️ Partial | Global `ThrottlerGuard` only |

**Coverage: ~50%** — Basic chat + contracts done; missing Redis pub/sub, collaborative editing, per-event revalidation.

### 2.5 Activity / Revisions / Versions

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| Audit in same transaction | ✅ | `GlobalAuditInterceptor` → Firestore `system_audit_logs` |
| Activity service (action/user/collection/ip) | ✅ | `UtilityAuditLogService` |
| Revision service (activity + delta) | ✅ | `RevisionRecorderService` — Firestore revisions |
| Nested O2M parent revision | ❌ | Not implemented |
| Revert (`revert(pk)`) | ✅ | `RevertService` — replays through normal service |
| Content versions (draft/publish) | ✅ | `ContentVersionService` — delta-based with hash |
| `VersionHashMismatchError` (optimistic lock) | ✅ | `VersionHashMismatchError` |
| Draft/published flows | ✅ | `ContentStatus` enum (DRAFT/PUBLISHED/ARCHIVED) |
| Redaction utility | ✅ | `getRedactedString()` |
| Activity read with time-window filter | ❌ | Not implemented |
| `accountability` setting per collection | ❌ | Not implemented |

**Coverage: ~65%** — Core audit + revisions + versions done; missing nested revisions, time-window queries, per-collection accountability.

### 2.6 Storage Abstraction

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| `StorageDriver` interface | ✅ | `storage-driver.interface.ts` — read/write/delete/stat/exists/move/copy/list |
| Firebase Storage driver | ✅ | `firebase-storage.driver.ts` |
| Local filesystem driver | ✅ | `local-storage.driver.ts` |
| S3 driver | ❌ | Not implemented (planned) |
| Azure driver | ❌ | Not implemented |
| GCS driver | ❌ | Not implemented |
| Cloudinary driver | ❌ | Not implemented |
| Driver registry | ✅ | `storage-registry.ts` — env-based selection |
| TusDriver (resumable upload) | ❌ | Not implemented |

**Coverage: ~50%** — Interface + 2 drivers done; missing S3/GCS/Azure/Cloudinary/Tus.

### 2.7 AI Tools & MCP

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| `ToolRegistry` / `MountedToolRegistry` | ✅ | `ToolRegistryService` — mounted tool registry |
| Tool schemas as zod | ✅ | `ToolInputSchema` / `ToolOutputSchema` (zod) |
| `RegistryExecuteResult` | ✅ | `{ ok, result | error }` pattern |
| `ToolRegistryMountContext` | ✅ | `{ accountability, allowDeletes, schema, systemPrompt }` |
| Tool: property search | ✅ | `PropertySearchTool` |
| Tool: property get | ✅ | `PropertyGetTool` |
| Tool: listing search | ✅ | `ListingSearchTool` |
| Tool: listing get | ✅ | `ListingGetTool` |
| Tool: system | ❌ | Not implemented |
| Tool: items (generic CRUD) | ❌ | Not implemented |
| Tool: files | ❌ | Not implemented |
| Tool: flows | ❌ | Not implemented |
| Tool: triggerFlow | ❌ | Not implemented |
| Tool: schema introspection | ❌ | Not implemented |
| Tool: collections | ❌ | Not implemented |
| Tool: fields | ❌ | Not implemented |
| Tool: relations | ❌ | Not implemented |
| AI providers: OpenAI | ❌ | Not implemented (Gemini + Serrot only) |
| AI providers: Anthropic | ❌ | Not implemented |
| AI providers: Google | ✅ | `GeminiAdapter` |
| AI providers: OpenAI-compatible | ⚠️ Partial | `SerrotAdapter` (custom) |
| `createAIProviderRegistry` | ✅ | `ProviderRegistryAdapter` |
| Chat endpoint: `POST /chat` | ✅ | `ChatOperationController` |
| Streaming response | ✅ | SSE via `createUiStream` |
| MCP Server | ❌ | Not implemented |
| Model allow-list per provider | ✅ | `ProviderConfigAdapter` |
| Mount context per call | ✅ | `{ accountability, allowDeletes }` |

**Coverage: ~40%** — Core registry + 4 tools + 2 providers done; missing most tool types, MCP server, OpenAI/Anthropic providers.

### 2.8 Request Pipeline / Middleware

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| Progressive request hydration | ✅ | NestJS middleware chain |
| Schema middleware | ⚠️ Partial | `ModuleRegistryService` |
| Authenticate middleware | ✅ | `FirebaseAuthGuard` + `OrgContextMiddleware` |
| Sanitize query | ✅ | `QueryDslDto` validation |
| Async error handler | ✅ | `DomainExceptionFilter` + `HttpExceptionFilter` |
| Rate limiting | ✅ | `@nestjs/throttler` (100/60s prod, 500/60s dev) |
| Request-id propagation | ✅ | `RequestIdMiddleware` |
| Permission-aware caching | ❌ | Not implemented |
| Export transforms (JSON/CSV/XML/YAML) | ❌ | Not implemented |
| Cache middleware (GET/GraphQL) | ❌ | Not implemented |
| Registration rate limiting | ❌ | Not implemented |

**Coverage: ~55%** — Core pipeline done; missing caching, export formats, registration rate limiting.

### 2.9 Self-Describing Schema / Metadata Tables

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| `directus_collections` (entity metadata) | ⚠️ Partial | `EntityProfileRegistry` — pilot profiles only |
| `directus_fields` (field metadata) | ⚠️ Partial | `EntityProfile.auditFields` — declared fields |
| `directus_relations` (relation metadata) | ❌ | Not implemented |
| `accountability` per collection | ❌ | Not implemented |
| Archive config per collection | ⚠️ Partial | `SoftDeleteRouter` — pilot |
| `display_template` per collection | ❌ | Not implemented |
| Field `interface` types | ❌ | Not implemented |
| Field `conditions` (conditional visibility) | ❌ | Not implemented |
| Runtime collection creation | ❌ | Not implemented |
| GraphQL schema generation from metadata | ❌ | Not implemented |

**Coverage: ~15%** — Basic entity profiles with audit fields; missing field metadata, relation metadata, runtime collection creation.

### 2.10 Per-Record Rules / Entity Profiles

| Directus Feature | NestJS Status | Implementation |
|------------------|:------------:|----------------|
| `accountability` per collection | ❌ | Not implemented |
| Auto-maintained system fields (`user_created`, etc.) | ✅ | `audit-fields.ts` — `createdAt`, `updatedAt`, `createdBy`, `updatedBy` |
| `date_created`, `date_updated` auto-set | ✅ | `AuditFields.enforce()` |
| Archive / soft-delete via metadata | ✅ | `SoftDeleteRouter` — `softDelete()` / `restore()` |
| Uniform delete/restore semantics | ✅ | `SoftDeleteRouter` — same interface for all entities |
| Status/flow via metadata | ✅ | `WorkflowTransitionGuard` — `validateTransition()` |
| Dual status invariant | ✅ | `RecordStatus` + `WorkflowStatus` |
| `RecordStatus` enum | ✅ | `ACTIVE` / `INACTIVE` / `ARCHIVED` / `DELETED` |
| `BaseLifecycleUseCase` | ✅ | Centralized in lifecycle controllers |
| `entityProfile` declaration | ✅ | `EntityProfile` interface with `auditFields`, `softDelete`, `workflow`, `orgScoped`, `revisioned` |
| Pilot entity profiles | ✅ | `properties`, `listings`, `offers`, `projects`, `tasks` |
| Gate checker (`check-entity-profiles.ts`) | ✅ | `entity-profile.rule.ts` |

**Coverage: ~75%** — Core entity profile system done; missing per-collection accountability config, field conditions.

---

## 3. Angular Frontend Capabilities

### 3.1 Authentication & Access Control

| Capability | Status | Details |
|------------|:------:|---------|
| Firebase Auth (email/password) | ✅ | `FirebaseAuthService` |
| Google OAuth | ✅ | `GoogleAuthService` |
| Multi-step registration | ✅ | Stepper with OTP verification |
| Password recovery | ✅ | Request → verify code → reset |
| Contact verification (email/phone) | ✅ | `VerifyContactPage` |
| Profile completion | ✅ | `CompleteProfilePage` |
| KYC verification | ✅ | `KycVerificationPage` |
| Auth guards | ✅ | `AuthGuard`, `AuthRedirectGuard` |
| Capability guard (module access) | ✅ | `CapabilityGuard` — roles/tiers/addons |
| Tier guard (subscription enforcement) | ✅ | `TierGuard` |
| Admin role guard | ✅ | `AdminRoleGuard` |
| Onboarding step guard | ✅ | `OnboardingStepGuard` |
| Demo mode auth | ✅ | `DemoAuthGuard` |
| Dev login | ✅ | `DevLoginPage` |

### 3.2 Marketplace — Buyer

| Capability | Status | Details |
|------------|:------:|---------|
| Buyer dashboard | ✅ | Overview of activity |
| Property search | ✅ | Search with filters |
| Property detail | ✅ | Full view with slug redirects |
| Favorites | ✅ | Save/unsave properties |
| Offers | ✅ | Make/view offers |
| Buying criteria | ✅ | Set investment preferences |
| Portfolios | ✅ | Create/manage portfolios |
| Portfolio detail | ✅ | View portfolio contents |
| Add/edit property to portfolio | ✅ | With canDeactivate guard |
| Closings | ✅ | Track deal closings |
| Closing detail | ✅ | Individual closing status |
| Communications (chat) | ✅ | Integrated chat |

### 3.3 Marketplace — Seller

| Capability | Status | Details |
|------------|:------:|---------|
| Seller hub (dashboard) | ✅ | Seller overview |
| My listings | ✅ | Manage listed properties |
| Add listing | ✅ | Create new listing |
| Add listing OMA | ✅ | Alternative OMA-based creation |
| Detail management | ✅ | Manage individual property |
| Property analytics | ✅ | Per-property metrics |
| Analytics list | ✅ | Global analytics view |
| Offers management | ✅ | Manage incoming offers |
| Offer detail | ✅ | Individual offer view |
| Agent collaborations | ✅ | Collaborate with agents |
| Share property modal | ✅ | Share property UI |
| Closings | ✅ | Manage deal closings |
| Communications (chat) | ✅ | Integrated chat |

### 3.4 CRM

| Capability | Status | Details |
|------------|:------:|---------|
| CRM dashboard | ✅ | Overview of CRM activity |
| Contacts | ✅ | Manage CRM contacts |
| Deals & tasks | ✅ | Manage deals and tasks |
| Leads | ✅ | Lead management (CRUD) |

### 3.5 Marketing

| Capability | Status | Details |
|------------|:------:|---------|
| Marketing dashboard | ✅ | Campaign overview |
| Campaign wizard | ✅ | Create new campaigns |
| Campaign history | ✅ | View past campaigns |
| Campaign statistics | ✅ | Per-campaign analytics |
| Upload database | ✅ | Upload contact databases |
| Communications | ✅ | Integrated chat |

### 3.6 Communication Hub

| Capability | Status | Details |
|------------|:------:|---------|
| Chat (1-on-1) | ✅ | Direct messaging with WebSocket |
| Chat rooms (group) | ✅ | Tier-gated: !FREE |
| Notifications | ✅ | Notification hub |
| Invitations | ✅ | Send/accept/decline |
| Directory | ✅ | Platform user directory |
| WebSocket service | ✅ | Real-time via Socket.IO |
| Inbox API | ✅ | Message inbox management |

### 3.7 Network

| Capability | Status | Details |
|------------|:------:|---------|
| Network dashboard | ✅ | Contacts overview |
| Contacts CRUD | ✅ | Full contact management |
| Contact import | ✅ | Bulk import |
| Contact details | ✅ | Individual view |
| Groups | ✅ | Contact groups |
| Categories | ✅ | Contact categories |

### 3.8 Evaluator / InvesValue

| Capability | Status | Details |
|------------|:------:|---------|
| Evaluator dashboard | ✅ | Evaluation overview |
| Model evaluator | ✅ | Create evaluations |
| Property evaluation | ✅ | Evaluate properties |
| InvesInspect dashboard | ✅ | Inspection management |
| New inspection | ✅ | Create inspections |
| Inspection report | ✅ | View/edit (readonly/editable) |

### 3.9 Directory

| Capability | Status | Details |
|------------|:------:|---------|
| Buyer search | ✅ | Search service providers |
| Buyer favorites/hub | ✅ | Saved providers |
| Provider profile | ✅ | View provider details |
| Provider onboarding | ✅ | Register as provider |
| Provider hub | ✅ | Provider dashboard |

### 3.10 Calendar

| Capability | Status | Details |
|------------|:------:|---------|
| Calendar page | ✅ | Responsive layouts |
| Calendar grid | ✅ | Desktop/tablet/mobile |
| Calendar sidebar | ✅ | Event list |
| Event modal | ✅ | Create/edit events |
| Mobile agenda | ✅ | Mobile-optimized view |
| Calendar V2 | ✅ | Newer implementation |

### 3.11 Tasks

| Capability | Status | Details |
|------------|:------:|---------|
| Tasks page | ✅ | Task inbox/list |
| Task dashboard | ✅ | Task overview/analytics |
| Task detail | ✅ | Individual task view |
| Task attachments | ✅ | File attachments |

### 3.12 Profile & Settings

| Capability | Status | Details |
|------------|:------:|---------|
| Profile dashboard | ✅ | Profile overview |
| Account settings | ✅ | Account configuration |
| Preferences | ✅ | Contact/notification prefs |
| Roles | ✅ | Role management |
| Subscription | ✅ | Subscription management |
| Security | ✅ | Security settings |
| Billing | ✅ | Payment history |

### 3.13 Organizations

| Capability | Status | Details |
|------------|:------:|---------|
| Organization list | ✅ | List organizations |
| Create organization | ✅ | New org form |
| Organization detail | ✅ | Shell with tabs |
| Members management | ✅ | Manage members |
| Roles management | ✅ | Manage roles |

### 3.14 Teams

| Capability | Status | Details |
|------------|:------:|---------|
| Team list | ✅ | List teams |
| Team members | ✅ | Manage members |
| Team invite | ✅ | Invite new members |
| Team settings | ✅ | Team configuration |
| Task board | ✅ | Team-specific board |
| Team files | ✅ | Shared files/deals |

### 3.15 Payments

| Capability | Status | Details |
|------------|:------:|---------|
| Transaction history | ✅ | Payment history |
| Billing configuration | ✅ | Payment method management |
| Secure checkout (Invoke) | ✅ | Payment processing |
| Payment success/cancel | ✅ | Result pages |

### 3.16 CMS

| Capability | Status | Details |
|------------|:------:|---------|
| Admin CMS | ✅ | Article CRUD with rich text |
| CMS page resolver | ✅ | Dynamic page routing |
| CMS content renderer | ✅ | Renders CMS content |
| CMS contact form | ✅ | Contact form from CMS |

### 3.17 AI / Chat

| Capability | Status | Details |
|------------|:------:|---------|
| AI floating chat | ✅ | Available on all pages |
| AI assistant panel | ✅ | Dedicated AI panel in V2 layout |
| 5 specialized agents | ✅ | General, Property, Opportunity, Results, Project |
| Multi-model support | ✅ | NVIDIA NIM models |
| Session management | ✅ | Create, list, switch sessions |
| Page context injection | ✅ | Current page data into AI |

### 3.18 Cross-Cutting

| Capability | Status | Details |
|------------|:------:|---------|
| i18n (en/es) | ✅ | Transloco v7, 30+ scoped translations |
| Responsive design | ✅ | Desktop/tablet/mobile breakpoints |
| Design system (OMA) | ✅ | Custom components + PrimeNG |
| State management (Angular Signals) | ✅ | Per-feature state services |
| Working memory | ✅ | sessionStorage with TTL |
| PWA / Service Worker | ✅ | `ngsw-config.json` |
| SSR (Server-Side Rendering) | ✅ | `@angular/ssr` |
| API code generation (Orval) | ✅ | OpenAPI → TypeScript client |
| Firebase Hosting | ✅ | Multi-site deployment |
| Capacitor (mobile) | ✅ | iOS + Android builds |
| FCM push notifications | ✅ | `FcmTokenService` |
| Error handling | ✅ | Global error handler + error service |
| Title strategy | ✅ | Custom `AppTitleStrategy` |
| Lock screen | ✅ | Screen lock/unlock |
| Legal pages | ✅ | Responsive legal viewer |
| Web/public pages | ✅ | Landing, blog, news, help center |

---

## 4. Backend Module Inventory (NestJS)

### 4.1 Identity & Access (IAM)
- Login (Firebase + OTP)
- Registration (multi-step)
- Onboarding wizard
- Profile management
- User preferences
- Roles (RBAC)
- OTP verification
- Password reset
- User audit log
- Organization CRUD
- Organization members
- Organization roles
- Brand configuration
- Consent management
- KYC verification
- Network (contacts, groups, categories)
- Invitations (send/accept/decline/blacklist)
- Team management

### 4.2 Communications
- Chat (1-on-1 + rooms)
- Chat rooms (group, tier-gated)
- Chat WebSocket gateway
- AI chat controller
- Email (SendGrid + Resend adapters)
- SMS (Twilio adapter)
- Push notifications (FCM adapter)
- Notifications (in-app)
- Inbox messages
- Interactions
- Inquiry (contact seller, contact us)
- Legal bundles

### 4.3 Substrate
- File upload (Firebase Storage)
- Media assets
- Image optimization (Sharp)
- Media processing pipeline
- Calendar events
- Calendar aggregation

### 4.4 Industry
- Property (CRUD + lifecycle + search + catalog + config)
- Project (18 controllers — budgets, documents, alerts, inspections, materials, warranties, change orders, daily logs)
- Closing (process + steps + documents + compensation)
- Listing (CRUD + lifecycle)
- Offer (CRUD + lifecycle + queries)
- Rental (asset + lease + maintenance + payment)
- Inspection (reports + items + form templates)
- CMS (content + types + revisions + tags + templates)
- Investment (deals + capital + goals + criteria + evaluations)
- MLS (RentCast integration)
- Evaluator (evaluations + comparables + simulations)
- Portfolio (CRUD + properties)
- Directory (providers + licenses)
- Materials (catalogs + lists + templates)
- Places (Google Places API)

### 4.5 Operational
- Task (CRUD + dashboard + templates + automation rules)
- Documents (versions + requirements + logical/physical copies + final packages)
- Participants (transaction + external contacts + flow roles + permissions)
- Ledger (events + access tracking + decision records)
- Appointments (CRUD + lifecycle + workflow)
- Operational files (CRUD + feed)
- Transaction records (CRUD + links)
- Notes (CRUD)
- Approvals (CRUD + workflow)

### 4.6 Analytics
- AI (chat + form assist + property analysis + 10 agents)
- Dashboards (11 role-based)
- Intelligence (investment calculators)
- Reports

### 4.7 Market
- CRM (leads + deals + tasks + pipeline + interactions)
- Marketing (campaigns + activities + metrics + contacts + uploads)
- Marketplace (search + listings)

### 4.8 Business
- Payments (Stripe adapter + checkout + webhooks)
- Subscriptions (plans + entitlements + billing)
- Advertising (campaigns + geo targeting)
- Commerce (products + prices)

### 4.9 Orchestration
- Workflow (flow templates + instance steps + SLA)
- Automation (lifecycle + operations + webhooks + run-logs)
- Rules (definitions + versions + evaluation logs)
- Scheduler (distributed locks + synchronized cron)

### 4.10 Engines
- Workflow engine
- Saga engine (distributed transactions)
- Outbox engine (reliable messaging)
- Idempotency engine (request deduplication)
- Query engine (generic processing)

---

## 5. Infrastructure Adapters

| Integration | Adapter | Status |
|-------------|---------|:------:|
| Firebase Auth | `iam.firebase-auth.adapter.ts` | ✅ |
| Firebase Storage | `file.storage.adapter.ts` | ✅ |
| Firebase Cloud Messaging | `communication.fcm-push.adapter.ts` | ✅ |
| Firestore | `utility.firestore.service.ts` | ✅ |
| DataConnect (GraphQL) | `utility.dataconnect.service.ts` | ✅ |
| Stripe (payments) | `payments.stripe.adapter.ts` | ✅ |
| Stripe (subscriptions) | `subscription.stripe.adapter.ts` | ✅ |
| SendGrid (email) | `communication.sendgrid-email.adapter.ts` | ✅ |
| Resend (email alt) | `communication.resend-email.adapter.ts` | ✅ |
| Twilio (SMS) | `communication.twilio-sms.adapter.ts` | ✅ |
| Google Gemini (AI) | `ai.gemini.adapter.ts` | ✅ |
| Serrot AI | `ai.serrot.adapter.ts` | ✅ |
| Google Places | `places.google.adapter.ts` | ✅ |
| RentCast (MLS) | `mls.rentcast.adapter.ts` | ✅ |
| Sharp (images) | `file.sharp-image-optimizer.adapter.ts` | ✅ |
| S3 (storage) | — | ❌ Planned |
| OpenAI (AI) | — | ❌ Not implemented |
| Anthropic (AI) | — | ❌ Not implemented |

---

## 6. Gap Analysis: What's Missing vs Directus

### 6.1 High Priority Gaps

| Gap | Impact | Effort |
|-----|--------|--------|
| **Deep relation queries** (`deep` nesting) | Cannot query nested relations in single request | Medium |
| **Relation subqueries** (`_some`, `_none`) | Cannot filter by related entity existence | Medium |
| **GROUP BY / aggregate** (full) | Limited analytics queries | Low |
| **Advanced policy merge** (and/or/intersection) | Complex multi-role permission scenarios | High |
| **Policy caching** | Performance under high load | Medium |
| **Flow operations** (condition, HTTP, sub-flows, item CRUD, mail, notification) | Limited automation capabilities | High |
| **MCP Server** | No Model Context Protocol support | Medium |
| **Redis pub/sub for WebSocket** | Single-instance only for real-time | Medium |
| **Permission-aware caching** | No HTTP cache for read-heavy endpoints | Medium |
| **Export formats** (CSV, XML, YAML) | No bulk export capability | Low |

### 6.2 Medium Priority Gaps

| Gap | Impact | Effort |
|-----|--------|--------|
| **Field metadata table** | No self-describing UI forms | High |
| **Relation metadata table** | No automatic relation pickers | High |
| **Runtime collection creation** | No dynamic schema | High |
| **Per-collection accountability config** | All collections track audit uniformly | Low |
| **Nested O2M parent revision** | Revision hierarchy for complex mutations | Medium |
| **Activity time-window queries** | No historical audit pagination | Low |
| **Geometry filters** (`_intersects`) | No geo queries | Low |
| **JSON filters** (`_json`) | No JSON-specific queries | Low |
| **Presets on writes** | No default value injection from policy | Low |
| **OpenAI/Anthropic providers** | Limited AI model options | Medium |
| **S3/GCS/Azure storage drivers** | Limited storage options | Low |
| **TusDriver (resumable upload)** | Large file upload reliability | Medium |

### 6.3 Low Priority Gaps

| Gap | Impact | Effort |
|-----|--------|--------|
| Collaborative editing | Real-time co-editing | High |
| Sandboxed extensions | Plugin isolation | High |
| Runtime extension loading | Hot-reload plugins | High |
| GraphQL auto-generation | Schema-driven API | High |
| Migrations/Seeds (Directus-style) | Schema versioning | Medium |
| Registration rate limiting | Brute-force protection | Low |

---

## 7. Recommendations

### Phase 1: Query Power (2-3 weeks)
1. Add `deep` nesting to `QueryDslDto` for relation traversal
2. Implement `_some` / `_none` relation subqueries
3. Complete aggregate functions (count, sum, avg, min, max per field)

### Phase 2: Flow Operations (2-3 weeks)
1. Implement `condition` operation (parseFilter + validatePayload)
2. Implement `request` operation (HTTP calls via axios)
3. Implement `trigger` operation (sub-flow execution)
4. Implement `item.create` / `item.update` / `item.delete` operations
5. Implement `mail` and `notification` operations (delegate to existing modules)

### Phase 3: Advanced Security (2 weeks)
1. Add policy caching by hash
2. Implement permission merge strategies (and/or/intersection)
3. Add permission-aware HTTP caching

### Phase 4: Real-Time Scale (1-2 weeks)
1. Add Redis pub/sub adapter for WebSocket bus decoupling
2. Implement per-event query re-sanitization

### Phase 5: AI Ecosystem (2-3 weeks)
1. Implement MCP Server on top of existing tool registry
2. Add OpenAI provider adapter
3. Add Anthropic provider adapter
4. Expand tool types (items, files, flows, schema)

### Phase 6: Self-Describing Schema (3-4 weeks)
1. Create `field_metadata` table/collection
2. Create `relation_metadata` table/collection
3. Build generic CRUD from metadata
4. Auto-generate form UI from field metadata

---

## 8. Summary

The InvesNetwork backend already has **solid foundations** covering ~65% of Directus capabilities:

- ✅ **Strong areas**: Entity profiles, revisions, versions, automation (triggers + branching), storage abstraction, AI tool registry, query DSL (basic), RBAC + row scoping, WebSocket contracts
- ⚠️ **Partial areas**: Filter operators (basic done, advanced missing), automation (triggers done, operations missing), AI (registry done, most tools/providers missing)
- ❌ **Missing areas**: Deep relation queries, advanced policy compilation, flow operations, MCP server, self-describing schema, permission-aware caching

The Angular frontend is **feature-complete** for the current backend capabilities, with 25+ feature modules covering marketplace, CRM, marketing, communications, network, evaluator, directory, calendar, tasks, profile, organizations, teams, payments, CMS, and AI chat.

---

*Generated: 2026-09-21*
*Source: Directus research (13 docs, 352 capabilities) + NestJS backend + Angular frontend*

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
