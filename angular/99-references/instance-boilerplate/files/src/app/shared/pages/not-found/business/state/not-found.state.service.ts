import { Injectable, inject, signal } from '@angular/core';
import { catchError, finalize, of, tap } from 'rxjs';
import { NotFoundData } from '../models/not-found.model';
import { NotFoundDataService } from '../data/not-found.data.service';
import { NotFoundStateContract } from '../contracts/not-found.state.contract';

/**
 * The page state (single owner). Lifecycle M1 OPEN → primary load.
 *   M1 OPEN      → primary load on construction.
 *   M2 INTERACT  → actions (reload here; add yours).
 *   M3 CLOSE     → (add teardown for your subscriptions here).
 */
@Injectable()
export class NotFoundStateService extends NotFoundStateContract {
  private readonly dataSvc = inject(NotFoundDataService);

  private readonly _data = signal<NotFoundData | null>(null);
  private readonly _isLoading = signal(true);
  private readonly _error = signal<string | null>(null);

  readonly data = this._data.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly error = this._error.asReadonly();

  constructor() {
    super();
    this.primaryLoad();
  }

  reload(): void {
    this.primaryLoad();
  }

  private primaryLoad(): void {
    this._isLoading.set(true);
    this._error.set(null);
    this.dataSvc
      .load()
      .pipe(
        tap((data) => this._data.set(data)),
        catchError(() => {
          this._error.set('NOT_FOUND.ERROR');
          return of(null);
        }),
        finalize(() => this._isLoading.set(false)),
      )
      .subscribe();
  }
}
