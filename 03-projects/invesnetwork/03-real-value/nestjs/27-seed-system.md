# Seed System

## What it is

A system for **populating the database with initial data** — roles, permissions, plans, demo data, and test fixtures. It runs automatically on first startup and can be triggered manually for development and testing.

## What it does

- **Bootstrap Data**: Creates essential data on first run (roles, permissions, subscription plans)
- **Demo Data**: Populates realistic test data (properties, listings, users, tasks)
- **Development Fixtures**: Creates sample data for developers to work with
- **Idempotent**: Running seeds multiple times doesn't create duplicates
- **Environment-Gated**: Seed endpoints are only accessible in development/localhost
- **28 Seed Controllers**: One per data domain (properties, listings, CRM, tasks, etc.)

### Seed categories

| Category | Purpose | When it runs |
|----------|---------|-------------|
| Bootstrap | Roles, permissions, plans | First startup |
| System | Platform configuration | First startup |
| Demo | Realistic test data | On-demand |
| Development | Developer fixtures | On-demand |

## How it's implemented

1. **BootstrapModule** runs on application startup, creating essential data if it doesn't exist
2. **SeedEngine** orchestrates seed execution with dependency ordering
3. **28 Seed Controllers** each handle seeding for a specific domain
4. **Seed guards** (`SeedLocalhostGuard`, `SeedDevelopmentGuard`) protect seed endpoints
5. **Seed data adapters** interface with the database to insert records
6. **Idempotency checks** prevent duplicate creation (check before insert)

### How bootstrap works

1. Application starts
2. `BootstrapService` checks: do roles exist in the database?
3. If no → create ADMIN, USER, AGENT roles with permissions
4. If yes → skip (already seeded)
5. Same for subscription plans, system configuration, etc.

## Why it matters

- **Onboarding**: New deployments get essential data automatically
- **Development**: Developers get realistic test data without manual setup
- **Testing**: Consistent test fixtures across environments
- **Demo**: Sales can demo the platform with populated data
- **Reliability**: Idempotent seeds are safe to run multiple times

## Technical reasons

- Idempotent design (check-before-insert) prevents duplicate data on re-runs
- Environment guards prevent seed endpoints from being accessible in production
- The seed engine handles dependency ordering (roles before users, plans before subscriptions)
- Per-domain seed controllers allow independent development and testing
- The bootstrap module runs at application startup, ensuring essential data is always present
