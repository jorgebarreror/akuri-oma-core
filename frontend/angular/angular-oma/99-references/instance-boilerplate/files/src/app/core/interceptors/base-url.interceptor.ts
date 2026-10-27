import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '@environments/environment';

const ABSOLUTE = /^https?:\/\//i;
// static roots served from `public/` (NOT the API): i18n, images, fonts, logos, icons.
const STATIC = /^\/?(assets|i18n|lucide-static|logos)\//;

/**
 * baseUrlInterceptor — prefixes RELATIVE API URLs with the environment base URL.
 * It skips absolute URLs and STATIC files (e.g. `/assets/i18n/<lang>.json`,
 * `/lucide-static/icons/<name>.svg`), so the i18n loader, the design-system icons
 * (`ds-icon` fetches lucide-static SVGs) and other public files are not routed through
 * the API base.
 */
export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if (ABSOLUTE.test(req.url) || STATIC.test(req.url)) return next(req);
  const base = environment.apiBaseUrl.replace(/\/$/, '');
  const path = req.url.replace(/^\//, '');
  return next(req.clone({ url: `${base}/${path}` }));
};
