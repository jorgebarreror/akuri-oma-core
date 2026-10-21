import { CatalogItem } from '@shared/api-sdk';

/**
 * FAKE data ("mock" origin) — the SECOND data source of the page, living in the page's business
 * (`business/data/<page>.mock.data.ts`). It is deliberately DIFFERENT from the api-sdk backend
 * so switching the origin in the FAB is visible. The mock switch lives ONLY in
 * `catalog.data.service.ts` (`mock-switch-isolated`).
 */
export const CATALOG_MOCK: CatalogItem[] = [
  { id: 'mock-01', name: 'Artículo demo · Tornillo M8', category: 'Ferretería', status: 'draft', price: 12.5, description: 'Dato mock (no viene del backend).', updatedAt: '2026-09-01T09:00:00Z' },
  { id: 'mock-02', name: 'Artículo demo · Guante nitrilo', category: 'Seguridad', status: 'active', price: 89.0, description: 'Dato mock (no viene del backend).', updatedAt: '2026-09-02T10:30:00Z' },
  { id: 'mock-03', name: 'Artículo demo · Cinta métrica', category: 'Medición', status: 'active', price: 145.0, description: 'Dato mock (no viene del backend).', updatedAt: '2026-09-03T12:15:00Z' },
];
