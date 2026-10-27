import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';

/**
 * Top-level routes: each entry binds a LAYOUT (eager) to its child MODULES (lazy).
 * Each module owns its own `<module>.routes.ts` — `modules/` has NO loose router file;
 * the aggregation lives here, in the app router. Only the layout renders the page
 * <router-outlet/>. Guards attach at the route. See 01-principles/04-routing and 05-modules.
 */
export const routes: Routes = [
  { path: '', redirectTo: 'main/welcome', pathMatch: 'full' },

  // ── Auth (PUBLIC — no shell, no guard) ──
  {
    path: 'auth',
    loadChildren: () => import('./modules/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },

  {
    path: 'main',
    loadComponent: () =>
      import('./shared/layouts/main/main.layout').then((m) => m.MainLayout),
    canActivate: [authGuard],
    children: [
      {
        path: 'welcome',
        loadChildren: () =>
          import('./modules/welcome/welcome.routes').then((m) => m.WELCOME_ROUTES),
      },
      // example CRUD module (api-sdk vertical slice)
      {
        path: 'catalog',
        loadChildren: () =>
          import('./modules/catalog/catalog.routes').then((m) => m.CATALOG_ROUTES),
      },
      // shared page (outside any module): the 404, rendered inside the shell
      {
        path: '404',
        loadChildren: () =>
          import('./shared/pages/not-found.routes').then((m) => m.NOT_FOUND_ROUTES),
      },
      // add more modules here, each owning its <module>.routes.ts
    ],
  },

  // ── Design-system showcase (its OWN layout; standalone, outside the app shell) ──
  {
    path: 'showcase',
    loadChildren: () =>
      import('./shared/design/showcase/showcase.routes').then((m) => m.SHOWCASE_ROUTES),
  },

  { path: '**', redirectTo: 'main/404' },
];
