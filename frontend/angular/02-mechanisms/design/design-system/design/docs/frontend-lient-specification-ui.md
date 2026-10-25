---
file: frontend-lient-specification-ui.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: FRONTEND_LIENT_SPECIFICATION_UI
summary: >-
  **Document:** UX-PROMPT-001
category: docs
scope: the docs specification
---

# INVESNETWORK™ MASTER UX/UI WIREFRAME DESIGN PROMPT

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: **Document:** UX-PROMPT-001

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

WRITE INFO: **Document:** UX-PROMPT-001  
**Version:** 1.1  
**Status:** Design execution directive  
**Platform:** InvesNetwork™  
**Scope:** 10 products · 22 production blocks · 324+ logical screens  
**Standard:** Enterprise SaaS / Fortune 500-quality UX/UI  

---

## 1. ROLE AND MANDATE

Act as a Principal Product Designer and UX Architect with extensive experience designing high-complexity enterprise platforms for Fortune 500 companies, regulated financial services, real estate transactions, workflow automation, artificial intelligence, document management and multi-role collaboration.

Your assignment is to design the complete InvesNetwork™ platform as one coherent operating system. Do not design ten disconnected applications or a collection of attractive dashboards. Every screen must belong to an intentional user flow, use the shared platform architecture and guide the user toward the next correct action.

The required standard is:

- Enterprise-grade clarity and operational credibility.
- High-end, custom-built visual language.
- Fast comprehension despite complex workflows.
- Consistent behavior across products, roles and devices.
- Accessibility, security, permissions and auditability built into the experience.
- Production-ready organization for engineering handoff.

The platform must feel like a proprietary real estate operating system—not a generic CRM, listing portal, Zillow clone, WordPress template or collection of SaaS cards.

## 2. AUTHORITATIVE SOURCES

Before designing, review and align the work with the latest approved versions of:

1. DTA-000 — InvesNetwork™ Enterprise Design Master Manual.
2. InvesNetwork™ Design Manual & MVP Screen Registry.
3. IFS-004 — InvesFlow Operating System powered by Flow Engine — FINAL v1.0.
4. InvesNetwork™ DTA Master Technical Architecture.
5. InvesNetwork™ Logo and Visual Identity Manual — FINAL v1.1.
6. Approved Design System v1.0, UI component references and Figma library.
7. Approved and frozen Buyer Console, dual-left navigation, calendar and Buyer Property Profile references.
8. Approved product-specific DTA documents and later approved amendments.

When documents conflict, apply this priority:

1. Most recent explicitly approved and frozen decision.
2. Product-specific final DTA.
3. DTA-000 Enterprise Design Master Manual.
4. Screen Registry.
5. Earlier drafts and exploratory concepts.

Never reinterpret or replace an approved screen unless the change is expressly authorized. Preserve the official master rule:

> Design by module. Review by screen. Approve by version. Freeze before development.

## 3. PRODUCT DEFINITION

InvesNetwork™ is an AI-powered real estate operating system that connects property discovery, evaluation, financing, professional collaboration, inspections, documents, tasks, transactions, rentals and business acquisitions around persistent records and role-based workflows.

It is not merely a marketplace. Its differentiating experience is the connection between:

- Property Intelligence Record.
- Universal File and Transaction Record.
- InvesFlow™ and Flow Engine.
- Task Engine and calendar.
- Role Views and controlled collaboration.
- InvesAgent™ recommendations.
- Documents, decisions, approvals and immutable audit history.
- Verified Action Portfolio™ and persistent operational records.

The user should always understand:

1. Where am I?
2. What is the current status?
3. What requires my attention?
4. What is the next correct action?
5. Who is responsible?
6. What information or document is missing?
7. What decision was made and how is it recorded?

## 4. COMPLETE PRODUCT SCOPE

Design the following ten customer-facing products. Shared engines must be experienced consistently and must not be recreated independently inside every product.

