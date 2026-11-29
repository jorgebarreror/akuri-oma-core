import { Injectable } from '@angular/core';
import { CatalogItem, CatalogPage, CatalogQuery, CatalogUpsert } from '../catalog.types';

/**
 * ⚠ TEMPORARY — in-memory backend for the api-sdk SIMULATION.
 *
 * The STORE is pinned on `globalThis`, so even if the bundler/DI ever yields more than one
 * service instance, every instance shares the SAME data. Delete `simulation/` when the real
 * api-sdk + backend are defined.
 */

/** Seed data (same shape as the real backend). */
export const SEED_CATALOG: CatalogItem[] = [
  { id: 'itm-1001', name: 'Filtro de aceite HD', category: 'Refacciones', status: 'active', price: 349.9, description: 'Filtro de alto flujo para motores diésel.', updatedAt: '2026-09-20T10:00:00Z' },
  { id: 'itm-1002', name: 'Banda de transmisión 8M', category: 'Refacciones', status: 'active', price: 1290.0, description: 'Banda dentada 8M-1200, perfil HTD.', updatedAt: '2026-09-22T15:30:00Z' },
  { id: 'itm-1003', name: 'Sensor de presión', category: 'Electrónica', status: 'draft', price: 2180.5, description: 'Sensor 0–10 bar, salida 4–20 mA.', updatedAt: '2026-09-24T09:05:00Z' },
  { id: 'itm-1004', name: 'Rodamiento 6205-2RS', category: 'Refacciones', status: 'active', price: 189.0, description: 'Rodamiento rígido de bolas, sellado.', updatedAt: '2026-09-25T18:20:00Z' },
  { id: 'itm-1005', name: 'Variador de frecuencia 2.2 kW', category: 'Automatización', status: 'archived', price: 8950.0, description: 'VFD trifásico 220V, control vectorial.', updatedAt: '2026-08-30T11:00:00Z' },
  { id: 'itm-1006', name: 'Cable apantallado 4x1.5', category: 'Eléctrico', status: 'active', price: 74.5, description: 'Cable de control apantallado por metro.', updatedAt: '2026-09-18T08:45:00Z' },
];

interface CatalogStore {
  items: CatalogItem[];
  seq: number;
}

const globalRef = globalThis as unknown as { __akuriCatalogStore?: CatalogStore };
const store: CatalogStore =
  globalRef.__akuriCatalogStore ?? (globalRef.__akuriCatalogStore = { items: SEED_CATALOG.map((i) => ({ ...i })), seq: 1000 });

@Injectable({ providedIn: 'root' })
export class CatalogDb {
  list(query: CatalogQuery = {}): CatalogPage {
    const search = (query.search ?? '').toLowerCase().trim();
    const status = query.status ?? '';
    const filtered = store.items.filter(
      (i) =>
        (!search || i.name.toLowerCase().includes(search) || i.category.toLowerCase().includes(search)) &&
        (!status || i.status === status),
    );
    const size = query.size ?? 20;
    const page = query.page ?? 1;
    const start = (page - 1) * size;
    return { items: filtered.slice(start, start + size), total: filtered.length, page, size };
  }

  get(id: string): CatalogItem | undefined {
    return store.items.find((i) => i.id === id);
  }

  create(body: CatalogUpsert): CatalogItem {
    const item: CatalogItem = { ...body, id: `itm-${++store.seq}`, updatedAt: new Date().toISOString() };
    store.items = [item, ...store.items];
    return item;
  }

  update(id: string, body: CatalogUpsert): CatalogItem | undefined {
    if (!this.get(id)) return undefined;
    const item: CatalogItem = { ...body, id, updatedAt: new Date().toISOString() };
    store.items = store.items.map((i) => (i.id === id ? item : i));
    return item;
  }

  remove(id: string): boolean {
    const before = store.items.length;
    store.items = store.items.filter((i) => i.id !== id);
    return store.items.length < before;
  }

  reset(seed: CatalogItem[] = SEED_CATALOG): void {
    store.items = seed.map((i) => ({ ...i }));
    store.seq = 1000;
  }
}
