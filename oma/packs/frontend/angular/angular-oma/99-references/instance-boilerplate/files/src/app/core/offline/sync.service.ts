import { Injectable, effect, inject, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { Observable, catchError, concat, finalize, map, of, tap } from 'rxjs';
import { ApiClient } from '@shared/api-sdk';
import { toApiError } from '@core/error/api-error';
import { NotificationService } from '@core/notification/notification.service';
import { LoggerService } from '@core/observability/logger.service';
import { NetworkStateService } from '@core/services/network-state.service';
import { OutboxOp } from './outbox.model';
import { OutboxService } from './outbox.service';

/**
 * SyncService — replays the OUTBOX when connectivity returns (or on demand).
 *
 * It runs the captured operations SEQUENTIALLY through the api-sdk transport, each with its
 * `X-Idempotency-Key`. A NETWORK error (or 5xx) leaves the op PENDING for the next attempt; a
 * client error (4xx) marks it FAILED for the user to fix. Auto-syncs on reconnect.
 */
@Injectable({ providedIn: 'root' })
export class SyncService {
  private readonly outbox = inject(OutboxService);
  private readonly api = inject(ApiClient);
  private readonly net = inject(NetworkStateService);
  private readonly notifier = inject(NotificationService);
  private readonly logger = inject(LoggerService);
  private readonly i18n = inject(TranslocoService);

  private readonly _syncing = signal(false);
  readonly syncing = this._syncing.asReadonly();
  readonly pending = this.outbox.pending;
  readonly failed = this.outbox.failed;

  constructor() {
    // Auto-sync when we come back online (or when a capture is queued while online).
    effect(() => {
      const offline = this.net.offline();
      const pending = this.outbox.pending();
      if (!offline && pending > 0 && !this._syncing()) {
        setTimeout(() => this.flush(), 0); // defer: do not write signals from inside the effect
      }
    });
  }

  /** Replay every PENDING op, one at a time. Safe to call repeatedly. */
  flush(): void {
    if (this._syncing() || this.net.offline()) return;
    const ops = this.outbox.ops().filter((o) => o.status === 'pending');
    if (!ops.length) return;

    this._syncing.set(true);
    concat(...ops.map((op) => this.send(op)))
      .pipe(finalize(() => this._syncing.set(false)))
      .subscribe({
        complete: () => {
          if (this.outbox.pending() === 0) {
            this.notifier.success(this.i18n.translate('OFFLINE.SYNCED'), 'app');
          }
        },
      });
  }

  private send(op: OutboxOp): Observable<null> {
    return this.api.request(op.method, op.url, op.body, { 'X-Idempotency-Key': op.id }).pipe(
      tap(() => {
        this.outbox.remove(op.id);
        this.logger.log('outbox: synced', op.url);
      }),
      catchError((error: unknown) => {
        const apiError = toApiError(error);
        const attempts = op.attempts + 1;
        if (apiError.kind === 'network') {
          this.outbox.mark(op.id, { attempts, lastError: 'network' });
        } else {
          this.outbox.mark(op.id, { attempts, status: 'failed', lastError: apiError.serverMessage ?? `HTTP ${apiError.status}` });
          this.logger.error('outbox: op failed', { url: op.url, error: apiError });
        }
        return of(null); // keep replaying the rest
      }),
      map(() => null),
    );
  }
}