| Code | Product | Primary UX responsibility | Logical screens |
|---|---|---|---:|
| DTA-101 | InvesAgent™ | AI assistance, summaries, recommendations, document intelligence and approval-aware actions | 14 |
| DTA-102 | InvesFlow™ | Transaction and workflow operating system with role-specific workspaces | 32 |
| DTA-103 | InvesMarket™ | Marketplace, discovery, listings, maps, saved searches, showings and offers | 28 |
| DTA-104 | InvesValue™ | Valuation, comparables, ROI, scope, budgets and scenario analysis | 24 |
| DTA-105 | InvesCapital™ | Loan requests, lender matching, underwriting, conditions, draws, servicing and payoff | 34 |
| DTA-106 | InvesConnect™ | Professional network, communication, CRM, service requests and controlled collaboration | 26 |
| DTA-107 | InvesPassport™ | Identity, credentials, permissions, reputation and portable profile | 18 |
| DTA-108 | InvesInspect™ | Inspection requests, assignments, field evidence, reports and quality control | 22 |
| DTA-109 | InvesRental™ | Properties, units, tenants, leases, payments, maintenance and recurring operations | 30 |
| DTA-110 | InvesBiz™ | Business opportunities, confidential disclosure, valuation, due diligence and closing | 28 |
|  | **Product subtotal** |  | **256** |

Shared platform scope:

| Shared system | Logical screens |
|---|---:|
| Authentication and onboarding | 10 |
| Global dashboards and role switching | 8 |
| Task Engine and global calendar | 10 |
| Documents, records and vault | 8 |
| Messages and notifications | 8 |
| Memberships, billing and subscriptions | 6 |
| Administration and Platform Control Center | 18 |
| **Shared subtotal** | **68** |

**Total required scope: 324 logical screens.**

This count excludes modal windows, drawers, tooltips, reusable components and state variations. Those must still be designed and documented.

## 5. REQUIRED 22-BLOCK PRODUCTION STRUCTURE

Produce, review and freeze the platform in the following order. Do not advance a dependent block before its foundation is approved.

| Block | Scope | Screens |
|---:|---|---:|
| 01 | Application shell, dual-left navigation and global structure | 16 |
| 02 | Authentication, onboarding and access | 16 |
| 03 | Role dashboards, Task Engine and calendar | 18 |
| 04 | Documents, messages, billing and administration | 18 |
| 05 | InvesAgent™ complete experience | 14 |
| 06 | InvesFlow™ core operations | 16 |
| 07 | InvesFlow™ automation, templates and reporting | 16 |
| 08 | InvesMarket™ discovery, search and maps | 14 |
| 09 | InvesMarket™ listings, showings and offers | 14 |
| 10 | InvesValue™ evaluation and comparables | 12 |
| 11 | InvesValue™ scope, scenarios and reports | 12 |
| 12 | InvesCapital™ borrower and loan request | 17 |
| 13 | InvesCapital™ lender, underwriting, draws and servicing | 17 |
| 14 | InvesConnect™ network and service requests | 13 |
| 15 | InvesConnect™ CRM, reputation and analytics | 13 |
| 16 | InvesPassport™ complete experience | 18 |
| 17 | InvesInspect™ requests, assignments and field inspection | 11 |
| 18 | InvesInspect™ reports, approvals and QA | 11 |
| 19 | InvesRental™ properties, tenants and leasing | 15 |
| 20 | InvesRental™ payments, maintenance and portals | 15 |
| 21 | InvesBiz™ discovery, valuation and due diligence | 14 |
| 22 | InvesBiz™ offers, financing, closing and records | 14 |
|  | **Total** | **324** |

## 6. USER PERSONAS AND ROLE VIEWS

Design around real responsibilities, permissions and decisions. At minimum, cover:

- Buyer / homeowner buyer.
- Real estate investor.
- Seller / homeowner seller.
- Wholesaler.
- Real estate agent and team manager.
- Attorney and title professional.
- Borrower.
- Lender and lender team.
- Inspector.
- Contractor or service provider.
- Property manager.
- Tenant and property owner.
- Business buyer and business seller.
- Organization owner and administrator.
- Platform Super Admin.
- Authorized external participant.

One account may hold multiple roles and belong to multiple organizations. Role switching must be clear, secure and contextual. Never expose data merely because a person has another role elsewhere.

