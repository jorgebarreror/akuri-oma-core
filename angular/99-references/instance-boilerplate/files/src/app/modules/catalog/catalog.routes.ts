import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '@core/guards/unsaved-changes.guard';
import { permissionGuard } from '@core/guards/permission.guard';

/**
 * The catalog module owns its routes (the area route in app.routes.ts loads this module
 * lazily). The LIST is `''`; CREATE is `new`; EDIT is `:id` (the form page binds `:id` via
 * withComponentInputBinding). The form routes carry `canDeactivate` so an UNSAVED form asks
 * before leaving.
 *
 * NOTE i18n: this instance keeps ONE global translation file. To move a module to a LAZY SCOPE,
 * see the README → "i18n scopes" (provideTranslocoScope + a `*transloco="let t; scope: '…'"`
 * directive + per-scope files under `public/assets/i18n/<scope>/<lang>.json`).
 */
export const CATALOG_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/catalog-list/catalog-list.page').then((m) => m.CatalogListPage),
  },
  {
    path: 'new',
    canActivate: [permissionGuard('catalog:write')],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./pages/catalog-form/catalog-form.page').then((m) => m.CatalogFormPage),
  },
  {
    path: ':id',
    canActivate: [permissionGuard('catalog:write')],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./pages/catalog-form/catalog-form.page').then((m) => m.CatalogFormPage),
  },
];
