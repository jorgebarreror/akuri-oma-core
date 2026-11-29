import { Routes } from '@angular/router';

/**
 * The auth module owns its routes (the area route in app.routes.ts loads it lazily). It is the
 * PUBLIC entry: no shell, no guard. `login` is the only page for now.
 */
export const AUTH_ROUTES: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
];