Every screen must identify its primary persona, secondary participants and permission boundaries.

## 7. FLOW-FIRST EXPERIENCE REQUIREMENTS

Before wireframing a block, map its end-to-end user flows. Every screen must have defined entry points, actions, exits and downstream consequences.

Mandatory master flows include:

### 7.1 Buyer / Purchase

Discover → Review Property Intelligence Record → Evaluate → Compare → Save → Request Showing → Build Offer → Submit Offer → Activate Transaction → Contract → Send to Attorney → Confirm Escrow → Title Initiated → Title Response or Additional Work → Clear to Close → Schedule Closing → Close → Own.

### 7.2 Seller

Create Listing → Verify Information → Publish → Market → Receive Inquiry → Schedule Showing → Review Offer → Negotiate → Accept → Activate Selling Flow → Contract → Attorney and Title → Close → Archive Record.

### 7.3 Agent

Create or Select Client → Establish Representation → Search or List → Manage Communication → Prepare Offer or Listing Documents → Track Contract → Coordinate Participants → Monitor Deadlines → Confirm Commission → Close → Performance Record.

### 7.4 Financing

Borrower Profile → Loan Request → Completeness Review → Lender Match → Terms → Application → Underwriting → Conditions → Approval → Closing → Draw Schedule when applicable → Inspection → Draw Decision → Servicing → Payoff.

### 7.5 Inspection

Request → Assignment → Schedule → Field Checklist → Capture Evidence → Submit Report → Review → Correction when required → Approval → Completion Proof → Permanent Record.

### 7.6 Rental

Property and Unit Setup → Tenant Application → Screening Status → Lease → Move-In → Rent and Payment Records → Maintenance → Inspection → Renewal or Move-Out → Owner Reporting.

### 7.7 Business Acquisition

Discover Opportunity → Request Confidential Access → NDA → Qualified Disclosure → Valuation → Due Diligence → Financing → Offer → Negotiation → Closing → Operational Record.

For every flow, identify happy path, alternate path, blocked path, exception, cancellation, expiration and permission-denied path.

## 8. INVESFLOW™ OPERATING MODEL

The interface must reflect the approved architecture:

- Official product: InvesFlow Operating System, powered by Flow Engine.
- Central execution entity: Flow Instance.
- One authoritative Transaction Record per transaction.
- Visible user experience: Flow Workspace.
- Personalized access: Role View.
- Initial workflows: Purchase, Selling, Agent, Attorney and Lender.
- Reusable Subflows execute inside stages.
- Child Flows may operate independently while remaining connected.
- Stages, transitions, rules, dependencies, approvals and automations must be visible where operationally relevant.
- The immutable ledger records material events, decisions and overrides.

Do not create separate, conflicting transaction records for every participant. Different users see different Role Views over the same authorized master transaction.

## 9. TASK ENGINE AND CALENDAR REQUIREMENTS

Task Engine is the operational center of the platform and must be present throughout all products.

The experience must support:

- Automatic task creation from flow stages and events.
- Manual task creation.
- Assignment, ownership and reassignment.
- Due dates, reminders and calendar commitments.
- Dependencies, blockers and prerequisites.
- Priority, risk and escalation.
- Approval requests and decision recording.
- My Day, Assigned to Me, Created by Me, Due Today, Overdue, Waiting, Blocked and Completed views.
- Daily AI prioritization and recommended next actions.
- Individual, team and platform performance metrics.
- Month, week, day, agenda and timeline calendar views.
- Role-specific workload without duplicating the underlying task.

Tasks and exceptions take priority over decorative analytics. The user must never need to search several modules to understand what must be done today.

## 10. INFORMATION ARCHITECTURE AND APPLICATION SHELL

Use the approved enterprise application structure:

### Level 1 — Product rail

Persistent primary navigation for Home, products and shared systems.

### Level 2 — Contextual navigation

Changes according to the selected product. It contains module navigation, saved views, recent records, filters and contextual actions. It must remain navigation and context; it must not become a second dashboard.

### Main workspace

The dominant area for the current task, record, analysis or workflow.

