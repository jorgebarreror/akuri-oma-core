# Feature — Price Intelligence (Venezuelan pricing + web price search)

> Folder: 05-features/price-intelligence/ · Level: L2 · Product owner: `AkuriMarket`
> (manifest 2026-09-07)

## purpose

Own the **pricing reality** of the product: the Venezuelan exchange-rate pair (BCV official +
Libre/parallel), the per-store pricing rules for real local stores, and **web price search** to look
up/look over current prices — computing spread, dual-currency display, and comparisons. It is the
data layer that prices every proposal, session, and receipt reconciliation.

## capabilities (WHAT the feature is)

- **Exchange rates** — BCV official (USD/EUR) + Libre/parallel (USD/EUR); rate snapshot + update.
- **Store pricing rules** — per-store pricing pattern (`STORE_DEFAULT | USD_BCV | EUR_BCV | VES | LIBRE`) for 6+ real local stores.
- **Web price search** — search/lookup current prices from the web (external integration / source
  adapter), map into `ProductDetail` unit prices.
- **Price comparison & spread** — spread % (Libre − BCV), dual-currency display (USD/EUR primary +
  Bs. secondary), best-store comparison per product.
- **Pricing engine** (domain-pure) — `calculatePrice`, `spread%`, currency formatters.

## boundaries (what covers / what it does NOT; anti-overlap)

- Covers: pricing/taxes/search ONLY for AkuriMarket's grocery domain.
- Does NOT cover: the Master List catalogue itself (that is `smart-grocery`/F1), auth (that is
  `identity-auth`), or AI processing (that is `ai-assistant`). It supplies pricing to all of them via ports.
- Uniquely owns: rates, store-pricing rules, `RATES_PROVIDER` + `PRICE_SEARCH` ports, the domain-pure pricing engine.

## functionalities (the SAME set used across the folder — never mix)

| # | Functionality | What it delivers (vertical) | Status |
|---|---------------|------------------------------|--------|
| F1 | exchange-rates | BCV official + Libre/parallel rates, snapshot + update | declared/planned |
| F2 | store-pricing-rules | Per-store pricing pattern + rule CRUD | declared/planned |
| F3 | price-search | Web price search/lookup external adapter → unit price into catalogue | declared/planned |
| F4 | price-comparison | Spread %, dual currency, best-store per product | declared/planned |

## iteration scope (this build)

Pricing engine + rates + store rules (domain-pure + repository) on the `akuri-back` sandbox; web
price search via a declared `PRICE_SEARCH` port (stub first, real adapter later). Full search binds
when the integrated backend wires the external source.

## references

- Construction guide: `vertical.md`.
- Domain-pure rule exemplar: `../03-project-specs/backend/nestjs/rules/domain-pure/`.
- Manifest scope-include: `../00-manifest/00-project-manifest.md` §2.