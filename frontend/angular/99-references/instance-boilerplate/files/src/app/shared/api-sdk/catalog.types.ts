import { Page } from './api.types';

/** Domain types for the catalog resource (the example CRUD). */

export type CatalogStatus = 'active' | 'draft' | 'archived';

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  status: CatalogStatus;
  price: number;
  description: string;
  updatedAt: string;
}

/** Create/update payload (no server-managed fields). */
export type CatalogUpsert = Omit<CatalogItem, 'id' | 'updatedAt'>;

export interface CatalogQuery {
  search?: string;
  status?: CatalogStatus | '';
  page?: number;
  size?: number;
}

export type CatalogPage = Page<CatalogItem>;