### Contextual right panel

Used only when it materially assists the current action: InvesAgent, next action, participants, activity, document requirements, property context or approval status. It must not compress the primary workspace excessively.

### Global top bar

Global search, InvesAgent access, notifications, help, active organization, active role, user profile and one contextual primary action.

Responsive behavior:

- Desktop: Level 1 rail + Level 2 menu + main workspace; contextual right panel when justified.
- Tablet: compact Level 1 rail; collapsible Level 2 menu; contextual content becomes drawer or lower panel.
- Mobile: navigation becomes layered drawers; only one drawer may be open at a time; prioritize task completion and evidence capture.
- Public pages: do not use the dual-left application layout.
- Authentication pages: focused layout without application navigation.

## 11. DASHBOARD EXPERIENCE

Role dashboards must share a structural language while changing priorities and data by persona. Use only the zones necessary for the role:

- Header with role context, date range and primary action.
- KPI row linked to drill-down views.
- One dominant analytical region.
- AI Task Assistant with priority work and recommended action.
- Operational table for active properties, transactions, files or cases.
- Activity and audit feed.
- Quick actions.
- Compact market or role insight.

Avoid vanity metrics. Every KPI must answer an operational question and link to a relevant filtered view.

## 12. VISUAL AND DESIGN-SYSTEM REQUIREMENTS

Use the approved InvesNetwork™ brand and Figma design system.

- Official logo must remain unchanged.
- Primary brand color: deep InvesNetwork blue/teal `#084C61`.
- Premium accent: controlled gold `#C9A050`.
- White and neutral grays provide structure and breathing room.
- Gold is reserved for value, premium actions, progress or critical intelligence and should remain visually restrained.
- Typography: Montserrat, using a disciplined enterprise scale.
- Base spacing: 8-point system.
- Desktop grid: 12 columns with consistent gutters and container behavior.
- Standard border radius: 10 px unless an approved component defines otherwise.
- Body copy should normally remain at or above 16 px; captions at or above 14 px where practical.
  > **AM-001 (2026-09-08, divergencia registrada):** el sistema construye la escala compacta del
  > cliente (body 12px · caption/small/label/button 10px · mobile 10/9px) — directiva 2026-09-05.
  > Ver `design/docs/amendments/AM-001-compact-type-scale.md`. "Do not solve density by shrinking
  > text" (§12) aplica a partir de esta escala: nunca por debajo de 10px cuerpo.
- Use consistent iconography, stroke weight, alignment, elevation and semantic colors.

Button hierarchy:

- Primary: trusted main action in brand blue/teal.
- Secondary: white with brand border.
- Premium: gold only when commercially or strategically justified.
- Ghost/text: low-emphasis actions.
- Destructive: explicit red treatment with confirmation.
- Only one action should dominate a local decision area.

Use white space and hierarchy to simplify complexity. Do not solve density by shrinking text.

## 13. REQUIRED COMPONENT AND SCREEN STATES

Design and document, where applicable:

- Default.
- Hover.
- Focus.
- Active or pressed.
- Selected.
- Disabled.
- Loading and skeleton.
- Empty state with recommended next action.
- Partial data.
- Success.
- Warning.
- Error and recovery.
- Permission restricted.
- Locked by workflow stage.
- Awaiting participant.
- Blocked or overdue.
- Offline or synchronization pending for field workflows.

Reusable component families must cover forms, inputs, dropdowns, search, filters, tables, lists, cards, property profiles, steppers, timelines, calendars, document viewers, uploaders, communication feeds, charts, AI recommendations, approvals, notifications, drawers and modals.

## 14. DATA, DOCUMENT AND COMMUNICATION PRINCIPLES

- Upload once; reuse through controlled permissions.
- Every Universal File centralizes authorized tasks, documents, messages, milestones, participants, costs and audit events.
- Document versions must be explicit and recoverable.
- Support a protected master document, logical shared copies and private physical copies when required by policy.
- The communication record must remain connected to the relevant property, transaction, loan, inspection or service request.
- Email and SMS are notification channels; the authoritative operational record remains inside the platform.
- Destructive actions, exports, sensitive sharing and irreversible decisions require explicit confirmation.

