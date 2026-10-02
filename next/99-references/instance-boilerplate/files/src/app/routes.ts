/**
 * routes.ts — the declared route registry. It also declares the INITIAL page: the root
 * URL `/` redirects to `ROUTES.home`. In Next the folder IS the URL:
 * `modules/<module>/pages/<page>`.
 */
export const ROUTES = {
  home: "/modules/welcome/pages/welcome",
  welcome: "/modules/welcome/pages/welcome",
  login: "/modules/auth/pages/login",
  notFound: "/shared/pages/not-found",
} as const;
