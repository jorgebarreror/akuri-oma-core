---
file: PLAN-adaptacion-akuri-market.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PLAN_ADAPTACION_AKURI_MARKET
summary: El prototipo NO se "porta" tal cual: se usa como **referencia de intención** para producir artefactos Akuri-OMA conformantes, según la cadena **A1 gobierna →
category: akuri-market
scope: the akuri-market specification
---

# PLAN — Adaptación de Compra Inteligente a Akuri-OMA (construcción A2 + A3 de akuri-market)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: El prototipo NO se "porta" tal cual: se usa como **referencia de intención** para producir artefactos Akuri-OMA conformantes, según la cadena **A1 gobierna → A2 declara → A3 construye/verifica**. Regla operadora: *no parchear / no reconstruir a mano imitando* — re-construir conformante, inspirado por (no atado a) el legado.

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

WRITE INFO: > Destino: `/media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-specifications/akuri-market/`
> Guía: `/AKURI-OMA/akuri-oma-specifications/invesnetwork/` (A2 espejo)
> Semilla A3 (referencia de intención): `akuri-market-monorepo/prototype/compra-inteligente/`
> Estado actual: `akuri-market/` está **vacío** — no hay A2 declarado ni A3 construido. Todo se construye aquí fresh, usando invesnetwork como plantilla de estructura y el prototipo como guía de INTENCIÓN (nunca como código a copiar ciego.

> Lenguaje: docs/código en INGLÉS (regla L1 7); conversación/mockup en español.



---

## 0. Verdict — qué se adapta vs qué se reconstruye

El prototipo NO se "porta" tal cual: se usa como **referencia de intención** para producir artefactos Akuri-OMA conformantes, según la cadena **A1 gobierna → A2 declara → A3 construye/verifica**. Regla operadora: *no parchear / no reconstruir a mano imitando* — re-construir conformante, inspirado por (no atado a) el legado.



##  ̈1. Análisis de alineación (prototipo vs Akuri-OMA)

### Lo que el prototipo YA hace bien (semilla a preservar conceptualmente)
| Dominio prototipo | Tratamiento Akuri-OMA | Dónde cae |
|---|---|---|---|
| `MasterList` / `ProductDetail` (Generic/Branded/StoreSpecific) | Master data — entidad principal; léxico L1/L2 a declarar (naming=contract, regla 2) | A2 `00-manifest` + feature vertical; A3 `business-domains/product-catalog` |
| `Inspection` (Wizard toggles + AI ingesta con fallback heurístico) | Funcionalidad vertical; L9 = *probabilistic propone, deterministic garantiza* — la ingesta IA es probabilistic, el toggle/contador de stock es deterministic (gate de test), | feature `inventory/inspection`; A3 `business-operation` use-cases + `propose.md` deterministic check |
| `ShoppingProposal` / `PurchaseSession` (checklist por tienda) | Flujo transaccional (operational) | A3 `business-operation/{shopping-proposal, purchase-session}` |
| `ReceiptAnalysis` (OCR IA + diff de precio) | Probabilistic proposer + deterministic gate (conciliación vs proposal) | feature feature; A3 use-cases con `propose/check` gemelo |
| `ExchangeRates` / `StorePricingRule` (BCV/Libre, 6 locales) | Dominio de precios / pricing pattern — master data + motor puro | A3 `business-domains/pricing` (entidad + domain-pure engine) |
| `PurchaseHistory` (snapshot de categoría al comprar) | Trampa anti-corrupción de hecho histórico | feature analytics; tabla `purchase_history` |

### GAPS a corregir al adaptar (debilidades del prototipo detectadas)
1. **No hay A2 declarado** (`akuri-market/` vacío) — el dominio no está formalizado ni versionado. → Construir A2 espejo de invesnetwork.

2. **`app.routes.ts` vacío, todo es `@switch` sobre un tab signal** — bien para PoC, mal para escalar. → Routing jerárquico lazy por página (regla frontend hierarchical-routes).
3. **Brand inconsistente** — mezcla emerald #059669 + teal #084C61 + oro #C9A050 en un único card. → **Design tokens OMA únicos** (teal primario + oro CTA, degradados, dark-mode gestionado por tokens)+ `shared/design/design-system`.
4. **Lucide en deps pero se usa Material Icons** (duplicación; contra regla frontend lucide-angular). → Lucide via `OmaIconComponent`/icon-registry, eliminar Material.
.
5. **Persistencia en localStorage con latencia simulada** — mock "como si hablara a NestJS". → A3 real: persistencia declarada (SQLite/Prisma sandbox, o Data Connect prod)+ **api-sdk orval** como único canal front→back (no fetch raw, no mock en functional pages).
6. **Gemini server-side solo en el escáner** con fallback heurístico — lógica de IA mezclada en el feature. → AI = backend use-case (propose probabilistic,no hammer) con deterministic gate separado; front solo consume resultado via api-sdk.
.
7. **Sin supradomains ni estrutura core/modules/shared** — todo `features/*` plano. → Re-ubicar bajo `src/app/{core,modules,shared}` + `src/modules/<supradomain>/<name>/` backend (ver source-layout de invesnetwork).
8. **Sin dual-status ni audit-fields** — los registros no traen `createdBy/updatedBy/deletedBy/deletedAt` ni `recordStatus/workflowStatus`. → Reglas OMA de backend obligatorias.
.
9. **Idioma**: código con strings en español + en inglés mezclado. → Regla 7: código/labels en inglés; UI en español vía i18n (Transloco).


---

## 2. Arquitectura objetivo (A2 = declaración; A3 = construcción)

Cadena: **A1 gobierna** (`akuri-oma-system/`) → **A2 declara** (`akuri-oma-specifications/akuri-market/`) → **A3 construye/verifica** (monorepo `akuri-market-monorepo/`, real bootable).

### ̈2.1 Estructura A2 a crear (espejo de invesnetwork)
```
akuri-market/                      # A2 — DECLARACIÓN (LA DECLARED MODEL)
├── 00-manifest/
│   ├── 00-project-manifest.md     # producto `AkuriMarket`; purpose; scope-includes/excludes; feature derivación
│   ├── supradomains.md              # backend (por responsabilidad) vs frontend (por superficie UI)
│   └── source-layout.md             # core / modules / shared, backend ≠ frontend semántica
├── 01-tech-stack/
│   ├── README.md                    # elementos declarados (element-id → used-by)
│   ├── persistence/sqlite-prisma/  # sandbox (o dataconnect/firestore si prod)
│   ├── backend/nestjs/             # `backend.nestjs.api`
│   ├── backend/orval/              # `library.orval`
│   ├── frontend/angular/           # `frontend.angular.akuri-market`
│   ├── frontend/capacitor/         # `frontend.capacitor.akuri-mobile` (opcional fase 2)
│   ├── frontend/lucide/            # `library.lucide`
│   └── frontend/tailwind-4/     # `library.tailwindcss`
├── 02-instance-pool/
│   └── backend/nestjs.md           # `akuri-back` (sandbox, entry src/main.ts) — la única instancia inicial
├── 03-project-specs/
│   ├── README.md
│   ├── _template/                  # plantilla de la máquina de construcción
│   ├── backend/nestjs/             # RULES + HOW-TOS + ORCHESTRATORS (ver §3)
│   └── frontend/angular/           # idem (rules how-tos orchestrators frontend)
└── 05-features/
    ├── README.md
    └── smart-grocery/              # (per product slice)
        ├── README.md                 # WHAT conceptual (funcionalidades F1..Fn)
        └── vertical.md               # traza bidireccional persistencia→backend→api-sdk→frontend
```

###̈2.2 Supradomains backend (proyección del prototipo)
| Supradomain | Módulo | Semilla prototipo |
|---|---|---|---|
| `business-domains` | `product-catalog` | MasterList + ProductDetail (3 specificity), barcode, staple |
| `business-domains` | `pricing` | ExchangeRates/StorePricingRule/PricingPattern, motor domain-pure VES |
| `business-operation` | `inspection` | Inspection Wizard (toggles deterministic + AI ingesta propose) |
| `business-operation` | `shopping-proposal` | ShoppingProposal (agrupada por tienda) |
| `business-operation` | `purchase-session` | PurchaseSession (checklist por tienda) |
| `business-operation` | `receipt-analysis` | ReceiptAnalysis (OCR IA + conciliación vs proposal) |
| `business-intelligence` | `reporting` | Dashboard/analytics (consumo de arroz, marcas, spread) |
| `core-services` | `iam` + `user` | (auth/identity; si aplica al producto) |

### ̈2.3 Supradomains frontend (superficie UI)
| Root | Qué va | Semilla |
|---|---|---|---|
| `src/app/core/` | singletons: config, interceptor, auth/guard, api-base | settings/rates → core |
| `src/app/modules/` | páginas feature (lazy) por superficie | dashboard, master-list, inspection, shopping, scanner, analytics, settings |
| `src/app/shared/api-sdk/` | **único contacto back**: orval client de la OpenAPI | — (generated) |
| `src/app/shared/design/` | **design system tokens OMA** + componentes `ds-*` + showcase | styles.css, brand tokens |
| `src/app/shared/layouts/` | shells de página (app-shell con bottom-nav Capacitor) | app.html shell |

---

## ̈3. Propuesta visual funcional (el contrato visual — ver archivo hermano `docs/visual/_PROPUESTAVISUAL.html`)
Dirección de diseño para la fase frontend (Stage 1 mockup → Stage 2 correcciones → Stage 3 Angular, según `akuri-build-protocol`):
- **Brand único**: teal de marca `#084C61` (primario, headers/nav/botones CTA) + **oro `#C9A050`** (acento/CTA secundario/gradientes) sobre surface. Reemplaza la mezcla emerald+teal+oro incoherente del prototipo.

- **Tokens OMA**: `oma-*` (bg-surface, bg-body-surface, text-body-text/muted, border-card, button-primary, field.*), definidos co-mo CSS vars con sobrescritura `[data-theme=dark]`.
- **Modo oscuro**: gestionado por tokens (`.dark`/`data-theme`), no por clases tailwind sueltas.
. Con degradados radiales brand en place de sólidos bilis.
.
- **Iconos Lucide**: via `OmaIconComponent`/icon-registry (`@lucide/angular` standalone signal). Cero Material Icons.
.

- **Skeleton móvil**: status-bar simulado, header app (logo+nav cortos),content scrollable con `data-section` anotados, bottom-nav thumb-optimized (48px min target), tabs: Inicio/Lista/Inspección/Compra/Tasas), toast.
 — fiel al mockup HTML entregado, listo para mapear `data-section` → Angular.