## 15. AI EXPERIENCE REQUIREMENTS

InvesAgent™ must function as a permission-aware operational assistant, not a decorative chatbot.

AI may:

- Summarize records and activity.
- Identify missing information.
- Recommend next actions.
- Draft communications and workflows.
- Explain risk, confidence and source context.
- Prioritize tasks.
- Compare scenarios.
- Prepare reports.

AI must not execute critical financial, legal, permission, closing or destructive actions without human review and approval. Every AI recommendation should show sufficient reasoning, confidence or evidence for an informed decision. Record approved, rejected and overridden recommendations when material.

## 16. PRIVACY, SECURITY AND PERMISSIONS

Design privacy into the interface rather than treating it as backend-only behavior.

- Buyer and seller telephone information is hidden by default.
- Agents see contact information for the party they represent and authorized records.
- Attorneys may receive broader access only when operationally necessary.
- Lenders access financing data and explicitly authorized transaction records.
- Inspectors and service providers see only assigned properties, tasks and required evidence.
- Administrative access is controlled and logged.
- Sensitive data must not appear in dashboard summaries, notifications or previews without authorization.
- InvesPassport credentials are shared only by consent and policy.
- InvesAgent accesses information through permission-aware tools.
- Show access level, sharing status and permission consequences clearly.

## 17. ACCESSIBILITY AND USABILITY

Meet or exceed WCAG 2.2 AA for production-intended screens.

- Keyboard navigation and visible focus.
- Accessible color contrast.
- Semantic labels and understandable error messages.
- Adequate target sizes.
- Screen-reader-compatible structure.
- No reliance on color alone.
- Plain-language actions.
- Progressive disclosure for complex forms.
- Save progress and prevent accidental data loss.
- Clear confirmation for irreversible actions.
- Mobile-first execution for inspections, evidence, tasks and field operations.

## 18. FIGMA FILE ORGANIZATION

Use one official InvesNetwork™ Figma file unless expressly authorized otherwise.

Required page structure:

1. `00 — Cover, Index & Approval Log`
2. `01 — Brand Foundations`
3. `02 — Design Tokens`
4. `03 — Components & Variants`
5. `04 — Responsive Patterns`
6. `05 — Master User Flows`
7. `06 — Block 01`
8. Continue sequentially through `27 — Block 22`
9. `28 — Prototypes`
10. `29 — Development Handoff`
11. `99 — Archive / Rejected / Superseded`

Screen naming convention:

`[MODULE]-[FLOW]-[SCREEN NUMBER]-[BREAKPOINT]-[STATE]-v[VERSION]`

Example:

`MKT-SEARCH-002-DESKTOP-RESULTS-v0.1`

Each screen frame must include or link to:

- Screen ID.
- Product and block.
- Persona and active Role View.
- Purpose.
- Entry point.
- Primary action.
- Secondary actions.
- Exit or next screen.
- Required data.
- Permissions.
- Task Engine relationship.
- Flow stage or transaction relationship.
- AI behavior, if applicable.
- Empty, loading, error and restricted states.
- Responsive behavior.
- Approval status and version.

## 19. DELIVERABLES REQUIRED FOR EVERY BLOCK

Do not submit only visual screens. Every block must include:

1. Block objective and scope.
2. Personas and permissions matrix.
3. User-flow diagram.
4. Screen inventory with IDs.
5. Low-fidelity wireframes.
6. Critical responsive wireframes.
7. State matrix.
8. Clickable prototype for primary and exception paths.
9. UX rationale for major decisions.
10. Accessibility review.
11. Dependency map showing shared components and upstream/downstream blocks.
12. Open questions and assumptions.
13. Developer annotations.
14. Design QA checklist.
15. Approval record.

## 20. REVIEW, APPROVAL AND FREEZE PROCESS

Every block follows this mandatory sequence:

`Architecture → User Flow → Screen Registry → Wireframe → UX Evaluation → Correction → Approval → Frozen → High-Fidelity UI → Development Handoff`

Statuses:

