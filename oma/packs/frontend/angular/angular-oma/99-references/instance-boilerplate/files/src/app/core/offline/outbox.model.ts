/** One queued API operation captured while OFFLINE (on-site capture: inspection, audit, …). */
export type OutboxMethod = 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface OutboxOp {
  /** Client idempotency key — sent as `X-Idempotency-Key` so a retried sync never duplicates. */
  id: string;
  method: OutboxMethod;
  /** Relative API path (the api-sdk's transport resolves the base URL). */
  url: string;
  body?: unknown;
  /** Human label (i18n key or text) describing the capture. */
  label: string;
  createdAt: number;
  attempts: number;
  status: 'pending' | 'failed';
  lastError?: string;
}
