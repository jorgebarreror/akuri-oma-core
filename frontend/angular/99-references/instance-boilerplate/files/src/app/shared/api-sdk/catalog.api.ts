import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClient } from './api-client';
import { CatalogItem, CatalogPage, CatalogQuery, CatalogUpsert } from './catalog.types';

/**
 * CatalogApi — the generated-style SDK controller for the `catalog` resource.
 *
 * A page reaches the backend ONLY through controllers like this one (never raw HttpClient).
 * The page's `business/data/*.data.service.ts` is the single caller and owns the mock switch.
 */
@Injectable({ providedIn: 'root' })
export class CatalogApi {
  private readonly client = inject(ApiClient);
  private readonly base = '/catalog';

  list(query: CatalogQuery = {}): Observable<CatalogPage> {
    return this.client.get<CatalogPage>(this.base, { ...query });
  }

  get(id: string): Observable<CatalogItem> {
    return this.client.get<CatalogItem>(`${this.base}/${id}`);
  }

  create(body: CatalogUpsert): Observable<CatalogItem> {
    return this.client.post<CatalogItem>(this.base, body);
  }

  update(id: string, body: CatalogUpsert): Observable<CatalogItem> {
    return this.client.put<CatalogItem>(`${this.base}/${id}`, body);
  }

  remove(id: string): Observable<void> {
    return this.client.delete<void>(`${this.base}/${id}`);
  }
}
