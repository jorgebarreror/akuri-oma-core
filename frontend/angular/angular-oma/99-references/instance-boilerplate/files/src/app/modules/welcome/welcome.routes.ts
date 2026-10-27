import { Routes } from '@angular/router';

/**
 * The welcome module owns its routes. The area route (in app.routes.ts) loads this module
 * lazily. Each module has its own `<module>.routes.ts` — there is no router file sitting
 * loose in `modules/`. See 01-principles/05-modules and 04-routing.
 */
export const WELCOME_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/welcome/welcome.page').then((m) => m.WelcomePage),
  },
];
