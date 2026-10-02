import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, finalize, of, skip, tap } from 'rxjs';
import { CatalogItem, CatalogUpsert } from '@shared/api-sdk';
import { CatalogDataService } from '../../../../data/catalog.data.service';
import { CatalogFormStateContract } from '../contracts/catalog-form.state.contract';

/**
 * CatalogFormStateService — the CREATE/EDIT page state. `load(id)` prefills (edit mode) and
 * `save(value)` creates or updates through the shared `CatalogDataService` (api-sdk / mock).
 */
@Injectable()
export class CatalogFormStateService extends CatalogFormStateContract {
  private readonly data = inject(CatalogDataService);

  private readonly _id = signal<string>('');
  private readonly _item = signal<CatalogItem | null>(null);
  private readonly _isLoading = signal(false);
  private readonly _saving = signal(false);
  private readonly _error = signal<string | null>(null);
  private readonly _saved = signal(0);

  readonly item = this._item.asReadonly();
  readonly isEdit = computed(() => !!this._id());
  readonly isLoading = this._isLoading.asReadonly();
  readonly saving = this._saving.asReadonly();
  readonly error = this._error.asReadonly();
  readonly saved = this._saved.asReadonly();

  constructor() {
    super();
    // Refresh the prefilled item when the GLOBAL data origin changes (api-sdk ⇄ mock).
    this.data.changes$.pipe(skip(1)).subscribe(() => {
      if (this._id()) this.load(this._id());
    });
  }

  load(id: string): void {
    this._id.set(id || '');
    if (!id) {
      this._item.set(null);
      return;
    }
    this._isLoading.set(true);
    this._error.set(null);
    this.data
      .get(id)
      .pipe(
        tap((item) => this._item.set(item)),
        catchError(() => {
          this._error.set('CATALOG.FORM_ERROR');
          return of(null);
        }),
        finalize(() => this._isLoading.set(false)),
      )
      .subscribe();
  }

  save(value: CatalogUpsert): void {
    this._saving.set(true);
    this._error.set(null);
    const request = this.isEdit() ? this.data.update(this._id(), value) : this.data.create(value);
    request
      .pipe(
        tap(() => this._saved.update((n) => n + 1)),
        catchError(() => {
          this._error.set('CATALOG.FORM_ERROR');
          return of(null);
        }),
        finalize(() => this._saving.set(false)),
      )
      .subscribe();
  }
}
