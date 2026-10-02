import { Routes } from '@angular/router';

/**
 * The shared 404 page owns its routes (it lives OUTSIDE any module, under `shared/pages/`).
 * The main layout loads it lazily as a child, so it renders inside the shell.
 */
export const NOT_FOUND_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./not-found/not-found.page').then((m) => m.NotFoundPage),
  },
];