- Draft.
- Internal Review.
- Founder Review.
- Revision Required.
- Approved.
- Frozen.
- Superseded.

Approval is screen-specific and version-specific. Approval of one screen does not authorize changes to another frozen screen. Superseded or rejected designs must be moved to the archive and clearly labeled; they must never be used as the current production reference.

## 21. PROHIBITED DESIGN DIRECTIONS

Do not:

- Produce a Zillow-style listing portal.
- Use a WordPress-style hero plus repetitive card sections.
- Create generic dashboard templates.
- Overuse floating cards, large shadows, gradients or decorative glass effects.
- Use photography as the primary product value when intelligence and execution should dominate.
- Present InvesAgent as a floating chatbot disconnected from work.
- Duplicate the same transaction, task, document or contact across roles.
- Shrink typography to fit excessive information.
- Place every metric on one screen.
- Use more than one dominant CTA in the same decision area.
- Expose inaccessible information through summary cards or notifications.
- Change official names, terminology, colors, logo or frozen layouts.
- design screens without explaining their place in the user flow.

## 22. ACCEPTANCE CRITERIA

A block is ready for approval only when:

- Every screen has a valid ID and purpose.
- Every screen belongs to a documented user flow.
- Entry, action, exit and exception paths are clear.
- Role and permission behavior is defined.
- The next recommended action is obvious.
- Task Engine, calendar and InvesFlow relationships are represented when relevant.
- Desktop and priority responsive behavior are defined.
- Required states are documented.
- Components come from the approved design system or are submitted as controlled additions.
- Accessibility requirements are met.
- Content is readable without excessive density.
- No approved or frozen pattern was unintentionally changed.
- The block is ready for engineering interpretation without guesswork.

## 23. ENTERPRISE UX DELIVERY STRATEGY AND CAPACITY VALIDATION

### 23.1 Scope principle

InvesNetwork™ is an enterprise platform containing substantially more than 250 screens. The current registry of 324 logical screens is a planning baseline, not a maximum limit. The final count must remain open until all products, roles, permissions, responsive behaviors, overlays and exceptional states are fully mapped.

Do not manage the program only by counting visually distinct pages. Track the complete experience through:

- Unique screens.
- Role-specific variants.
- Permission-specific variants.
- Functional states.
- Responsive breakpoints.
- Modals, drawers and overlays.
- Connected user flows.
- Shared components and patterns.
- Exceptional and recovery paths.

### 23.2 Validated timeline

A four-to-six-month delivery window is valid only when the work is executed by a coordinated UX/UI team using shared architecture, reusable components and block-based production. It is not a responsible commitment for one designer producing each screen independently.

| Delivery capacity | Reasonable projection |
|---|---:|
| One senior designer | 9–12 months |
| Two product designers | 6–9 months |
| Three to four specialized designers | 4–6 months |
| Five or more coordinated designers | 3–5 months, with increased consistency and governance risk |

The recommended operating team for the four-to-six-month plan is:

1. One Principal Product Designer / UX Architect.
2. Two Product Designers assigned by functional block.
3. One Design Systems Designer or senior designer responsible for system governance.
4. UX research, accessibility and design QA support at defined validation gates.
5. Product, engineering and domain stakeholders available for scheduled decisions and approvals.

### 23.3 Mandatory production strategy

The platform must be designed as a connected system, not as hundreds of isolated compositions. Production follows this order:

1. **Inventory and UX architecture** — confirm products, modules, roles, permissions, primary objects, dependencies and journeys.
2. **Universal Application Shell** — approve and freeze global navigation, contextual navigation, top bar, footer, search, InvesAgent access and contextual-panel behavior.
3. **Design System** — establish tokens, typography, spacing, grids, controls, components, patterns and responsive rules before large-scale screen production.
4. **Critical end-to-end flows** — validate complete Buyer, Seller, Agent, Lender, Attorney, Inspector and Service Professional journeys.
5. **Functional-block production** — complete each block from entry through outcome before beginning disconnected downstream screens.
6. **System states** — design default, empty, loading, success, error, blocked, permission-restricted, expired-session and recovery states.
7. **Prototype and UX validation** — test task completion, navigation comprehension, next-action clarity, error recovery and cross-role collaboration.
8. **Engineering handoff and design QA** — deliver specifications, behavior, accessibility, dependencies, acceptance criteria and traceability.

