---
file: 26-payments-subscriptions.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 26_PAYMENTS_SUBSCRIPTIONS
summary: A **financial system** that handles payment processing, subscription management, and billing. It integrates with Stripe for payment processing and manages th
category: nestjs
scope: the nestjs specification
---

# Payments & Subscriptions

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A **financial system** that handles payment processing, subscription management, and billing. It integrates with Stripe for payment processing and manages the full lifecycle of customer subscriptions — from plan selection to recurring billing to cancellation.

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

WRITE INFO: ## What it is

A **financial system** that handles payment processing, subscription management, and billing. It integrates with Stripe for payment processing and manages the full lifecycle of customer subscriptions — from plan selection to recurring billing to cancellation.

## What it does

- **Payment Processing**: Accept payments via Stripe (credit cards, bank transfers)
- **Checkout Sessions**: Secure payment pages hosted by Stripe
- **Subscription Management**: Create, upgrade, downgrade, and cancel subscriptions
- **Plan Management**: Define subscription tiers (FREE, PROFESSIONAL, INVESTOR, VIP) with different features
- **Entitlements**: Track what features each subscription tier includes
- **Webhook Handling**: Process Stripe events (payment succeeded, subscription updated, etc.)
- **Transaction History**: Complete log of all financial transactions
- **Manual Payments**: Support for offline payments (bank transfer, check)

### Subscription tiers

| Tier | Price | Features |
|------|-------|----------|
| FREE | $0 | Basic access, limited listings |
| PROFESSIONAL | $$ | Full marketplace, CRM, analytics |
| INVESTOR | $$$ | Investment tools, portfolios, evaluations |
| VIP | $$$$ | Everything + priority support + custom features |

## How it's implemented

1. **PaymentsModule** handles payment CRUD, checkout, and webhooks
2. **SubscriptionModule** manages plans, subscriptions, and entitlements
3. **StripeAdapter** integrates with Stripe's API for payment processing
4. **PaymentWebhookController** processes Stripe webhook events
5. **EntitlementService** checks what features a user's subscription includes
6. **CheckoutController** creates Stripe checkout sessions for secure payment

### How a subscription works

1. User selects the PROFESSIONAL plan
2. System creates a Stripe checkout session
3. User enters payment details on Stripe's hosted page
4. Stripe processes the payment
5. Stripe sends a webhook to the system
6. System creates the subscription entity and activates entitlements
7. User now has access to PROFESSIONAL features

## Why it matters

- **Revenue**: Subscriptions are the platform's business model
- **User trust**: Stripe is a trusted, PCI-compliant payment processor
- **Flexibility**: Multiple tiers serve different customer segments
- **Automation**: Recurring billing is handled automatically
- **Transparency**: Users can see their subscription status and billing history

## Technical reasons

- Stripe integration handles all PCI compliance (no credit card data touches our servers)
- Webhook-based architecture means the system reacts to payment events, not polling
- Entitlement service decouples subscription plans from feature access logic
- The adapter pattern allows adding alternative payment providers (PayPal, etc.) without changing business code
- Manual payment support handles edge cases (enterprise contracts, bank transfers)

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
