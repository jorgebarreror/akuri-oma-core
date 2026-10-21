import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, finalize, of, tap } from 'rxjs';
import { WorkingMemoryService } from '@core/services/working-memory.service';
import { WelcomeContent } from '../models/welcome.model';
import { WelcomeDataService } from '../data/welcome.data.service';
import { WelcomeStateContract } from '../contracts/welcome.state.contract';

/** Snapshot freshness for the M4 resume. */
const SNAPSHOT_TTL_MS = 24 * 60 * 60 * 1000;
/** Snapshot format version — BUMP IT on EVERY shape change (discards stale snapshots). */
const SNAPSHOT_VERSION = '1.3';

/**
 * The page state (single owner). Lifecycle M1–M4:
 *   M1 OPEN      → primary load on construction.
 *   M2 INTERACT  → actions (reload here; add yours).
 *   M3 CLOSE     → (add teardown for your subscriptions here).
 *   M4 RESUME    → read the working-memory snapshot FIRST; if absent, stale (version/TTL) or
 *                  malformed, LOAD instead. A stale snapshot is NEVER restored.
 */
@Injectable()
export class WelcomeStateService extends WelcomeStateContract {
  private readonly data = inject(WelcomeDataService);
  private readonly wm = inject(WorkingMemoryService);

  private readonly _content = signal<WelcomeContent | null>(null);
  private readonly _isLoading = signal(true);
  private readonly _error = signal<string | null>(null);

  readonly content = this._content.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly hasContent = computed(() => this._content() !== null);

  constructor() {
    super();
    this.primaryLoad();
  }

  reload(): void {
    this.wm.clear('welcome', 'content');
    this.primaryLoad();
  }

  private primaryLoad(): void {
    const snapshot = this.wm.restore<WelcomeContent>('welcome', 'content', SNAPSHOT_TTL_MS, SNAPSHOT_VERSION);
    if (this.isContent(snapshot)) {
      this._content.set(snapshot);
      this._isLoading.set(false);
      return;
    }
    this._isLoading.set(true);
    this._error.set(null);
    this.data
      .load()
      .pipe(
        tap((content) => {
          this._content.set(content);
          this.wm.save('welcome', 'content', content, SNAPSHOT_VERSION);
        }),
        catchError(() => {
          this._error.set('WELCOME.ERROR');
          return of(null);
        }),
        finalize(() => this._isLoading.set(false)),
      )
      .subscribe();
  }

  /** Shape guard: a snapshot is used only if it matches the current content shape. */
  private isContent(value: unknown): value is WelcomeContent {
    const c = value as WelcomeContent | null;
    return (
      !!c &&
      !!c.hero?.imagePath &&
      !!c.hero?.logoLightPath &&
      !!c.hero?.logoDarkPath &&
      Array.isArray(c.showcase)
    );
  }
}