### 23.4 Block-based operating model

Every functional block must include:

- Defined business and user objective.
- Entry points and prerequisites.
- Primary and secondary user flows.
- Screen registry with stable IDs.
- Role and permission matrix.
- Standard, exceptional and recovery states.
- Desktop requirements and priority responsive behavior.
- Design-system dependencies.
- Interactive prototype for critical paths.
- UX evaluation and documented findings.
- Approval, freeze and engineering handoff record.

No block is complete because its visual screens exist. A block is complete only when users can enter, understand, act, recover and reach the intended outcome without breaking system continuity.

### 23.5 Required experience traceability

Every screen and state must be documented using the following chain:

`User Flow → Screen → State → Role → Permission → Action → Result → Data Generated`

This traceability is mandatory for UX evaluation, engineering interpretation, analytics planning, security review and future AI orchestration.

### 23.6 Screen-production rules

- Never design all screens as isolated high-fidelity pages.
- Approve the shared shell and design-system foundations before scaling production.
- Reuse approved components and patterns before creating new ones.
- Separate genuine screens from overlays, states and responsive adaptations in the registry.
- Complete the core journey before producing secondary or edge-case paths.
- Keep Buyer and Seller experiences structurally aligned while preserving role-specific decisions and responsibilities.
- Validate cross-module transitions before freezing individual modules.
- Do not compress information or reduce typography merely to fit an artificial screen-count target.
- Do not use screen count alone as a measure of progress or completion.

### 23.7 Progress and quality metrics

Program reporting must measure:

1. Percentage of flows architected.
2. Percentage of screens registered.
3. Percentage of standard and exceptional states designed.
4. Percentage of screens using approved components.
5. Number of unresolved cross-module dependencies.
6. UX validation completion by critical task.
7. Accessibility and permission coverage.
8. Screens approved, frozen and handed off.
9. Engineering questions and design defects identified after handoff.
10. Rework caused by unapproved patterns or incomplete requirements.

### 23.8 Schedule governance

The four-to-six-month projection assumes:

- Stable access to authoritative product documentation.
- Timely stakeholder decisions.
- A frozen application shell before scaled screen production.
- A governed design system.
- Parallel workstreams with one design authority.
- Weekly UX architecture and design-system reviews.
- Block-level approval gates.
- Controlled scope additions and documented change impact.

Any material addition to products, roles, flows, regulatory requirements or supported devices must be evaluated for its effect on screen count, design capacity, dependencies and delivery schedule before it is accepted into the active production plan.

### 23.9 Validated conclusion

The approved strategy is to manage InvesNetwork™ as a multi-product enterprise UX program of 324+ logical screens. A four-to-six-month schedule is achievable with approximately three to four coordinated designers and supporting validation capacity. With one designer, the responsible projection is approximately nine to twelve months.

The governing objective is not maximum screen throughput. It is a unified, usable, secure and implementation-ready operating experience across every product and role.

## 24. INITIAL EXECUTION DIRECTIVE

Begin with Block 01 only. Do not design later blocks until the application shell and navigation architecture are approved and frozen.

For Block 01, first deliver:

1. Full information-architecture map.
2. Level 1 product rail structure.
3. Level 2 contextual-menu behavior by product.
4. Global top bar.
5. Main workspace grid.
6. Optional contextual right-panel rules.
7. Desktop, tablet and mobile navigation behavior.
8. Role-switching behavior.
9. Global search and InvesAgent access.
10. Screen IDs for all 16 Block 01 screens.
11. User flows for entering, switching and exiting product contexts.
12. Low-fidelity wireframes for review.

Do not proceed to high-fidelity UI during the initial wireframe stage. First prove that the information architecture, navigation, role behavior, user flows and screen relationships are correct.

The final objective is not merely to create 324+ logical screens. The objective is to create one intelligent, connected and scalable operating experience in which every product feels like part of the same InvesNetwork™ system.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
