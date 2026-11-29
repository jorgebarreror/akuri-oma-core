import { Routes } from '@angular/router';

const LandingPage = () => import('./pages/landing/landing.page').then((m) => m.LandingPage);

export const crmRoutes: Routes = [
  { path: 'landing', loadComponent: LandingPage },
];
