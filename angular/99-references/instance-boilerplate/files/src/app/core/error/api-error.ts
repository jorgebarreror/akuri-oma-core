import { HttpErrorResponse } from '@angular/common/http';

/** Normalized HTTP error, classified by KIND so callers/handlers can react per level. */
export type ApiErrorKind = 'network' | 'backend' | 'client' | 'unknown';

export interface ApiError {
  status: number;
  kind: ApiErrorKind;
  /** Backend error code, when the payload provides one. */
  code?: string;
  /** Backend-provided message (may be absent). */
  serverMessage?: string;
  /** Raw payload for diagnostics. */
  details?: unknown;
}

/**
 * toApiError — the SINGLE place an HttpErrorResponse is classified:
 *   status 0        → 'network'  (offline / DNS / CORS / aborted — a CONNECTION error)
 *   5xx             → 'backend'  (the server reported a failure)
 *   4xx             → 'client'   (bad request / auth / not found …)
 *   anything else   → 'unknown'
 * It reads the usual backend shapes (`{message}`, `{detail}`, plain text).
 */
export function toApiError(error: unknown): ApiError {
  if (error instanceof HttpErrorResponse) {
    const body = error.error as { message?: string; detail?: string; code?: string } | string | null;
    const serverMessage = typeof body === 'string' ? body : body?.message ?? body?.detail;
    const code = typeof body === 'object' && body ? body.code : undefined;
    if (error.status === 0) return { status: 0, kind: 'network', serverMessage: error.message, details: error };
    if (error.status >= 500) return { status: error.status, kind: 'backend', code, serverMessage, details: body };
    if (error.status >= 400) return { status: error.status, kind: 'client', code, serverMessage, details: body };
    return { status: error.status, kind: 'unknown', code, serverMessage, details: body };
  }
  const message = error instanceof Error ? error.message : String(error);
  return { status: -1, kind: 'unknown', serverMessage: message, details: error };
}