- **Cada página**: respeta contenedor → row → section (nunca se comprime); `data-section="content-{cat}-{name}"` en cada bloque que consume datos, `data-field` en cada campo, `DATA:` comment encimae.
- **AI**: en el escáner e ingesta, un estado de carga (spinner + "analizando…") simula el proposer; el resultado llega estructurado y passa por el behavioural gate (test) — la IA jamás toca el DOM directo.



---

## ̈4. Plan de construcción — fases con gates deterministas

> Método: cada fase termina con un **gate verificable** (build y/o test verde), no con "módulo hecho". Orden irrompible: **architecture → engineering → functionality**.

### FASE P0 — Bootstrap A2 (inicial)
- Crear la estructura de carpetas A2 (00-manifest,01-tech-stack,02-instance-pool,03-project-specs,_template,05-features) en `akuri-market/`.
- Authoring conformante via las plantillas A1 (`how-to-write-a-{manifest,tech-stack,instance-pool,feature,vertical}`) llenadas para el producto `AkuriMarket`.
- **Gate**: cada doc generado pasa `deterministic/check.py <artifact>` → exit 0.

### FASE P1 — Bootstrap A3 (monorepo akuri-market)
- Clonar repolayout del par invesnetwork: root workspace pnpm (monorepo), con la app Angular (Angular 22 standalone)+ backend NestJS (v11)+ persistence SQLite/Prisma sandbox.
 con **`invesback`** → **`akuri-back`** (entry `src/main.ts`, puerto sandbox 3000, aislado).
