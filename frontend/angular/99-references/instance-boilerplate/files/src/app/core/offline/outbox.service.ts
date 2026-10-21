import { Injectable, computed, inject, signal } from '@angular/core';
import { StorageService } from '@core/storage/storage.service';
import { OutboxMethod, OutboxOp } from './outbox.model';

/** A capture to queue (the id/createdAt/attempts/status are assigned by the service). */
export type OutboxInput = Pick<OutboxOp, 'method' | 'url' | 'label'> & { body?: unknown };

/**
 * OutboxService — the DURABLE queue of API operations captured while OFFLINE.
 *
 * It is the mechanism behind field data capture: an inspector offline taps "save", the write is
 * ENQUEUED here (persisted through the storage PORT → Capacitor Preferences on native) and the
 * `SyncService` replays it when connectivity returns. The queue survives reloads; each op keeps a
 * CLIENT idempotency key so retries never duplicate.
 */
@Injectable({ providedIn: 'root' })
export class OutboxService {
  private readonly storage = inject(StorageService);
  private static readonly KEY = 'app_outbox';

  private readonly _ops = signal<OutboxOp[]>(this.storage.getJson<OutboxOp[]>(OutboxService.KEY) ?? []);

  readonly ops = this._ops.asReadonly();
  readonly pending = computed(() => this._ops().filter((o) => o.status === 'pending').length);
  readonly failed = computed(() => this._ops().filter((o) => o.status === 'failed').length);
  readonly total = computed(() => this._ops().length);

  /** Queue a capture. Returns the stored op (with its client id). */
  enqueue(input: OutboxInput): OutboxOp {
    const op: OutboxOp = {
      ...input,
      id: newId(),
      createdAt: Date.now(),
      attempts: 0,
      status: 'pending',
    };
    this.persist([...this._ops(), op]);
    return op;
  }

  remove(id: string): void {
    this.persist(this._ops().filter((o) => o.id !== id));
  }

  mark(id: string, patch: Partial<OutboxOp>): void {
    this.persist(this._ops().map((o) => (o.id === id ? { ...o, ...patch } : o)));
  }

  /** Re-arm a failed op so it is retried on the next sync. */
  retry(id: string): void {
    this.mark(id, { status: 'pending', lastError: undefined });
  }

  clear(): void {
    this.persist([]);
  }

  private persist(ops: OutboxOp[]): void {
    this._ops.set(ops);
    this.storage.setJson(OutboxService.KEY, ops);
  }
}

function newId(): string {
  const c = globalThis.crypto as Crypto | undefined;
  if (c?.randomUUID) return c.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export type { OutboxMethod };
