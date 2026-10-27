import { Routes } from '@angular/router';

/**
 * Showcase local router — the layout wraps every page inside its router-outlet.
 * app.routes.ts points /showcase → this (path ''), each page is a lazy child route.
 */
export const SHOWCASE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/showcase/showcase.layout').then((m) => m.ShowcaseLayout),
    children: [
      { path: '', redirectTo: 'color', pathMatch: 'full' },
      {
        path: 'color',
        loadComponent: () => import('./pages/color/color.page').then((m) => m.ColorPage),
      },
      {
        path: 'typography',
        loadComponent: () => import('./pages/typography/typography.page').then((m) => m.TypographyPage),
      },
      {
        path: 'buttons',
        loadComponent: () => import('./pages/buttons/buttons.page').then((m) => m.ButtonsPage),
      },
      {
        path: 'forms',
        loadComponent: () => import('./pages/forms/forms.page').then((m) => m.FormsPage),
      },
      {
        path: 'badges',
        loadComponent: () => import('./pages/badges/badges.page').then((m) => m.BadgesPage),
      },
      {
        path: 'alerts',
        loadComponent: () => import('./pages/alerts/alerts.page').then((m) => m.AlertsPage),
      },
      {
        path: 'externals',
        loadComponent: () => import('./pages/externals/externals.page').then((m) => m.ExternalsPage),
      },
      {
        path: 'cards',
        loadComponent: () => import('./pages/cards/cards.page').then((m) => m.CardsPage),
      },
      {
        path: 'tables',
        loadComponent: () => import('./pages/tables/tables.page').then((m) => m.TablesPage),
      },
      {
        path: 'navigation',
        loadComponent: () => import('./pages/navigation/navigation.page').then((m) => m.NavigationPage),
      },
      {
        path: 'modals',
        loadComponent: () => import('./pages/modals/modals.page').then((m) => m.ModalsPage),
      },
      {
        path: 'empty',
        loadComponent: () => import('./pages/empty/empty.page').then((m) => m.EmptyPage),
      },
      {
        path: 'states',
        loadComponent: () => import('./pages/states/states.page').then((m) => m.StatesPage),
      },
      {
        path: 'icons',
        loadComponent: () => import('./pages/icons/icons.page').then((m) => m.IconsPage),
      },
      {
        path: 'layout',
        loadComponent: () => import('./pages/layout/layout.page').then((m) => m.LayoutPage),
      },
      {
        path: 'ux',
        loadComponent: () => import('./pages/ux/ux.page').then((m) => m.UxPage),
      },
      {
        path: 'listing',
        loadComponent: () => import('./pages/listing/listing.page').then((m) => m.ListingPage),
      },
      {
        path: 'form-simple',
        loadComponent: () => import('./pages/form-simple/form-simple.page').then((m) => m.FormSimplePage),
      },
      {
        path: 'form-complex',
        loadComponent: () => import('./pages/form-complex/form-complex.page').then((m) => m.FormComplexPage),
      },
      {
        path: 'form-auth',
        loadComponent: () => import('./pages/form-auth/form-auth.page').then((m) => m.FormAuthPage),
      },
    ],
  },
];