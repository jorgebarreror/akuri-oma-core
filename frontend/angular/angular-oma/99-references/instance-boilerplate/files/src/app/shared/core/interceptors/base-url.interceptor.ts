import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_BASE_URL } from '../api-config.token';

/**
 * Prepends the API_BASE_URL to any relative request URL (starts with /).
 *
 * API_BASE_URL = `http://localhost:3155/api`
 *
 * Two cases handled:
 *   1. `/api/admin/users`  → `http://localhost:3155/api/admin/users`
 *      (URL already has /api prefix — just prepend the origin)
 *   2. `/auth/login`       → `http://localhost:3155/api/auth/login`
 *      (URL has no /api prefix — prepend full baseUrl)
 */
export const baseUrlInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  // Only intercept relative URLs and skip /assets/ (static files)
  if (!req.url.startsWith('/') || req.url.startsWith('/assets/')) return next(req);

  const baseUrl = inject(API_BASE_URL); // e.g. "http://localhost:3155/api"

  let absoluteUrl: string;
  if (req.url.startsWith('/api/')) {
    // SDK already includes /api prefix — just prepend the host+port
    const origin = baseUrl.replace(/\/api\/?$/, ''); // → "http://localhost:3155"
    absoluteUrl = `${origin}${req.url}`;             // → "http://localhost:3155/api/..."
  } else {
    // SDK path has no /api prefix — prepend full baseUrl
    absoluteUrl = `${baseUrl}${req.url}`;            // → "http://localhost:3155/api/auth/..."
  }

  return next(req.clone({ url: absoluteUrl, withCredentials: true }));
};