- Crear raíces canónicas: backend `src/{core,modules,shared}`, front `src/app/{core,modules,shared}`, con la verificación del bootstrap-orchestrator/check.

- **Gate**: `pnpm install` + `ng build` RC=0 + `nest build` RC=0 + boot-probe `GET /health` → `{ok:true}`.

.

### FASE P2 — A2 backend Specification = máquina de construcción (mirror)
- Copiar/portar la `03-project-specs/backend/nestjs/` de invesnetwork (rules + how-tos + orchestrators: how-to-create-instance, -module, -principal-entity, etc) y re-sincronizarla a la versión real de la monorepo (akuri-back).
- Habilitar las reglas OMA obligatorias: audit-fields, pagination (envelope `{items,total,page,limit,totalPages}` via `normalizePagination`), dual-status, zero-entities, no-put(PATCH), canonical-files, cross-module(no import directo: ports).
- **Gate**: `check.py` sobre cada rule/how-to/orchestrator → exit 0 (y verificación: los checkers reales auditan código, no solo doc — la garantía a probar en §2.2 del skill akuri-oma-philosophy).

### FASE P3 — Construcción de verticales backend vía orchestrators (aga
Para cada funcionalidad,ídis: correr `orchestrate-create-principal-entity` (socrático) — solicita flags válidos → `check.py` sufficiency → `build.py` idempotente → `--verify` → build+boot+boot-probe:
1. **F1 catalog-management** → `business-domains/product-catalog`: principal entity `ProductDetail` (mirror de la MasterList), 3 specificity, barcode, staple, target/stock. CRUD+lifecycle+dual-status+audit-fields+pagination.

