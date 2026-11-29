import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { of, throwError } from 'rxjs';
import { LoginCredentials } from '../auth.types';
import { CatalogStatus, CatalogUpsert } from '../catalog.types';
import { AuthSim } from './auth.sim';
import { CatalogDb } from './catalog.db';

/**
 * ⚠ TEMPORARY — api-sdk SIMULATION (transport level).
 *
 * It intercepts the requests the api-sdk controllers make and answers them from the in-memory
 * backends: `/auth/*` (login/refresh/logout/me) and `/catalog*` (CRUD, PROTECTED by the bearer
 * token). Because the REAL controllers + ApiClient + interceptors stay in the path, enabling
 * this runs auth + re-auth + CRUD with no server (and makes them testable). Turn it off
 * (`environment.useApiSimulation = false`) once the api-sdk points to a real API.
 */
export const apiSimulationInterceptor: HttpInterceptorFn = (req, next) => {
  // ROOT services → a single shared backend, even if the bundler splits this module.
  const authSim = inject(AuthSim);
  const catalogDb = inject(CatalogDb);
  const path = safePath(req.url);
  const method = req.method.toUpperCase();

  // ── AUTH ──
  const auth = /\/auth\/(login|refresh|logout|me)$/.exec(path);
  if (auth) {
    const op = auth[1];
    if (method === 'POST' && op === 'login') {
      const session = authSim.login(req.body as LoginCredentials);
      return session ? ok(session, 200) : unauthorized('invalid credentials');
    }
    if (method === 'POST' && op === 'refresh') {
      const session = authSim.refreshSession((req.body as { refreshToken?: string })?.refreshToken ?? '');
      return session ? ok(session, 200) : unauthorized('invalid refresh token');
    }
    if (method === 'POST' && op === 'logout') {
      return of(new HttpResponse({ status: 204 }));
    }
    if (method === 'GET' && op === 'me') {
      const user = authSim.verify(bearer(req));
      return user ? ok(user, 200) : unauthorized();
    }
    return next(req);
  }

  // ── CATALOG (protected) ──
  const match = /\/catalog(?:\/([^/?#]+))?\/?$/.exec(path);
  if (!match) return next(req);
  if (!authSim.verify(bearer(req))) return unauthorized();

  const id = match[1] ? decodeURIComponent(match[1]) : '';

  if (method === 'GET' && !id) return ok(catalogDb.list(readQuery(req)), 200);
  if (method === 'GET' && id) {
    const item = catalogDb.get(id);
    return item ? ok(item, 200) : notFound('catalog item not found');
  }
  if (method === 'POST') return ok(catalogDb.create(req.body as CatalogUpsert), 201);
  if (method === 'PUT' && id) {
    const item = catalogDb.update(id, req.body as CatalogUpsert);
    return item ? ok(item, 200) : notFound('catalog item not found');
  }
  if (method === 'DELETE' && id) {
    catalogDb.remove(id);
    return of(new HttpResponse({ status: 204 }));
  }
  return notFound('unsupported simulated request');
};

function safePath(url: string): string {
  try {
    return new URL(url, 'http://simulation.local').pathname;
  } catch {
    return url;
  }
}

function bearer(req: { headers: { get(name: string): string | null } }): string {
  const header = req.headers.get('Authorization');
  return header?.startsWith('Bearer ') ? header.slice(7) : '';
}

function readQuery(req: { params: { get(name: string): string | null } }) {
  return {
    search: req.params.get('search') ?? '',
    status: (req.params.get('status') ?? '') as CatalogStatus | '',
    page: Number(req.params.get('page') ?? 1) || 1,
    size: Number(req.params.get('size') ?? 20) || 20,
  };
}

function ok(body: unknown, status: number) {
  return of(new HttpResponse({ status, body }));
}

function unauthorized(message = 'unauthorized') {
  return throwError(() => new HttpErrorResponse({ status: 401, statusText: 'Unauthorized', error: { message } }));
}

function notFound(message: string) {
  return throwError(() => new HttpErrorResponse({ status: 404, statusText: 'Not Found', error: { message } }));
}
