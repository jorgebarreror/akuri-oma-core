---
file: 01-order-creation-flow.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 01_ORDER_CREATION_FLOW
summary: 1. [Overview of Order Types](#1-overview-of-order-types)
category: flows
scope: the flows specification
---

# InvesNetwork — Detailed Order Creation Flow

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. [Overview of Order Types](#1-overview-of-order-types)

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

WRITE INFO: > **Version:** 1.0  
> **Date:** 2026-09-21  
> **Scope:** All "order"-type entities across the InvesNetwork platform  
> **Stack:** NestJS + Firebase Auth + Firestore + DataConnect (Postgres) + Stripe

---

## Table of Contents

1. [Overview of Order Types](#1-overview-of-order-types)
2. [Database Entities](#2-database-entities)
3. [Flow 1: Subscription Checkout](#3-flow-1-subscription-checkout)
4. [Flow 2: Flow Activation Billing](#4-flow-2-flow-activation-billing)
5. [Flow 3: ProjectChangeOrder](#5-flow-3-projectchangeorder)
6. [Flow 4: PropertyOffer](#6-flow-4-propertyoffer)
7. [Flow 5: Closing Service Order](#7-flow-5-closing-service-order)
8. [Roles and Permissions Matrix](#8-roles-and-permissions-matrix)
9. [Overall Architecture Diagram](#9-overall-architecture-diagram)

---

## 1. Overview of Order Types

InvesNetwork does not have a single generic "Order" entity. There are **5 specialized order types**:

| Type | Entity | Domain | Purpose |
|------|--------|--------|---------|
| **Subscription** | `UserSubscription` + `Transaction` | Business/Payments | Plan purchase (Stripe checkout) |
| **Flow Activation** | `BillingEvent` + `Transaction` | Business/Subscription | Charge for activating a real-estate workflow |
| **Change Order** | `ProjectChangeOrder` | Industry/Project | Scope/budget modification |
| **Offer** | `PropertyOffer` | Financial | Property purchase offer |
| **Closing Service** | `ClosingProcess` (fields) | Industry/Closing | Ordering title/insurance services |

---

## 2. Database Entities

### 2.1 Transaction (Financial Engine)

```graphql
type Transaction @table(name: "transactions") {
  id: UUID!
  user: User!                        # User making the payment
  subscription: UserSubscription     # Associated subscription (nullable)
  amountCents: Int!                  # Amount in cents
  currencyCode: String!              # ISO 4217 (e.g. "USD")
  gatewayRef: String                 # Reference ID in Stripe
  workflowStatus: String!            # PENDING | SUCCESS | FAILED
  recordStatus: String!              # ACTIVE | INACTIVE | ARCHIVED | DELETED
  description: String
  createdAt / createdBy / updatedAt / updatedBy / deletedAt / deletedBy
}
```

### 2.2 UserSubscription

```graphql
type UserSubscription @table(name: "subscriptions") {
  id: UUID!
  user: User!
  product: CommercialProduct!        # Purchased plan
  price: CommercialPrice             # Plan price
  gateway: String!                   # STRIPE | MANUAL | BANK_TRANSFER | CRYPTO | PAYPAL
  gatewaySubscriptionId: String      # ID in Stripe
  workflowStatus: String!            # ACTIVE | CANCELLED | EXPIRED | PAID
  recordStatus: String!
  currentPeriodStart: Timestamp!
  currentPeriodEnd: Timestamp!
  cancelAtPeriodEnd: Boolean!
  createdAt / createdBy / updatedAt / updatedBy / deletedAt / deletedBy
}
```

### 2.3 CommercialProduct (Plan)

```graphql
type CommercialProduct @table(name: "commercial_products") {
  id: UUID!
  stripeProductId: String
  name: String!
  description: String
  active: Boolean!
  isSystemLocked: Boolean!
  metadata: String                   # JSON: allowedModules, addons
  imageUrl: String
  recordStatus / workflowStatus
  createdAt / createdBy / updatedAt / updatedBy / deletedAt / deletedBy
}
```

### 2.4 CommercialPrice

```graphql
type CommercialPrice @table(name: "commercial_prices") {
  id: UUID!
  product: CommercialProduct!
  stripePriceId: String
  amountCents: Int!
  currency: String!                  # "USD"
  type: String!                      # "recurring" | "one_time"
  interval: String                   # "month" | "year"
  active: Boolean!
  recordStatus / workflowStatus
  createdAt / createdBy / updatedAt / updatedBy / deletedAt / deletedBy
}
```

### 2.5 BillingEvent (Immutable Ledger)

```graphql
type BillingEvent @table(name: "billing_events") {
  id: UUID!
  organizationId: String!
  userId: String!
  eventType: String!                 # SUBSCRIPTION_CHARGE | TRANSACTION_FEE | ...
  eventSource: String!
  entityId: String
  entityType: String
  fileNumber: String
  amountCents: Int!
  currency: String!
  isDebit: Boolean!                  # true = charge, false = credit
  paymentIntentId: String
  invoiceId: String
  description: String
  metadata: Any
  occurredAt: Timestamp!
  recordStatus / workflowStatus      # PENDING | PAID | FAILED | REFUNDED | VOIDED
  createdAt / createdBy / updatedAt / updatedBy
}
```

### 2.6 ProjectChangeOrder

```graphql
type ProjectChangeOrder @table {
  id: UUID!
  project: Project!
  number: Int!
  title: String!
  description: String
  reason: String!                    # SCOPE_CHANGE | UNFORESEEN | CLIENT_REQUEST | ...
  status: String!                    # DRAFT → PROPOSED → APPROVED | REJECTED
  budgetImpact: Float!
  timelineImpactDays: Int
  proposedBy: User!
  approvedBy: User
  rejectedReason: String
  createdAt / updatedAt
}
```

### 2.7 PropertyOffer

```graphql
type PropertyOffer @table(name: "property_offers") {
  id: UUID!
  property: PropertyMaster!
  buyer: User!
  amountCents: Int!
  emdAmountCents: Int                # Earnest Money Deposit
  paymentMethod: String              # CASH | FINANCED
  message: String
  workflowStatus: String!            # PENDING | ACCEPTED | REJECTED | COUNTER_OFFER | CANCELLED | DRAFT
  recordStatus: String!
  counterAmountCents: Int
  counterMessage: String
  createdAt / updatedAt
  createdBy / updatedBy / deletedAt / deletedBy
}
```

### 2.8 ClosingProcess (Closing Service)

```graphql
type ClosingProcess @table(name: "closing_processes") {
  id: UUID!
  orderedServiceType: String         # TITLE_SEARCH | ESCROW | TITLE_INSURANCE | SURVEY
  orderedServiceProvider: String
  # ... other closing process fields ...
}
```

---

## 3. Flow 1: Subscription Checkout

### 3.1 Description

A user purchases a subscription plan. It uses **Stripe Checkout Sessions** to process the payment without exposing card data to the backend.

### 3.2 Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend
    participant API as API (NestJS)
    participant AUTH as Firebase Auth
    participant UC as Use Case
    participant PG as PaymentGateway
    participant DB as DataConnect
    participant STRIPE as Stripe
    participant WH as Webhook

    Note over U,WH: PHASE 1 — Checkout Session Creation

    U->>FE: Selects a plan, clicks "Subscribe"
    FE->>API: POST /subscriptions/checkout<br/>Authorization: Bearer [JWT]<br/>{ priceId, gateway: "STRIPE" }
    API->>AUTH: Verifies Firebase token
    AUTH-->>API: Valid token → req.user
    API->>UC: SubscriptionCreateCheckoutUseCase.execute(userId, priceId)
    UC->>DB: Looks up CommercialPrice by priceId
    DB-->>UC: { amountCents, product.name }
    UC->>PG: createCheckoutSession({ userId, amountCents, mode: 'subscription' })
    PG->>STRIPE: Create Checkout Session
    STRIPE-->>PG: { sessionId, url }
    PG-->>UC: { sessionId, url }
    UC->>DB: INSERT Transaction (status: PENDING, gatewayRef: sessionId)
    DB-->>UC: OK
    UC-->>API: { sessionId, url }
    API-->>FE: { checkoutUrl: url }

    Note over U,WH: PHASE 2 — Stripe Payment (off-platform)

    U->>STRIPE: Enters card details and confirms payment
    STRIPE-->>U: Payment processed

    Note over U,WH: PHASE 3 — Confirmation Webhook

    STRIPE->>WH: POST /payments/webhook<br/>Event: checkout.session.completed
    WH->>WH: Verifies Stripe signature
    WH->>UC: PaymentsHandlePaymentWebhookUseCase.execute(event)
    UC->>DB: UPSERT Transaction + OutboxEvent (atomic transaction)
    Note over DB: status: PENDING → SUCCESS<br/>+ Event queued for EventEmitter2
    DB-->>UC: OK
    UC-->>WH: { received: true }

    Note over U,WH: PHASE 4 — Subscription Activation

    WH->>WH: Outbox Relay dispatches event
    WH->>UC: SubscriptionPaymentSuccessListener.on(event)
    UC->>DB: UPSERT UserSubscription (status: ACTIVE)
    DB-->>UC: OK
    UC->>DB: UPSERT BillingEvent (eventType: SUBSCRIPTION_CHARGE)
    DB-->>UC: OK
```

### 3.3 Flow States (FSM)

```mermaid
stateDiagram-v2
    [*] --> PENDING: Create checkout session
    PENDING --> SUCCESS: Webhook checkout.session.completed
    PENDING --> FAILED: Webhook payment_intent.payment_failed
    SUCCESS --> REFUNDED: Webhook charge.refunded
    SUCCESS --> DISPUTED: Webhook charge.dispute.created
    FAILED --> PENDING: Retry payment

    state PENDING {
        [*] --> AwaitingPayment
    }
    state SUCCESS {
        [*] --> PaymentCompleted
    }
```

### 3.4 What the Frontend Receives

| Moment | Endpoint | Response |
|--------|----------|----------|
| When creating the session | `POST /subscriptions/checkout` | `{ checkoutUrl: "https://checkout.stripe.com/..." }` |
| After payment | Redirect to `returnUrl` | Frontend calls `GET /subscriptions/my` |
| Check status | `GET /subscriptions/my` | `{ id, plan, status: "ACTIVE", currentPeriodEnd, ... }` |

### 3.5 What Is Stored in the Database

| Table | Key Fields | Final Status |
|-------|------------|--------------|
| `transactions` | userId, amountCents, gatewayRef, workflowStatus | `SUCCESS` |
| `subscriptions` | userId, productId, gatewaySubscriptionId, workflowStatus | `ACTIVE` |
| `billing_events` | userId, eventType, amountCents, isDebit | `PAID` |

---

## 4. Flow 2: Flow Activation Billing

### 4.1 Description

When a user activates a real-estate workflow (purchase, sale, etc.), the system checks whether their plan includes it. If it does not, or the limit is exceeded, an additional fee is charged.

### 4.2 Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend
    participant API as API (NestJS)
    participant UC as UseCase (Activate Flow)
    participant ENT as EntitlementService
    participant EVT as EventEmitter2
    participant PAY as Payments Module
    participant DB as DataConnect

    U->>FE: Activates workflow (e.g. "Start property purchase")
    FE->>API: POST /transaction-records<br/>{ propertyId, transactionType: "PURCHASE" }
    API->>UC: TransactionRecordCreateUseCase.execute()

    UC->>DB: INSERT TransactionRecord (status: DRAFT)
    DB-->>UC: OK

    UC->>ENT: FlowActivationBillingService.processFlowActivation({ orgId, workflowType: "PURCHASE" })
    ENT->>ENT: checkEntitlement(orgId, 'flow', { workflowType })

    alt Plan includes the flow (within the limit)
        ENT->>DB: consume(orgId, 'flow_activation', 1)
        DB-->>UC: OK
        ENT-->>UC: { charged: false, remaining: N }
        UC->>EVT: emit(BILLING_FLOW_ACTIVATED, { charged: false })
WRITE INFO:     else Beyond the plan limit
        ENT-->>UC: { isEntitled: false }
        UC->>EVT: emit(BILLING_CHARGE_FLOW_ACTIVATION, { amountCents: 7900 })
        Note over EVT: Payments module listens for the event
        EVT->>PAY: Handles BILLING_CHARGE_FLOW_ACTIVATION
        PAY->>DB: INSERT Transaction (PENDING) + Stripe charge
        PAY->>EVT: emit(BILLING_FLOW_ACTIVATED, { charged: true, amountCents: 7900 })
WRITE INFO:     end

    UC-->>API: TransactionRecord created
    API-->>FE: { id, recordNumber, status: "IN_PROGRESS" }
```

### 4.3 Price Matrix

| Workflow Type | Price (cents) | Description |
|---------------|----------------|-------------|
| PURCHASE | $79.00 (7900) | Property purchase flow |
| SELLING | $79.00 (7900) | Property sale flow |
| ATTORNEY | $99.00 (9900) | Legal flow |
| LENDER | $199.00 (19900) | Lender flow |
| AGENT | $0.00 (0) | Included in plan |
| MASTER | $0.00 (0) | Included in plan |

### 4.4 Flow States

```mermaid
stateDiagram-v2
    [*] --> CheckingEntitlement
    CheckingEntitlement --> WithinPlan: isEntitled = true
    CheckingEntitlement --> OutsidePlan: isEntitled = false
    WithinPlan --> RecordingUsage: consume() → charged: false
    OutsidePlan --> ChargingExtra: emit BILLING_CHARGE
    ChargingExtra --> PaymentPending: Transaction PENDING
    PaymentPending --> PaymentSucceeded: Webhook SUCCESS
    PaymentPending --> PaymentFailed: Webhook FAILED
    RecordingUsage --> [*]
    PaymentSucceeded --> [*]
```

---

## 5. Flow 3: ProjectChangeOrder

### 5.1 Description

A change order in a construction project modifies the scope, budget or schedule. It requires workflow approval before being applied.

### 5.2 Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant CONTRATISTA as Contractor
    participant FE as Frontend
    participant API as API (NestJS)
    participant UC as Use Case
    participant DB as DataConnect
    participant CLIENTE as Client/Owner
    participant EVT as EventEmitter2

    Note over CONTRATISTA,EVT: PHASE 1 — Create Change Order (DRAFT)

    CONTRATISTA->>FE: Creates a change order with description and amount
    FE->>API: POST /projects/:id/change-orders<br/>{ title, description, reason, budgetImpact, timelineImpactDays }
    API->>UC: ChangeOrderCreateUseCase.execute()
    UC->>DB: INSERT ProjectChangeOrder (status: DRAFT, proposedBy: userId)
    DB-->>UC: OK
    UC-->>API: { id, number, status: "DRAFT" }
    API-->>FE: Change Order created (draft)

    Note over CONTRATISTA,EVT: PHASE 2 — Propose (DRAFT → PROPOSED)

    CONTRATISTA->>FE: Sends for review
    FE->>API: POST /projects/:id/change-orders/:id/propose
    API->>UC: ChangeOrderProposeUseCase.execute()
    UC->>DB: UPDATE status: DRAFT → PROPOSED, proposedAt: now()
    DB-->>UC: OK
    UC->>EVT: emit(CHANGE_ORDER_PROPOSED, { projectId, changeOrderId })
    EVT-->>UC: OK
    UC-->>API: OK
    API-->>FE: Change Order proposed

    Note over CONTRATISTA,EVT: PHASE 3 — Review and Decision

    CLIENTE->>FE: Reviews the change order
    alt Approved
        CLIENTE->>FE: Approves
        FE->>API: POST /projects/:id/change-orders/:id/approve
        API->>UC: ChangeOrderApproveUseCase.execute()
        UC->>DB: UPDATE status: PROPOSED → APPROVED, approvedBy, approvedAt
        DB-->>UC: OK
        UC->>DB: UPDATE Project.revisedBudget += budgetImpact
        DB-->>UC: OK
        UC->>EVT: emit(CHANGE_ORDER_APPROVED)
        UC-->>API: OK
        API-->>FE: Change Order approved
WRITE INFO:     else Rejected
        CLIENTE->>FE: Rejects with a reason
        FE->>API: POST /projects/:id/change-orders/:id/reject<br/>{ rejectedReason }
        API->>UC: ChangeOrderRejectUseCase.execute()
        UC->>DB: UPDATE status: PROPOSED → REJECTED, rejectedReason
        DB-->>UC: OK
        UC->>EVT: emit(CHANGE_ORDER_REJECTED)
        UC-->>API: OK
        API-->>FE: Change Order rejected
WRITE INFO:     end
```

### 5.3 Flow States (FSM)

```mermaid
stateDiagram-v2
    [*] --> DRAFT: Create change order
    DRAFT --> PROPOSED: propose()
    PROPOSED --> APPROVED: approve()
    PROPOSED --> REJECTED: reject()

    state DRAFT {
        [*] --> Draft
        Draft --> Editable: Can be edited
    }
    state PROPOSED {
        [*] --> UnderReview
        UnderReview --> AwaitingApproval: Waiting for the client's decision
    }
    state APPROVED {
        [*] --> Applied
        Applied --> BudgetUpdated: revisedBudget += impact
    }
    state REJECTED {
        [*] --> Rejected
    }
```

### 5.4 Transition Rules

| Transition | Use Case | Guard (Rule) |
|-----------|----------|----------------|
| `→ DRAFT` | `change-order.create` | Authenticated users only |
| `DRAFT → PROPOSED` | `change-order.propose` | Only if status == DRAFT |
| `PROPOSED → APPROVED` | `change-order.approve` | Only if status == PROPOSED, requires `approvedBy` |
| `PROPOSED → REJECTED` | `change-order.reject` | Only if status == PROPOSED, requires `rejectedReason` |

---

## 6. Flow 4: PropertyOffer

### 6.1 Description

A buyer submits an offer for a property. The seller can accept it, reject it or make a counter-offer.

### 6.2 Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant COMPRADOR as Buyer
    participant FE as Frontend
    participant API as API (NestJS)
    participant DB as DataConnect
    participant VENDEDOR as Seller
    participant EVT as EventEmitter2

    Note over COMPRADOR,EVT: PHASE 1 — Offer Submission

    COMPRADOR->>FE: Completes the offer form
    FE->>API: POST /property-offers<br/>{ propertyId, amountCents, emdAmountCents, paymentMethod, message }
    API->>DB: INSERT PropertyOffer (status: PENDING)
    DB-->>API: OK
    API->>EVT: emit(OFFER_SUBMITTED, { propertyId, offerId })
    EVT-->>API: OK
    API-->>FE: Offer submitted

    Note over COMPRADOR,EVT: PHASE 2 — Seller Decision

    VENDEDOR->>FE: Reviews the offer
    alt Accepted
        VENDEDOR->>FE: Accepts the offer
        FE->>API: PATCH /property-offers/:id { status: "ACCEPTED" }
        API->>DB: UPDATE status: PENDING → ACCEPTED
        DB-->>API: OK
        API->>EVT: emit(OFFER_ACCEPTED)
        API-->>FE: Offer accepted → Closing process starts
WRITE INFO:     else Rejected
        VENDEDOR->>FE: Rejects the offer
        FE->>API: PATCH /property-offers/:id { status: "REJECTED" }
        API->>DB: UPDATE status: PENDING → REJECTED
        DB-->>API: OK
        API->>EVT: emit(OFFER_REJECTED)
        API-->>FE: Offer rejected
WRITE INFO:     else Counter-offer
        VENDEDOR->>FE: Sends a counter-offer
        FE->>API: PATCH /property-offers/:id<br/>{ status: "COUNTER_OFFER", counterAmountCents, counterMessage }
        API->>DB: UPDATE status: PENDING → COUNTER_OFFER
        DB-->>API: OK
        API->>EVT: emit(OFFER_COUNTERED)
        API-->>FE: Counter-offer sent to the buyer
WRITE INFO:     end
```

### 6.3 Flow States (FSM)

```mermaid
stateDiagram-v2
    [*] --> DRAFT: Create draft
    DRAFT --> PENDING: Submit offer
    PENDING --> ACCEPTED: Seller accepts
    PENDING --> REJECTED: Seller rejects
    PENDING --> COUNTER_OFFER: Seller counters
    COUNTER_OFFER --> ACCEPTED: Buyer accepts the counter-offer
    COUNTER_OFFER --> REJECTED: Buyer rejects
    COUNTER_OFFER --> COUNTER_OFFER: New counter-offer
    PENDING --> CANCELLED: Buyer cancels
    ACCEPTED --> [*]: Closing process starts
```

---

## 7. Flow 5: Closing Service Order

### 7.1 Description

During the closing process of a real-estate transaction, external services are ordered (title search, escrow, title insurance, survey).

### 7.2 Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant PARTICIPANTE as Participant
    participant FE as Frontend
    participant API as API (NestJS)
    participant UC as Use Case
    participant DB as DataConnect
    participant PROVEEDOR as External Provider

    PARTICIPANTE->>FE: Requests a closing service
    FE->>API: POST /closings/:id/order-service<br/>{ serviceType: "TITLE_SEARCH", providerName: "Old Republic" }
    API->>UC: ClosingOrderTitleServiceUseCase.execute()
    UC->>DB: UPDATE ClosingProcess<br/>orderedServiceType: "TITLE_SEARCH"<br/>orderedServiceProvider: "Old Republic"
    DB-->>UC: OK
    UC-->>API: ClosingProcess updated
    API-->>FE: Service ordered

    Note over PROVEEDOR: External provider processes the service

    PROVEEDOR->>API: Callback / manual update
    API->>DB: UPDATE ClosingProcess with the result
    DB-->>API: OK
    API-->>FE: Service completed
```

### 7.3 Service Types

| serviceType | Description | Typical Provider |
|-------------|-------------|-------------------|
| `TITLE_SEARCH` | Title search | Old Republic, First American |
| `ESCROW` | Escrow service | Escrow companies |
| `TITLE_INSURANCE` | Title insurance | Title insurance companies |
| `SURVEY` | Survey | Survey companies |

---

## 8. Roles and Permissions Matrix

### 8.1 Authentication

All endpoints require a valid **Firebase Auth Token** (`@UseGuards(AuthGuard('firebase'))`).

### 8.2 Roles by Order Type

| Order Type | Create | View | Approve/Reject | Admin |
|---------------|-------|-----|------------------|-------|
| **Subscription Checkout** | Any authenticated user | Own user only | N/A (automatic via Stripe) | View all |
| **Flow Activation** | Any authenticated user | Own organization only | N/A (automatic via entitlement) | View all |
| **ProjectChangeOrder** | Contractor/Project Manager | Project members | Client/Owner | View all, edit all |
| **PropertyOffer** | Registered buyer | Buyer + Seller | Seller (accept/reject) | View all |
| **Closing Service** | Closing participant | Closing participants | N/A | View all |

### 8.3 Detailed Access Control

```
Firebase Token
  └── req.user = { id, email, roles }
        ├── roles.includes('ADMIN')      → Full access
        ├── roles.includes('SUPER-ADMIN') → Full access + plan management
        └── roles.includes('USER')        → Access to own resources
```

---

## 9. Overall Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend (Angular)"
        FE_UI[UI Components]
        FE_SVC[HTTP Services]
        FE_STATE[State Management]
WRITE INFO:     end

    subgraph "API Gateway (NestJS)"
        GUARD[AuthGuard Firebase]
        CTRL[Controllers]
        UC[Use Cases]
        EVT[EventEmitter2]
WRITE INFO:     end

    subgraph "Persistence (DataConnect)"
        DB[(Postgres)]
        OUTBOX[Outbox Table]
WRITE INFO:     end

    subgraph "External Services"
        STRIPE[Stripe]
        FIREBASE[Firebase Auth]
WRITE INFO:     end

    subgraph "Domain Modules"
        PAY[Payments Module]
        SUB[Subscription Module]
        PROJ[Project Module]
        CLOSING[Closing Module]
        OFFER[Offer Module]
        BIZ[Business Domain]
WRITE INFO:     end

    FE_UI --> FE_SVC --> FE_STATE
    FE_STATE -->|HTTP| GUARD --> CTRL
    CTRL --> UC
    UC --> DB
    UC --> EVT
    EVT --> PAY
    EVT --> SUB
    EVT --> PROJ
    UC --> OUTBOX
    OUTBOX -->|Relay| EVT
    GUARD --> FIREBASE
    PAY --> STRIPE
    SUB --> STRIPE
    PAY --> DB
    SUB --> DB
    PROJ --> DB
    CLOSING --> DB
    OFFER --> DB
```

### 9.1 Transactional Outbox Pattern

Every write that produces a domain event uses **upsertWithOutboxEvent**:

```
┌─────────────────────────────────────────────────┐
│ DataConnect @transaction (atomic)               │
│                                                 │
│  1. UPSERT Transaction                          │
│  2. INSERT OutboxEvent (domain event)           │
│                                                 │
│  → Both commit or neither does                  │
└─────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────┐
│ Outbox Relay (background job)                   │
│                                                 │
│  3. Reads pending events                        │
│  4. Dispatches to EventEmitter2                 │
│  5. Marks as processed                          │
└─────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────┐
│ Listeners (cross-module)                        │
│                                                 │
│  - SubscriptionPaymentSuccessListener           │
│  - MarketingPaymentSuccessListener              │
│  - IamSubscriptionListener                      │
│  - FlowActivationBillingService                 │
└─────────────────────────────────────────────────┘
```

### 9.2 Dual-Status Pattern (Akuri-OMA)

Every entity has **two independent statuses**:

| Field | Type | Purpose | Example |
|-------|------|-----------|---------|
| `recordStatus` | RecordStatus | Structural lifecycle | ACTIVE, INACTIVE, DELETED, ARCHIVED |
| `workflowStatus` | WorkflowStatus (own enum) | Business process | PENDING, SUCCESS, FAILED |

**Example in Transaction:**
- `recordStatus: ACTIVE` + `workflowStatus: PENDING` → Payment active, awaiting confirmation
- `recordStatus: ACTIVE` + `workflowStatus: SUCCESS` → Payment completed
- `recordStatus: DELETED` + `workflowStatus: SUCCESS` → Payment soft-deleted but successful

---

## Appendix: API Endpoints

### Subscription Checkout

| Method | Route | Description |
|--------|------|-------------|
| `GET` | `/subscriptions/plans` | List available plans |
| `POST` | `/subscriptions/checkout` | Create checkout session |
| `GET` | `/subscriptions/my` | Get my current subscription |
| `GET` | `/subscriptions/portal` | Link to the Stripe portal |

### Payments (Money Engine)

| Method | Route | Description |
|--------|------|-------------|
| `POST` | `/payments/checkout/session` | Create checkout session (one-time) |
| `POST` | `/payments/direct` | Register direct payment (cash/bank) |
| `POST` | `/payments/webhook` | Stripe webhook |
| `GET` | `/payments/my/transactions` | Transaction history |

### Project Change Orders

| Method | Route | Description |
|--------|------|-------------|
| `POST` | `/projects/:id/change-orders` | Create change order |
| `GET` | `/projects/:id/change-orders` | List change orders |
| `PATCH` | `/projects/:id/change-orders/:id` | Update change order |
| `POST` | `/projects/:id/change-orders/:id/propose` | Propose (DRAFT→PROPOSED) |
| `POST` | `/projects/:id/change-orders/:id/approve` | Approve (PROPOSED→APPROVED) |
| `POST` | `/projects/:id/change-orders/:id/reject` | Reject (PROPOSED→REJECTED) |

### Property Offers

| Method | Route | Description |
|--------|------|-------------|
| `POST` | `/property-offers` | Create offer |
| `GET` | `/property-offers/:id` | View offer |
| `PATCH` | `/property-offers/:id` | Update (accept/reject/counter-offer) |

### Closing Services

| Method | Route | Description |
|--------|------|-------------|
| `POST` | `/closings/:id/order-service` | Order a closing service |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
