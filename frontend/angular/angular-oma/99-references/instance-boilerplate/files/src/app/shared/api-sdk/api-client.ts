import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * ApiClient — the thin, typed TRANSPORT the api-sdk controllers are built on.
 *
 * It is the ONLY place the api-sdk touches `HttpClient`. The base URL is NOT here: the
 * `baseUrlInterceptor` prefixes relative URLs with `environment.apiBaseUrl`, so the SDK
 * stays environment-agnostic. Pages never import this — they depend on the SDK controllers,
 * which depend on ApiClient (rule: `no-http-client-in-page`, `api-sdk-only-contact`).
 *
 * In a real instance this file is REPLACED by the generated client (e.g. orval from the
 * backend OpenAPI); the controllers below keep the same shape.
 */
@Injectable({ providedIn: 'root' })
export class ApiClient {
  private readonly http = inject(HttpClient);

  get<T>(path: string, params?: Record<string, unknown>): Observable<T> {
    return this.http.get<T>(path, { params: toParams(params) });
  }

  post<T>(path: string, body: unknown): Observable<T> {
    return this.http.post<T>(path, body);
  }

  put<T>(path: string, body: unknown): Observable<T> {
    return this.http.put<T>(path, body);
  }

  patch<T>(path: string, body: unknown): Observable<T> {
    return this.http.patch<T>(path, body);
  }

  delete<T>(path: string): Observable<T> {
    return this.http.delete<T>(path);
  }

  /**
   * Generic verb used by the OFFLINE OUTBOX to replay a captured operation (method + path +
   * body + extra headers, e.g. the client `X-Idempotency-Key`). Controllers use the typed verbs.
   */
  request<T>(method: string, path: string, body?: unknown, headers?: Record<string, string>): Observable<T> {
    const options = { headers: new HttpHeaders(headers ?? {}) };
    switch (method.toUpperCase()) {
      case 'POST':
        return this.http.post<T>(path, body ?? {}, options);
      case 'PUT':
        return this.http.put<T>(path, body ?? {}, options);
      case 'PATCH':
        return this.http.patch<T>(path, body ?? {}, options);
      case 'DELETE':
        return this.http.delete<T>(path, options);
      default:
        return this.http.get<T>(path, options);
    }
  }
}

function toParams(source?: Record<string, unknown>): HttpParams {
  let params = new HttpParams();
  for (const [key, value] of Object.entries(source ?? {})) {
    if (value === undefined || value === null || value === '') continue;
    params = params.set(key, String(value));
  }
  return params;
}