2. **F2 pricing** → `business-domains/pricing`: entity de tasa/regla + motor domain-pure (calculatePrice, spread%, formatVes/Usd/Eur); como dominio puro, cero IO. Master data `StorePricingRule`+`ExchangeRates`.
3. **F3 inspection** → `business-operation/inspection`: use-cases: toggle (deterministic), set-all, ingesta con `propose/check` gemelo (probabilistic AI list, deterministic gate valida stock).
4. **F4 shopping-proposal** → `business-operation/shopping-proposal`: generate-from-inspection (agrupa por tienda, subtotals), approve, est start-purchase. Dependency: consume `product-catalog` + `pricing` vía ports declarados(no import directo).
5. **F5 purchase-session** → `business-operation/purchase-session`: checklist por tienda, toggle purchased, finish→histórico (snapshot userCategory). Detail=deduce el historical log (buy-pattern anti-corruption).
6. **F6 receipt-analysis** → `business-operation/receipt-analysis`: scan (OCR IA simulado vía `propose.md`), conciliación vs proposal (diffs de precio, matched/unexpected), actualización de stock.**Gate**: cada entidad `--verify` + `tsc --noEmit` + `nest build` RC=0 + suite unit/e2e de la slice verde.【Probabilistic propose + deterministic test gate (regla 9】.

### FASE P4 — A2 frontend Specification (mirror) + api-sdk
- `03-project-specs/frontend/angular/`: portar rules (hierarchical-routes, page-standalone, design-system-consumption, no-mock-data, i18n; + how-tos (how-to-make-a-page/module).+ orchestrators; re-sincronizar a la app real.

- Backend expone Swagger `/explorer-json`; se genera el **api-sdk** con orval (mode tags-split, client angular, provideIn root)→ `shared/api-sdk`; hash-check contra la BFF viva (regla api-sdk-freshness).
- **Gate**: `sdk:generate` produce hash estable; `ng build` RC=0.



### FASE P5 — Construcción frontend vía build-protocol(visual contract)
- En el orden del `akuri-build-protocol` (12 pasos, auditoría secuencial 15 lineales):
  1. **Mockup HTML** por página (ya entregado en `docs/visual/` — validar contra checklist audit).
  2. **Design system**: tokens `oma-*` + `ds-*` componentes (icon-registry lucide, button, card, field, nav hall)en `shared/design/` + showcase.
  3. **Shell de app**: `shared/layouts/akuri-shell` (header+bottom-nav Capacitor+router-outlet+toast+theme) wrap de páginas lazy.

  4. **Pages** `modules/`: dashboard, master-list, inspection, shopping, scanner, analytics, settings — cada una lazy standalone OnPush, mapeando `data-section` del mockup, **consumiendo SOLO el api-sdk**(no mock, no raw fetch) convía i18n (Transloco, UI español.code en inglés).
  5. **Estados AI**: un estado de carga en el scanner/ingesta mientras el backend proposer responde; el resultado valida vía el gate de test. (Responsable: **deterministic gate = test suite**; la IA jamás es el gate).
- **Gate final por página**: `npx ng build akuri-market --delete-output-path` → **0 errores**; plus lint sin warnings/info (exigencia del usuario: "perfección absoluta").

### FASE P6 — Verticalidad & coherencia (auditoría final
- `vertical.md` por feature: verificar **cada celda** con artefacto A3 real en su camino (top-down y bottom-up; sin orphan ni gap vertical).
- Auditoría de coherencia **A2 ⇄ A3** (regla 10:Gather los L1..L5 que gobiernan, podar el resto):la declaración refleja la realidad construida.

- **Gate**: correr la auditoría del skill akuri-oma-philosophy (architecture→engineering→functionality) sobre los slices; CERO hallazgos, warnings∘info (no solo críticos).

La **estructura A3** (`akuri-market-monorepo/`) actualmente contiene exclusivamente
el prototipo `compra-inteligente`; se re-ubicará como **referencia legado** bajo
`akuri-market-monorepo/prototype/` (fuera del build path formal). El **A3 real** (backend + frontend formal) se construye nuevo, `src/` canónica por capa, encima de la monorepo existente.

 — la semilla se preserva como input de intención, nunca como código fuente del producto formal. se `A3` operativo es el monorepo real con `src/{core,modules,shared}` por capa, y las instancias akuri-back (sandbox) y la app Angular.



---

##  ̈5. Riesgos / trade-offs / preguntas abiertas
- **Persistencia prod**: ¿Data Connect (como invesnetwork-prod) o solo sandbox SQLite en esta iteración? → Fase 0: definir scope (PoC→sandbox solo; prod=Data Connect en fase posterior).
- **Auth/identidad**: akuri-market ¿necesita `iam`/`user` ahora o el producto es single-household offline-first? (el prototipo es un hogar; el auth quizá se omita en PoC).→ CLAVE: limita el alcance para no inflar la primera iteración.
.
- **Gemini key**: el escáner usa Gemini server-side (fallback heurístico si no hay key). → La llave vive en el backend use-case (propose), no en el front. Establecer el deterministic gate de validación result real.
.

- **Coste de portar la máquina (rules/how-tos/orchestrators** de invesnetwork a akuri-market: re-sincronizar rutas/nombres/instancias**. No copy-paste ciego: cada RULE usa las verbo reales de akuri-market.
.



##  Referencias
- A1 metodología: `akuri-oma-system/`
- A2 guía: `akuri-oma-specifications/invesnetwork/` (manifest, supradomains, source-layout, tech-stack, instance-pool, features)
- Semilla A3: `akuri-market-monorepo/prototype/compra-inteligente/`
- Máquina de construcción (backend/frontend: `invesnetwork/03-project-specs/...`
- Entregable visual: `docs/visual/_PROPUESTAVISUAL.html` (lista para Stage 1 del build-protocol)

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
