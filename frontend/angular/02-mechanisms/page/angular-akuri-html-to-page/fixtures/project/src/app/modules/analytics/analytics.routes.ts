import { Routes } from '@angular/router';

const ResumenPage = () => import('./pages/resumen/resumen.page').then((m) => m.ResumenPage);

export const analyticsRoutes: Routes = [
  { path: 'resumen', loadComponent: ResumenPage },
];
