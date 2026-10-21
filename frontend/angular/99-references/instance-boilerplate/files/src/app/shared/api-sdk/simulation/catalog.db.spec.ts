import { describe, expect, it } from 'vitest';
import { CatalogDb } from './catalog.db';

/** Unit tests for the api-sdk SIMULATION store (framework-agnostic, no Angular needed). */
describe('CatalogDb (api-sdk simulation)', () => {
  it('starts with the seed and lists everything', () => {
    const db = new CatalogDb();
    expect(db.list().total).toBe(6);
  });

  it('creates, reads, updates and removes an item', () => {
    const db = new CatalogDb();
    const created = db.create({ name: 'Producto X', category: 'Testing', status: 'draft', price: 10, description: '' });
    expect(created.id).toMatch(/^itm-/);
    expect(db.list().total).toBe(7);
    expect(db.get(created.id)?.name).toBe('Producto X');

    const updated = db.update(created.id, { name: 'Producto X2', category: 'Testing', status: 'active', price: 20, description: '' });
    expect(updated?.status).toBe('active');
    expect(db.get(created.id)?.price).toBe(20);

    expect(db.remove(created.id)).toBe(true);
    expect(db.list().total).toBe(6);
  });

  it('filters by search + status and paginates', () => {
    const db = new CatalogDb();
    expect(db.list({ search: 'filtro' }).total).toBe(1);
    expect(db.list({ search: 'refacciones' }).total).toBe(3);
    expect(db.list({ status: 'active' }).items.every((i) => i.status === 'active')).toBe(true);
    expect(db.list({ size: 2, page: 1 }).items).toHaveLength(2);
  });

  it('returns undefined for unknown ids', () => {
    const db = new CatalogDb();
    expect(db.get('nope')).toBeUndefined();
    expect(db.update('nope', { name: 'x', category: 'y', status: 'draft', price: 0, description: '' })).toBeUndefined();
  });
});
