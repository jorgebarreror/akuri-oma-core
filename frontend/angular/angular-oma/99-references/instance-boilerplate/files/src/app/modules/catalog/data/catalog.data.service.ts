import { Injectable, inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { Observable, Subject, defer, of, throwError } from 'rxjs';
import { CatalogApi, CatalogItem, CatalogPage, CatalogQuery, CatalogUpsert } from '@shared/api-sdk';
import { DataSourceService } from '@core/data/data-source.service';
import { NetworkStateService } from '@core/services/network-state.service';
import { OutboxService } from '@core/offline/outbox.service';
import { CATALOG_MOCK } from './catalog.mock.data';

/**
 * CatalogDataService — the page's ONLY backend contact, SHARED by the catalog module. It exposes
 * the SAME typed contract for its adapters, chosen by the GLOBAL data origin the FAB toggles:
 *
 *   origin = 'api'   → the api-sdk controller `CatalogApi`. When OFFLINE, a WRITE is CAPTURED in
 *                      the OUTBOX (field data capture) and an OPTIMISTIC item is returned, so an
 *                      on-site user keeps working; the SyncService replays it on reconnect.
 *   origin = 'mock'  → the page's FAKE data in `catalog.mock.data.ts` (in-memory, mutable)
 *
 * The mock switch lives ONLY here (mock-switch-isolated): state, sections and the page never
 * branch on it — they just render what the data service returns.
 */
@Injectable({ providedIn: 'root' })
export class CatalogDataService {
  private readonly api = inject(CatalogApi);
  private readonly source = inject(DataSourceService);
  private readonly net = inject(NetworkStateService);
  private readonly outbox = inject(OutboxService);

  private mock: CatalogItem[] = [...CATALOG_MOCK];
  private seq = 100;

  /** Emits whenever the GLOBAL origin changes, so states can refresh WITHOUT knowing the switch. */
  readonly changes$ = toObservable(this.source.origin);

  /** Emits when connectivity is RESTORED — states reload the last-known data. */
  readonly refresh$ = new Subject<void>();

  constructor() {
    this.net.reconnect$.subscribe(() => this.refresh$.next());
  }

  private get isMock(): boolean {
    return this.source.origin() === 'mock';
  }

  list(query: CatalogQuery = {}): Observable<CatalogPage> {
    if (!this.isMock) return this.api.list(query);
    return defer(() => of(this.mockPage(query)));
  }

  get(id: string): Observable<CatalogItem> {
    if (!this.isMock) return this.api.get(id);
    const found = this.mock.find((i) => i.id === id);
    return found ? of(found) : throwError(() => new Error(`catalog ${id} not found (mock)`));
  }

  create(body: CatalogUpsert): Observable<CatalogItem> {
    if (this.isMock) {
      const item: CatalogItem = { ...body, id: `mock-${++this.seq}`, updatedAt: new Date().toISOString() };
      this.mock = [item, ...this.mock];
      return of(item);
    }
    if (this.net.offline()) {
      this.outbox.enqueue({ method: 'POST', url: '/catalog', body, label: 'CATALOG.NEW' });
      return of({ ...body, id: `local-${Date.now()}`, updatedAt: new Date().toISOString() });
    }
    return this.api.create(body);
  }

  update(id: string, body: CatalogUpsert): Observable<CatalogItem> {
    if (this.isMock) {
      const item: CatalogItem = { ...body, id, updatedAt: new Date().toISOString() };
      this.mock = this.mock.map((i) => (i.id === id ? item : i));
      return of(item);
    }
    if (this.net.offline()) {
      this.outbox.enqueue({ method: 'PUT', url: `/catalog/${id}`, body, label: 'CATALOG.EDIT' });
      return of({ ...body, id, updatedAt: new Date().toISOString() });
    }
    return this.api.update(id, body);
  }

  remove(id: string): Observable<void> {
    if (this.isMock) {
      this.mock = this.mock.filter((i) => i.id !== id);
      return of(void 0);
    }
    if (this.net.offline()) {
      this.outbox.enqueue({ method: 'DELETE', url: `/catalog/${id}`, label: 'CATALOG.DELETE' });
      return of(void 0);
    }
    return this.api.remove(id);
  }

  private mockPage(query: CatalogQuery): CatalogPage {
    const search = (query.search ?? '').toLowerCase().trim();
    const status = query.status ?? '';
    const filtered = this.mock.filter(
      (i) =>
        (!search || i.name.toLowerCase().includes(search) || i.category.toLowerCase().includes(search)) &&
        (!status || i.status === status),
    );
    const size = query.size ?? 20;
    const page = query.page ?? 1;
    const start = (page - 1) * size;
    return { items: filtered.slice(start, start + size), total: filtered.length, page, size };
  }
}
