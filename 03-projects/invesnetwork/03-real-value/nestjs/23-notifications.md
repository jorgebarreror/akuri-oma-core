---
file: 23-notifications.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 23_NOTIFICATIONS
summary: A **multi-channel notification system** that delivers messages to users through their preferred channel — email, SMS, push notification, or in-app notificati
category: nestjs
scope: the nestjs specification
---

# Notifications (Email, SMS, Push, In-App)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A **multi-channel notification system** that delivers messages to users through their preferred channel — email, SMS, push notification, or in-app notification. The system handles template management, delivery tracking, and provider abstraction.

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

A **multi-channel notification system** that delivers messages to users through their preferred channel — email, SMS, push notification, or in-app notification. The system handles template management, delivery tracking, and provider abstraction.

## What it does

- **Email**: Send emails via SendGrid or Resend providers
- **SMS**: Send text messages via Twilio
- **Push Notifications**: Send mobile push via Firebase Cloud Messaging (FCM)
- **In-App Notifications**: Show notifications within the platform UI
- **Templates**: Reusable message templates with variable substitution
- **Delivery Tracking**: Log every sent message with status and timing
- **Scheduled Delivery**: Queue messages for delayed sending

### Notification channels

| Channel | Provider | Use case |
|---------|----------|----------|
| Email | SendGrid / Resend | Welcome emails, password resets, marketing |
| SMS | Twilio | OTP codes, urgent alerts |
| Push | FCM | Real-time mobile alerts |
| In-App | Custom | Activity feeds, task assignments |

## How it's implemented

1. **Provider adapters** (`SendgridEmailAdapter`, `ResendEmailAdapter`, `TwilioSmsAdapter`, `FcmPushAdapter`) handle the actual sending
2. **Email/SMS/Push modules** each have their own controller, entity, and adapter
3. **Template entities** store message templates with variable placeholders
4. **Delivery record entities** log every sent message (recipient, content, status, timestamp)
5. **Delivery services** (`EmailDeliveryService`, `SmsDeliveryService`, `PushDeliveryService`) orchestrate template rendering and sending
6. **Notification entity** provides a unified in-app notification model

### How a notification is sent

1. Business event occurs (e.g., new task assigned)
2. Module calls `NotificationSenderPort.send({ userId, type, message })`
3. The adapter determines the user's preferred channel
4. Template is rendered with the event data
5. Message is sent via the appropriate provider
6. Delivery record is created in the database
7. In-app notification is also created for the notification center

## Why it matters

- **User reach**: Users receive important updates on their preferred channel
- **Reliability**: Multiple providers provide fallback (SendGrid down → Resend)
- **Tracking**: Delivery records prove messages were sent
- **Templates**: Consistent messaging without code changes
- **Compliance**: Opt-in/opt-out preferences are respected

## Technical reasons

- Provider abstraction (port/adapter) means switching providers requires only a new adapter
- Separate modules per channel allow independent scaling and configuration
- Delivery records in the database enable auditing and debugging
- Template entities allow non-developers to edit message content
- The notification sender port decouples business logic from delivery mechanics

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
