import { Injectable, inject, signal } from '@angular/core';
import { Subject, catchError, debounceTime, finalize, merge, of, skip, switchMap } from 'rxjs';
import { CatalogItem, CatalogStatus } from '@shared/api-sdk';
import { CatalogDataService } from '../../../../data/catalog.data.service';
import { CatalogListStateContract } from '../contracts/catalog-list.state.contract';

/**
 * CatalogListStateService — the LIST page state. The backend is reached ONLY through the shared
 * `CatalogDataService` (api-sdk / mock). Loads run through a single stream with `switchMap`
 * (each new trigger CANCELS the in-flight one) and the SEARCH is DEBOUNCED, so typing does not
 * fire a request per keystroke.
 */
@Injectable()
export class CatalogListStateService extends CatalogListStateContract {
  private readonly data = inject(CatalogDataService);

  private readonly _items = signal<CatalogItem[]>([]);
  private readonly _total = signal(0);
  private readonly _isLoading = signal(true);
  private readonly _error = signal<string | null>(null);
  private readonly _search = signal('');
  private readonly _status = signal<CatalogStatus | ''>('');
  private readonly _removed = signal(0);

  readonly items = this._items.asReadonly();
  readonly total = this._total.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly search = this._search.asReadonly();
  readonly status = this._status.asReadonly();
  readonly removed = this._removed.asReadonly();

  private readonly load$ = new Subject<void>();
  private readonly search$ = new Subject<void>();

  constructor() {
    super();

    merge(this.load$, this.search$.pipe(debounceTime(300)))
      .pipe(
        switchMap(() => {
          this._isLoading.set(true);
          this._error.set(null);
          return this.data.list({ search: this._search(), status: this._status() }).pipe(
            catchError(() => {
              this._error.set('CATALOG.ERROR');
              return of(null);
            }),
            finalize(() => this._isLoading.set(false)),
          );
        }),
      )
      .subscribe((page) => {
        if (page) {
          this._items.set(page.items);
          this._total.set(page.total);
        }
      });

    this.load$.next();
    // Refresh when the GLOBAL data origin changes (api-sdk ⇄ mock) or when we come back ONLINE.
    this.data.changes$.pipe(skip(1)).subscribe(() => this.load$.next());
    this.data.refresh$.subscribe(() => this.load$.next());
  }

  load(): void {
    this.load$.next();
  }

  setSearch(value: string): void {
    this._search.set(value);
    this.search$.next(); // debounced
  }

  setStatus(value: CatalogStatus | ''): void {
    this._status.set(value);
    this.load$.next();
  }

  remove(id: string): void {
    this.data.remove(id).subscribe(() => {
      this._removed.update((n) => n + 1);
      this.load$.next();
    });
  }
}
